import React, { useState } from "react";

export default function MovieCard({ movie, onBooked }) {
  const [selectedShowtime, setSelectedShowtime] = useState(movie.showtimes[0]?.id || "");
  const [selectedSeats, setSelectedSeats] = useState([]);

  function toggleSeat(seat) {
    setSelectedSeats((s) =>
      s.includes(seat) ? s.filter((x) => x !== seat) : [...s, seat]
    );
  }

  async function book() {
    if (!selectedSeats.length) return alert("Select at least one seat");
    const res = await fetch("/api/book", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        movieId: movie.id,
        showtimeId: selectedShowtime,
        seats: selectedSeats
      })
    });
    const data = await res.json();
    if (res.ok) {
      onBooked(data);
      setSelectedSeats([]);
    } else {
      alert("Booking failed: " + (data.message || "unknown"));
    }
  }

  // Build a simple seat grid 5 rows x 8 cols = 40 seats
  const seats = Array.from({ length: 40 }).map((_, i) => {
    const seatId = `R${Math.floor(i / 8) + 1}S${(i % 8) + 1}`;
    // Check if seat is booked for this showtime
    const isBooked = movie.bookedSeats?.includes(seatId);
    const isSelected = selectedSeats.includes(seatId);
    return { seatId, index: i, isBooked, isSelected };
  });

  return (
    <div style={{ border: "1px solid #ddd", padding: 12, borderRadius: 6 }}>
      <h3>{movie.title}</h3>

      <div>
        <label>Showtime: </label>
        <select
          value={selectedShowtime}
          onChange={(e) => setSelectedShowtime(e.target.value)}
        >
          {movie.showtimes.map((s) => (
            <option key={s.id} value={s.id}>
              {new Date(s.datetime).toLocaleString()}
            </option>
          ))}
        </select>
      </div>

      <div style={{ marginTop: 8 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(8, 36px)", gap: 6 }}>
          {seats.map(({ seatId, index, isBooked, isSelected }) => (
            <button
              key={seatId}
              onClick={() => !isBooked && toggleSeat(seatId)}
              disabled={isBooked}
              style={{
                width: 36,
                height: 36,
                background: isBooked ? "#b0b0b0" : isSelected ? "#2b8a3e" : "#f0f0f0",
                border: "1px solid #ccc",
                borderRadius: 4,
                cursor: isBooked ? "not-allowed" : "pointer"
              }}
              title={seatId}
            >
              {index + 1}
            </button>
          ))}
        </div>
      </div>

      <div style={{ marginTop: 8 }}>
        <button onClick={book} style={{ padding: "8px 12px" }}>
          Book {selectedSeats.length ? `(${selectedSeats.length})` : ""}
        </button>
      </div>
    </div>
  );
}

---