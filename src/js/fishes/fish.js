import { Actor, Vector, randomInRange } from "excalibur";
import { Resources } from "../resources.js";

export class Fish extends Actor {
  constructor() {
    super({
      width: 50,
      height: 20,
      pos: new Vector(randomInRange(0, 1280), randomInRange(0, 720)),
      vel: new Vector(randomInRange(-150, 150), randomInRange(-150, 150)),
    });
  }

  fishLeft(e) {
    e.target.pos = new Vector(1350, 300);
  }

  onInitialize(engine) {
    this.graphics.use(Resources.Fish.toSprite());
    this.events.on("exitviewport", (e) => this.fishLeft(e));
  }
}
