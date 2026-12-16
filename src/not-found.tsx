import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Analytics } from "@vercel/analytics/react";
import "./styles/global.css";
import { I18nProvider } from "@/i18n/I18nProvider";
import { NotFound } from "@/features/not-found/NotFound";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <I18nProvider>
      <NotFound />
    </I18nProvider>
    <Analytics />
  </StrictMode>
);
