import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import HomePage from "./Pages/HomePage/HomePage";
import HotelsPage from "./Pages/HotelsPage/HotelsPage";
import HotelDetailsPage from "./Pages/HotelDetailsPage/HotelDetailsPage";
import RoomDetailsPage from "./Pages/RoomDetailsPage/RoomDetailsPage";
import BookingPage from "./Pages/BookingPage/BookingPage";
import LoginForm from "./components/LoginForm/LoginForm";
import RegisterForm from "./components/RegisterForm/RegisterForm";
import MyBookingsPage from "./Pages/MyBookingsPage/MyBookingsPage";

const API_URL = "http://localhost:3000/api";

function App() {
  const navigate = useNavigate();
  const [hotels, setHotels] = useState([]);
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [hotelRooms, setHotelRooms] = useState([]);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // ניהול משתמש מחובר וטוקן
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  const [redirectAfterLogin, setRedirectAfterLogin] = useState(null);

  // שליפת מלונות מהשרת ברגע שהאפליקציה עולה
  useEffect(() => {
    fetch(`${API_URL}/hotels`)
      .then(res => res.json())
      .then(data => setHotels(data))
      .catch(err => console.error("שגיאה בשליפת מלונות:", err));
  }, []);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
    setErrorMsg("");
    if (redirectAfterLogin) {
      navigate(redirectAfterLogin);
      setRedirectAfterLogin(null);
    } else {
      navigate("/");
    }
  };

  const handleLogout = async () => {
    try {
      if (user?.token) {
        await fetch(`${API_URL}/logout`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${user.token}`
          }
        });
      }
    } catch (err) {
      console.error("שגיאה בדיווח התנתקות לשרת:", err);
    } finally {
      setUser(null);
      localStorage.removeItem("user");
      setSuccessMsg("התנתקת בהצלחה!");
      navigate("/");
      setTimeout(() => setSuccessMsg(""), 3000);
    }
  };

  // לחיצה על מעבר לפרטי מלון ושליפת החדרים שלו מהשרת
  const handleSelectHotel = async (hotel) => {
    setSelectedHotel(hotel);
    try {
      const res = await fetch(`${API_URL}/hotels/${hotel.id}/rooms`);
      const rooms = await res.json();
      setHotelRooms(rooms);
      navigate(`/hotels/${hotel.id}`);
    } catch (err) {
      console.error("שגיאה בשליפת חדרים למלון:", err);
    }
  };

  // בדיקה האם המשתמש מחובר בעת לחיצה על "הזמן"
  const handleBookingClick = (room) => {
    setSelectedRoom(room);
    if (!user) {
      setRedirectAfterLogin("/booking");
      navigate("/login");
    } else {
      navigate("/booking");
    }
  };

  return (
    <div dir="rtl" className="app-container">

      {/* סרגל כלים עליון */}
      <Navbar user={user} handleLogout={handleLogout} />
      
      {successMsg && (
        <div className="logout-toast">
          {successMsg}
        </div>
      )}

      {/* תצוגת העמודים */}
      <main className="app-main">

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/hotels" element={<HotelsPage hotels={hotels} handleSelectHotel={handleSelectHotel} />} />
          <Route path="/hotels/:id" element={<HotelDetailsPage selectedHotel={selectedHotel} hotelRooms={hotelRooms} setSelectedRoom={setSelectedRoom} />} />
          <Route path="/rooms/:id" element={<RoomDetailsPage selectedRoom={selectedRoom} handleBookingClick={handleBookingClick} />} />
          <Route path="/booking" element={<BookingPage room={selectedRoom} hotelId={selectedHotel?.id} user={user} onBack={() => navigate("/hotels")} />} />
          <Route path="/login" element={<LoginForm onLoginSuccess={handleLoginSuccess} switchToRegister={() => navigate("/register")} errorMsg={errorMsg} setErrorMsg={setErrorMsg} />} />
          <Route path="/register" element={<RegisterForm onRegisterSuccess={() => navigate("/login")} switchToLogin={() => navigate("/login")} errorMsg={errorMsg} setErrorMsg={setErrorMsg} />} />
          <Route path="/my-bookings" element={<MyBookingsPage user={user} />} />
        </Routes>

      </main>
    </div>
  );
}

export default function RootApp() {
  return (
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
}
