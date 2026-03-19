import { Application, Graphics } from 'pixi.js';

export class Renderer {
    constructor() {
        this.app = new Application();
        this.initialized = false;
    }

    async init() {
        await this.app.init({
            resizeTo: window,
            backgroundColor: 0x101010, // Dark background
            antialias: true,
            resolution: window.devicePixelRatio || 1,
            autoDensity: true,
        });

        // Pixi adds its own ticker, but if we want strictly controlled loop:
        // this.app.ticker.stop(); 
        // However, for simplicity now, let's allow Pixi ticker for GPU rendering
        // and rely on GameLoop only for logic updates.

        // Better: Allow Pixi to render, but update positions in GameLoop.

        document.body.appendChild(this.app.canvas);
        this.initialized = true;
        console.log('Renderer initialized');
    }

    get stage() {
        return this.app.stage;
    }

    get screen() {
        return this.app.screen;
    }
}
