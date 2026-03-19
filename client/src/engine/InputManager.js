/**
 * InputManager — Tracks mouse and keyboard state every frame.
 * Provides clean getters so game systems never touch raw DOM events.
 */
export class InputManager {
    constructor(canvas) {
        // Keyboard state
        this.keys = {};           // Currently held keys
        this.keysJustPressed = {};  // Keys pressed THIS frame only

        // Mouse state
        this.mouse = {
            x: 0, y: 0,            // Screen position
            leftDown: false,
            rightDown: false,
            leftJustPressed: false,
            rightJustPressed: false,
            scrollDelta: 0          // Positive = scroll up, Negative = scroll down
        };

        this._canvas = canvas;
        this._bind();
    }

    _bind() {
        // --- Keyboard ---
        window.addEventListener('keydown', (e) => {
            if (!this.keys[e.code]) {
                this.keysJustPressed[e.code] = true;
            }
            this.keys[e.code] = true;
        });

        window.addEventListener('keyup', (e) => {
            this.keys[e.code] = false;
        });

        // --- Mouse ---
        window.addEventListener('mousemove', (e) => {
            this.mouse.x = e.clientX;
            this.mouse.y = e.clientY;
        });

        window.addEventListener('mousedown', (e) => {
            if (e.button === 0) {
                this.mouse.leftDown = true;
                this.mouse.leftJustPressed = true;
            }
            if (e.button === 2) {
                this.mouse.rightDown = true;
                this.mouse.rightJustPressed = true;
            }
        });

        window.addEventListener('mouseup', (e) => {
            if (e.button === 0) this.mouse.leftDown = false;
            if (e.button === 2) this.mouse.rightDown = false;
        });

        window.addEventListener('wheel', (e) => {
            this.mouse.scrollDelta += e.deltaY;
        }, { passive: true });

        // Prevent right-click context menu on the game canvas
        window.addEventListener('contextmenu', (e) => {
            e.preventDefault();
        });
    }

    /** Call at the END of each update tick to reset per-frame flags */
    endFrame() {
        this.keysJustPressed = {};
        this.mouse.leftJustPressed = false;
        this.mouse.rightJustPressed = false;
        this.mouse.scrollDelta = 0;
    }

    // ─── Convenience Getters ───

    isKeyDown(code) { return !!this.keys[code]; }
    isKeyJustPressed(code) { return !!this.keysJustPressed[code]; }

    isLeftClick() { return this.mouse.leftJustPressed; }
    isRightClick() { return this.mouse.rightJustPressed; }
    isLeftDown() { return this.mouse.leftDown; }
    isRightDown() { return this.mouse.rightDown; }
}
