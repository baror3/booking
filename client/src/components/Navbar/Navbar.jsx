import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar({ user, handleLogout }) {
  return (
    <nav className="navbar">

      <Link to="/" className="navbar-logo">Booking</Link>

      <div className="navbar-links">

        <Link to="/hotels" className="nav-btn">מלונות</Link>

        {user ? (
          <>
            <span>שלום, {user.username}</span>
            <button onClick={handleLogout} className="btn-logout">התנתק</button>
          </>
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