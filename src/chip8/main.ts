import Chip8 from "./chip8"; // The chip.
import loadROM from "./ROM";

const machine = new Chip8();

machine.getMemory()[0x200] = 0xa2;
machine.getMemory()[0x201] = 0xf0;

console.log(machine.fetchInstruction());
console.log(machine.fetchInstruction());
