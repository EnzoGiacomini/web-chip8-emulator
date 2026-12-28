export default function Title() {
  return (
    <div className="flex flex-col text-center justify-center items-center gap-4">
      <h1 className="font-bold text-5xl font-VT323">
        Welcome to the chip-8 emulator!
      </h1>
      <p className="font-light italic w-1/2">
        This website is a personal project to practice and improve my knowledge
        of low-level and high-level programming.{" "}
        <a
          href="https://github.com/EnzoGiacomini/web-chip8-emulator"
          target="_blank"
          className="underline"
        >
          GitHub repo here!
        </a>
      </p>
    </div>
  );
}
