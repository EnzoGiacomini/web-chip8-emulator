import Chip8 from "./chip8"; // The chip.
import loadROM from "./ROM";

const machine = new Chip8();

for (let i = 0; i < 50; i++) {
  machine.cycle();
}
