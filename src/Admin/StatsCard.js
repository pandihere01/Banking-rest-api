const StatsCard = ({ title, value, color , onClick}) => {
  return (
    <div className={`stats-card clickable ${color}`} onClick={onClick}>
      <p className="stats-title">{title}</p>
      <h2 className="stats-value">{value}</h2>
    </div>
  );
};

export default StatsCard;
