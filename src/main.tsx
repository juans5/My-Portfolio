import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/global.css";
import { I18nProvider } from "@/i18n/I18nProvider";
import App from "./App.tsx";
import { MotionConfig } from "framer-motion";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <I18nProvider>
        <App />
      </I18nProvider>
    </MotionConfig>
  </StrictMode>
);
