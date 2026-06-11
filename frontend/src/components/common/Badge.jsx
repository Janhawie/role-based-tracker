import "./Badge.css";

// tone controls the color: "success" | "danger" | "warning" | "info" | "neutral"
const Badge = ({ children, tone = "neutral" }) => {
  return <span className={`badge badge-${tone}`}>{children}</span>;
};

export default Badge;
