import { FONT, FONT_START } from "./font";

// Type for the decoded instruction
type Decoded = {
  type: number;
  X: number;
  Y: number;
  N: number;
  NN: number;
  NNN: number;
};

// Chip8 class: holds the state of the chip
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
  #keyBoard: boolean[];
  #keyPressed: number | undefined;

  constructor() {
    this.#memory = new Uint8Array(4096); // Memory of 4 KB
    this.#memory.set(FONT, FONT_START); // Copies the font to the memory
    this.#registers = new Uint8Array(16); // 16 regs of 8 bits
    this.#stack = new Uint16Array(16); // Stack of 16 bits with 16 positions
    this.#PC = 0x200; // Program Counter that starts at 0x200 (the memory below it is reserved for the chip)
    this.#I = 0; // Index (holds a memory address)
    this.#SP = 0; // Stack Pointer (points to the top of the stack)
    // Timers:
    this.#delayTimer = 0;
    this.#soundTimer = 0;
    this.#display = new Uint8Array(64 * 32); // Screen 64 x 32
    this.#keyBoard = new Array(16).fill(false); // Holds the state of the 16 keys (true = pressed)
    this.#keyPressed = undefined; // The key that FX0A is waiting for (undefined = no key)
  }

  // Getters to access the private fields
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
  getSoundTimer() {
    return this.#soundTimer;
  }

  // Sets a key as pressed (true) or released (false)
  setKey(key: number, isPressed: boolean) {
    this.#keyBoard[key] = isPressed;
  }

  // Cycle function: fetch -> decode -> execute
  cycle() {
    const instruction = this.#fetchInstruction();
    const decInstruction = this.#decodeInstruction(instruction);
    this.#execute(decInstruction);
  }

  // Updates the timers: if a timer is greater than 0, subtracts 1
  updateTimers() {
    if (this.#delayTimer > 0) {
      this.#delayTimer--;
    }
    if (this.#soundTimer > 0) {
      this.#soundTimer--;
    }
  }

  // Execute function: receives the decoded instruction and executes it
  // It's a really big switch case
  #execute(decInstruction: Decoded) {
    const { type, X, Y, N, NN, NNN } = decInstruction;
    switch (type) {
      case 0x0:
        this.#zeroType(NN, NNN);
        break;
      case 0x1:
        // Jumps to NNN
        this.#PC = NNN;
        break;
      case 0x2:
        this.#subroutineJump(NNN);
        break;
      case 0x3:
        // if X === NN, skips the next instruction
        if (this.#registers[X] === NN) this.#PC += 2;
        break;
      case 0x4:
        // if X !== NN, skips the next instruction
        if (this.#registers[X] !== NN) this.#PC += 2;
        break;
      case 0x5:
        // if X === Y, skips the next instruction
        if (this.#registers[X] === this.#registers[Y]) this.#PC += 2;
        break;
      case 0x6:
        // Puts NN in register X
        this.#registers[X] = NN;
        break;
      case 0x7:
        // Adds NN to register X
        this.#registers[X] = this.#registers[X] + NN;
        break;
      case 0x8:
        this.#logicalAndMath8SwitchCase(decInstruction);
        break;
      case 0x9:
        // if X !== Y, skips the next instruction
        if (this.#registers[X] !== this.#registers[Y]) this.#PC += 2;
        break;
      case 0xa:
        // Puts NNN in I
        this.#I = NNN;
        break;
      case 0xb:
        // Jumps to NNN + reg[0]
        this.#PC = NNN + this.#registers[0];
        break;
      case 0xc:
        // X = random number & NN
        this.#registers[X] = this.#getRandomInt(256) & NN;
        break;
      case 0xd:
        this.#drawType(X, Y, N);
        break;
      case 0xe:
        this.#keySkipInstruction(NN, X);
        break;
      case 0xf:
        this.#fTypeSwitchCase(NN, X);
        break;
      default:
        throw new Error("Unknown instruction: " + type);
    }
  }

  // Aux function for the key skip instructions (type E)
  #keySkipInstruction(NN: number, X: number) {
    if (NN === 0x9e) {
      // Skips the next instruction if the key in register X is pressed
      if (this.#keyBoard[this.#registers[X] % 16]) this.#PC += 2;
    } else if (NN === 0xa1) {
      // Skips the next instruction if the key in register X is NOT pressed
      if (!this.#keyBoard[this.#registers[X] % 16]) this.#PC += 2;
    } else {
      throw new Error("Unknown type E instruction.");
    }
  }

  // Aux function for the draw instruction (type D)
  #drawType(X: number, Y: number, N: number) {
    // Wraps the column and row numbers
    const sColumn = this.#registers[X] % 64;
    const sRow = this.#registers[Y] % 32;

    // Register F (15) is used to know if two images touched, so we make sure that it starts at 0
    this.#registers[0xf] = 0;

    // Calls the aux function that has the main logic of the instruction.
    this.#drawOnScreen(N, sColumn, sRow);
  }

  // Aux function to simplify the switch case of the type F instructions
  #fTypeSwitchCase(NN: number, X: number) {
    switch (NN) {
      case 0x1e:
        // Adds reg[X] to I
        this.#I += this.#registers[X];
        break;
      case 0x07:
        // X = delay timer
        this.#registers[X] = this.#delayTimer;
        break;
      case 0x0a: {
        // Waits until a key is pressed AND released, then puts it in reg[X]

        // There is no saved key
        if (this.#keyPressed === undefined) {
          const key = this.#keyBoard.indexOf(true); // -1 if nothing is pressed
          // A key is pressed -> saves it
          if (key !== -1) this.#keyPressed = key;
          this.#PC -= 2; // Waits in both cases
        }
        // The saved key is still down -> waits
        else if (this.#keyBoard[this.#keyPressed]) {
          this.#PC -= 2;
        }
        // The saved key was released -> puts it in reg[X] and continues
        else {
          this.#registers[X] = this.#keyPressed;
          this.#keyPressed = undefined; // Ready for the next FX0A
        }
        break;
      }
      case 0x15:
        // delay timer = X
        this.#delayTimer = this.#registers[X];
        break;
      case 0x18:
        // sound timer = X
        this.#soundTimer = this.#registers[X];
        break;
      case 0x29:
        // Puts in I the address of the character reg[X] (0 to F)
        this.#I = FONT_START + (this.#registers[X] % 16) * 5;
        break;
      case 0x33: {
        // Gets the number from reg[X] and puts its 3 digits in memory, starting at I
        if (this.#I + 2 > 0xfff) {
          throw new Error(
            "Index tried to reach an address outside of the memory",
          );
        }

        const data = this.#registers[X];
        const hundred = Math.floor(data / 100);
        const tenth = Math.floor(data / 10) % 10;
        const unit = data % 10;
        const digits = [hundred, tenth, unit];

        for (let i = 0; i < 3; i++) {
          this.#memory[this.#I + i] = digits[i];
        }

        break;
      }
      case 0x55: {
        // Copies registers 0 to X to the memory, starting at I
        const maxReg = X;

        if (this.#I + maxReg > 0xfff) {
          throw new Error(
            "Index tried to reach an address outside of the memory",
          );
        }

        for (let i = 0; i <= maxReg; i++) {
          this.#memory[this.#I + i] = this.#registers[i];
        }
        break;
      }
      case 0x65: {
        // Copies the memory to registers 0 to X, starting at I
        const maxReg = X;

        if (this.#I + maxReg > 0xfff) {
          throw new Error(
            "Index tried to reach an address outside of the memory",
          );
        }

        for (let i = 0; i <= maxReg; i++) {
          this.#registers[i] = this.#memory[this.#I + i];
        }
        break;
      }
      default:
        throw new Error("Unknown type F instruction.");
    }
  }

  // Aux function to get a random integer from 0 to max - 1
  #getRandomInt(max: number) {
    return Math.floor(Math.random() * max);
  }

  // Aux function to better organize the if-else of the type 0 instructions
  #zeroType(NN: number, NNN: number) {
    if (NN === 0xe0) {
      // 0x00E0 = clear display
      // Makes every pixel equal to 0 (off)
      this.#display = this.#display.fill(0);
    } else if (NNN === 0x0ee && this.#SP > 0) {
      // Ends the function and goes back to the address saved in the stack
      this.#PC = this.#stack[this.#SP - 1];
      this.#SP -= 1;
    } else {
      throw new Error("Unknown type 0 instruction, or the stack is empty.");
    }
  }

  // Aux function to simplify the logic of the subroutine
  #subroutineJump(NNN: number) {
    if (this.#SP === 16) throw new Error("Stack overflow.");
    // Jumps to NNN, but saves the current address to come back later (subroutine)
    this.#stack[this.#SP] = this.#PC; // Saves PC
    this.#SP += 1; // Advances the stack pointer
    this.#PC = NNN;
  }

  // Aux function to simplify the switch inside another switch in the type 8 instructions
  #logicalAndMath8SwitchCase(dec: Decoded) {
    switch (dec.N) {
      case 0x0:
        // X = Y
        this.#registers[dec.X] = this.#registers[dec.Y];
        break;
      case 0x1:
        // X = X OR Y
        this.#registers[dec.X] =
          this.#registers[dec.X] | this.#registers[dec.Y];
        break;
      case 0x2:
        // X = X AND Y
        this.#registers[dec.X] =
          this.#registers[dec.X] & this.#registers[dec.Y];
        break;
      case 0x3:
        // X = X XOR Y
        this.#registers[dec.X] =
          this.#registers[dec.X] ^ this.#registers[dec.Y];
        break;
      case 0x4: {
        // X = X + Y
        const sum = this.#registers[dec.X] + this.#registers[dec.Y];
        // If there is overflow -> reg[F] = 1 (carry)
        const carry = sum > 255 ? 1 : 0;
        this.#registers[dec.X] = sum; // Uint8Array wraps the overflow
        this.#registers[0xf] = carry; // F is always the last one
        break;
      }
      case 0x5: {
        // X = X - Y (unsigned)
        // If X >= Y -> reg[F] = 1
        const flag = this.#registers[dec.X] >= this.#registers[dec.Y] ? 1 : 0;
        this.#registers[dec.X] =
          this.#registers[dec.X] - this.#registers[dec.Y];
        this.#registers[0xf] = flag;
        break;
      }
      case 0x6: {
        // X = X >> 1
        // reg[F] holds the bit that falls out
        const flag = this.#registers[dec.X] & 1;
        this.#registers[dec.X] = this.#registers[dec.X] >> 1;
        this.#registers[0xf] = flag;
        break;
      }
      case 0x7: {
        // X = Y - X (unsigned)
        // If Y >= X -> reg[F] = 1
        const flag = this.#registers[dec.Y] >= this.#registers[dec.X] ? 1 : 0;
        this.#registers[dec.X] =
          this.#registers[dec.Y] - this.#registers[dec.X];
        this.#registers[0xf] = flag;
        break;
      }
      case 0xe: {
        // X = X << 1
        // reg[F] holds the bit that falls out
        const flag = (this.#registers[dec.X] >> 7) & 1;
        this.#registers[dec.X] = this.#registers[dec.X] << 1;
        this.#registers[0xf] = flag;
        break;
      }
      default:
        throw new Error("Unknown N in type 8 instruction.");
    }
  }

  // Aux function for the 0xD instruction
  #drawOnScreen(rows: number, startColumn: number, startRow: number) {
    // Loops through each row (N)
    for (let i = 0; i < rows; i++) {
      // If the row is out of range, break.
      if (startRow + i > 31) break;
      // Loops through each bit of the byte at address I + i
      for (let j = 0; j < 8; j++) {
        // If the column is out of range, continue.
        if (startColumn + j > 63) continue;
        const displayBit =
          this.#display[(startRow + i) * 64 + (startColumn + j)];
        const imageBit = (this.#memory[this.#I + i] >> (7 - j)) & 1;
        // Checks if there is a collision:
        this.#registers[0xf] = (displayBit & imageBit) | this.#registers[0xf];

        // How it works:
        // The current pixel is [Y + i][X + j], but the display is a linear array
        // It does an XOR with the image bit
        // So it flips the pixel if the image bit is 1
        // 7 - j: column 0 (left) gets the first bit on the left
        this.#display[(startRow + i) * 64 + (startColumn + j)] =
          displayBit ^ imageBit;
      }
    }
  }

  // Decode function: responsible for decoding the instruction (it separates the instruction into an object with information)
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

  // Fetch function: responsible for joining two bytes and transforming them into an instruction
  #fetchInstruction() {
    const firstByte = this.#memory[this.#PC];
    const secondByte = this.#memory[this.#PC + 1];

    // Shift left by 8 bits (8 bits = 1 byte)
    // Then OR it with secondByte.
    // ex: 0xA2 and 0xF0 -> 0xA200 (with SL) -> 0xA2F0 (with OR)
    const instruction = (firstByte << 8) | secondByte;

    this.#PC += 2;

    return instruction;
  }
}
