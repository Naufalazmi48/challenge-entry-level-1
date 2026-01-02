import { DINOSAURUS_ACTION } from "../../constants/SpriteAction.js";

export class DinosaurusState {
  constructor({
    height,
    width,
    positionX,
    positionXMin,
    positionXMax,
    positionY,
    positionYMin,
    positionYMax,
    movementSpeed,
    jumpStrength = -100
  }) {
    this.width = width;
    this.height = height;
    this.positionX = positionX;
    this.positionXMin = positionXMin;
    this.positionXMax = positionXMax;
    this.positionY = positionY;
    this.positionYMin = positionYMin;
    this.positionYMax = positionYMax;
    this.movementSpeed = movementSpeed;
    this.currentState = DINOSAURUS_ACTION.MOVE;
    this.jumpStrength = jumpStrength;
    this.velocityY = 0;
  }

  getWidth() {
    return this.width;
  }

  getHeight() {
    return this.height;
  }

  getPositionX() {
    return this.positionX;
  }

  getPositionXMin() {
    return this.positionXMin;
  }

  getPositionXMax() {
    return this.positionXMax;
  }

  getPositionY() {
    return this.positionY;
  }

  getPositionYMin() {
    return this.positionYMin;
  }

  getPositionYMax() {
    return this.positionYMax;
  }

  getVelocityY() {
    return this.velocityY;
  }

  getCurrentState() {
    return this.currentState;
  }

  getMovementSpeed() {
    return this.movementSpeed;
  }

  getJumpStrength() {
    return this.jumpStrength;
  }

  setPositionX(positionX) {
    if (positionX >= this.positionXMin && positionX <= this.positionXMax) {
      this.positionX = positionX;
    }
  }

  setPositionY(positionY) {
    if (positionY >= this.positionYMin && positionY <= this.positionYMax) {
      this.positionY = positionY;
    }
  }

  setVelocityY(velocityY) {
    this.velocityY = velocityY;
  }

  setCurrentState(state) {
    this.currentState = state;
  }
}