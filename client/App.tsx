import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import AssistantPage from "./pages/Assistant";
import SoilHealthPage from "./pages/SoilHealth";
import WeatherAlertsPage from "./pages/WeatherAlerts";
import PestDetectionPage from "./pages/PestDetection";
import MarketPricesPage from "./pages/MarketPrices";
import FeedbackPage from "./pages/Feedback";
import SettingsPage from "./pages/Settings";
import LoginPage from "./pages/Login";
import { I18nProvider } from "@/i18n";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <I18nProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/assistant" element={<AssistantPage />} />
            <Route path="/soil" element={<SoilHealthPage />} />
            <Route path="/weather" element={<WeatherAlertsPage />} />
            <Route path="/pest" element={<PestDetectionPage />} />
            <Route path="/market" element={<MarketPricesPage />} />
            <Route path="/feedback" element={<FeedbackPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/login" element={<LoginPage />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </I18nProvider>
  </QueryClientProvider>
);

const container = document.getElementById("root")!;
const __win: any = window as any;
if (!__win.__agro_root) {
  __win.__agro_root = createRoot(container);
}
__win.__agro_root.render(<App />);
