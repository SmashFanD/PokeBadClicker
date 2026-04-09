import { UiMode } from "./enums/ui-mode.js";
import { globalScene } from "./global-scene.js";
import { TitleUiHandler } from "./ui/handlers/title-ui-handler.js";

const transitionModes = [
  UiMode.SAVE_SLOT,
  UiMode.PARTY,
  UiMode.SUMMARY,
  UiMode.STARTER_SELECT,
  UiMode.EVOLUTION_SCENE,
  UiMode.EGG_HATCH_SCENE,
  UiMode.EGG_LIST,
  UiMode.EGG_GACHA,
  UiMode.DAYCARE
];

const noTransitionModes = [
  UiMode.TITLE,
  UiMode.CONFIRM,
  UiMode.OPTION_SELECT,
  UiMode.MENU,
  UiMode.MENU_OPTION_SELECT,
  UiMode.SETTINGS,
  UiMode.SETTINGS_AUDIO,
  UiMode.SETTINGS_DISPLAY,
  UiMode.LOADING,
  UiMode.SESSION_RELOAD,
  UiMode.UNAVAILABLE,
  UiMode.AUTO_COMPLETE,
  UiMode.RUN_INFO,
];

//This will be responssible to add or remove UI elements, 
// use the add() method to add a name and its properties (including UI priority), 
// then draw them in UI_Draw in multiple for loop based on their priority (lower priority will be drawn first, so it will be in the background)
class UI_Mode {
  content
  animatedContent
  mode
  modeChain = []
  overlay
  handlers
  constructor() {
    this.content = [];
    this.animatedContent = [];
    this.handlers = [
      new TitleUiHandler()
    ]
  }

  setup() {}
  getHandler() {
    return this.handlers[this.mode];
  }

  setMode(mode, config) {
    return this.setModeInternal(mode, true, false, false, args);
  }
  setModeInternal(this, mode, clear, forceTransition, chainMode, args) {
    return new Promise(resolve => {
      if (this.mode === mode && !forceTransition) {
        resolve();
        return;
      }
      const doSetMode = () => {
        if (this.mode !== mode) {
          if (clear) {
            this.getHandler().clear();
          }
          if (chainMode && this.mode && !clear) {
            this.modeChain.push(this.mode);
            globalScene.updateGameInfo();
          }
          this.mode = mode;
          this.getHandler().show(args);
        }
        resolve();
      };
      if (
        (!chainMode
          && (transitionModes.indexOf(this.mode) > -1 || transitionModes.indexOf(mode) > -1)
          && noTransitionModes.indexOf(this.mode) === -1
          && noTransitionModes.indexOf(mode) === -1)
        || (chainMode && noTransitionModes.indexOf(mode) === -1)
      ) {
        this.fadeOut(250).then(() => {
          globalScene.time.delayedCall(100, () => {
            doSetMode();
            this.fadeIn(250);
          });
        });
      } else {
        doSetMode();
      }
    });
  }
  fadeIn(duration = 1) {
    return new Promise(resolve => {
      if (!this.overlayActive) {
        return resolve();
      }
      globalScene.tweens.add({
        targets: this.overlay,
        alpha: 0,
        duration,
        ease: "Sine.easeIn",
        onComplete: () => {
          this.overlay.setVisible(false);
          resolve();
        },
      });
      this.overlayActive = false;
    });
  }

  add(obj = { name, imgRef, x, y, x2, y2, priority }, animated = false) {
    if (animated) {
      this.animatedContent.push(obj);
    } else {
      this.content.push(obj);
    }
  }
  remove(name) {
    this.content = this.content.filter(obj => obj.name !== name);
    this.animatedContent = this.animatedContent.filter(obj => obj.name !== name);
  }
  replace(name, newObj = { name, imgRef, x, y, x2, y2, priority }, animated = false) {
    this.remove(name);
    this.add(newObj, animated);
  }
  replaceImg(name, newImgRef) {
    this.content = this.content.map(obj => {
      if (obj.name === name) {
        return { ...obj, imgRef: newImgRef };
      }
      return obj;
    });
  }


  update() {

  }
}

export const ui_Mode = new UI_Mode();