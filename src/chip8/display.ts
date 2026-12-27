// File with the function responsible for changing the display (canvas)
const PIXEL_SIZE = 10;

export default function showCanvasDisplay(
  display: Uint8Array,
  canvas: HTMLCanvasElement,
) {
  const ctx = canvas.getContext("2d")!;

  // Loops through every pixel, drawing according to the display
  for (let i = 0; i < 32; i++) {
    for (let j = 0; j < 64; j++) {
      display[i * 64 + j] === 1
        ? (ctx.fillStyle = "white")
        : (ctx.fillStyle = "black");

      ctx.fillRect(j * PIXEL_SIZE, i * PIXEL_SIZE, PIXEL_SIZE, PIXEL_SIZE);
    }
  }
}
