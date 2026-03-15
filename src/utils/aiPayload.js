export const buildAiPayload = (trades) => {
  const totalExposure = trades.reduce((sum, trade) => sum + trade.notional, 0);

  const totalPnL = trades.reduce((sum, trade) => sum + trade.pnl, 0);

  const highRiskTrades = trades.filter(
    (trade) => trade.riskLevel === "High",
  ).length;

  const topTrades = [...trades]
    .sort((a, b) => Math.abs(b.pnl) - Math.abs(a.pnl))
    .slice(0, 5)
    .map((trade) => ({
      tradeId: trade.tradeId,
      assetClass: trade.assetClass,
      pnl: trade.pnl,
    }));

  return {
    totalExposure,
    totalPnL,
    highRiskTrades,
    topTrades,
  };
};
