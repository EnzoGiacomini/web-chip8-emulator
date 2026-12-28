type MECHANICS_INFO = {
  game: string;
  mechanics: string;
};

const MECHANICS: MECHANICS_INFO[] = [
  { game: "Pong", mechanics: "Left: 1 up, Q down. Right: 4 up, R down" },
  { game: "Tetris", mechanics: "W, E move, Q rotates, A drops" },
  { game: "Space Invaders", mechanics: "Q, E move, W starts and shoots" },
  { game: "Outlaw", mechanics: "W, A, S, D move, E shoots" },
  { game: "Br8kout", mechanics: "A, D move" },
  { game: "Snake", mechanics: "W, A, S, D start and move" },
];

export default function HowToPlay() {
  return (
    <div className="flex flex-col gap-2 border p-4 rounded-2xl bg-green-900 text-white">
      <h4 className="font-VT323 text-2xl text-center text-yellow-500 ">
        How To Play
      </h4>

      {/* Each row: the game on the left, the mechanics on the right */}
      <div className="flex justify-between gap-4 font-bold">
        <p>Game</p>
        <p>Mechanics</p>
      </div>
      {MECHANICS.map((info) => (
        <div
          key={info.game}
          className="flex justify-between gap-4 border-t border-white/30 pt-2 text-sm"
        >
          <p className="font-VT323 font-bold text-xl">{info.game}</p>
          <p className="text-right">{info.mechanics}</p>
        </div>
      ))}
    </div>
  );
}
