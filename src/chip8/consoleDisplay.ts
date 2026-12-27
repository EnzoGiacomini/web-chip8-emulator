// File with the function responsible for printing the display with console.log
// NOT USED NOW - it was used while building the chip8.
// It still works if you want to try it

// Aux function to build a row from the display
function buildRow(display: Uint8Array, row: number) {
  const displayRow: string[] = Array(64).fill("·");

  for (let i = 0; i < 64; i++) {
    if (display[row * 64 + i] === 1) {
      displayRow[i] = "█";
    }
  }

  return displayRow;
}

// Main function: puts the rows in an array of strings and then joins everything into just one string
export default function consoleDisplay(display: Uint8Array) {
  const rowsOfTheDisplay: string[] = Array(32);

  for (let i = 0; i < 32; i++) {
    rowsOfTheDisplay[i] = buildRow(display, i).join(" ");
  }

  const displayToConsole = rowsOfTheDisplay.join("\n");

  console.log(displayToConsole);
}
