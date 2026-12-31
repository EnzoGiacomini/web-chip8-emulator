export default function WhatIsChip8() {
  return (
    <section className="flex flex-col items-center gap-4 rounded-2xl bg-green-900 p-8 text-white">
      <h2 className="font-VT323 text-4xl text-yellow-500">What is CHIP-8?</h2>

      {/* max-w-prose keeps the lines short, so they are easy to read */}
      <div className="flex max-w-prose flex-col gap-4">
        <p>
          CHIP-8 is a simple programming language from the 1970s. Joseph
          Weisbecker created it to make games easier to write for small home
          computers, like the COSMAC VIP.
        </p>
        <p>
          CHIP-8 was never a real chip. It is a virtual machine: a program that
          works like a small computer. It has 4 KB of memory, 16 registers, a
          keypad with 16 keys and a black and white screen of 64 x 32 pixels.
        </p>
        <p>
          A CHIP-8 emulator reads a game file, called a ROM, and runs its
          instructions one by one. This emulator runs in your browser. You can
          play classic games like Pong, Tetris and Space Invaders, or open your
          own .ch8 file.
        </p>
      </div>
    </section>
  );
}
