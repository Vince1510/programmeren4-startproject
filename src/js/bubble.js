import { Actor, Vector, randomInRange } from "excalibur";
import { Resources } from "./resources.js";

export class Bubble extends Actor {
  constructor() {
    super({
      width: 20,
      height: 20,
      pos: new Vector(randomInRange(0, 1280), randomInRange(0, 720)),
      vel: new Vector(randomInRange(-50, 50), randomInRange(-150, -50)),
    });
  }

  bubbleLeft(e) {
    e.target.pos = new Vector(randomInRange(0, 1280), 750);
  }

  onInitialize(engine) {
    this.graphics.use(Resources.Bubble.toSprite());
  }
}
