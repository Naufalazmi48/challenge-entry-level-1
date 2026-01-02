import { Dinosaurus } from "./sprites/dinosaurus/Dinosaurus.js";
import { DINOSAURUS_IMAGES } from "./constants/SpriteImages.js";
import { ImageUtil } from "./utils/ImageUtil.js";
import { setKeyboardListener } from "./dom.js";
import { DINOSAURUS_ACTION } from "./constants/SpriteAction.js";

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = canvas.clientWidth;
canvas.height = canvas.clientHeight;

// Load images
let dinoImages = [];
try {
  dinoImages = await ImageUtil.loadImages(DINOSAURUS_IMAGES.MOVE);
} catch (error) {
  console.log(error);

}

// Sprite object
const marginCanvasDino = 10;
const dinoHeight = 100;
const dinoWidth = 100;
const dino = new Dinosaurus({
  height: dinoHeight,
  width: dinoWidth,
  positionXMin: marginCanvasDino,
  positionXMax: (canvas.width - dinoWidth - marginCanvasDino),
  positionYMin: marginCanvasDino,
  positionYMax: (canvas.height - dinoHeight - marginCanvasDino)
});

dino.setMovementImages(dinoImages);

const dinoMoveDirection = (event) => {
  const isKeyDown = event.type === "keydown";
  const key = event.key.toLowerCase();

  // Handle movement keys independently
  if (key === "arrowright" || key === "d") {
    if (isKeyDown) dino.moveRight();
    else dino.clearMovementDirection();
  }

  if (key === "arrowleft" || key === "a") {
    if (isKeyDown) dino.moveLeft();
    else dino.clearMovementDirection();
  }

  // Handle jump independently
  if (isKeyDown && (key === "arrowup" || key === "w" || key === " ")) {
    dino.jump();
  }
}

setKeyboardListener(dinoMoveDirection);

// Frame
let frame = 0;

function gameStart() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  dino.update(frame);
  dino.draw(ctx);

  frame++;
  requestAnimationFrame(gameStart);
}

gameStart();