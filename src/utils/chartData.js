export const getExposureData = (trades) => {
  const assetMap = new Map();

  for (let trade of trades) {
    if (assetMap.has(trade.assetClass)) {
      assetMap.set(
        trade.assetClass,
        assetMap.get(trade.assetClass) + trade.notional,
      );
    } else {
      assetMap.set(trade.assetClass, trade.notional);
    }
  }

  return Array.from(assetMap, ([assetClass, exposure]) => ({
    assetClass,
    exposure,
  }));
};

export const getPnlTrendData = (trades) => {
  const assetMap = new Map();

  for (let trade of trades) {
    if (assetMap.has(trade.date)) {
      assetMap.set(trade.date, assetMap.get(trade.date) + trade.pnl);
    } else {
      assetMap.set(trade.date, trade.pnl);
    }
  }

  return Array.from(assetMap, ([date, pnl]) => ({
    date,
    pnl,
  }));
};

export const getRiskDistributionData = (trades) => {
  const assetMap = new Map();

  for (let trade of trades) {
    if (assetMap.has(trade.riskLevel)) {
      assetMap.set(trade.riskLevel, assetMap.get(trade.riskLevel) + 1);
    } else {
      assetMap.set(trade.riskLevel, 0);
    }
  }

  return Array.from(assetMap, ([riskLevel, occurences]) => ({
    riskLevel,
    occurences,
  }));
};
