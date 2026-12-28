import { loadGame } from "../chip8/main";

interface GameProps {
  name: string;
  year: string;
  author: string;
  img: string;
}

export default function Game({ name, year, author, img }: GameProps) {
  return (
    <button
      className="flex flex-row items-center gap-3 border p-2 rounded-md cursor-pointer justify-start w-full bg-green-900 text-white"
      id={`${name}`}
      name={`${name}`}
      type="button"
      onClick={async () => {
        // Finds the ROM in the public files
        const response = await fetch(`/roms/games/${name}.ch8`);

        if (!response.ok) throw new Error("Couldn't load the ROM.");

        // Takes the brute data
        const blob = await response.blob();

        // Make it a File
        const gameFile = new File([blob], name, {
          type: "application/octec-stream",
        });

        loadGame(gameFile);
      }}
    >
      <img src={img} className="h-12 w-12 rounded-md" />
      <div className="flex flex-col text-start justify-center">
        <label className="font-VT323 text-2xl">{name}</label>
        <p className="italic text-[10px] p-0 m-0">
          {author} - {year}
        </p>
      </div>
    </button>
  );
}
