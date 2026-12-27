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

// Controls the chip outside the addEventListener
let chipReference: Chip8 | undefined;

// Dictionary for every key on computer to chip8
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

// addEventListener of keydown and keyup to communicate with chip8
window.addEventListener("keydown", (e) => {
  const action = CONTROLS[e.key.toUpperCase()];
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
const bip = audio.createOscillator();
const volume = audio.createGain();
volume.gain.value = 0; // Starts muted
bip.connect(volume);
volume.connect(audio.destination);

// Starts audio when browser opens
bip.start();

fileInput.addEventListener("change", async () => {
  const machine = new Chip8(); // Creates a new chip8 every new ROM.

  const file = fileInput.files?.[0];

  if (!file) return;

  // Cancels the old frame at the start, so when the new ROM is send, it cancel the frame of the old one.
  cancelAnimationFrame(ticket);
  // Stop the old sound
  volume.gain.value = 0;

  await loadROM(file, machine.getMemory());

  // After loading the ROM, resume the audio
  await audio.resume();

  chipReference = machine; // Reference to the chip, so keydown and keyup can work outside of this addEventListener

  console.log("File loaded successfully");

  let lastFrameStartTime = 0;

  function frame(now: number) {
    // We save the ticket of the frame to be able to cancel after.
    // and we always request the next frame.
    ticket = requestAnimationFrame(frame);

    // if now - the momento the fisrt frame started is less than 16, waits
    // else save the new time and keep going.
    // this is important to different monitor hz (60 - 120 - 240)hz.
    // monitor with hz there aren't * of 60hz will lose some ms (slower).
    if (now - lastFrameStartTime < 16) return; // Too early, wait
    lastFrameStartTime = now;

    // Runs 10 cycles per frame
    // 60 frames per second
    // so: 600 cycles per second -> 600 instructions per second
    // depending on the game ROM, it will be necessary to change the value of cycles per frame
    for (let i = 0; i < 10; i++) {
      machine.cycle();
    }
    showCanvasDisplay(machine.getDisplay(), canvas);

    // If the soundTimer is greater than 0, turn volume 0.1 or keep it, else mute
    if (machine.getSoundTimer() > 0) {
      volume.gain.value = 0.1;
    } else {
      volume.gain.value = 0;
    }
    // Update the timers 60 times per second
    machine.updateTimers();
  }

  frame(0);
});
