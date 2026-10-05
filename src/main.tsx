import { createRoot } from "react-dom/client";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Page } from "./site/page";
import "./kom/index.css";
import "./site/site.css";

createRoot(document.getElementById("root")!).render(
  <TooltipProvider>
    <Page />
    <Toaster />
  </TooltipProvider>,
);
