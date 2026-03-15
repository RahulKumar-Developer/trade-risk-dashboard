import Header from "../components/common/Header";
import TradeTable from "../components/table/TradeTable";
import { useTrades } from "../hooks/useTrades";
const Trades = () => {
  const { tradesResponse, loading, error } = useTrades();

  return (
    <div className="trades-container">
      <Header title="Trade Monitor" />
      {loading ? (
        <div className="loading">Loading...</div>
      ) : error ? (
        <div className="error">{error}</div>
      ) : (
        <TradeTable trades={tradesResponse} />
      )}
    </div>
  );
};

export default Trades;
