// Sidebar Component

import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import "./Sidebar.css";

const Sidebar = () => {
  const location = useLocation();
  const { isAdmin } = useAuth();

  const menuItems = [
    {
      path: "/dashboard",
      icon: "📊",
      label: "Dashboard",
      roles: ["admin", "staff"],
    },
    {
      path: "/archives",
      icon: "📁",
      label: "Arsip",
      roles: ["admin", "staff"],
    },
    {
      path: "/classifications",
      icon: "🏷️",
      label: "Klasifikasi",
      roles: ["admin", "staff"],
    },
    {
      path: "/users",
      icon: "👥",
      label: "User",
      roles: ["admin"],
    },
  ];

  const filteredMenuItems = menuItems.filter((item) => {
    if (item.roles.includes("admin") && !item.roles.includes("staff")) {
      return isAdmin();
    }
    return true;
  });

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h1 className="sidebar-title">📚 Sistem Arsip</h1>
      </div>

      <nav className="sidebar-nav">
        <ul className="sidebar-menu">
          {filteredMenuItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`sidebar-link ${
                  location.pathname === item.path ? "active" : ""
                }`}
              >
                <span className="sidebar-icon">{item.icon}</span>
                <span className="sidebar-label">{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
