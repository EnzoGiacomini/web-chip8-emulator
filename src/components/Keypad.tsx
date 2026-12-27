import Digit from "./Digit";

// Both lists have the same order: the first chip8 key uses the first computer key
const CHIP8_KEYS = "123C456D789EA0BF".split("");
const COMPUTER_KEYS = "1234QWERASDFZXCV".split("");

export default function Keypad() {
  return (
    <div className="grid grid-cols-4 gap-4">
      {CHIP8_KEYS.map((digit, i) => (
        <Digit key={digit} digit={digit} computerKey={COMPUTER_KEYS[i]} />
      ))}
    </div>
  );
}
