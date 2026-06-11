const StatCard = ({ label, value, tone = "info" }) => (
  <div className="card stat-card">
    <p className="stat-label">{label}</p>
    <p className={`stat-value stat-${tone}`}>{value}</p>
  </div>
);

export default StatCard;
