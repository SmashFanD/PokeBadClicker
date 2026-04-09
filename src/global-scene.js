import { BattleMsgBoxType } from "./enums/battle-msg-box-type.js"
import { Animation } from "./game/animation.js"
import { translateInput } from "./game/manage-input.js"
import { musicPlayer } from "./game/music.js"
import { GameData } from "./gamedata.js"
import { loadingScene } from "./loading-scene.js"
import { PhaseManager } from "./phase-manager.js"
import { ui_Mode } from "./ui.js"

/** Instance responssible for all non visible game logic */
class GlobalScene {
    //all loaded assets may be stored here
    load = loadingScene
    music = musicPlayer
    animation = new Animation()
    phase = new PhaseManager()
    ui = ui_Mode
    musicPreference
    musicForced
    battleMsgBoxType = BattleMsgBoxType.VISIBLE
    overlay = null //This should be an invisible black box for transitions, but for now it's unused
    preload() {}
    /**
   * Create game objects with loaded assets.
   */
    setup() {
      this.gameData = new GameData();
      this.launchBattle();
    }
    launchBattle() {
      this.phase.toTitleScreen();
      this.phase.shiftPhase();
    }

    keyPressed(key) {
      console.log(key)
      key = translateInput(key)
      console.log(key)
    }
}

export const globalScene = new GlobalScene();

function unuse() {
        this.inputController = new InputsController();

      this.uiInputs = new UiInputs(this.inputController);
  
      this.gameData = new GameData();
  
      addUiThemeOverrides();
  
      this.load.setBaseURL();
  
      this.spritePipeline = new SpritePipeline(this.game);
      this.renderer.pipelines.add("Sprite", this.spritePipeline);
      this.fieldSpritePipeline = new FieldSpritePipeline(this.game);
      this.renderer.pipelines.add("FieldSprite", this.fieldSpritePipeline);
  
      this.launchBattle();
      }