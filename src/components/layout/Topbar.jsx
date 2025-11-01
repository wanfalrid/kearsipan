// Topbar Component

import { useAuth } from "../../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import "./Topbar.css";

const Topbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    if (window.confirm("Apakah Anda yakin ingin logout?")) {
      logout();
      navigate("/login");
    }
  };

  return (
    <header className="topbar">
      <div className="topbar-content">
        <div className="topbar-left">
          <h2 className="topbar-greeting">
            Selamat datang, <strong>{user?.name}</strong>
          </h2>
        </div>

        <div className="topbar-right">
          <div className="user-info">
            <div className="user-avatar">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div className="user-details">
              <div className="user-name">{user?.name}</div>
              <div className="user-role">{user?.role}</div>
            </div>
          </div>

          <button className="logout-btn" onClick={handleLogout} title="Logout">
            🚪 Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
