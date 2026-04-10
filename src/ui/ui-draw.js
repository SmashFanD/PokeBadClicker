import { BoxStyle } from "../data/rect.js";
import { TextStyle } from "../data/text.js";
import { UiChoiceType } from "../enums/ui-choice-type.js";
import { UiMode } from "../enums/ui-mode.js";
import { drawBox, setText } from "../game/draw.js";
import { globalScene } from "../global-scene.js";
import { i18next } from "../i18next.js";
import { CANVAS_HEIGHT, CANVAS_WIDTH } from "../utils.js";

/** Instance responsible for all UI logic, depend on globalScene */
export class UI_Draw {

  preload() {}

  setup() {}

  update() {}

  draw(p) {
    p.image(globalScene.load.imgBg, 0, 0, CANVAS_WIDTH, CANVAS_HEIGHT); //320, 180 img

    //first check if this is the tutorial

    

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
    if (globalScene.battleMsgBoxVisible) {

    }

    drawBox(p, BoxStyle.BOTTOM_LINE_BLACK)
    //These text should show only when you have selected a level (ie: after tutorial screen)
    if (true) {
      setText(p, i18next.t("title.reduceCooldown"), TextStyle.BOTTOM_GAME, 0, true)
      setText(p, i18next.t("title.showInfo"), TextStyle.BOTTOM_GAME, 1, true)
      setText(p, i18next.t("title.showPokemonCenter"), TextStyle.BOTTOM_GAME, 2, true)
      setText(p, i18next.t("title.showPokemart"), TextStyle.BOTTOM_GAME, 3, true)
      setText(p, i18next.t("title.showPokemon"), TextStyle.BOTTOM_GAME, 4, true)
      setText(p, i18next.t("title.showArena"), TextStyle.BOTTOM_GAME, 5, true)
      setText(p, i18next.t("title.select"), TextStyle.BOTTOM_GAME, 6, true)
      setText(p, i18next.t("title.cancel"), TextStyle.BOTTOM_GAME, 7, true)
    }
  }
}