import { Container } from 'pixi.js';

export class Camera {
    constructor(renderer) {
        this.renderer = renderer;
        this.world = new Container(); // The world container that we move/scale

        // Transform properties
        this.x = 0;
        this.y = 0;
        this.zoom = 1;

        // Viewport settings
        this.width = window.innerWidth;
        this.height = window.innerHeight;

        // Bounds (optional, map size)
        this.bounds = null;
    }

    /**
     * Set the world size for clamping
     */
    setBounds(width, height) {
        this.bounds = { width, height };
    }

    /**
     * Focus camera on a specific point in world space
     */
    lookAt(x, y) {
        this.x = x;
        this.y = y;
    }

    /**
     * Update the container transform based on camera state
     * Should be called every frame in render
     */
    update() {
        // Center the camera on the screen
        const cx = this.width / 2;
        const cy = this.height / 2;

        // Apply transform: 
        // New world position = (World position - Camera position) * Zoom + Screen Center

        this.world.position.set(
            cx - this.x * this.zoom,
            cy - this.y * this.zoom
        );

        this.world.scale.set(this.zoom);
    }

    /**
     * Convert Screen coordinate (mouse click) to World coordinate
     */
    screenToWorld(screenX, screenY) {
        const cx = this.width / 2;
        const cy = this.height / 2;

        return {
            x: (screenX - cx) / this.zoom + this.x,
            y: (screenY - cy) / this.zoom + this.y
        };
    }

    /**
     * Handle resize events
     */
    resize(w, h) {
        this.width = w;
        this.height = h;
    }
}
