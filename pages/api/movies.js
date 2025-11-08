import prisma from '../../lib/prisma';

export default async function handler(req, res) {
  // Return movies and showtimes, and for each showtime a list of booked seats
  const movies = await prisma.movie.findMany({
    include: {
      showtimes: {
        include: {
          bookings: true
        }
      }
    }
  });

  const result = movies.map((m) => ({
    id: m.id,
    title: m.title,
    createdAt: m.createdAt,
    showtimes: m.showtimes.map((s) => ({
      id: s.id,
      datetime: s.datetime,
      // flatten booked seats from bookings
      bookedSeats: s.bookings.flatMap((b) => (b.seats ? b.seats.split(',') : []))
    }))
  }));

  res.status(200).json({ movies: result });
}

---