import HowToPlay from "./HowToPlay";
import AboutMe from "./AboutMe";

export default function Info() {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="font-VT323 text-5xl">Info:</h3>
      <HowToPlay />
      <AboutMe />
    </div>
  );
}
