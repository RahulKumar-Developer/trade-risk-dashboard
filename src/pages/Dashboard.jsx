import Header from "../components/common/Header";
import KpiCard from "../components/common/KpiCard";
import { useTrades } from "../hooks/useTrades";
import { useMemo } from "react";
import { formatNumber } from "../utils/formatNumber";
import ChartCard from "../components/common/ChartCard";
import ExposureBarChart from "../components/charts/ExposureBarChart";
import PnlLineChart from "../components/charts/PnlLineChart";
import RiskPieChart from "../components/charts/RiskPieChart";
import {
  getExposureData,
  getPnlTrendData,
  getRiskDistributionData,
} from "../utils/chartData";
const Dashboard = () => {
  const { tradesResponse, loading, error } = useTrades();
  const exposureData = getExposureData(tradesResponse);
  const pnLTrendData = getPnlTrendData(tradesResponse);
  const riskDistributionData = getRiskDistributionData(tradesResponse);
  console.log("Trades:", tradesResponse);
  const totalExposure = useMemo(() => {
    let sum = 0;
    tradesResponse.forEach((trade) => {
      sum = sum + trade.notional;
    });
    return sum;
  }, [tradesResponse]);
  const totalPnL = useMemo(() => {
    let sum = 0;
    tradesResponse.forEach((trade) => {
      sum = sum + trade.pnl;
    });
    return sum;
  }, [tradesResponse]);
  const totalHighRiskTrades = useMemo(() => {
    const highRiskTrades = tradesResponse.filter(
      (trade) => trade.riskLevel === "High",
    );
    return highRiskTrades.length;
  }, [tradesResponse]);
  const kpiCards = [
    { title: "Total Exposure", value: formatNumber(totalExposure) },
    { title: "Total PnL", value: formatNumber(totalPnL) },
    { title: "High Risk Trades", value: formatNumber(totalHighRiskTrades) },
  ];
  return (
    <div className="dashboard-container">
      <Header title="Trade Risk Dashboard" />
      <main className="kpi-card-container">
        {kpiCards.map((card) => (
          <KpiCard key={card.title} title={card.title} value={card.value} />
        ))}
      </main>
      <section className="charts-grid">
        <ChartCard title="Exposure by Asset Class">
          <ExposureBarChart data={exposureData} />
        </ChartCard>

        <ChartCard title="PnL Trend">
          <PnlLineChart data={pnLTrendData} />
        </ChartCard>

        <ChartCard title="Risk Distribution" className="chart-full-width">
          <RiskPieChart data={riskDistributionData} />
        </ChartCard>
      </section>
    </div>
  );
};

export default Dashboard;
