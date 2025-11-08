import useSWR from 'swr';
import MovieCard from '../components/MovieCard';
import { useState } from 'react';

const fetcher = (url) => fetch(url).then((r) => r.json());

export default function Home() {
  const { data, error, mutate } = useSWR('/api/movies', fetcher);
  const [booking, setBooking] = useState(null);

  if (error) return <div>Failed to load movies</div>;
  if (!data) return <div>Loading...</div>;

  return (
    <div style={{ padding: 24, fontFamily: 'Arial, sans-serif' }}>
      <h1>Movie Ticket Booking (MVP)</h1>
      <div style={{ display: 'grid', gap: 16 }}>
        {data.movies.map((m) => (
          <MovieCard
            key={m.id}
            movie={m}
            onBooked={(b) => {
              setBooking(b);
              mutate(); // refresh movies/bookings
            }}
          />
        ))}
      </div>

      {booking && (
        <div style={{ marginTop: 24, padding: 12, border: '1px solid #ccc' }}>
          <h2>Booking Confirmed</h2>
          <pre>{JSON.stringify(booking, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}

---