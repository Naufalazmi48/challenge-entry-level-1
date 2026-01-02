export function setKeyboardListener(listener) {
  document.addEventListener("keydown", listener);
  document.addEventListener("keyup", listener);
}