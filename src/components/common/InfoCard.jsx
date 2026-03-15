const InfoCard = ({ title, children }) => {
  return (
    <div className="info-card">
      <div className="info-card-title">{title}</div>
      <div className="info-card-divider"></div>
      <div className="info-card-content">{children}</div>
    </div>
  );
};

export default InfoCard;
