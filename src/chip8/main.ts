import Chip8 from "./chip8"; // The chip.
import loadROM from "./ROM";

const machine = new Chip8();

machine.getMemory()[0x200] = 0x60;
machine.getMemory()[0x201] = 0xff;
machine.getMemory()[0x202] = 0x70;
machine.getMemory()[0x203] = 0x02;
machine.getMemory()[0x204] = 0xa2;
machine.getMemory()[0x205] = 0xf0;
machine.getMemory()[0x206] = 0x12;
machine.getMemory()[0x207] = 0x00;

machine.execute(machine.decodeInstruction(machine.fetchInstruction()));
console.log(machine.getRegisters()[0].toString(16));
machine.execute(machine.decodeInstruction(machine.fetchInstruction()));
console.log(machine.getRegisters()[0].toString(16));
machine.execute(machine.decodeInstruction(machine.fetchInstruction()));
console.log(machine.getIndex().toString(16));
machine.execute(machine.decodeInstruction(machine.fetchInstruction()));
console.log(machine.getPC().toString(16));
