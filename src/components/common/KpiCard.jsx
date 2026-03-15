const KpiCard = ({ title, value }) => {
  console.log("Title:", title, "Value:", value);
  return (
    <div className="kpi-card">
      <div className="kpi-card-title">{title}</div>
      <div
        className={`${title === "High Risk Trades" ? "kpi-card-positive-value" : "kpi-card-value"}`}
      >
        {title === "High Risk Trades" ? value : `$${value}`}
      </div>
    </div>
  );
};

export default KpiCard;
