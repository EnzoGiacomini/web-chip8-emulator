import Chip8 from "./chip8"; // The chip.
import loadROM from "./ROM";
import consoleDisplay from "./consoleDisplay";

const machine = new Chip8();

const fileInput = document.querySelector<HTMLInputElement>("#ROM-FILE")!;

fileInput.addEventListener("change", async () => {
  const file = fileInput.files?.[0];

  if (!file) return;

  await loadROM(file, machine.getMemory());

  console.log("File loaded successfully");

  for (let i = 0; i < 50; i++) {
    machine.cycle();
  }

  consoleDisplay(machine.getDisplay());
});
