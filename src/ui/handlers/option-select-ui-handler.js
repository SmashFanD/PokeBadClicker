import { UiMode } from "../../enums/ui-mode.js";

export class OptionSelectUiHandler extends AbstractOptionSelectUiHandler {
  constructor(mode = UiMode.OPTION_SELECT) {
    super(mode);
  }

  getWindowWidth() {
    return 64;
  }
}