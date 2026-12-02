import { Suspense, lazy } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import BattleMap from "./pages/BattleMap";
import Characters from "./pages/Characters";
import NotFound from "./pages/NotFound";

const PortraitAudit = import.meta.env.DEV ? lazy(() => import("./pages/PortraitAudit")) : null;

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/battlemap" element={<BattleMap />} />
          <Route path="/characters" element={<Characters />} />
          {PortraitAudit && (
            <Route
              path="/__portrait-audit"
              element={
                <Suspense fallback={null}>
                  <PortraitAudit />
                </Suspense>
              }
            />
          )}
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
