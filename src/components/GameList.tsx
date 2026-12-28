import Game from "./Game";
const IMG_PATH = "/gamesImg/";

type GAME_INFO = {
  name: string;
  year: string; // Text, because some years are not exact (199x)
  author: string;
  img: string;
};

// The name must be the same as the ROM file (public/roms/games) and the image (public/gamesImg)
const GAMES: GAME_INFO[] = [
  {
    name: "Pong",
    year: "1990",
    author: "David Winter",
    img: IMG_PATH.concat("Pong.png"),
  },
  {
    name: "Tetris",
    year: "1991",
    author: "Fran Dachille",
    img: IMG_PATH.concat("Tetris.png"),
  },
  {
    name: "Space Invaders",
    year: "Unknown year",
    author: "David Winter",
    img: IMG_PATH.concat("Space Invaders.png"),
  },
  {
    name: "Outlaw",
    year: "2014",
    author: "JohnEarnest",
    img: IMG_PATH.concat("Outlaw.png"),
  },
  {
    name: "Br8kout",
    year: "2014",
    author: "SharpenedSpoon",
    img: IMG_PATH.concat("Br8kout.png"),
  },
  {
    name: "Snake",
    year: "2014",
    author: "TimoTriisa",
    img: IMG_PATH.concat("Snake.png"),
  },
];

export default function GameList() {
  return (
    <div className="flex flex-col gap-8">
      <p className="font-VT323 text-xl text-center">
        List of click-and-play games:
      </p>
      <div className="flex flex-col gap-3">
        {GAMES.map((game) => (
          <Game
            key={game.name}
            name={game.name}
            year={game.year}
            author={game.author}
            img={game.img}
          />
        ))}
      </div>
    </div>
  );
}
