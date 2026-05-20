import { Font, Label } from "excalibur";
import * as ex from "excalibur";
export class Score extends Label {
  score = 0;

  onInitialize(engine) {
    this.text = "score:0";
    this.font = new Font({
      family: "Arial",
      size: 24,
      color: ex.Color.White,
    });

    this.pos = new ex.Vector(100, 100);
  }

  addPoint() {
    this.score++;
    this.text = "score:" + this.score;
  }

  removePoint() {
    this.score--;
    this.text = "score:" + this.score;
  }
}
