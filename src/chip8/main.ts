import loadROM from "./ROM";

// Inicialize the memory of chip8.
// Memory is 4 KB (kilobytes), who is equals to 4096 x 8 bits.
// It is const because the adress of the memory is const, but it can be modified.
const memory = new Uint8Array(4096);

// Inicialize the registers of chip8
// It's 16 regs of 8 bits.
const NUMBER_OF_REGISTERS = 16;
const registers = new Uint8Array(NUMBER_OF_REGISTERS);

// Stack
const stack = new Uint16Array(16);

// PC = Program Counter (flow control)
let PC = 0x200;
// I = Index Register (holds a memory adress)
let I = 0;
// SP = Stack Pointer (sub-rotine)
let SP = 0;

// Timers:
let delayedTimer = 0;
let soundTimer = 0;

// Screen:
const SCREEN_WIDTH = 32;
const SCREEN_HEIGHT = 64;
// dp = DISPLAY
const dp = new Uint8Array(SCREEN_HEIGHT * SCREEN_WIDTH);
