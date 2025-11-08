import prisma from '../../lib/prisma';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ message: 'Method not allowed' });
    return;
  }
  const { movieId, showtimeId, seats } = req.body || {};
  if (!movieId || !showtimeId || !seats?.length) {
    res.status(400).json({ message: 'Missing movieId, showtimeId or seats' });
    return;
  }

  // Normalize seats array
  const seatList = seats.map((s) => String(s).trim()).filter(Boolean);

  // Load existing bookings for showtime and check conflicts
  const existing = await prisma.booking.findMany({
    where: { showtimeId }
  });
  const already = existing.flatMap((b) => (b.seats ? b.seats.split(',') : []));
  const conflict = seatList.find((s) => already.includes(s));
  if (conflict) {
    res.status(409).json({ message: `Seat already booked: ${conflict}` });
    return;
  }

  // Create booking
  const booking = await prisma.booking.create({
    data: {
      showtimeId,
      seats: seatList.join(',')
    }
  });

  res.status(200).json(booking);
}

---