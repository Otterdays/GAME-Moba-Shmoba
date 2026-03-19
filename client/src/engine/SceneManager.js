export class SceneManager {
    constructor(game) {
        this.game = game;
        this.currentScene = null;
    }

    changeScene(sceneClass) {
        if (this.currentScene) {
            this.currentScene.onExit();
        }

        this.currentScene = new sceneClass(this.game);
        this.currentScene.onEnter();
    }

    update(dt) {
        if (this.currentScene) {
            this.currentScene.update(dt);
        }
    }

    render(dt) {
        if (this.currentScene) {
            this.currentScene.render(dt);
        }
    }
}
