import { useEffect, useRef } from "react";
import { connectCanvas } from "../chip8/main";

export default function Screen() {
  const screenRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (screenRef.current) connectCanvas(screenRef.current);
  }, []);

  return (
    <canvas
      ref={screenRef}
      width="640"
      height="320"
      className=" border-8 border-gray-900"
    ></canvas>
  );
}
