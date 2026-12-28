import { createRoot } from "react-dom/client";
import App from "./App";
import "./style.css"; // Tailwind

createRoot(document.querySelector("#root")!).render(<App />);
