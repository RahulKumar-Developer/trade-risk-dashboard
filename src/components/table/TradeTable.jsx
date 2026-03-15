import { RiskBadge } from "../common/RiskBadge";
import { useEffect, useMemo, useState } from "react";

const TradeTable = ({ trades }) => {
  const [sortConfig, setSortConfig] = useState({
    key: null,
    direction: "asc",
  });

  const [searchText, setSearchText] = useState("");
  const [selectedAsset, setSelectedAsset] = useState("");
  const [debounceText, setDebounceText] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const PAGE_SIZE = 8;

  const handleSorting = (key) => {
    setSortConfig((prev) => {
      if (prev.key === key) {
        return {
          key,
          direction: prev.direction === "asc" ? "desc" : "asc",
        };
      }
      return { key, direction: "asc" };
    });
  };

  const processedTrades = useMemo(() => {
    let result = [...trades];
    if (debounceText.trim()) {
      console.log("Serach hits!");
      result = result.filter((trade) =>
        trade.tradeId.toLowerCase().includes(debounceText.trim().toLowerCase()),
      );
    }

    if (selectedAsset) {
      result = result.filter((trade) => trade.assetClass === selectedAsset);
    }

    if (!sortConfig.key) return result;
    result = result.sort((a, b) => {
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];
      if (typeof aValue === "number") {
        return sortConfig.direction === "asc"
          ? aValue - bValue
          : bValue - aValue;
      }
      return sortConfig.direction === "asc"
        ? String(aValue).localCompare(String(bValue))
        : String(bValue).localeCompare(String(aValue));
    });

    return result;
  }, [trades, sortConfig, debounceText, selectedAsset]);

  const paginatedTrades = useMemo(() => {
    const startIndex = (currentPage - 1) * PAGE_SIZE;
    return processedTrades.slice(startIndex, startIndex + PAGE_SIZE);
  }, [processedTrades, currentPage]);

  const totalPages = Math.ceil(processedTrades.length / PAGE_SIZE);
  const pageNumArr = new Array(totalPages).fill(0);

  const handleSearchText = (e) => {
    setSearchText(e.target.value);
  };

  const handleSelectedAsset = (e) => {
    setSelectedAsset(e.target.value);
  };

  const handlePageArrow = (direction) => {
    if (direction === "left") {
      setCurrentPage((prev) => prev - 1);
    } else {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const handleGoToPage = (pageNum) => {
    setCurrentPage(pageNum);
  };

  useEffect(() => {
    let timer = setTimeout(() => {
      setDebounceText(searchText);
    }, 350);

    return () => clearTimeout(timer);
  }, [searchText]);

  useEffect(() => {
    setCurrentPage(1);
  }, [debounceText, selectedAsset, sortConfig]);

  return (
    <div className="trade-table-container">
      <div className="trade-table">
        <table border="1" className="table">
          <thead className="table-header-container">
            <tr>
              <th className="filterHeader">
                Trade Id{" "}
                <input
                  type="text"
                  value={searchText}
                  onChange={handleSearchText}
                  placeholder="Search Trades"
                />
              </th>
              <th>Counter Party</th>
              <th className="filterHeader">
                Asset Class{" "}
                <select value={selectedAsset} onChange={handleSelectedAsset}>
                  <option value="">All</option>
                  <option value="Equity">Equity</option>
                  <option value="Fixed Income">Fixed Income</option>
                  <option value="FX">FX</option>
                  <option value="Derivatives">Derivatives</option>
                </select>
              </th>
              <th
                onClick={() => handleSorting("notional")}
                className="sortingHeader"
              >
                Notional{" "}
                {sortConfig.key === "notional" &&
                  (sortConfig.direction === "asc" ? "▲" : "▼")}
              </th>
              <th
                onClick={() => handleSorting("pnl")}
                className="sortingHeader"
              >
                P&L
                {sortConfig.key === "pnl" &&
                  (sortConfig.direction === "asc" ? "▲" : "▼")}
              </th>
              <th>Risk Level</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {paginatedTrades.map((trade) => {
              return (
                <tr key={trade.tradeId}>
                  <td>{trade.tradeId}</td>
                  <td>{trade.counterparty}</td>
                  <td>{trade.assetClass}</td>
                  <td>{trade.notional}</td>
                  <td>{trade.pnl}</td>
                  <td>{<RiskBadge risk={trade.riskLevel} />}</td>
                  <td>{trade.date}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div>
        <button
          onClick={() => handlePageArrow("left")}
          disabled={currentPage === 1}
        >
          ◀
        </button>
        {pageNumArr.map((_, index) => (
          <span
            className={`${currentPage === index + 1 ? "page-number current-page-number" : "page-number"}`}
            onClick={() => handleGoToPage(index + 1)}
            key={index}
          >
            {index + 1}
          </span>
        ))}
        <button
          onClick={() => handlePageArrow("right")}
          disabled={currentPage === pageNumArr.length}
        >
          ▶
        </button>
      </div>
    </div>
  );
};

export default TradeTable;
