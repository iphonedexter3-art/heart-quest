/**
 * Heart Quest Online Co-op — Client Networking Adapter (v1.0)
 *
 * Connects to the authoritative Node.js server (HTTP + WebSocket).
 * Keeps single-player completely untouched when inactive.
 */

const MP_SESSION_KEY = 'hq_mp_session_v1';

export class HeartQuestMultiplayer {
  constructor(app) {
    this.app = app;
    this.active = false;
    this.status = 'disconnected'; // disconnected | connecting | connected | reconnecting
    this.serverUrl = this.detectDefaultServerUrl();
    this.inviteCode = null;
    this.role = null; // 'soufiane' | 'marwa'
    this.sessionToken = null;
    this.partnerOnline = false;
    this.ws = null;
    this.latencyMs = null;
    this.sendAccum = 0;
    this.lastSent = { x: -1, y: -1, dir: '', animState: '' };
    this.remoteTarget = null; // { x, y, dir, animState }
    this.reconnectAttempts = 0;
    this.reconnectTimer = null;
    this.pingTimer = null;
    this.pendingInvite = null;
    this.snapshot = null;
    this.loadSession();
  }

  detectDefaultServerUrl() {
    try {
      const saved = sessionStorage.getItem('hq_mp_server_url');
      if (saved) return saved;
    } catch { /* ignore */ }
    return 'https://heart-quest-server.onrender.com';
  }

  setServerUrl(url) {
    const clean = String(url || '').trim().replace(/\/+$/, '');
    if (!clean) return;
    this.serverUrl = clean;
    try { sessionStorage.setItem('hq_mp_server_url', clean); } catch { /* ignore */ }
  }

  wsUrl() {
    const base = this.serverUrl.replace(/^http/, 'ws');
    return `${base}/ws?code=${encodeURIComponent(this.inviteCode)}&token=${encodeURIComponent(this.sessionToken)}`;
  }

  saveSession() {
    try {
      if (this.inviteCode && this.sessionToken && this.role) {
        sessionStorage.setItem(MP_SESSION_KEY, JSON.stringify({
          serverUrl: this.serverUrl,
          inviteCode: this.inviteCode,
          role: this.role,
          sessionToken: this.sessionToken
        }));
      }
    } catch { /* ignore */ }
  }

  loadSession() {
    try {
      const raw = sessionStorage.getItem(MP_SESSION_KEY);
      if (!raw) return;
      const data = JSON.parse(raw);
      if (data && data.inviteCode && data.sessionToken && data.role) {
        this.serverUrl = data.serverUrl || this.serverUrl;
        this.inviteCode = data.inviteCode;
        this.role = data.role;
        this.sessionToken = data.sessionToken;
      }
    } catch { /* ignore */ }
  }

  clearSession() {
    try { sessionStorage.removeItem(MP_SESSION_KEY); } catch { /* ignore */ }
    this.inviteCode = null;
    this.role = null;
    this.sessionToken = null;
  }

  hasSavedSession() {
    return Boolean(this.inviteCode && this.sessionToken && this.role);
  }

  getPartnerRole() {
    return this.role === 'soufiane' ? 'marwa' : 'soufiane';
  }

  async createWorld(name = 'Our Little World') {
    this.setStatus('connecting');
    const res = await fetch(`${this.serverUrl}/api/worlds`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name })
    });
    const data = await res.json();
    if (!res.ok) {
      this.setStatus('disconnected');
      throw new Error(data.error || 'Could not create world.');
    }
    this.inviteCode = data.inviteCode;
    this.role = data.role;
    this.sessionToken = data.sessionToken;
    this.snapshot = data.snapshot;
    this.saveSession();
    await this.connectSocket();
    return data;
  }

  async joinWorld(inviteCode) {
    this.setStatus('connecting');
    const res = await fetch(`${this.serverUrl}/api/worlds/join`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ inviteCode: String(inviteCode || '').trim().toUpperCase() })
    });
    const data = await res.json();
    if (!res.ok) {
      this.setStatus('disconnected');
      throw new Error(data.error || 'Could not join world.');
    }
    this.inviteCode = data.inviteCode;
    this.role = data.role;
    this.sessionToken = data.sessionToken;
    this.snapshot = data.snapshot;
    this.saveSession();
    await this.connectSocket();
    return data;
  }

  async reconnect() {
    if (!this.hasSavedSession()) throw new Error('No saved multiplayer session to reconnect.');
    this.setStatus('reconnecting');
    const res = await fetch(`${this.serverUrl}/api/worlds/reconnect`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        inviteCode: this.inviteCode,
        sessionToken: this.sessionToken
      })
    });
    const data = await res.json();
    if (!res.ok) {
      this.setStatus('disconnected');
      throw new Error(data.error || 'Could not reconnect.');
    }
    this.role = data.role;
    this.snapshot = data.snapshot;
    await this.connectSocket();
    return data;
  }

  connectSocket() {
    return new Promise((resolve, reject) => {
      if (this.ws) {
        try { this.ws.close(); } catch { /* ignore */ }
      }
      const ws = new WebSocket(this.wsUrl());
      this.ws = ws;
      let settled = false;

      ws.addEventListener('open', () => {
        this.reconnectAttempts = 0;
        this.setStatus('connected');
        this.startPinging();
      });

      ws.addEventListener('message', (ev) => {
        let msg;
        try { msg = JSON.parse(ev.data); } catch { return; }
        this.handleMessage(msg);
        if (!settled && msg.type === 'welcome') {
          settled = true;
          resolve(msg);
        }
      });

      ws.addEventListener('error', () => {
        if (!settled) {
          settled = true;
          this.setStatus('disconnected');
          reject(new Error('WebSocket connection failed.'));
        }
      });

      ws.addEventListener('close', () => {
        this.stopPinging();
        if (this.active && this.status !== 'disconnected') {
          this.scheduleReconnect();
        }
      });
    });
  }

  startPinging() {
    this.stopPinging();
    this.pingTimer = setInterval(() => {
      if (this.ws && this.ws.readyState === WebSocket.OPEN) {
        this.send({ type: 'ping', t: Date.now() });
      }
    }, 4000);
  }

  stopPinging() {
    if (this.pingTimer) {
      clearInterval(this.pingTimer);
      this.pingTimer = null;
    }
  }

  scheduleReconnect() {
    if (this.reconnectTimer) return;
    this.setStatus('reconnecting');
    const delay = Math.min(8000, 1000 * Math.pow(1.6, this.reconnectAttempts++));
    this.reconnectTimer = setTimeout(() => {
      this.reconnectTimer = null;
      this.connectSocket().catch(() => {
        if (this.active) this.scheduleReconnect();
      });
    }, delay);
  }

  leaveWorld() {
    this.active = false;
    this.status = 'disconnected';
    this.stopPinging();
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    if (this.ws) {
      try { this.ws.close(1000, 'leave'); } catch { /* ignore */ }
      this.ws = null;
    }
    this.app.companionAI.enabled = true;
    this.remoteTarget = null;
    this.partnerOnline = false;
    this.updatePartnerPill();
  }

  setStatus(status) {
    this.status = status;
    this.updatePartnerPill();
    this.updateLobbyUI();
  }

  send(obj) {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return false;
    try {
      this.ws.send(JSON.stringify(obj));
      return true;
    } catch {
      return false;
    }
  }

  enterGame() {
    if (!this.snapshot) return;
    this.active = true;
    this.app.startGame(false, false);
    this.app.activeCharId = this.role;
    this.app.companionAI.enabled = false;
    this.applySnapshot(this.snapshot);
    this.closeLobbyModal();
    this.app.ui.refreshHUD();
    this.updatePartnerPill();
    this.app.ui.toast(`Online Co-op active · You are ${this.role === 'soufiane' ? 'Soufiane' : 'Marwa'} 💚`);
  }

  applySnapshot(snap) {
    this.snapshot = snap;
    if (snap.members) {
      const me = snap.members[this.role];
      const partnerRole = this.getPartnerRole();
      const partner = snap.members[partnerRole];
      if (me) {
        const myEnt = this.app[this.role];
        myEnt.x = me.x;
        myEnt.y = me.y;
        myEnt.dir = me.dir || 's';
        myEnt.animState = me.animState || 'idle';
      }
      if (partner) {
        const pEnt = this.app[partnerRole];
        pEnt.x = partner.x;
        pEnt.y = partner.y;
        pEnt.dir = partner.dir || 's';
        pEnt.animState = partner.animState || 'idle';
        this.remoteTarget = { x: partner.x, y: partner.y, dir: partner.dir || 's', animState: partner.animState || 'idle' };
        this.partnerOnline = Boolean(partner.online);
      }
    }
    if (snap.collectedItems && this.app.collectibles) {
      for (const item of this.app.collectibles.items) {
        const key = `${item.stage}:${item.id}`;
        if (snap.collectedItems[key]) item.collected = true;
      }
    }
    this.updatePartnerPill();
    this.updateLobbyUI();
  }

  handleMessage(msg) {
    switch (msg.type) {
      case 'welcome':
        this.role = msg.role;
        this.applySnapshot(msg.snapshot);
        break;
      case 'pong':
        if (msg.t) this.latencyMs = Math.max(0, Date.now() - msg.t);
        this.updatePartnerPill();
        break;
      case 'partner_status':
        if (msg.role === this.getPartnerRole()) {
          this.partnerOnline = Boolean(msg.online);
          this.updatePartnerPill();
          this.updateLobbyUI();
          const name = msg.role === 'soufiane' ? 'Soufiane' : 'Marwa';
          if (this.active) {
            this.app.ui.toast(msg.online ? `${name} joined your little world! 💕` : `${name} disconnected — waiting to reconnect.`);
          }
        }
        break;
      case 'player_state':
        if (msg.role === this.getPartnerRole()) {
          this.partnerOnline = true;
          this.remoteTarget = { x: msg.x, y: msg.y, dir: msg.dir, animState: msg.animState };
        }
        break;
      case 'reconcile':
        if (msg.role === this.role) {
          const ent = this.app[this.role];
          ent.x = msg.x;
          ent.y = msg.y;
        }
        break;
      case 'emote':
        this.showEmoteBubble(msg.role, msg.emote);
        break;
      case 'couple_invite':
        this.showInviteBanner(`couple`, msg.from, msg.action);
        break;
      case 'couple_start': {
        const fromName = msg.from === 'soufiane' ? 'Soufiane' : 'Marwa';
        this.app.ui.toast(`${fromName} & you share a ${msg.action.replace('_', ' ')}! 💕`);
        this.app.particles.spawnBurst(this.app.soufiane.x + 8, this.app.soufiane.y, 'heart', 10);
        this.app.particles.spawnBurst(this.app.marwa.x + 8, this.app.marwa.y, 'heart', 10);
        break;
      }
      case 'travel_invite':
        this.showInviteBanner('travel', msg.from, msg.dest.region || `Stage ${msg.dest.stage}`, msg.dest);
        break;
      case 'travel_execute':
        if (msg.inHome) this.app.enterHome(msg.homeArea || 'cottage_interior', true);
        else if (msg.region) this.app.travelToRegion(msg.region);
        else this.app.loadStage(msg.stage || 1);
        break;
      case 'item_collected':
        if (this.app.collectibles) {
          for (const item of this.app.collectibles.items) {
            if (`${item.stage}:${item.id}` === msg.itemKey) item.collected = true;
          }
        }
        if (msg.inventoryItemId && msg.by !== this.role) {
          this.app.inventory.add(msg.inventoryItemId, 1);
        }
        this.app.ui.refreshHUD();
        break;
      case 'quest_updated':
        if (this.app.quests && this.app.quests.updateProgress) {
          this.app.quests.updateProgress(msg.questId, msg.progress);
        }
        break;
      case 'error':
        if (this.active) this.app.ui.toast(msg.message || 'Multiplayer error.');
        break;
      default:
        break;
    }
  }

  update(dt) {
    if (!this.active) return;

    // 1. Send local player state at ~15 Hz
    const myEnt = this.app[this.role];
    this.sendAccum += dt;
    if (myEnt && this.sendAccum >= 0.066) {
      const moved =
        Math.abs(myEnt.x - this.lastSent.x) > 0.25 ||
        Math.abs(myEnt.y - this.lastSent.y) > 0.25 ||
        myEnt.dir !== this.lastSent.dir ||
        myEnt.animState !== this.lastSent.animState;
      if (moved) {
        this.send({
          type: 'move',
          role: this.role,
          x: myEnt.x,
          y: myEnt.y,
          dir: myEnt.dir,
          animState: myEnt.animState
        });
        this.lastSent = { x: myEnt.x, y: myEnt.y, dir: myEnt.dir, animState: myEnt.animState };
      }
      this.sendAccum = 0;
    }

    // 2. Smoothly interpolate remote player
    if (this.remoteTarget) {
      const partnerRole = this.getPartnerRole();
      const pEnt = this.app[partnerRole];
      if (pEnt) {
        const alpha = 1 - Math.exp(-14 * dt);
        const dx = this.remoteTarget.x - pEnt.x;
        const dy = this.remoteTarget.y - pEnt.y;
        if (Math.hypot(dx, dy) > 96) {
          pEnt.x = this.remoteTarget.x;
          pEnt.y = this.remoteTarget.y;
        } else {
          pEnt.x += dx * alpha;
          pEnt.y += dy * alpha;
        }
        pEnt.dir = this.remoteTarget.dir || pEnt.dir;
        pEnt.animState = this.remoteTarget.animState || 'idle';
        if (pEnt.animState === 'walk') pEnt.animTimer += dt;
        else pEnt.animTimer = 0;
      }
    }
  }

  sendEmote(emote) {
    this.send({ type: 'emote', emote });
  }

  requestCoupleAction(action) {
    this.send({ type: 'couple_request', action });
  }

  reportCollect(item) {
    if (!this.active) return;
    const itemKey = `${item.stage}:${item.id}`;
    const invMap = { heart: 'heart_gem', lantern_frag: 'lantern_frag', wish_flower: 'wish_flower' };
    this.send({
      type: 'collect_item',
      itemKey,
      kind: item.kind || 'heart',
      inventoryItemId: invMap[item.itemType] || null,
      eventId: `${this.role}-${itemKey}-${Date.now()}`
    });
  }

  showEmoteBubble(role, emote) {
    const map = { wave: '👋', heart: '💕', happy: '😊', laugh: '😄', surprised: '😮', dance: '💃' };
    const name = role === 'soufiane' ? 'Soufiane' : 'Marwa';
    this.app.ui.toast(`${name}: ${map[emote] || emote}`);
    const ent = this.app[role];
    if (ent && this.app.particles) {
      this.app.particles.spawnBurst(ent.x + 8, ent.y - 4, emote === 'heart' ? 'heart' : 'gold', 6);
    }
  }

  showInviteBanner(kind, fromRole, label) {
    const el = document.getElementById('mp-invite-banner');
    if (!el) return;
    const fromName = fromRole === 'soufiane' ? 'Soufiane' : 'Marwa';
    el.querySelector('.mp-invite-text').textContent =
      kind === 'couple'
        ? `${fromName} invites you to ${label.replace('_', ' ')} 💕`
        : `${fromName} wants to travel to ${label} together`;
    el.dataset.kind = kind;
    el.classList.remove('hidden');
  }

  respondInvite(accept) {
    const el = document.getElementById('mp-invite-banner');
    if (!el) return;
    const kind = el.dataset.kind;
    el.classList.add('hidden');
    if (kind === 'couple') this.send({ type: 'couple_respond', accept });
    else if (kind === 'travel') this.send({ type: 'travel_respond', accept });
  }

  openLobbyModal() {
    const modal = document.getElementById('mp-lobby-modal');
    if (modal) modal.classList.remove('hidden');
    this.updateLobbyUI();
  }

  closeLobbyModal() {
    const modal = document.getElementById('mp-lobby-modal');
    if (modal) modal.classList.add('hidden');
  }

  updatePartnerPill() {
    const pill = document.getElementById('mp-partner-pill');
    if (!pill) return;
    if (!this.active) {
      pill.classList.add('hidden');
      return;
    }
    pill.classList.remove('hidden');
    const pName = this.getPartnerRole() === 'soufiane' ? 'Soufiane' : 'Marwa';
    const dot = this.partnerOnline ? '🟢' : '🟡';
    const ping = this.latencyMs != null ? ` · ${this.latencyMs}ms` : '';
    const state = this.status === 'reconnecting' ? 'Reconnecting…' : (this.partnerOnline ? `${pName} online` : `Waiting for ${pName}`);
    pill.textContent = `${dot} ${state} · ${this.inviteCode}${ping}`;
  }

  updateLobbyUI() {
    const codeEl = document.getElementById('mp-invite-code-display');
    const slotS = document.getElementById('mp-slot-soufiane');
    const slotM = document.getElementById('mp-slot-marwa');
    const startBtn = document.getElementById('btn-mp-start');
    const statusEl = document.getElementById('mp-status-text');
    const recBtn = document.getElementById('btn-mp-reconnect');

    if (recBtn) recBtn.disabled = !this.hasSavedSession();
    if (codeEl) codeEl.textContent = this.inviteCode || '—';
    if (statusEl) {
      statusEl.textContent =
        this.status === 'connected' ? 'Connected to server' :
        this.status === 'connecting' ? 'Connecting…' :
        this.status === 'reconnecting' ? 'Reconnecting…' :
        'Not connected';
    }
    if (slotS) {
      const onlineS = this.role === 'soufiane' ? this.status === 'connected' : this.partnerOnline;
      slotS.textContent = `Soufiane · ${onlineS ? 'Connected 🟢' : 'Waiting…'}`;
    }
    if (slotM) {
      const onlineM = this.role === 'marwa' ? this.status === 'connected' : this.partnerOnline;
      slotM.textContent = `Marwa · ${onlineM ? 'Connected 🟢' : 'Waiting…'}`;
    }
    if (startBtn) {
      startBtn.disabled = !(this.snapshot && this.status === 'connected');
    }
  }
}
