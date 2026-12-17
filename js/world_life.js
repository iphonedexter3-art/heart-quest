export const TIME_PERIODS = ['Morning', 'Afternoon', 'Sunset', 'Night'];
export const WEATHERS = ['Sunny', 'Cloudy', 'Rain', 'Starlight'];

export class LivingWorld {
  constructor() {
    this.timeOfDayIndex = 0; // 0: Morning, 1: Afternoon, 2: Sunset, 3: Night
    this.cycleTimer = 0;
    this.cycleDuration = 55; // seconds per period
    this.weather = 'Sunny';
    this.raindrops = Array.from({ length: 45 }, () => ({
      x: Math.random() * 384,
      y: Math.random() * 216,
      spd: 140 + Math.random() * 60
    }));
    this.momentTimer = 18;
    this.overrideTime = null;
    this.overrideWeather = null;
  }

  getPeriod() {
    return this.overrideTime || TIME_PERIODS[this.timeOfDayIndex];
  }

  getWeather() {
    return this.overrideWeather || this.weather;
  }

  update(dt, app) {
    this.cycleTimer += dt;
    if (this.cycleTimer >= this.cycleDuration) {
      this.cycleTimer = 0;
      this.timeOfDayIndex = (this.timeOfDayIndex + 1) % TIME_PERIODS.length;
    }

    if (this.getWeather() === 'Rain') {
      for (const r of this.raindrops) {
        r.x -= 28 * dt;
        r.y += r.spd * dt;
        if (r.y > 216) {
          r.y = -4;
          r.x = Math.random() * 400;
        }
        if (r.x < 0) r.x += 384;
      }
    }

    this.momentTimer -= dt;
    if (this.momentTimer <= 0 && app.canAct()) {
      this.momentTimer = 22 + Math.random() * 14;
      const moments = [
        () => app.particles.spawnEmote(app.marwa, 'flower'),
        () => app.particles.spawnEmote(app.soufiane, 'sparkle'),
        () => app.pet.reactCurious(),
        () => app.particles.spawnEmote(app.getCompanion(), 'love')
      ];
      moments[Math.floor(Math.random() * moments.length)]();
    }
  }

  drawAtmosphere(ctx, gfxQuality = 'high') {
    if (gfxQuality === 'low') return;
    const period = this.getPeriod();
    const weather = this.getWeather();

    if (period === 'Sunset') {
      ctx.fillStyle = 'rgba(255, 130, 110, 0.14)';
      ctx.fillRect(0, 0, 384, 216);
    } else if (period === 'Night' || weather === 'Starlight') {
      ctx.fillStyle = 'rgba(18, 24, 62, 0.28)';
      ctx.fillRect(0, 0, 384, 216);
    } else if (weather === 'Cloudy') {
      ctx.fillStyle = 'rgba(140, 150, 175, 0.14)';
      ctx.fillRect(0, 0, 384, 216);
    }

    if (weather === 'Rain') {
      ctx.fillStyle = 'rgba(70, 95, 135, 0.18)';
      ctx.fillRect(0, 0, 384, 216);
      ctx.fillStyle = 'rgba(180, 220, 255, 0.65)';
      for (const r of this.raindrops) {
        ctx.fillRect(Math.round(r.x), Math.round(r.y), 1, 4);
      }
    }
  }
}
