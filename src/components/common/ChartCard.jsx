const ChartCard = ({ title, children, className = "" }) => {
  return (
    <div className={`chart-card ${className}`}>
      <div className="chart-title">{title}</div>
      <div className="chart-divider"></div>
      <div className="chart-content">{children}</div>
    </div>
  );
};

export default ChartCard;
