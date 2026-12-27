interface DigitProps {
  digit: string; // The chip8 key
  computerKey: string; // The key to press on the computer
}

export default function Digit({ digit, computerKey }: DigitProps) {
  return (
    <div className="relative flex h-14 w-14 items-center justify-center rounded-xl border border-black bg-white text-3xl shadow-md shadow-gray-500">
      {digit}
      <span className="absolute right-1.5 bottom-0.5 text-xs text-gray-500">
        {computerKey}
      </span>
    </div>
  );
}
