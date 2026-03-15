const assetClasses = ["Equity", "Fixed Income", "FX", "Derivatives"];
const counterparties = [
  "Morgan Stanley",
  "Goldman Sachs",
  "JP Morgan",
  "Citi",
  "Barclays",
  "UBS",
  "Deutsche Bank",
  "HSBC",
  "BNP Paribas",
  "Wells Fargo",
];

export const tradeData = Array.from({ length: 100 }, (_, i) => {
  const randomDate = new Date(
    2026,
    Math.floor(Math.random() * 3), // Jan–Mar
    Math.floor(Math.random() * 28) + 1,
  );

  return {
    tradeId: `TRD${1001 + i}`,
    assetClass: assetClasses[Math.floor(Math.random() * assetClasses.length)],
    notional: Math.floor(Math.random() * 2500000) + 250000,
    pnl: Math.floor(Math.random() * 150000) - 75000,
    volatilityScore: Number((Math.random() * 10).toFixed(1)),
    counterparty:
      counterparties[Math.floor(Math.random() * counterparties.length)],
    date: randomDate.toISOString().split("T")[0],
  };
});
