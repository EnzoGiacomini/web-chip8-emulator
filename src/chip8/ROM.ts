const PROGRAM_START = 0x200; // Before 0x200 is just for the chip8.

// Auxiliary function to return an array of bytes from a file
async function ROMtoArrayOfBytes(file: File) {
  const buffer = await file.arrayBuffer();
  const bytes = new Uint8Array(buffer);

  return bytes;
}

function bytesToMemory(bytes: Uint8Array, memory: Uint8Array) {
  // Checks if the ROM is bigger than the memory can handle.
  if (bytes.length > memory.length - PROGRAM_START) {
    throw new Error("ROM is too big.");
  }

  for (let i = 0; i < bytes.length; i++) {
    memory[PROGRAM_START + i] = bytes[i];
  }
}

// Main function
// It gets the file and memory reference. So it move every byte to a position of the memory.
export default async function loadROM(file: File, memory: Uint8Array) {
  if (!file) throw new Error("There was an error with the file of the ROM");
  const bytes = await ROMtoArrayOfBytes(file);

  bytesToMemory(bytes, memory);
}
