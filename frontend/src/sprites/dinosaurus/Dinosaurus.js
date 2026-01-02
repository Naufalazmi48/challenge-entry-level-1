import { DinosaurusState } from "./DinosaurusState.js";
import { DINOSAURUS_ACTION } from "../../constants/SpriteAction.js";

export class Dinosaurus {
  constructor({
    height,
    width,
    positionXMin,
    positionXMax,
    positionYMin,
    positionYMax
  }) {
    this.state = new DinosaurusState({
      height,
      width,
      positionX: positionXMin,
      positionXMin,
      positionXMax,
      positionY: positionYMax,
      positionYMin,
      positionYMax,
      movementSpeed: 10,
      jumpStrength: -25
    });

    this.gravity = 0.8;
    this.movementImages = [];
    this.frameIndex = 0;
    this.frameDelay = 8;
    this.movementDirection = {
      left: false,
      right: false
    }
  }

  setMovementImages(images) {
    this.movementImages = images;
  }

  moveRight() {
    this.movementDirection.right = true;
  }

  moveLeft() {
    this.movementDirection.left = true;
  }

  clearMovementDirection() {
    this.movementDirection.left = false;
    this.movementDirection.right = false;
  }

  jump() {
    if (this.state.getCurrentState() !== DINOSAURUS_ACTION.JUMP) {
      this.state.setCurrentState(DINOSAURUS_ACTION.JUMP);
      this.state.setVelocityY(this.state.getJumpStrength());
    }
  }

  update(deltaTime) {
    let horizontalVelocity = 0;
    if (this.movementDirection.left) horizontalVelocity -= this.state.getMovementSpeed();
    if (this.movementDirection.right) horizontalVelocity += this.state.getMovementSpeed();

    if (horizontalVelocity !== 0) {
      const nextX = this.state.getPositionX() + horizontalVelocity;
      this.state.setPositionX(nextX);
    }

    switch (this.state.getCurrentState()) {
      case DINOSAURUS_ACTION.JUMP:
        const oldPositionY = this.state.getPositionY();
        this.state.setPositionY(this.state.getPositionY() + this.state.getVelocityY());
        this.state.setVelocityY(this.state.getVelocityY() + this.gravity);

        const dinoOnTheGround = oldPositionY === this.state.getPositionY();

        if (dinoOnTheGround) {
          this.state.setVelocityY(0);
          this.state.setCurrentState(DINOSAURUS_ACTION.MOVE);
        }
        break;

      case DINOSAURUS_ACTION.MOVE:
        if (deltaTime % this.frameDelay === 0) {
          this.frameIndex = (this.frameIndex + 1) % this.movementImages.length;
        }
        this.state.setPositionY(this.state.getPositionYMax());
        break;
    }
  }

  draw(ctx) {
    ctx.drawImage(
      this.movementImages[this.frameIndex],
      this.state.getPositionX(),
      this.state.getPositionY(),
      this.state.getWidth(),
      this.state.getHeight()
    );
  }
}