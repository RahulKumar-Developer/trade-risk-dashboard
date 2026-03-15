import { useState } from "react";
import Header from "../components/common/Header";
import InfoCard from "../components/common/InfoCard";
import { useTrades } from "../hooks/useTrades";
import { generateRiskSummary } from "../services/aiService";

const RiskSummary = () => {
  const [summary, setSummary] = useState(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState(null);

  const { tradesResponse, loading, error } = useTrades();
  const handleGenerate = async () => {
    try {
      setAiLoading(true);
      setAiError(null);

      const result = await generateRiskSummary(tradesResponse);

      setSummary(result);
    } catch (err) {
      setAiError("Failed to generate summary");
    } finally {
      setAiLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading trades...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="risk-summary-container">
      <Header title="AI Risk Summary" />

      <div className="risk-summary-action">
        <button className="generate-risk-summary-btn" onClick={handleGenerate}>
          Generate Risk Summary
        </button>
      </div>

      {aiLoading && (
        <InfoCard title="Generating Summary">
          Generating AI-based risk summary...
        </InfoCard>
      )}

      {aiError && <InfoCard title="Failed to generate summary">Retry</InfoCard>}

      {!aiLoading && !aiError && summary && (
        <div className="risk-summary-cards">
          <InfoCard title="Overall Risk">
            <div>{summary.overallRisk}</div>
          </InfoCard>

          <InfoCard title="Top Risk Drivers">
            <ul>
              {summary.topRiskDrivers.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </InfoCard>

          <InfoCard title="Anomalies">
            <ul>
              {summary.anomalies.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </InfoCard>

          <InfoCard title="Recommendation">
            <div>{summary.recommendation}</div>
          </InfoCard>
          <div className="risk-summary-footer">
            {summary.source === "live-ai"
              ? "AI-generated summary"
              : "Fallback AI summary generated due to live service unavailability"}
          </div>
        </div>
      )}
    </div>
  );
};

export default RiskSummary;
