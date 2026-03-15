import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Trades from "./pages/Trades";
import RiskSummary from "./pages/RiskSummary";
import AppLayout from "./components/layout/AppLayout";
import { tradeData } from "./data/trades";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AppLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="trades" element={<Trades />} />
            <Route path="risk-summary" element={<RiskSummary />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
