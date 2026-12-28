# CHIP-8 Web Emulator

A CHIP-8 emulator that runs in the browser, built with TypeScript and React.

**Play it here: [chip8-emulator.com](https://www.chip8-emulator.com)**

![The emulator running the game Outlaw](docs/screenshot.png)

## About the project

CHIP-8 is a simple virtual machine from the 1970s, created to make games easier to write. It has only 4 KB of memory, 16 registers, a 64x32 screen and 16 keys.

I made this project to learn how a computer works on the inside: memory, registers, the stack, timers, and how a program becomes instructions.

## Features

- All 34 standard CHIP-8 instructions
- Six games ready to play with one click
- Import your own `.ch8` ROM
- Sound
- A keypad on the screen that lights up when you press the keys
- Speed limit, so games don't run too fast on 120 Hz or 240 Hz screens

## Controls

The CHIP-8 has 16 keys. They use the left side of your keyboard:

| CHIP-8 | Keyboard |
| --- | --- |
| `1` `2` `3` `C` | `1` `2` `3` `4` |
| `4` `5` `6` `D` | `Q` `W` `E` `R` |
| `7` `8` `9` `E` | `A` `S` `D` `F` |
| `A` `0` `B` `F` | `Z` `X` `C` `V` |

### Games

These are the keys on your keyboard:

| Game | Author | How to play |
| --- | --- | --- |
| Pong | David Winter | Left player: `1` up, `Q` down. Right player: `4` up, `R` down |
| Tetris | Fran Dachille | `W` left, `E` right, `Q` rotates, `A` drops |
| Space Invaders | David Winter | `Q` left, `E` right, `W` starts and shoots |
| Outlaw | JohnEarnest | `W` `A` `S` `D` move, `E` shoots |
| Br8kout | SharpenedSpoon | `A` left, `D` right |
| Snake | TimoTriisa | `W` `A` `S` `D` start and move |

## How it works

1. The ROM is copied to the memory, starting at address `0x200`.
2. The chip repeats the same cycle: **fetch** an instruction, **decode** it, and **execute** it.
3. Each frame runs 10 cycles, draws the screen on a canvas, and updates the timers. This happens about 60 times per second.

```text
src/
├── chip8/           The emulator
│   ├── chip8.ts     The chip: memory, registers and instructions
│   ├── main.ts      The game loop, keyboard and sound
│   ├── display.ts   Draws the screen on the canvas
│   ├── ROM.ts       Loads the ROM into the memory
│   └── font.ts      The characters 0 to F
└── components/      The page, in React
```

## Run it on your computer

You need [Node.js](https://nodejs.org).

```bash
git clone https://github.com/EnzoGiacomini/web-chip8-emulator.git
cd web-chip8-emulator
npm install
npm run dev
```

Then open http://localhost:5173.

To check the types and create the final version, run `npm run build`.

## Built with

TypeScript, React, Tailwind CSS and Vite. The site is hosted on Vercel.

## Coming next

- [ ] Fix Snake, which can freeze because it uses two instructions from SUPER-CHIP (`FX75` and `FX85`)
- [ ] A layout for phones, with keys you can touch
- [ ] Pause and restart buttons
- [ ] More games
- [ ] Support for SUPER-CHIP games

## Use of AI

The goal of this project was to learn, so I used as little AI as possible in the emulator. I wrote most of it myself, with AI as a teacher that gave me hints and reviewed my code.

AI helped more with the rest: parts of the page design, the game images, code comments and this documentation.

## Credits

- Outlaw, Br8kout and Snake come from the [CHIP-8 Archive](https://johnearnest.github.io/chip8Archive/).
- The Corax+, Flags, Quirks and Keypad test ROMs come from the [CHIP-8 test suite](https://github.com/Timendus/chip8-test-suite) by Timendus.

## Author

**Enzo Giacomini**, Computer Engineering student at UFPel

[GitHub](https://github.com/EnzoGiacomini) · [LinkedIn](https://www.linkedin.com/in/enzogiacomini/)
