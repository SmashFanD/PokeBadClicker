import { IMG_Background, IMG_UI } from "./constant/image/ui.js"
import { SND_Background } from "./constant/sound/bgm.js"
import { globalScene } from "./global-scene.js"
import { i18next } from "./i18next.js"
import { initializeGame } from "./init/init.js"
import { saveData } from "./save.js"

//check what need to be loaded on launch
class LoadingScene {
    musicBg = SND_Background.END
    imgBg = IMG_Background.END

    //check everything that's needed on launch and replace based on save data
    async setup(p) {
        let lastSave = saveData.getTitleSave()  
        if (lastSave) {
            this.musicBg = lastSave.bgmForced
                ? (SND_Background[lastSave.selectedMusic] || this.musicBg)
                : this.musicBg;

            this.imgBg = this.imgBg //should depend on where you last saved
        }
        globalScene.music.loadBgAudioBuffer(this.musicBg.SRC)
        globalScene.music.loadBgAudioBuffer(SND_Background.LEVEL_UP.SRC)
        globalScene.music.loadBgAudioBuffer(SND_Background.ITEM_OBTAIN.SRC)
        globalScene.music.loadBgAudioBuffer(SND_Background.EVOLUTION_MINOR_FANFARE.SRC)
        globalScene.music.loadBgAudioBuffer(SND_Background.EVOLUTION.SRC)
        globalScene.music.loadBgAudioBuffer(SND_Background.EVOLUTION_FANFARE.SRC)

        //load Snd

        this.imgBg = p.loadImage(this.imgBg)
        this.imgCursor = p.loadImage(IMG_UI.CURSOR)
        this.imgSelector = p.loadImage(IMG_UI.SELECTOR)

        let files = [
          "title.json"
        ]
        await loadFromJSON(files, 'locale/en')
        initializeGame()
    }

}
export const loadingScene = new LoadingScene()

async function loadFromJSON(fileNames, pathExt) {
  for (const fileName of fileNames) {
    if (fileName.endsWith('.json')) {
      const keyName = fileName.replace('.json', '').replace(/-([a-z])/g, (g) => g[1].toUpperCase());
      const filePath = `${pathExt}/${fileName}`;
      const response = await fetch(filePath);
      const content = await response.json();
      i18next.i18n[keyName] = content;
    }
  }
}