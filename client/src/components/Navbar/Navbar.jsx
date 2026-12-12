import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar({ user, handleLogout }) {
  return (
    <nav className="navbar">

      <Link to="/" className="navbar-logo">Booking</Link>

      <div className="navbar-links">

        <Link to="/hotels" className="nav-btn">מלונות</Link>

        {user ? (
          <div className="user-dropdown">
            <span className="user-greeting">👤 שלום, {user.username} ▾</span>
            <div className="dropdown-content">
              <Link to="/my-bookings" className="dropdown-item">
                צפייה בהזמנות שלי
              </Link>
              <button onClick={handleLogout} className="dropdown-item dropdown-logout">
                התנתק
              </button>
            </div>
          </div>
        ) : (

          <>
            <Link to="/login" className="btn-login">התחברות</Link>
            <Link to="/register" className="btn-register">הרשמה</Link>

          </>
        )}
      </div>
    </nav>
  );
}