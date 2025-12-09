import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

const render = (selector: string, props: any = {}) => {
  const container = document.querySelector(selector);
  if (!container) {
    console.error("Container not found:", selector);
    return;
  }
  const root = createRoot(container);
  root.render(<App {...props} />);
};

// Attach render function globally
(globalThis as any).MyWidget = { render };
