export const RiskBadge = ({ risk }) => {
  return (
    <div
      className={`
        risk-badge ${
          risk === "High"
            ? "risk-badge-high"
            : risk === "Medium"
              ? "risk-badge-medium"
              : "risk-badge-low"
        }
      `}
    >
      {risk}
    </div>
  );
};
