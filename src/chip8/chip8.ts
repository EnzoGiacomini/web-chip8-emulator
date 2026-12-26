// Type of object to the decoded instruction
type Decoded = {
  type: number;
  X: number;
  Y: number;
  N: number;
  NN: number;
  NNN: number;
};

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

  getRegisters() {
    return this.#registers;
  }

  getIndex() {
    return this.#I;
  }

  getPC() {
    return this.#PC;
  }

  getDisplay() {
    return this.#display;
  }

  // Cycle function: fetch -> decode -> execute
  cycle() {
    const instruction = this.#fetchInstruction();
    const decInstruction = this.#decodeInstruction(instruction);
    this.#execute(decInstruction);
  }

  // Execute function: receive the decoded instruction and execute based on the instruction
  #execute(decInstruction: Decoded) {
    const { type, X, Y, N, NN, NNN } = decInstruction;
    switch (type) {
      case 0x0:
        if (NN === 0xe0) {
          // 0x00E0 = clear display
          // Make every bit equals 0 (off)
          this.#display = this.#display.fill(0);
        } else {
          throw new Error("PC went to empty memory.");
        }
        break;
      case 0x1:
        // Jump to NNN
        this.#PC = NNN;
        break;
      case 0x6:
        // Put NN in register X
        this.#registers[X] = NN;
        break;
      case 0x7:
        // Add NN in register X
        this.#registers[X] = this.#registers[X] + NN;
        break;
      case 0xa:
        // Put NNN in I
        this.#I = NNN;
        break;
      case 0xd:
        // Wraps row and column number
        const sColumn = this.#registers[X] % 64;
        const sRow = this.#registers[Y] % 32;

        // Register F (16) is used to know if two images touched, so we guarante that It is 0
        this.#registers[0xf] = 0;

        // Calls the aux function that have the main logic of the instruction.
        // % to wrap the X and Y
        this.#drawOnScreen(N, sColumn, sRow);
        break;
      default:
        throw new Error("Unknow Instruction: " + type);
    }
  }

  // Aux function from 0xD instruction
  #drawOnScreen(rows: number, startColumn: number, startRow: number) {
    // Loops each row (N)
    for (let i = 0; i < rows; i++) {
      // If the row is out of range, break.
      if (startRow + i > 31) break;
      // Loops each bit of the memory adress from I
      for (let j = 0; j < 8; j++) {
        // If the column is out of range, continue.
        if (startColumn + j > 63) continue;
        const displayBit =
          this.#display[(startRow + i) * 64 + (startColumn + j)];
        const imageBit = (this.#memory[this.#I + i] >> (7 - j)) & 1;
        // Checking if there is a colision:
        this.#registers[0xf] = (displayBit & imageBit) | this.#registers[0xf];

        // How it works:
        // The current bit is [Y + i][X + j] in linear array logic
        // It does a XOR with the bit of the memory adress from I
        // So it flips the bit
        // 7 - j: column 0 (left) gets the first bit on the left
        this.#display[(startRow + i) * 64 + (startColumn + j)] =
          displayBit ^ imageBit;
      }
    }
  }

  // Decode function: responsable for decode the instruction (to separate the instruction in an object of informations)
  #decodeInstruction(instruction: number) {
    // ex: 0xA2F0
    const type = instruction >> 12; // type = first digit (A)
    const X = (instruction >> 8) & 0x0f; // X = second digit (2)
    const Y = (instruction >> 4) & 0x0f; // Y = third digit (F)
    const N = instruction & 0x0f; // N = last digit (0)
    const NN = instruction & 0xff; // NN = last two digits (F0)
    const NNN = instruction & 0xfff; // NNN = last three digits (2F0)

    const decodedInstruction = { type, X, Y, N, NN, NNN };

    return decodedInstruction;
  }

  // Fetch function: responsable for join two bytes and transform it into an instruction
  #fetchInstruction() {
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
