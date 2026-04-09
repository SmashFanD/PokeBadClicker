import { ConfigUI } from './system.js';
import { fpsRecorder } from './fps.js';
import { globalScene } from './global-scene.js';
import { CANVAS_HEIGHT, CANVAS_WIDTH, FPS, PAUSE } from './utils.js';
import { UI_Draw } from './ui/ui-draw.js';
//import { savedGameData } from './data/savedGameData.js';

window.addEventListener("keydown", (e) => {
  if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)) {
    e.preventDefault();
  }
}); 

new p5((p) => {
  let font;
  const ui = new UI_Draw(p)

  p.preload = () => {
    p.frameRate(FPS)
    font = p.loadFont("./font/pokemon-bw.ttf")
  }
    p.setup = async () => {
    p.noSmooth()
    const canvasEl = p.createCanvas(CANVAS_WIDTH, CANVAS_HEIGHT, document.getElementById("PokeRogueRemix"));
    canvasEl.canvas.style = "";
    p.textFont(font);
    await globalScene.load.setup(p);
    globalScene.setup()
    ui.setup()
  }
  p.draw = () => {
    if (PAUSE) {
        return
    }
    ui.update()
    ui.draw()
    fpsRecorder.update()
    //fpsRecorder.draw()
    //console.log(fpsRecorder.fps)
  }
  //wait the keys
  p.keyPressed = (keyEvent) => {
    if (keyEvent.key === "p" || keyEvent.key === "P") PAUSE = !PAUSE
    globalScene.keyPressed(keyEvent.key)
  }

  p.keyReleased = () => {}
})