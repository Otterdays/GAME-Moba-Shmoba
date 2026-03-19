import { Graphics, Text, Container } from 'pixi.js';

/**
 * DebugOverlay — Shows FPS, entity count, and cursor position.
 * Toggle with F3.
 */
export class DebugOverlay {
    constructor(stage) {
        this.container = new Container();
        this.container.zIndex = 9999;
        this.visible = false;

        // Background panel
        this.bg = new Graphics();
        this.container.addChild(this.bg);

        // Text display
        this.text = new Text({
            text: 'Debug',
            style: {
                fontFamily: 'Courier New',
                fontSize: 13,
                fill: 0x00ff00,
                letterSpacing: 0.5,
            }
        });
        this.text.x = 8;
        this.text.y = 6;
        this.container.addChild(this.text);

        stage.addChild(this.container);
        this.container.visible = false;

        // FPS tracking
        this._frameTimes = [];
        this._lastTime = performance.now();

        // Data slots
        this.data = {
            entities: 0,
            mouseWorld: { x: 0, y: 0 },
            mouseScreen: { x: 0, y: 0 },
            cameraPos: { x: 0, y: 0 },
            cameraZoom: 1,
        };
    }

    toggle() {
        this.visible = !this.visible;
        this.container.visible = this.visible;
    }

    update() {
        if (!this.visible) return;

        // FPS calculation
        const now = performance.now();
        this._frameTimes.push(now - this._lastTime);
        this._lastTime = now;
        if (this._frameTimes.length > 60) this._frameTimes.shift();

        const avgFrameTime = this._frameTimes.reduce((a, b) => a + b, 0) / this._frameTimes.length;
        const fps = Math.round(1000 / avgFrameTime);

        const d = this.data;
        const lines = [
            `FPS: ${fps}`,
            `Entities: ${d.entities}`,
            `Camera: (${Math.round(d.cameraPos.x)}, ${Math.round(d.cameraPos.y)}) x${d.cameraZoom.toFixed(2)}`,
            `Mouse Screen: (${d.mouseScreen.x}, ${d.mouseScreen.y})`,
            `Mouse World: (${Math.round(d.mouseWorld.x)}, ${Math.round(d.mouseWorld.y)})`,
        ];

        this.text.text = lines.join('\n');

        // Redraw background to fit text
        this.bg.clear();
        this.bg.roundRect(0, 0, this.text.width + 16, this.text.height + 12, 4);
        this.bg.fill({ color: 0x000000, alpha: 0.7 });
    }
}
