import { tradeData } from "../data/trades";

export const fetchTrades = async () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const shouldFail = Math.random() < 0.1; // 10% failure simulation

      if (shouldFail) {
        reject(new Error("Failed to fetch trades! Please Try Again! 😔"));
      } else {
        resolve(tradeData);
      }
    }, 500);
  });
};
