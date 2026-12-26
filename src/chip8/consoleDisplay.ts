// File of function responsable for print the display on console.log

// Aux function to give the row equals the memory
function buildRow(display: Uint8Array, row: number) {
  const displayRow: string[] = Array(64).fill("·");

  for (let i = 0; i < 64; i++) {
    if (display[row * 64 + i] === 1) {
      displayRow[i] = "█";
    }
  }

  return displayRow;
}

// Main function: joins the rows in a array of string and then join everything in just one string
export default function consoleDisplay(display: Uint8Array) {
  const rowsOfTheDisplay: string[] = Array(32);

  for (let i = 0; i < 32; i++) {
    rowsOfTheDisplay[i] = buildRow(display, i).join(" ");
  }

  const displayToConsole = rowsOfTheDisplay.join("\n");

  console.log(displayToConsole);
}
