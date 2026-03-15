import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <nav className="sidebar-container">
      <div className="nav-card">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Dashboard
        </NavLink>
      </div>
      <div className="nav-card">
        <NavLink
          to="/trades"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Trades
        </NavLink>
      </div>
      <div className="nav-card">
        <NavLink
          to="/risk-summary"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Risk Summary
        </NavLink>
      </div>
    </nav>
  );
};
export default Sidebar;
