export class KeyboardControls {
  constructor(handlers) {
    this.keys = new Set();
    this.handlers = handlers;
    this.onKeyDown = this.onKeyDown.bind(this);
    this.onKeyUp = this.onKeyUp.bind(this);
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
  }

  onKeyDown(e) {
    const code = e.code;
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'Tab'].includes(code)) {
      e.preventDefault();
    }
    this.keys.add(code);

    if (e.repeat) return;
    if (code === 'KeyE' || code === 'Space') this.handlers.onInteract?.();
    else if (code === 'KeyF') this.handlers.onHug?.();
    else if (code === 'KeyG') this.handlers.onKiss?.();
    else if (code === 'KeyH') this.handlers.onBlowKiss?.();
    else if (code === 'KeyJ') this.handlers.onDance?.();
    else if (code === 'Tab') this.handlers.onSwitch?.();
    else if (code === 'Escape') this.handlers.onPause?.();
    else if (code === 'KeyR') this.handlers.onResetPos?.();
  }

  onKeyUp(e) {
    this.keys.delete(e.code);
  }

  getVector() {
    let x = 0;
    let y = 0;
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) x -= 1;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) x += 1;
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) y -= 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) y += 1;
    return { x, y };
  }

  clear() {
    this.keys.clear();
  }
}
