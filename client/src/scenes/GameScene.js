import { Scene } from '../engine/Scene';
import { Camera } from '../engine/Camera';
import { Graphics, Container } from 'pixi.js';

export class GameScene extends Scene {

    onEnter() {
        const { renderer, input } = this.game;

        // Camera
        this.camera = new Camera(renderer);
        renderer.stage.addChild(this.camera.world);

        // Build test map
        this.createTestMap();

        // Player champion placeholder (red square)
        this.player = new Graphics();
        this.player.rect(-25, -25, 50, 50);
        this.player.fill(0xff3333);
        this.player.x = 400;
        this.player.y = 400;
        this.camera.world.addChild(this.player);

        // Movement target (where the player is walking to)
        this.moveTarget = { x: this.player.x, y: this.player.y };
        this.playerSpeed = 0.25; // pixels per ms

        // Click indicator (green ring that appears on right-click)
        this.clickIndicator = new Graphics();
        this.clickIndicator.circle(0, 0, 15);
        this.clickIndicator.stroke({ color: 0x00ff88, width: 2 });
        this.clickIndicator.visible = false;
        this.camera.world.addChild(this.clickIndicator);

        // Camera starts centered on player
        this.camera.lookAt(this.player.x, this.player.y);
        this.cameraFollowing = true; // Spacebar toggles follow mode
    }

    createTestMap() {
        const gridSize = 100;
        const tilesX = 30;
        const tilesY = 30;

        const grid = new Graphics();

        for (let x = 0; x < tilesX; x++) {
            for (let y = 0; y < tilesY; y++) {
                const color = (x + y) % 2 === 0 ? 0x1a1a2e : 0x16213e;
                grid.rect(x * gridSize, y * gridSize, gridSize, gridSize);
                grid.fill(color);
            }
        }

        // Draw lane hints (3 diagonal lines to suggest MOBA lanes)
        grid.moveTo(0, 0);
        grid.lineTo(tilesX * gridSize, tilesY * gridSize);
        grid.stroke({ color: 0x333355, width: 2 });

        grid.moveTo(tilesX * gridSize / 2, 0);
        grid.lineTo(tilesX * gridSize / 2, tilesY * gridSize);
        grid.stroke({ color: 0x333355, width: 2 });

        grid.moveTo(0, tilesY * gridSize / 2);
        grid.lineTo(tilesX * gridSize, tilesY * gridSize / 2);
        grid.stroke({ color: 0x333355, width: 2 });

        this.camera.world.addChildAt(grid, 0);
        this.camera.setBounds(tilesX * gridSize, tilesY * gridSize);
    }

    update(dt) {
        const input = this.game.input;

        // ─── WASD Camera Pan ───
        const panSpeed = 0.6 * dt;
        if (input.isKeyDown('KeyW') || input.isKeyDown('ArrowUp')) { this.camera.y -= panSpeed; this.cameraFollowing = false; }
        if (input.isKeyDown('KeyS') || input.isKeyDown('ArrowDown')) { this.camera.y += panSpeed; this.cameraFollowing = false; }
        if (input.isKeyDown('KeyA') || input.isKeyDown('ArrowLeft')) { this.camera.x -= panSpeed; this.cameraFollowing = false; }
        if (input.isKeyDown('KeyD') || input.isKeyDown('ArrowRight')) { this.camera.x += panSpeed; this.cameraFollowing = false; }

        // ─── Edge Scroll (mouse near screen edges) ───
        const edgeMargin = 30;
        const edgeSpeed = 0.4 * dt;
        if (input.mouse.x < edgeMargin) { this.camera.x -= edgeSpeed; this.cameraFollowing = false; }
        if (input.mouse.x > window.innerWidth - edgeMargin) { this.camera.x += edgeSpeed; this.cameraFollowing = false; }
        if (input.mouse.y < edgeMargin) { this.camera.y -= edgeSpeed; this.cameraFollowing = false; }
        if (input.mouse.y > window.innerHeight - edgeMargin) { this.camera.y += edgeSpeed; this.cameraFollowing = false; }

        // ─── Scroll Zoom ───
        if (input.mouse.scrollDelta !== 0) {
            const zoomFactor = input.mouse.scrollDelta > 0 ? 0.9 : 1.1;
            this.camera.zoom = Math.max(0.3, Math.min(3, this.camera.zoom * zoomFactor));
        }

        // ─── Spacebar: Snap camera to player ───
        if (input.isKeyJustPressed('Space')) {
            this.cameraFollowing = true;
        }

        // ─── Right-Click: Move player to world position ───
        if (input.isRightClick()) {
            const worldPos = this.camera.screenToWorld(input.mouse.x, input.mouse.y);
            this.moveTarget.x = worldPos.x;
            this.moveTarget.y = worldPos.y;

            // Show click indicator
            this.clickIndicator.x = worldPos.x;
            this.clickIndicator.y = worldPos.y;
            this.clickIndicator.visible = true;
            this.clickIndicator.alpha = 1;
            this.clickIndicator.scale.set(1);
        }

        // ─── Player Movement (move toward target) ───
        const dx = this.moveTarget.x - this.player.x;
        const dy = this.moveTarget.y - this.player.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist > 3) {
            const step = Math.min(this.playerSpeed * dt, dist);
            this.player.x += (dx / dist) * step;
            this.player.y += (dy / dist) * step;
        }

        // ─── Camera follow ───
        if (this.cameraFollowing) {
            this.camera.lookAt(this.player.x, this.player.y);
        }

        // ─── Fade click indicator ───
        if (this.clickIndicator.visible) {
            this.clickIndicator.alpha -= 0.002 * dt;
            this.clickIndicator.scale.set(this.clickIndicator.scale.x + 0.001 * dt);
            if (this.clickIndicator.alpha <= 0) {
                this.clickIndicator.visible = false;
            }
        }

        // ─── Update Debug Overlay Data ───
        if (this.game.debug) {
            const d = this.game.debug.data;
            d.cameraPos = { x: this.camera.x, y: this.camera.y };
            d.cameraZoom = this.camera.zoom;
            d.mouseScreen = { x: input.mouse.x, y: input.mouse.y };
            d.mouseWorld = this.camera.screenToWorld(input.mouse.x, input.mouse.y);
            d.entities = this.camera.world.children.length;
        }
    }

    render(alpha) {
        this.camera.update();
    }

    onExit() {
        this.game.renderer.stage.removeChild(this.camera.world);
    }
}
