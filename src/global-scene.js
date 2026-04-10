import { translateInput } from "./game/manage-input.js"
import { musicPlayer } from "./game/music.js"
import { GameData } from "./gamedata.js"
import { loadingScene } from "./loading-scene.js"
import { ui_Mode } from "./ui.js"

/** Instance responssible for all non visible game logic */
class GlobalScene {
    //all loaded assets may be stored here
    load = loadingScene
    music = musicPlayer
    ui = ui_Mode
    battleMsgBoxVisible = true
    preload() {}
    /**
   * Create game objects with loaded assets.
   */
    setup() {
      this.music.playBgm(this.load.musicBg);

      this.gameData = new GameData();
    }

    keyPressed(key) {
      key = translateInput(key)
    }
}

export const globalScene = new GlobalScene();