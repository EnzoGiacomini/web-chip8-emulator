import { createRoot } from "react-dom/client";
import App from "./App";
import "./style.css"; // Tailwind
import "./chip8/main"; // the emulator still runs

createRoot(document.querySelector("#root")!).render(<App />);
