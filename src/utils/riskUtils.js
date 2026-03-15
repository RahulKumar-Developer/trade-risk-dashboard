export const calculateRiskLevel = (volatilityScore) => {
  if (volatilityScore > 7) return "High";
  if (volatilityScore > 4) return "Medium";
  return "Low";
};

export const formatNumber = (value) => {
  if (Math.abs(value) >= 1000000) {
    return `${(value / 1000000).toFixed(2)}M`;
  }

  if (Math.abs(value) >= 1000) {
    return `${(value / 1000).toFixed(1)}K`;
  }

  return value;
};
