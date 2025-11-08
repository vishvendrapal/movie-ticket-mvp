const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  // Clear existing
  await prisma.booking.deleteMany();
  await prisma.showtime.deleteMany();
  await prisma.movie.deleteMany();

  const m1 = await prisma.movie.create({
    data: {
      title: "The Great Adventure",
      showtimes: {
        create: [
          { datetime: new Date("2025-11-09T12:00:00Z") },
          { datetime: new Date("2025-11-09T15:00:00Z") },
          { datetime: new Date("2025-11-09T20:00:00Z") }
        ]
      }
    },
    include: { showtimes: true }
  });

  const m2 = await prisma.movie.create({
    data: {
      title: "Comedy Nights",
      showtimes: {
        create: [
          { datetime: new Date("2025-11-09T13:00:00Z") },
          { datetime: new Date("2025-11-09T17:00:00Z") },
          { datetime: new Date("2025-11-09T21:00:00Z") }
        ]
      }
    },
    include: { showtimes: true }
  });

  console.log("Seeded movies:", m1.title, m2.title);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

---