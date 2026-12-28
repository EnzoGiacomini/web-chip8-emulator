import { useEffect, useState } from "react";
import Digit from "./Digit";

// Both lists have the same order: the first chip8 key uses the first computer key
const CHIP8_KEYS = "123C456D789EA0BF".split("");
const COMPUTER_KEYS = "1234QWERASDFZXCV".split("");

export default function Keypad() {
  const [pressedKeys, setPressedKeys] = useState<string[]>([]);

  // Runs once, when the keypad appears on the page
  useEffect(() => {
    // Adds the key to the list, if it isn't there yet
    function handleKeyDown(e: KeyboardEvent) {
      const key = e.key.toUpperCase();
      setPressedKeys((keys) => (keys.includes(key) ? keys : [...keys, key]));
    }

    // Removes the key from the list
    function handleKeyUp(e: KeyboardEvent) {
      const key = e.key.toUpperCase();
      setPressedKeys((keys) => keys.filter((k) => k !== key));
    }

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    // Cleans up when the keypad leaves the page
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, []);

  return (
    <div className="grid grid-cols-4 gap-4">
      {CHIP8_KEYS.map((digit, i) => (
        <Digit
          key={digit}
          digit={digit}
          computerKey={COMPUTER_KEYS[i]}
          isPressed={pressedKeys.includes(COMPUTER_KEYS[i])}
        />
      ))}
    </div>
  );
}
