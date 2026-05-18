import { Actor, Engine, Vector, randomInRange } from "excalibur";
import { Resources } from "./resources.js";

export class WaterBackground extends Actor {
  constructor(engine) {
    super({
      y: engine.screen.height / 2,
      x: engine.screen.width / 2,
      width: engine.screen.width,
      height: engine.screen.height,
      // pos: new Vector(300, 200),
    });
  }

  onInitialize(engine) {
    this.graphics.use(Resources.WaterBackground.toSprite());
    this.z = -1;
  }
}
