import { Actor, Vector } from "excalibur";
import { Resources } from "./resources.js";

export class Mine extends Actor {
  onInitialize(engine) {
    this.graphics.use(Resources.Mine.toSprite());
  }
}
