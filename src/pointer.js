// Shared pointer position, read by the liquid blobs and the fluid headline.
export const pointer = { x: window.innerWidth * 0.6, y: window.innerHeight * 0.4, active: false };

window.addEventListener("pointermove", (e) => {
  pointer.x = e.clientX;
  pointer.y = e.clientY;
  pointer.active = true;
});
