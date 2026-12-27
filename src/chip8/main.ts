import Chip8 from "./chip8"; // The chip.
import loadROM from "./ROM";
import showCanvasDisplay from "./display";

const machine = new Chip8();

const fileInput = document.querySelector<HTMLInputElement>("#ROM-FILE")!;
const canvas = document.querySelector<HTMLCanvasElement>("#main-canvas")!;
const ctx = canvas.getContext("2d")!;

// Starts the display off.
ctx.fillStyle = "black";
ctx.fillRect(0, 0, 640, 320);

fileInput.addEventListener("change", async () => {
  const file = fileInput.files?.[0];

  if (!file) return;

  await loadROM(file, machine.getMemory());

  console.log("File loaded successfully");

  function frame() {
    // Runs 10 cycles per frame
    // 60 frames per second
    // so: 600 cycles per second -> 600 instructions per second
    for (let i = 0; i < 10; i++) {
      machine.cycle();
    }
    showCanvasDisplay(machine.getDisplay(), canvas);
    requestAnimationFrame(frame);
  }

  frame();
});
