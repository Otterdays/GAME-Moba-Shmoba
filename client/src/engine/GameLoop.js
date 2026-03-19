/**
 * Fixed Timestep Game Loop
 * Ensures game logic runs at a consistent 60 ticks per second,
 * decoupled from the rendering frame rate.
 */
export class GameLoop {
    constructor(onUpdate, onRender) {
        this.onUpdate = onUpdate;
        this.onRender = onRender;

        this.lastTime = 0;
        this.accumulator = 0;
        this.fixedStep = 1000 / 60; // 16.666ms per tick (60 Hz)
        this.rafId = null;
        this.isRunning = false;
    }

    start() {
        if (this.isRunning) return;
        this.isRunning = true;
        this.lastTime = performance.now();
        this.rafId = requestAnimationFrame((t) => this.loop(t));
    }

    stop() {
        this.isRunning = false;
        if (this.rafId) {
            cancelAnimationFrame(this.rafId);
            this.rafId = null;
        }
    }

    loop(currentTime) {
        if (!this.isRunning) return;

        const frameTime = currentTime - this.lastTime;
        this.lastTime = currentTime;

        // Cap frame time to prevent spiral of death if tab inactive
        // Max 250ms backlog (approx 15 ticks)
        this.accumulator += Math.min(frameTime, 250);

        while (this.accumulator >= this.fixedStep) {
            this.onUpdate(this.fixedStep);
            this.accumulator -= this.fixedStep;
        }

        // Interpolation factor for smooth rendering
        // 0 = state at previous tick, 1 = state at current tick
        const alpha = this.accumulator / this.fixedStep;

        this.onRender(alpha);

        this.rafId = requestAnimationFrame((t) => this.loop(t));
    }
}
