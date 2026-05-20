// import { Actor, Vector, randomInRange } from "excalibur";
import { Resources } from "../resources.js";
import * as ex from "excalibur";
import { Fish } from "./fish.js";
import { Score } from "../score.js";

export class Shark extends ex.Actor {
  scoreLabel;

  constructor(scoreLabel) {
    super({
      width: 100,
      height: 50,
      pos: new ex.Vector(ex.randomInRange(0, 1280), ex.randomInRange(0, 720)),
      vel: new ex.Vector(ex.randomInRange(-150, 150), 0),
    });

    this.scoreLabel = scoreLabel;
  }

  sharkLeft(e) {
    this.vel.x = this.vel.x * -1;
    if (this.vel.x < 0) {
      this.graphics.flipHorizontal = true;
    } else {
      this.graphics.flipHorizontal = false;
    }
  }

  onInitialize(engine) {
    this.graphics.use(Resources.Shark.toSprite());
    this.events.on("exitviewport", (e) => this.sharkLeft(e));

    this.on("collisionstart", (e) => {
      if (e.other.owner instanceof Fish) {
        e.other.owner.kill();
        // Check if the fish had a mine and update the score accordingly
        if (e.other.owner.hasMine) {
          this.scoreLabel.removePoint();
          console.log("punt -1");
        } else {
          this.scoreLabel.addPoint();
          console.log("punt +1");
        }
      }
    });
  }

  onPreUpdate(engine, delta) {
    // Snelheid resetten aan het begin van elk frame
    this.vel.setTo(0, 0);

    let speed = 200;

    //movement with arrows or wasd
    if (
      engine.input.keyboard.isHeld(ex.Keys.ArrowLeft) ||
      engine.input.keyboard.isHeld(ex.Keys.A)
    ) {
      this.vel.x = -speed;
    }
    if (
      engine.input.keyboard.isHeld(ex.Keys.ArrowRight) ||
      engine.input.keyboard.isHeld(ex.Keys.D)
    ) {
      this.vel.x = speed;
    }
    if (
      engine.input.keyboard.isHeld(ex.Keys.ArrowUp) ||
      engine.input.keyboard.isHeld(ex.Keys.W)
    ) {
      this.vel.y = -speed;
    }
    if (
      engine.input.keyboard.isHeld(ex.Keys.ArrowDown) ||
      engine.input.keyboard.isHeld(ex.Keys.S)
    ) {
      this.vel.y = speed;
    }
  }
}
