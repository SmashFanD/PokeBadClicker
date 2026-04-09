import { BattleMsgBoxType } from "../enums/battle-msg-box-type.js";
import { UiChoiceType } from "../enums/ui-choice-type.js";
import { UiMode } from "../enums/ui-mode.js";
import { globalScene } from "../global-scene.js";
import { CANVAS_HEIGHT, CANVAS_WIDTH } from "../utils.js";

/** Instance responsible for all UI logic, depend on globalScene */
export class UI_Draw {
  constructor(p) {
    this.p = p;
  }

  preload() {}

  setup() {}

  update() {}

  draw() {
    this.p.image(globalScene.load.imgBg, 0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    if (globalScene.battleMsgBoxType === BattleMsgBoxType.VISIBLE) {

    }


    if (globalScene.ui.mode === UiMode.OPTION_SELECT) {
        //check the type of choice to display the correct options
        if (globalScene.ui.optionSelectType === UiChoiceType.TITLE) {

        }
        if (globalScene.ui.optionSelectType === UiChoiceType.MENU) {

        }
        if (globalScene.ui.optionSelectType === UiChoiceType.OPTIONS) {

        }
        if (globalScene.ui.optionSelectType === UiChoiceType.STARTER) {

        }
        if (globalScene.ui.optionSelectType === UiChoiceType.POKEMON) {

        }
        if (globalScene.ui.optionSelectType === UiChoiceType.MOVE) {

        }
        if (globalScene.ui.optionSelectType === UiChoiceType.ITEM) {

        }
        if (globalScene.ui.optionSelectType === UiChoiceType.YES_NO) {

        }
    }
  }


}