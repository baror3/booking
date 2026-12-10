import { useState, useEffect } from "react";
import "./MyBookingsPage.css";

const API_URL = "http://localhost:3000/api";

export default function MyBookingsPage({ user }) {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    if (!user) return;

    const fetchBookings = async () => {
      try {
        const res = await fetch(`${API_URL}/orders/user/${user.userId}`, {
          headers: {
            Authorization: `Bearer ${user.token}`
          }
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "שגיאה בטעינת ההזמנות");
        setBookings(data);
      } catch (err) {
        setErrorMsg(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [user]);

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm("האם את בטוחה שברצונך לבטל הזמנה זו?")) return;

    setErrorMsg("");
    setSuccessMsg("");
    try {
      const res = await fetch(`${API_URL}/orders/${bookingId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${user.token}`
        }
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "שגיאה בביטול ההזמנה");

      setBookings((prev) => prev.filter((b) => b.id !== bookingId));
      setSuccessMsg(data.message || "ההזמנה בוטלה בהצלחה!");
      setTimeout(() => setSuccessMsg(""), 3000);
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("he-IL");
  };

  if (!user) {
    return <p className="bookings-status">יש להתחבר למערכת כדי לצפות בהזמנות שלך.</p>;
  }

  // חלוקה להזמנות פעילות/קרובות מול הזמנות עבר
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const activeBookings = bookings.filter((b) => new Date(b.endDate) >= today);
  const pastBookings = bookings.filter((b) => new Date(b.endDate) < today);

  return (
    <div className="my-bookings-container">
      <h2>ההזמנות שלי</h2>

      {errorMsg && <p className="bookings-error">{errorMsg}</p>}
      {successMsg && <p className="bookings-success">{successMsg}</p>}

      {loading ? (
        <p className="bookings-status">טוען הזמנות...</p>
      ) : bookings.length === 0 ? (
        <p className="bookings-status">עדיין לא ביצעת הזמנות במערכת.</p>
      ) : (
        <>
          {/* הזמנות פעילות וקרובות */}
          <section className="bookings-section">
            <h3 className="section-title">הזמנות פעילות</h3>
            {activeBookings.length === 0 ? (
              <p className="bookings-empty-sub">אין כרגע הזמנות קרובות</p>
            ) : (
              <div className="bookings-list">
                {activeBookings.map((booking) => (
                  <div key={booking.id} className="booking-card">
                    <div className="booking-card-info">
                      <h3>{booking.room?.hotel?.name || "מלון"}</h3>
                      <p><strong>חדר:</strong> {booking.room?.name}</p>
                      <p>
                        <strong>תאריכים:</strong> {formatDate(booking.startDate)} – {formatDate(booking.endDate)}
                      </p>
                      <p><strong>סה״כ לתשלום:</strong> {booking.totalPrice} ₪</p>
                    </div>
                    <button
                      onClick={() => handleCancelBooking(booking.id)}
                      className="btn-cancel-booking"
                    >
                      ביטול הזמנה
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* היסטוריית הזמנות עבר */}
          {pastBookings.length > 0 && (
            <section className="bookings-section past-section">
              <h3 className="section-title">היסטוריית הזמנות</h3>
              <div className="bookings-list">
                {pastBookings.map((booking) => (
                  <div key={booking.id} className="booking-card past-card">
                    <div className="booking-card-info">
                      <h3>{booking.room?.hotel?.name || "מלון"}</h3>
                      <p><strong>חדר:</strong> {booking.room?.name}</p>
                      <p>
                        <strong>תאריכים:</strong> {formatDate(booking.startDate)} – {formatDate(booking.endDate)}
                      </p>
                      <p><strong>סה״כ שולם:</strong> {booking.totalPrice} ₪</p>
                    </div>
                    <span className="past-badge">הסתיימה</span>
                  </div>
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}