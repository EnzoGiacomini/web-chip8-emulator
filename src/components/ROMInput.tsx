import { FileInput } from "lucide-react";
import { loadGame } from "../chip8/main";

export default function ROMInput() {
  return (
    <div className="flex flex-col items-center p-3 border rounded-2xl bg-green-900 text-white">
      <p className="font-VT323 text-xl">Import your own ROM here: </p>
      <label htmlFor="ROM-Input" className="flex cursor-pointer">
        <FileInput className="h-15 w-15 m-2 p-2 border rounded-2xl text-yellow-500" />
      </label>
      <input
        type="file"
        id="ROM-Input"
        name="ROM-Input"
        accept=".ch8"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) loadGame(file);
        }}
      />
    </div>
  );
}
