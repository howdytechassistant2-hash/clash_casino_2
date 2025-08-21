import { BrowserRouter, Routes, Route } from "react-router-dom";

import Index from "./pages/Index";
import Rewards from "./pages/Rewards";
import NotFound from "./pages/NotFound";
import Navigation from "./components/Navigation";

export default function App() {
  return (
    <BrowserRouter>
      <Navigation />
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/rewards" element={<Rewards />} />
        {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
