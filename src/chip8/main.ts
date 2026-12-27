import Chip8 from "./chip8"; // The chip.
import loadROM from "./ROM"; // ROM functions
import showCanvasDisplay from "./display"; // Display function

const fileInput = document.querySelector<HTMLInputElement>("#ROM-FILE")!; // File input from HTML
const canvas = document.querySelector<HTMLCanvasElement>("#main-canvas")!; // Canvas from HTML
const ctx = canvas.getContext("2d")!; // The "paintbrush" of the canvas

// Starts the display off.
ctx.fillStyle = "black";
ctx.fillRect(0, 0, 640, 320);

// Number of the next requested frame, used to cancel it
let ticket = 0;

// The current chip, so the keyboard events can use it
let chipReference: Chip8 | undefined;

// Dictionary from the computer keys to the chip8 keys
const CONTROLS: Record<string, number> = {
  "1": 0x1,
  "2": 0x2,
  "3": 0x3,
  "4": 0xc,
  Q: 0x4,
  W: 0x5,
  E: 0x6,
  R: 0xd,
  A: 0x7,
  S: 0x8,
  D: 0x9,
  F: 0xe,
  Z: 0xa,
  X: 0x0,
  C: 0xb,
  V: 0xf,
};

// Tells the chip when a key is pressed or released
window.addEventListener("keydown", (e) => {
  const action = CONTROLS[e.key.toUpperCase()]; // Gets the chip8 key
  if (action === undefined) return;

  chipReference?.setKey(action, true);
});

window.addEventListener("keyup", (e) => {
  const action = CONTROLS[e.key.toUpperCase()];
  if (action === undefined) return;

  chipReference?.setKey(action, false);
});

// Audio:

const audio = new AudioContext();
const beep = audio.createOscillator();
const volume = audio.createGain();
volume.gain.value = 0; // Starts muted
// Connects: oscillator -> volume -> speaker
beep.connect(volume);
volume.connect(audio.destination);

// Starts the audio when the page opens (still muted)
beep.start();

// Runs when the user chooses a ROM
fileInput.addEventListener("change", async () => {
  const machine = new Chip8(); // Creates a new chip8 for every new ROM

  const file = fileInput.files?.[0]; // Gets the file

  if (!file) return;

  // Cancels the next frame of the old ROM, so only one game runs at a time
  cancelAnimationFrame(ticket);
  // Stops the old sound
  volume.gain.value = 0;

  // Loads the ROM file into the memory
  await loadROM(file, machine.getMemory());

  // Browsers keep the audio paused until the user does something, so we resume it here
  await audio.resume();

  chipReference = machine; // Now keydown and keyup use the new chip

  // Saves when the last frame ran, to keep the same speed on different screens
  let lastFrameStartTime = 0;

  // Works like a loop that runs the game at about 60 frames per second
  function frame(now: number) {
    // Always requests the next frame, and saves its ticket to be able to cancel it later
    ticket = requestAnimationFrame(frame);

    // If less than 16 ms passed since the last frame, waits.
    // Otherwise, saves the new time and continues.
    // This keeps the same speed on 60, 120 and 240 Hz screens.
    // On other screens (like 75 or 144 Hz), the game runs slower.
    if (now - lastFrameStartTime < 16) return; // Too early, wait
    lastFrameStartTime = now;

    // Runs 10 cycles per frame
    // 60 frames per second x 10 cycles = 600 instructions per second
    // Some games may need a different number of cycles per frame
    for (let i = 0; i < 10; i++) {
      machine.cycle();
    }

    // Updates the canvas according to the display
    showCanvasDisplay(machine.getDisplay(), canvas);

    // If the sound timer is greater than 0, plays the beep. Otherwise, mutes it
    if (machine.getSoundTimer() > 0) {
      volume.gain.value = 0.1;
    } else {
      volume.gain.value = 0;
    }

    // Updates the timers 60 times per second
    machine.updateTimers();
  }

  // Calls the first frame (starts the chip8)
  frame(0);
});
