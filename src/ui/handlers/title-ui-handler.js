import { UiMode } from "../../enums/ui-mode.js";
import { CANVAS_HEIGHT, CANVAS_WIDTH } from "../../utils.js";


export class TitleUiHandler extends OptionSelectUiHandler {
  titleContainer = null

  constructor(mode = UiMode.TITLE) {
    super(mode);
  }

  setup() {
    super.setup();

    const ui = this.getUi();

    this.titleContainer = {
      titleContain = {name:"title", x: 0, y: -CANVAS_HEIGHT, color: [0, 0, 0, 0]},
      logo = {src:this.getLogo(), x: CANVAS_WIDTH / 2, y: 8, originX: 0.5, originY: 0},
    }
  }

  show(args) {
    const ret = super.show(args);

    if (!ret) {
      return false;
    }

    const ui = this.getUi();

    return true;
  }

  clear() {
    super.clear();

    const ui = this.getUi();
  }
}