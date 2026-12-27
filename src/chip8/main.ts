import Chip8 from "./chip8"; // The chip.
import loadROM from "./ROM";
import showCanvasDisplay from "./display";

const fileInput = document.querySelector<HTMLInputElement>("#ROM-FILE")!;
const canvas = document.querySelector<HTMLCanvasElement>("#main-canvas")!;
const ctx = canvas.getContext("2d")!;

// Starts the display off.
ctx.fillStyle = "black";
ctx.fillRect(0, 0, 640, 320);

// Controls the loops
let ticket = 0;

fileInput.addEventListener("change", async () => {
  const machine = new Chip8(); // Creates a new chip8 every new ROM.

  const file = fileInput.files?.[0];

  if (!file) return;

  // Cancels the old frame at the start, so when the new ROM is send, it cancel the frame of the old one.
  cancelAnimationFrame(ticket);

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
    // We save the ticket of the frame to be able to cancel after.
    ticket = requestAnimationFrame(frame);
    // Update the timers 60 times per second
    machine.updateTimers();
  }

  frame();
});
