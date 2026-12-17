export class MobileControls {
  constructor(handlers) {
    this.handlers = handlers;
    this.zone = document.getElementById('joystick-zone');
    this.base = document.getElementById('joystick-base');
    this.knob = document.getElementById('joystick-knob');
    this.root = document.getElementById('mobile-controls');

    this.joyPointerId = null;
    this.joyVec = { x: 0, y: 0 };
    this.deadZone = 0.16;

    this.bindJoystick();
    this.bindActionButtons();
  }

  bindJoystick() {
    const updateKnob = (clientX, clientY) => {
      const rect = this.base.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const maxR = rect.width * 0.42;
      let dx = clientX - cx;
      let dy = clientY - cy;
      const dist = Math.hypot(dx, dy);
      if (dist > maxR) {
        dx = (dx / dist) * maxR;
        dy = (dy / dist) * maxR;
      }
      this.knob.style.transform = `translate(${dx}px, ${dy}px)`;

      const norm = Math.min(1, dist / maxR);
      if (norm < this.deadZone) {
        this.joyVec.x = 0;
        this.joyVec.y = 0;
      } else {
        this.joyVec.x = (dx / maxR);
        this.joyVec.y = (dy / maxR);
      }
    };

    const resetJoy = () => {
      this.joyPointerId = null;
      this.joyVec.x = 0;
      this.joyVec.y = 0;
      this.knob.style.transform = 'translate(0px, 0px)';
    };

    this.zone.addEventListener('pointerdown', (e) => {
      if (this.joyPointerId !== null) return;
      e.preventDefault();
      this.handlers.onAnyGesture?.();
      this.joyPointerId = e.pointerId;
      this.zone.setPointerCapture?.(e.pointerId);
      updateKnob(e.clientX, e.clientY);
    }, { passive: false });

    this.zone.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.joyPointerId) return;
      e.preventDefault();
      updateKnob(e.clientX, e.clientY);
    }, { passive: false });

    this.zone.addEventListener('pointerup', (e) => {
      if (e.pointerId === this.joyPointerId) resetJoy();
    });
    this.zone.addEventListener('pointercancel', (e) => {
      if (e.pointerId === this.joyPointerId) resetJoy();
    });
  }

  bindActionButtons() {
    const map = [
      ['btn-act-interact', 'onInteract'],
      ['btn-act-hug', 'onHug'],
      ['btn-act-kiss', 'onKiss'],
      ['btn-act-blowkiss', 'onBlowKiss'],
      ['btn-act-dance', 'onDance'],
      ['btn-act-switch', 'onSwitch']
    ];

    for (const [id, fn] of map) {
      const btn = document.getElementById(id);
      if (!btn) continue;
      let activePtr = null;
      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (activePtr !== null) return;
        activePtr = e.pointerId;
        btn.classList.add('pressed');
        this.handlers.onAnyGesture?.();
        this.handlers[fn]?.();
      }, { passive: false });

      const release = (e) => {
        if (e.pointerId === activePtr) {
          activePtr = null;
          btn.classList.remove('pressed');
        }
      };
      btn.addEventListener('pointerup', release);
      btn.addEventListener('pointercancel', release);
      btn.addEventListener('pointerleave', release);
    }
  }

  applySettings(settings) {
    document.documentElement.style.setProperty('--joy-size', `${settings.joySize}px`);
    document.documentElement.style.setProperty('--act-size', `${settings.btnSize}px`);
    document.documentElement.style.setProperty('--ctrl-opacity', `${settings.ctrlOpacity}`);
    this.root.classList.toggle('joy-right', settings.joySide === 'right');
  }

  getVector() {
    return this.joyVec;
  }
}
