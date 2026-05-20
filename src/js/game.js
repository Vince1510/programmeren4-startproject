import "../css/style.css";
import { Actor, Engine, Vector, DisplayMode, randomInRange } from "excalibur";
import { Resources, ResourceLoader } from "./resources.js";
import { Fish } from "./fishes/fish.js";
import { Shark } from "./fishes/shark.js";
import { Bubble } from "./bubble.js";
import { WaterBackground } from "./water-background.js";
import { Score } from "./score.js";

export class Game extends Engine {
  constructor() {
    super({
      width: 1280,
      height: 720,
      maxFps: 60,
      displayMode: DisplayMode.FitScreen,
    });
    this.start(ResourceLoader).then(() => this.startGame());
  }

  startGame() {
    console.log("start de game!");
    const water = new WaterBackground(this);

    for (let i = 0; i < 100; i++) {
      const fish = new Fish();
      this.add(fish);
    }

    this.add(water);

    for (let i = 0; i < 10; i++) {
      const bubble = new Bubble();
      this.add(bubble);
    }

    const scoreLabel = new Score();
    this.add(scoreLabel);

    const shark = new Shark(scoreLabel);
    this.add(shark);
  }
}

new Game();
