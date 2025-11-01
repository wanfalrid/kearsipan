// Status Badge Component

import "./Badge.css";

const Badge = ({ status, children }) => {
  const getStatusClass = () => {
    switch (status) {
      case "aktif":
        return "badge-success";
      case "inaktif":
        return "badge-warning";
      case "usul-musnah":
        return "badge-danger";
      case "admin":
        return "badge-primary";
      case "staff":
        return "badge-secondary";
      default:
        return "badge-default";
    }
  };

  return (
    <span className={`badge ${getStatusClass()}`}>{children || status}</span>
  );
};

export default Badge;
