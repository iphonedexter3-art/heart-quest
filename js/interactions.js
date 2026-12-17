export class InteractionManager {
  constructor(app) {
    this.app = app;
    this.busyTimer = 0;
  }

  update(dt) {
    if (this.busyTimer > 0) this.busyTimer = Math.max(0, this.busyTimer - dt);
  }

  faceEachOther(a, b) {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    if (Math.abs(dx) >= Math.abs(dy)) {
      a.dir = dx >= 0 ? 'e' : 'w';
      b.dir = dx >= 0 ? 'w' : 'e';
    } else {
      a.dir = dy >= 0 ? 's' : 'n';
      b.dir = dy >= 0 ? 'n' : 's';
    }
  }

  bringClose(a, b, gap = 11) {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const dist = Math.hypot(dx, dy);
    if (dist > 48) return false;
    if (dist > gap) {
      const mx = (a.x + b.x) / 2;
      const my = (a.y + b.y) / 2;
      if (Math.abs(dx) >= Math.abs(dy)) {
        const sign = dx >= 0 ? 1 : -1;
        a.x = mx - sign * (gap / 2);
        b.x = mx + sign * (gap / 2);
        a.y = my;
        b.y = my;
      } else {
        const sign = dy >= 0 ? 1 : -1;
        a.y = my - sign * (gap / 2);
        b.y = my + sign * (gap / 2);
        a.x = mx;
        b.x = mx;
      }
    }
    this.faceEachOther(a, b);
    return true;
  }

  triggerHug(active, companion) {
    if (this.busyTimer > 0) return;
    if (!this.bringClose(active, companion, 10)) {
      this.app.ui.toast('Move closer to ' + companion.name + ' for a hug! 🫂');
      return;
    }
    this.busyTimer = 1.4;
    active.animState = 'hug';
    companion.animState = 'hug';
    active.interactionState = 'hugging';
    companion.interactionState = 'hugging';
    active.lockTimer = 1.4;
    companion.lockTimer = 1.4;

    const cx = (active.x + companion.x) / 2 + 8;
    const cy = (active.y + companion.y) / 2;
    this.app.particles.spawnBurst(cx, cy, 'heart', 8);
    this.app.particles.spawnBurst(cx, cy - 4, 'gold', 6);
    this.app.audio.playHug();
    this.app.pet.reactHappy();
    this.app.stats.hugs++;
    this.completeSideMoment();
  }

  triggerKiss(active, companion) {
    if (this.busyTimer > 0) return;
    if (!this.bringClose(active, companion, 11)) {
      this.app.ui.toast('Move closer to ' + companion.name + ' for a kiss! 💋');
      return;
    }
    this.busyTimer = 1.3;
    active.animState = 'kiss';
    companion.animState = 'kiss';
    active.interactionState = 'kissing';
    companion.interactionState = 'kissing';
    active.lockTimer = 1.3;
    companion.lockTimer = 1.3;

    const cx = (active.x + companion.x) / 2 + 8;
    const cy = (active.y + companion.y) / 2;
    this.app.particles.spawnBurst(cx, cy, 'kiss', 10);
    this.app.particles.spawnBurst(cx, cy - 2, 'gold', 5);
    this.app.audio.playKiss();
    this.app.pet.reactHappy();
    this.app.stats.kisses++;
    this.completeSideMoment();
  }

  triggerBlowKiss(active, companion) {
    if (this.busyTimer > 0) return;
    this.busyTimer = 0.85;
    this.faceEachOther(active, companion);
    active.animState = 'blowkiss';
    active.interactionState = 'blowing_kiss';
    active.lockTimer = 0.7;
    this.app.audio.playBlowKiss();
    this.app.particles.spawnProjectileHeart(active.x + 8, active.y + 4, companion, (tx, ty) => {
      this.app.particles.spawnBurst(tx, ty, 'heart', 7);
      this.app.particles.spawnEmote(companion, 'love');
    });
    this.app.stats.blowKisses++;
    this.app.saveCurrentGame();
  }

  triggerDance(active, companion) {
    if (this.busyTimer > 0) return;
    this.busyTimer = 1.8;
    active.animState = 'dance';
    companion.animState = 'dance';
    active.interactionState = 'dancing';
    companion.interactionState = 'dancing';
    active.lockTimer = 1.8;
    companion.lockTimer = 1.8;
    this.app.particles.spawnBurst(active.x + 8, active.y, 'note', 5);
    this.app.particles.spawnBurst(companion.x + 8, companion.y, 'note', 5);
    this.app.audio.playDance();
    this.app.pet.reactHappy();
    this.app.stats.dances++;
    this.app.saveCurrentGame();
  }

  triggerHoldHands(active, companion) {
    if (this.busyTimer > 0) return;
    if (!this.bringClose(active, companion, 13)) {
      this.app.ui.toast('Stand closer to hold hands! 🤝');
      return;
    }
    this.busyTimer = 1.6;
    active.animState = 'holdhands';
    companion.animState = 'holdhands';
    active.interactionState = 'holding_hands';
    companion.interactionState = 'holding_hands';
    active.lockTimer = 1.6;
    companion.lockTimer = 1.6;
    this.app.particles.spawnEmote(active, 'love');
    this.app.particles.spawnEmote(companion, 'love');
    this.app.audio.playHug();
    this.completeSideMoment();
  }

  triggerSitTogether(active, companion) {
    if (this.app.inHome) {
      this.busyTimer = 2.0;
      active.x = 10 * 16;
      active.y = 6 * 16;
      companion.x = 11 * 16;
      companion.y = 6 * 16;
      active.animState = 'sit';
      companion.animState = 'sit';
      active.lockTimer = 2.0;
      companion.lockTimer = 2.0;
      this.app.particles.spawnBurst(11 * 16, 5 * 16, 'heart', 6);
      this.app.audio.playHeart('normal');
      this.app.dialogue.start([
        { speaker: 'Marwa', expr: 'happy', text: 'Our little cottage feels so peaceful. I love how we’re decorating it together.' },
        { speaker: 'Soufiane', expr: 'blush', text: 'Best home on the island, hands down.' }
      ]);
      return;
    }
    const bench = this.app.world.isNearBench(active.x, active.y);
    if (!bench) {
      this.app.ui.toast('Find a wooden bench or dock to sit together! 🪑');
      return;
    }
    this.busyTimer = 2.0;
    active.x = bench.x;
    active.y = bench.y - 2;
    companion.x = bench.x + 12;
    companion.y = bench.y - 2;
    active.dir = 's';
    companion.dir = 's';
    active.animState = 'sit';
    companion.animState = 'sit';
    active.lockTimer = 2.0;
    companion.lockTimer = 2.0;
    this.app.particles.spawnBurst(bench.x + 12, bench.y - 6, 'heart', 5);
    this.app.audio.playHeart('normal');
    const done = this.app.quests.updateProgress('sq_dock', 1);
    if (done) this.app.ui.toast(`Side Quest Complete: ${done.title}! 🎉`);
    if (this.app.world.currentStage === 3) {
      this.app.dialogue.start([
        { speaker: 'Marwa', expr: 'blush', text: 'Look at the lanterns reflecting on the water... It feels like time slowed down.' },
        { speaker: 'Soufiane', expr: 'happy', text: 'Honestly, sitting here with you beats any map fragment.' }
      ]);
    }
    this.app.saveCurrentGame();
  }

  triggerGiveFlower(active, companion) {
    const hasFlower = this.app.inventory.has('forest_flower') || this.app.inventory.has('wish_flower');
    if (!hasFlower) {
      this.app.ui.toast('You need a flower in your inventory first! 🌷');
      return;
    }
    if (!this.bringClose(active, companion, 14)) {
      this.app.ui.toast('Move closer to ' + companion.name + ' to give a flower! 🌸');
      return;
    }
    this.busyTimer = 1.2;
    active.animState = 'giveflower';
    active.lockTimer = 1.0;
    this.app.particles.spawnEmote(companion, 'flower');
    this.app.particles.spawnBurst(companion.x + 8, companion.y, 'heart', 6);
    this.app.audio.playHeart('golden');
    const done = this.app.quests.updateProgress('sq_flower_marwa', 1);
    if (done) {
      this.app.unlockOutfit('spring_garden');
      this.app.ui.toast(`Side Quest Complete: ${done.title}! 🎉`);
    } else {
      this.app.ui.toast(`${active.name} shared a glowing flower with ${companion.name}! 🌸`);
    }
    this.app.saveCurrentGame();
  }

  triggerWave(active, companion) {
    this.faceEachOther(active, companion);
    active.animState = 'wave';
    companion.animState = 'wave';
    active.lockTimer = 0.9;
    companion.lockTimer = 0.9;
    this.app.audio.playClick();
    this.app.particles.spawnEmote(active, 'sparkle');
  }

  triggerReadLetter() {
    this.app.dialogue.start([
      { speaker: 'Old Keeper', expr: 'neutral', text: '“To whoever finds this... There is a place where forgotten wishes still shine.”' },
      { speaker: 'Old Keeper', expr: 'neutral', text: '“If you find it, bring someone who makes ordinary days feel special. The island will know what to do.”' }
    ], () => {
      const done = this.app.quests.updateProgress('sq_letter', 1);
      if (done) this.app.ui.toast(`Side Quest Complete: ${done.title}! 🎉`);
      this.app.saveCurrentGame();
    });
  }

  triggerEmote(active, emoteType) {
    this.app.particles.spawnEmote(active, emoteType);
    this.app.audio.playClick();
  }

  triggerForeheadKiss(active, companion) {
    if (!this.bringClose(active, companion, 12)) {
      this.app.ui.toast('Move closer to ' + companion.name + ' first! 💕');
      return;
    }
    this.busyTimer = 1.2;
    this.faceEachOther(active, companion);
    active.animState = 'kiss';
    companion.animState = 'blush';
    active.lockTimer = 1.1;
    companion.lockTimer = 1.1;
    this.app.audio.playKiss();
    this.app.particles.spawnEmote(companion, 'love');
    this.app.particles.spawnBurst(companion.x + 8, companion.y, 'heart', 8);
    this.app.ui.toast(`${active.name} gave ${companion.name} a gentle forehead kiss ❤️`);
  }

  triggerComfort(active, companion) {
    if (!this.bringClose(active, companion, 13)) {
      this.app.ui.toast('Move closer to ' + companion.name + ' first! 🫂');
      return;
    }
    this.busyTimer = 1.3;
    this.faceEachOther(active, companion);
    active.animState = 'hug';
    companion.animState = 'hug';
    active.lockTimer = 1.2;
    companion.lockTimer = 1.2;
    this.app.audio.playHug();
    this.app.particles.spawnEmote(companion, 'sparkle');
    this.app.ui.toast(`${active.name} comforted ${companion.name} warmly ✨`);
  }

  completeSideMoment() {
    const done = this.app.quests.updateProgress('sq_moment', 1);
    if (done) this.app.ui.toast(`Side Quest Complete: ${done.title}! 🎉`);
    this.app.saveCurrentGame();
  }

  triggerWorldInteract(active, companion) {
    if (this.app.inHome) {
      const cmap = this.app.world.maps[this.app.world.currentMap];
      const ax = active.x + 8;
      const ay = active.y + 8;
      if (cmap && cmap.doors) {
        for (const d of cmap.doors) {
          if (Math.hypot(ax - (d.x + d.w / 2), ay - (d.y + d.h / 2)) < 28) {
            this.app.enterHome(d.target, true);
            return;
          }
        }
      }
      if (this.app.homeState && this.app.homeState.sleepPhase === 'sleeping') {
        this.app.homeSystems.wakeUp();
        return;
      }
      if (this.app.homeState && this.app.homeState.fridgeOpen) {
        this.app.homeSystems.closeFridge();
        return;
      }
      if (cmap && cmap.interactives) {
        for (const it of cmap.interactives) {
          if (Math.hypot(ax - (it.x + it.w / 2), ay - (it.y + it.h / 2)) < 36) {
            const hs = this.app.homeSystems;
            if (it.id === 'cottage_fireplace') {
              this.app.particles.spawnBurst(it.x + 28, it.y + 12, 'heart', 5);
              hs.relaxOnSofa('fire');
              return;
            }
            if (it.id === 'cottage_bed') { hs.startSleep(); return; }
            if (it.id === 'cottage_fridge') { hs.openFridge(); return; }
            if (it.id === 'cottage_dining') { hs.startSharedDining(); return; }
            if (it.id === 'cottage_sofa') { hs.relaxOnSofa(); return; }
            if (it.id === 'cottage_shower') { hs.startSharedShower(); return; }
            if (it.id === 'cottage_wardrobe') { hs.openWardrobe(); return; }
            if (it.id === 'cottage_mirror') { hs.lookInMirror(); return; }
            if (it.id === 'cottage_bookshelf') { hs.readBookshelf(); return; }
            if (it.id === 'cottage_musicbox') { hs.cycleMusic(); return; }
            if (it.id === 'cottage_kitchen') { hs.brewKettleTea(); this.app.ui.openCookingModal(); return; }
            if (it.id === 'cottage_bath') {
              this.app.audio.playHeart();
              this.app.particles.spawnBurst(ax, ay - 6, 'sparkle', 6);
              this.app.ui.toast('Refreshed in the spa bath! ✨');
              return;
            }
            if (it.id === 'cottage_garden') {
              this.app.ui.openGardenModal();
              return;
            }
          }
        }
      }
      if (this.app.homeArea === 'cottage_exterior' && ay > 17 * 16) {
        this.app.leaveHome();
        return;
      }
      this.app.ui.openMemoriesAlbum();
      return;
    }

    const world = this.app.world;
    const ax = active.x + 8;
    const ay = active.y + 8;

    for (const obj of world.objects) {
      const ox = obj.x + obj.w / 2;
      const oy = obj.y + obj.h / 2;
      const maxDist = (obj.type === 'pond_spot' || obj.type === 'wooden_bridge' || obj.type === 'picnic_blanket' || obj.type === 'rowboat_cove') ? 42 : 30;
      if (Math.hypot(ax - ox, ay - oy) > maxDist) continue;

      if (obj.type === 'sign') {
        this.app.audio.playClick();
        this.app.dialogue.start([
          { speaker: 'Narrator', expr: 'neutral', text: obj.text },
          { speaker: 'Marwa', expr: 'happy', text: '“When two hearts walk together...” Let’s keep exploring the meadow!' }
        ]);
        return;
      }

      if (obj.type === 'creature') { this.handleStage1Creature(ox, oy); return; }

      if (obj.type === 'flower_archway') {
        this.app.audio.playHeart('normal');
        this.app.particles.spawnBurst(ox, oy, 'heart', 6);
        this.app.dialogue.start([
          { speaker: 'Marwa', expr: 'blush', text: 'Look at all the roses climbing this archway—it feels like the entrance to a secret garden.' },
          { speaker: 'Soufiane', expr: 'happy', text: 'Definitely taking our picture here later!' }
        ]);
        return;
      }

      if (obj.type === 'picnic_blanket') {
        this.triggerSitTogether(active, companion);
        this.app.dialogue.start([
          { speaker: 'Soufiane', expr: 'happy', text: 'A gingham picnic blanket in the quiet meadow... want to rest here for a minute?' },
          { speaker: 'Marwa', expr: 'blush', text: 'Yes! Right next to the wildflowers and the warm lantern.' }
        ]);
        return;
      }

      if (obj.type === 'rowboat_cove') {
        this.app.audio.playClick();
        this.app.dialogue.start([
          { speaker: 'Soufiane', expr: 'neutral', text: 'A sturdy little rowboat tucked into the sandy cove. The sea feels calm today.' },
          { speaker: 'Marwa', expr: 'happy', text: 'Maybe we’ll get to sail together when we reach the Moonlit Lake!' }
        ]);
        return;
      }

      if (obj.type === 'pond_spot') {
        this.app.audio.playClick();
        this.app.particles.spawnBurst(ox, oy, 'gold', 6);
        this.app.dialogue.start([
          { speaker: 'Marwa', expr: 'happy', text: 'Look at the lily pads floating beneath the fireflies... the water is so clear.' },
          { speaker: 'Soufiane', expr: 'blush', text: 'Not as pretty as the reflection right next to me.' }
        ]);
        return;
      }

      if (obj.type === 'wooden_bridge') {
        this.app.audio.playClick();
        this.app.dialogue.start([
          { speaker: 'Soufiane', expr: 'happy', text: 'You can hear the stream flowing right beneath the wooden planks.' },
          { speaker: 'Marwa', expr: 'happy', text: 'Keep heading east—there’s a stone bridge leading deeper into the island!' }
        ]);
        return;
      }

      if (obj.type === 'lantern_post') {
        this.app.audio.playClick();
        this.app.particles.spawnBurst(ox, oy - 6, 'gold', 5);
        this.app.ui.toast('The warm lantern hums softly in the breeze. 🏮');
        return;
      }
      if (obj.type === 'stone') { this.handleStage2Stone(obj, ox, oy); return; }

      if (obj.type === 'special_flower') {
        if (world.stageFlags.flowerPicked) return;
        world.stageFlags.flowerPicked = true;
        this.app.inventory.add('forest_flower', 1);
        this.app.audio.playHeart('golden');
        this.app.particles.spawnBurst(ox, oy, 'heart', 8);
        this.app.dialogue.start([
          { speaker: 'Soufiane', expr: 'blush', text: 'Hey Marwa, look at this glowing blossom. Here—it matches your ribbon.' },
          { speaker: 'Marwa', expr: 'happy', text: 'Aww, thank you Soufiane! I’m keeping this in our bag forever.' }
        ], () => this.checkStage2Progress());
        return;
      }

      if (obj.type === 'lantern') { this.handleStage3Lantern(obj, ox, oy); return; }
      if (obj.type === 'boat' || obj.type === 'boat_east') { this.handleStage3Boat(obj, active, companion); return; }

      if (obj.type === 'map_frag') {
        if (world.stageFlags.mapFrag2) return;
        world.stageFlags.mapFrag2 = true;
        world.stageFlags.exitOpen = true;
        this.app.inventory.add('map_frag_2', 1);
        this.app.audio.playQuestComplete();
        this.app.particles.spawnBurst(ox, oy, 'gold', 12);
        this.app.dialogue.start([
          { speaker: 'Soufiane', expr: 'happy', text: 'Map Fragment II! Look—the path to the Garden of Wishes just lit up!' }
        ], () => this.app.completeCurrentStage(3));
        return;
      }

      if (obj.type === 'fountain') { this.handleStage4Fountain(ox, oy); return; }
      if (obj.type === 'statue') { this.handleStage4Statue(obj, ox, oy); return; }
      if (obj.type === 'pedestal') { this.handleStage5Pedestal(obj, ox, oy); return; }

      if (obj.type === 'guardian') {
        this.app.dialogue.start([
          { speaker: 'Guardian', expr: 'neutral', text: '“The Heartlight remembers the little things—shared journeys, kindness, and memories made together.”' },
          { speaker: 'Guardian', expr: 'happy', text: 'Place all four memories on the pedestals, then touch the Heartlight crystal together.' }
        ]);
        return;
      }

      if (obj.type === 'heartlight') { this.handleStage5Heartlight(ox, oy); return; }

      if (obj.type === 'portal') {
        if (!world.stageFlags.exitOpen) {
          this.app.ui.toast('The glowing path isn’t open yet—check your quest objective!');
          return;
        }
        this.app.transitionToStage(obj.targetStage);
        return;
      }

      if (obj.type === 'seashell') {
        if (world.stageFlags[obj.id]) return;
        world.stageFlags[obj.id] = true;
        this.app.inventory.add('seashell_item', 1);
        this.app.audio.playHeart('normal');
        this.app.particles.spawnBurst(ox, oy, 'gold', 6);
        this.app.ui.toast('Found a Sunset Seashell! 🐚');
        this.app.saveCurrentGame();
        return;
      }

      if (obj.type === 'crystal_node') {
        if (world.stageFlags[obj.id]) return;
        world.stageFlags[obj.id] = true;
        this.app.inventory.add('crystal_shard', 1);
        this.app.audio.playHeart('magical');
        this.app.particles.spawnBurst(ox, oy, 'gold', 8);
        this.app.ui.toast('Collected a Prism Crystal! 💎');
        this.app.saveCurrentGame();
        return;
      }

      if (obj.type === 'star_fragment') {
        if (world.stageFlags[obj.id]) return;
        world.stageFlags[obj.id] = true;
        this.app.inventory.add('star_frag', 1);
        this.app.audio.playHeart('golden');
        this.app.particles.spawnBurst(ox, oy, 'gold', 8);
        this.app.ui.toast('Collected a Starlight Fragment! ⭐');
        this.app.saveCurrentGame();
        return;
      }

      if (obj.type === 'floating_flower') {
        if (world.stageFlags[obj.id]) return;
        world.stageFlags[obj.id] = true;
        this.app.inventory.add('sky_blossom', 1);
        this.app.audio.playHeart('golden');
        this.app.particles.spawnBurst(ox, oy, 'heart', 8);
        this.app.achievements.evaluate();
        this.app.ui.toast('Picked a Sky Blossom! 🌼');
        this.app.saveCurrentGame();
        return;
      }

      if (obj.type === 'crystal_mirror') {
        world.stageFlags[obj.id] = !world.stageFlags[obj.id];
        this.app.audio.playClick();
        this.app.particles.spawnBurst(ox, oy, 'gold', 6);
        const aligned = ['mirror_1', 'mirror_2', 'mirror_3'].filter((k) => world.stageFlags[k]).length;
        this.app.ui.toast(`Crystal Mirror aligned (${aligned}/3) 💎`);
        if (aligned === 3) this.app.solveRegionMystery('crystal_caverns');
        this.app.saveCurrentGame();
        return;
      }

      if (obj.type === 'wind_chime') {
        world.stageFlags[obj.id] = true;
        this.app.audio.playMemoryUnlock();
        this.app.particles.spawnBurst(ox, oy, 'heart', 6);
        const rung = ['chime_1', 'chime_2', 'chime_3'].filter((k) => world.stageFlags[k]).length;
        this.app.ui.toast(`Wind Chime rings softly (${rung}/3) 🎐`);
        if (rung === 3) this.app.solveRegionMystery('floating_gardens');
        this.app.saveCurrentGame();
        return;
      }

      if (obj.type === 'snowman') {
        this.app.ui.openSnowmanModal();
        return;
      }

      if (obj.type === 'telescope' || obj.type === 'observatory') {
        if (this.app.observatory) this.app.observatory.openExperience();
        else this.app.ui.openConstellationModal();
        return;
      }

      if (obj.type === 'fishing_spot') {
        this.app.minigames.open('fishing');
        return;
      }

      if (obj.type === 'fast_travel_stone') {
        this.app.ui.openWorldMap();
        return;
      }

      if (obj.type === 'beach_mat') {
        this.triggerSitTogether(active, companion);
        if (world.currentRegion === 'sunset_coast') {
          this.app.dialogue.start([
            { speaker: 'Marwa', expr: 'blush', text: 'Look at how gold the waves get right before sunset...' },
            { speaker: 'Soufiane', expr: 'happy', text: 'I could stay right here on this beach with you all evening.' }
          ]);
        } else if (world.currentRegion === 'starfall_highlands') {
          this.app.dialogue.start([
            { speaker: 'Soufiane', expr: 'happy', text: 'Five stars moving slowly across the sky... ready to check the observatory?' },
            { speaker: 'Marwa', expr: 'blush', text: 'Right after one more minute stargazing together.' }
          ]);
        }
        return;
      }

      if (obj.type === 'secret_chest') {
        if (world.stageFlags[obj.id]) {
          this.app.ui.toast('Already opened! ✨');
          return;
        }
        world.stageFlags[obj.id] = true;
        this.app.discoveredSecrets.add(obj.id);
        this.app.solveRegionMystery(obj.region);
        this.app.saveCurrentGame();
        return;
      }
    }
  }

  handleStage1Creature(ox, oy) {
    const s1Hearts = this.app.collectibles.items.filter((i) => i.stage === 1 && i.collected).length;
    if (s1Hearts < 3) {
      this.app.dialogue.start([
        { speaker: 'Creature', expr: 'neutral', text: `Chirp! Find all 3 glowing meadow hearts first (${s1Hearts}/3), then come back to me!` }
      ]);
      return;
    }
    if (this.app.world.stageFlags.exitOpen) {
      this.app.ui.toast('Head east into the glowing stone path! ✨');
      return;
    }
    this.app.world.stageFlags.exitOpen = true;
    this.app.inventory.add('map_frag_1', 1);
    this.app.particles.spawnBurst(ox, oy, 'gold', 12);
    this.app.dialogue.start([
      { speaker: 'Creature', expr: 'happy', text: 'Chirp-chirp! You two carry such warm hearts. Please take this Map Fragment—and our little cottage is now yours too!' },
      { speaker: 'Marwa', expr: 'surprised', text: 'Look east—the old stone pathway is glowing!' }
    ], () => this.app.completeCurrentStage(1));
  }

  handleStage2Stone(obj, ox, oy) {
    const flags = this.app.world.stageFlags;
    if (flags[obj.id]) {
      this.app.ui.toast('This ancient stone is already humming with light.');
      return;
    }
    if (obj.order === 2 && !flags.stone_west) {
      this.app.ui.toast('The stone stays silent... Maybe awaken the western stone first!');
      return;
    }
    flags[obj.id] = true;
    this.app.audio.playHeart('magical');
    this.app.particles.spawnBurst(ox, oy, 'gold', 10);
    this.app.ui.toast(obj.order === 1 ? 'West Forest Stone awakened! ✨' : 'East Forest Stone awakened! ✨');
    this.checkStage2Progress();
  }

  checkStage2Progress() {
    const flags = this.app.world.stageFlags;
    const fireflies = this.app.collectibles.items.filter((i) => i.stage === 2 && i.itemType === 'firefly' && i.collected).length;
    const count = fireflies + (flags.stone_west ? 1 : 0) + (flags.stone_east ? 1 : 0) + (flags.flowerPicked ? 1 : 0);
    this.app.quests.updateProgress('mq_s2', Math.min(4, count));
    if (fireflies >= 3 && flags.stone_west && flags.stone_east && flags.flowerPicked && !flags.exitOpen) {
      flags.exitOpen = true;
      this.app.completeCurrentStage(2);
      this.app.ui.toast('The secret forest passage to the east is open! 🌙');
    }
    this.app.ui.refreshHUD();
    this.app.saveCurrentGame();
  }

  handleStage3Lantern(obj, ox, oy) {
    const flags = this.app.world.stageFlags;
    if (flags[obj.id]) return;
    if (!this.app.inventory.has('lantern_frag')) {
      this.app.ui.toast('You need a Lantern Fragment to light this lantern! 🏮');
      return;
    }
    this.app.inventory.remove('lantern_frag', 1);
    flags[obj.id] = true;
    this.app.audio.playHeart('golden');
    this.app.particles.spawnBurst(ox, oy, 'gold', 8);
    this.app.ui.toast('Lantern lit! Its warm wish floats over the water. 🏮');
    this.app.saveCurrentGame();
  }

  handleStage3Boat(obj, active, companion) {
    const flags = this.app.world.stageFlags;
    if (!flags.boatRepaired) {
      const frags = this.app.collectibles.items.filter((i) => i.stage === 3 && i.itemType === 'lantern_frag' && i.collected).length;
      if (frags < 3) {
        this.app.dialogue.start([
          { speaker: 'Soufiane', expr: 'neutral', text: `The little boat needs 3 lantern sparks to sail (${frags}/3 collected).` }
        ]);
        return;
      }
      flags.boatRepaired = true;
      this.app.audio.playQuestComplete();
      this.app.ui.toast('Wooden boat repaired! Interact again to cross the lake! ⛵');
      this.app.saveCurrentGame();
      return;
    }
    if (this.app.world.isStage3HQActive() && this.app.world.stage3HQ.isBoatJourneyActive()) {
      return;
    }
    if (this.app.world.isStage3HQActive()) {
      const dir = obj.type === 'boat' ? 'east' : 'west';
      this.app.audio.playHeart('magical');
      this.app.ui.toast(dir === 'east' ? 'All aboard—crossing the Moonlit Lake together! ⛵' : 'Sailing back to the West Dock together! 🌙');
      this.app.world.stage3HQ.startBoatJourney(dir, this.app);
      return;
    }
    this.app.audio.playDoor();
    if (obj.type === 'boat') {
      active.x = 26 * 16; active.y = 14 * 16;
      companion.x = 27 * 16; companion.y = 14 * 16;
      this.app.ui.toast('Crossed to the East Moonlit Shore! 🌙');
    } else {
      active.x = 14 * 16; active.y = 14 * 16;
      companion.x = 13 * 16; companion.y = 14 * 16;
      this.app.ui.toast('Sailed back to the West Dock.');
    }
  }

  handleStage4Fountain(ox, oy) {
    const flags = this.app.world.stageFlags;
    if (flags.fountainRestored) {
      this.app.ui.toast('The fountain shimmers with clear wishing water. 💧');
      return;
    }
    if (this.app.world.isStage4HQActive()) {
      const s4 = this.app.world.stage4HQ;
      if (s4.fountainState !== 'EMPTY') return;
      s4.startFountainRestoration();
      this.app.audio.playQuestComplete();
      this.app.particles.spawnBurst(ox, oy, 'gold', 14);
      this.app.dialogue.start([
        { speaker: 'Soufiane', expr: 'surprised', text: 'Wait—listen! The stone is waking up!' },
        { speaker: 'Marwa', expr: 'happy', text: 'The wishing water is flowing back in... look how pretty it is!' }
      ]);
      this.app.ui.toast('Restoring the Wishing Fountain... 💧');
      return;
    }
    flags.fountainRestored = true;
    this.app.audio.playQuestComplete();
    this.app.particles.spawnBurst(ox, oy, 'gold', 12);
    this.app.dialogue.start([
      { speaker: 'Marwa', expr: 'happy', text: 'The fountain is flowing again! Now let’s awaken all 4 flower statues with our Wish Flowers.' }
    ]);
    this.checkStage4Progress();
  }

  handleStage4Statue(obj, ox, oy) {
    const flags = this.app.world.stageFlags;
    if (flags[obj.id]) return;
    if (!this.app.inventory.has('wish_flower')) {
      this.app.ui.toast('Find a Wish Flower in the garden corners first! 🌷');
      return;
    }
    this.app.inventory.remove('wish_flower', 1);
    flags[obj.id] = true;
    this.app.audio.playHeart('magical');
    this.app.particles.spawnBurst(ox, oy, 'heart', 8);
    this.checkStage4Progress();
  }

  checkStage4Progress() {
    const flags = this.app.world.stageFlags;
    const statues = ['statue_1', 'statue_2', 'statue_3', 'statue_4'].filter((id) => flags[id]).length;
    this.app.quests.updateProgress('mq_s4', (flags.fountainRestored ? 1 : 0) + statues);
    if (flags.fountainRestored && statues === 4 && !flags.exitOpen) {
      flags.exitOpen = true;
      this.app.completeCurrentStage(4);
      this.app.ui.toast('The Flower Arch to the Heartlight Shrine is open! 🌷');
    }
    this.app.ui.refreshHUD();
    this.app.saveCurrentGame();
  }

  handleStage5Pedestal(obj, ox, oy) {
    const flags = this.app.world.stageFlags;
    if (flags[obj.id]) return;
    flags[obj.id] = true;
    this.app.audio.playHeart('magical');
    this.app.particles.spawnBurst(ox, oy, 'gold', 10);
    const placed = ['ped_1', 'ped_2', 'ped_3', 'ped_4'].filter((id) => flags[id]).length;
    this.app.quests.updateProgress('mq_s5', placed);
    this.app.ui.toast(`Placed ${obj.label} (${placed}/4) ✨`);
    this.app.ui.refreshHUD();
    this.app.saveCurrentGame();
  }

  handleStage5Heartlight(ox, oy) {
    const flags = this.app.world.stageFlags;
    const placed = ['ped_1', 'ped_2', 'ped_3', 'ped_4'].filter((id) => flags[id]).length;
    if (placed < 4) {
      this.app.ui.toast(`Place all 4 memories on the pedestals first (${placed}/4)!`);
      return;
    }
    if (this.app.world.magicUnlocked) return;
    this.app.world.magicUnlocked = true;
    flags.heartlightRestored = true;
    this.app.audio.playMemoryUnlock();
    this.app.particles.spawnBurst(ox, oy, 'gold', 24);
    this.app.particles.spawnBurst(ox, oy, 'heart', 20);
    this.app.completeCurrentStage(5);

    this.app.dialogue.start([
      { speaker: 'Guardian', expr: 'happy', text: '“Perhaps the magic was never lost. Perhaps it was simply waiting for the right people to find it.”' },
      { speaker: 'Guardian', expr: 'neutral', text: '“Some places are not simply built. They are waiting to become home.”' },
      { speaker: 'Marwa', expr: 'blush', text: 'Look at the Heartlight, Soufiane... the whole island is blooming again.' },
      { speaker: 'Soufiane', expr: 'happy', text: 'And waiting just below the meadow... Our Little Home.' },
      { speaker: 'Narrator', expr: 'happy', text: 'OUR LITTLE HOME — A new adventure begins.' }
    ], () => this.app.triggerChapter1Ending());
  }
}
