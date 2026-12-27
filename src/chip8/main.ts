import Chip8 from "./chip8"; // The chip.
import loadROM from "./ROM";
import consoleDisplay from "./consoleDisplay";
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

  for (let i = 0; i < 50; i++) {
    machine.cycle();
  }

  // Console test:
  consoleDisplay(machine.getDisplay());

  // Display:
  showCanvasDisplay(machine.getDisplay(), canvas);
});
