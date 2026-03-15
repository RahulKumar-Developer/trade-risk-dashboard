import { useEffect, useState } from "react";
import { fetchTrades } from "../services/api";
import { calculateRiskLevel } from "../utils/riskUtils";
export const useTrades = () => {
  const [tradesResponse, setTradesResponse] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const trades = await fetchTrades();
        const riskedUpdatedData = trades.map((trade) => {
          return {
            ...trade,
            riskLevel: calculateRiskLevel(trade.volatilityScore),
          };
        });
        setTradesResponse(riskedUpdatedData);
      } catch (error) {
        setError(error.message || "Something went wrong!");
        setLoading(false);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return { tradesResponse, loading, error };
};
