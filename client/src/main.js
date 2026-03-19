import './style.css'
import { Renderer } from './engine/Renderer'
import { GameLoop } from './engine/GameLoop'
import { SceneManager } from './engine/SceneManager'
import { InputManager } from './engine/InputManager'
import { DebugOverlay } from './engine/DebugOverlay'
import { GameScene } from './scenes/GameScene'

class OttersEFXEngine {
  constructor() {
    this.renderer = null;
    this.gameLoop = null;
    this.sceneManager = null;
    this.input = null;
    this.debug = null;
  }

  async init() {
    console.log(`
  ┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
  ┃   🦦 Otters-efx-engine v0.1.0      ┃
  ┃   League Remixed — Starting...      ┃
  ┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
    `);

    // 1. Renderer
    this.renderer = new Renderer();
    await this.renderer.init();

    // 2. Input Manager
    this.input = new InputManager(this.renderer.app.canvas);

    // 3. Debug Overlay (F3 to toggle)
    this.debug = new DebugOverlay(this.renderer.stage);

    // 4. Scene Manager
    this.sceneManager = new SceneManager(this);

    // 5. Game Loop
    this.gameLoop = new GameLoop(
      (dt) => this.update(dt),
      (alpha) => this.render(alpha)
    );

    // 6. Load first scene
    this.sceneManager.changeScene(GameScene);

    // 7. Go!
    this.gameLoop.start();

    // Resize handler
    window.addEventListener('resize', () => {
      const scene = this.sceneManager.currentScene;
      if (scene?.camera) {
        scene.camera.resize(window.innerWidth, window.innerHeight);
      }
    });

    console.log('🦦 Otters-efx-engine ready. GLHF!');
  }

  update(dt) {
    // Toggle debug overlay
    if (this.input.isKeyJustPressed('F3')) {
      this.debug.toggle();
    }

    this.sceneManager.update(dt);

    // Clear per-frame input flags AFTER all systems have read them
    this.input.endFrame();
  }

  render(alpha) {
    this.sceneManager.render(alpha);
    this.debug.update();
  }
}

const engine = new OttersEFXEngine();
engine.init().catch(console.error);
