// File with the function responsible for changing the display (canvas)
const PIXEL_SIZE = 10;
const GAP = 1; // Space between the pixels

export default function showCanvasDisplay(
  display: Uint8Array,
  canvas: HTMLCanvasElement,
) {
  const ctx = canvas.getContext("2d")!;

  // Paints everything dark gray. This color appears in the gaps between the pixels
  ctx.fillStyle = "#333";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Loops through every pixel, drawing according to the display
  for (let i = 0; i < 32; i++) {
    for (let j = 0; j < 64; j++) {
      display[i * 64 + j] === 1
        ? (ctx.fillStyle = "yellow")
        : (ctx.fillStyle = "black");

      ctx.fillRect(
        j * PIXEL_SIZE,
        i * PIXEL_SIZE,
        PIXEL_SIZE - GAP,
        PIXEL_SIZE - GAP,
      );
    }
  }
}
