import "../css/style.css";
import { Actor, Engine, Vector, DisplayMode, randomInRange } from "excalibur";
import { Resources, ResourceLoader } from "./resources.js";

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
    for (let i = 0; i < 100; i++) {
      const fish = new Actor();
      fish.graphics.use(Resources.Fish.toSprite());
      ((fish.pos = new Vector(randomInRange(0, 10) * 200, 300)),
        (fish.vel = new Vector(100, 0)));
      fish.events.on("exitviewport", (e) => this.fishLeft(e));
      this.add(fish);
      fish.z = 1;
    }

    const shark = new Actor();
    shark.graphics.use(Resources.Shark.toSprite());
    shark.pos = new Vector(500, 200);
    shark.vel = new Vector(-100, 0);
    shark.events.on("exitviewport", (e) => this.sharkLeft(e));
    this.add(shark);

    const water = new Actor();
    water.graphics.use(Resources.water.toSprite());
    water.pos = new Vector(300, 200);
    water.z = -1;

    this.add(water);
  }

  fishLeft(e) {
    e.target.pos = new Vector(1350, 300);
  }

  sharkLeft(e) {
    e.target.pos = new Vector(1350, 200);
  }
}

new Game();
