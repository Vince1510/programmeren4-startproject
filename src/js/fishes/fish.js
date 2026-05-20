import { Actor, Vector, randomInRange } from "excalibur";
import { Resources } from "../resources.js";
import { Mine } from "../mine.js";

export class Fish extends Actor {
  hasMine = false;
  constructor() {
    super({
      width: 50,
      height: 20,
      pos: new Vector(randomInRange(0, 1280), randomInRange(0, 720)),
      vel: new Vector(randomInRange(-150, 150), randomInRange(-150, 150)),
    });
  }

  onInitialize(engine) {
    this.graphics.use(Resources.Fish.toSprite());
    this.events.on("exitviewport", (e) => this.fishLeft(e));

    if (Math.random() < 0.1) {
      const mine = new Mine();

      mine.anchor = new Vector(0.5, 0);

      mine.scale = new Vector(0.5, 0.5);

      this.addChild(mine);
      this.hasMine = true;
    }
  }

  fishLeft(e) {
    e.target.pos = new Vector(1350, 300);
  }
}
