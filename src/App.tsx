import Keypad from "./components/Keypad";
import Title from "./components/Title";
import ROMInput from "./components/ROMInput";
import Screen from "./components/Screen";

export default function App() {
  return (
    <div className="flex flex-col items-center gap-8">
      <Title />
      <ROMInput />
      <div className="flex flex-col gap-10 items-center rounded-4xl p-20 bg-green-900">
        <Screen />
        <Keypad />
      </div>
    </div>
  );
}
