// Class of chip8 to hold the state of the chip
export default class Chip8 {
  #memory: Uint8Array;
  #registers: Uint8Array;
  #stack: Uint16Array;
  #PC: number;
  #I: number;
  #SP: number;
  #delayTimer: number;
  #soundTimer: number;
  #display: Uint8Array;

  constructor() {
    this.#memory = new Uint8Array(4096); // Memory of 4 KB
    this.#registers = new Uint8Array(16); // 16 regs of 8 bits
    this.#stack = new Uint16Array(16); // Stack of 16 bits with 16 positions
    this.#PC = 0x200; // Program Counter that starts at 0x200 (above it, it's reserved for the chip)
    this.#I = 0; // Index (to hold a memory adress)
    this.#SP = 0; // Stack Pointer (points to the top of the stack)
    // Timers:
    this.#delayTimer = 0;
    this.#soundTimer = 0;
    this.#display = new Uint8Array(64 * 32); // Screen 64 x 32
  }

  getMemory() {
    return this.#memory;
  }

  fetchInstruction() {
    const firstByte = this.#memory[this.#PC];
    const secondByte = this.#memory[this.#PC + 1];

    // Shift left 8 times (8bits = 1 Byte)
    // Then OR it with secondByte.
    // ex: 0xA2 and 0xF0 -> 0xA200 (with SL) -> 0xA2F0 (with OR)
    const instruction = (firstByte << 8) | secondByte;

    this.#PC += 2;

    return instruction;
  }
}
