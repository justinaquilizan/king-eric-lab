import { NavLink } from "react-router-dom";
import "./HeaderComponent.css";

function HeaderComponent() {
  return (
    <header className="header">
      <div className="header-content">
        <h1 className="header-title">Student Info App</h1>
        <nav className="nav-links">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            <span>Home</span>
          </NavLink>
          <NavLink
            to="/students"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            <span>Students</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default HeaderComponent;
