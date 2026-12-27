const PROGRAM_START = 0x200; // The memory before 0x200 is reserved for the chip8.

// Auxiliary function to return an array of bytes from a file
async function ROMtoArrayOfBytes(file: File) {
  const buffer = await file.arrayBuffer();
  const bytes = new Uint8Array(buffer);

  return bytes;
}

// Auxiliary function that copies the array of bytes to the memory
function bytesToMemory(bytes: Uint8Array, memory: Uint8Array) {
  // Checks if the ROM is too big for the memory
  if (bytes.length > memory.length - PROGRAM_START) {
    throw new Error("ROM is too big.");
  }

  for (let i = 0; i < bytes.length; i++) {
    memory[PROGRAM_START + i] = bytes[i];
  }
}

// Main function
// It gets the file and a reference to the memory. Then it moves every byte to a position in the memory.
export default async function loadROM(file: File, memory: Uint8Array) {
  if (!file) throw new Error("There was an error with the ROM file");
  const bytes = await ROMtoArrayOfBytes(file);

  bytesToMemory(bytes, memory);
}
