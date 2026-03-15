export const formatNumber = (value) => {
  if (Math.abs(value) >= 1000000) {
    return `${(Math.abs(value) / 1000000).toFixed(2)}M`;
  }

  if (Math.abs(value) >= 1000) {
    return `${(Math.abs(value) / 1000).toFixed(1)}K`;
  }

  return Math.abs(value);
};
