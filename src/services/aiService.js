import { buildAiPayload } from "../utils/aiPayload";

export const generateRiskSummary = async (trades) => {
  const { totalExposure, totalPnL, highRiskTrades, topTrades } =
    buildAiPayload(trades);

  const prompt = `
Return ONLY valid JSON in this format:
{
  "overallRisk": "",
  "topRiskDrivers": [],
  "anomalies": [],
  "recommendation": ""
}

Trade summary:
Total Exposure: ${totalExposure}
Total PnL: ${totalPnL}
High Risk Trades: ${highRiskTrades}
Top Trades: ${JSON.stringify(topTrades)}
`;

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${import.meta.env.VITE_GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: prompt,
                },
              ],
            },
          ],
        }),
      },
    );

    const jsonResponse = await response.json();

    const text = jsonResponse.candidates[0].content.parts[0].text;

    const parsed = JSON.parse(text);

    return {
      ...parsed,
      source: "live-ai",
    };
  } catch (error) {
    console.error("Gemini API unavailable:", error);

    return {
      overallRisk:
        highRiskTrades > 20 ? "High" : highRiskTrades > 10 ? "Medium" : "Low",

      topRiskDrivers: [
        totalExposure > 10000000
          ? "High overall exposure"
          : "Moderate portfolio exposure",

        totalPnL < 0
          ? "Negative PnL trend observed"
          : "Stable profitability profile",
      ],

      anomalies: topTrades.map(
        (trade) =>
          `${trade.assetClass} trade ${trade.tradeId} shows notable pnl movement`,
      ),

      recommendation:
        totalPnL < 0
          ? "Review high-volatility positions and rebalance exposure."
          : "Continue monitoring current trade allocation.",

      source: "fallback",
    };
  }
};
