import Keypad from "./components/Keypad";
import Title from "./components/Title";
import ROMInput from "./components/ROMInput";
import Screen from "./components/Screen";
import GameList from "./components/GameList";
import Info from "./components/Info";
import WhatIsChip8 from "./components/WhatIsChip8";

export default function App() {
  return (
    <div className="flex flex-col gap-8 p-4">
      <Title />

      {/* 3 columns: left (free space), middle (size of the chip-8), right (free space) */}
      <div className="grid grid-cols-[1fr_auto_1fr] gap-8">
        {/* Left */}
        <div className="flex flex-col items-center gap-8 bg-gray-100 rounded-2xl justify-start p-8">
          <ROMInput />
          <GameList />
        </div>

        {/* Middle */}
        <div className="flex flex-col items-center gap-10 rounded-4xl bg-green-900 p-10">
          <Screen />
          <Keypad />
        </div>

        {/* Right: empty for now */}
        <div className="flex flex-col items-center gap-8 bg-gray-100 rounded-2xl justify-start p-8">
          <Info />
        </div>
      </div>

      <WhatIsChip8 />
    </div>
  );
}
