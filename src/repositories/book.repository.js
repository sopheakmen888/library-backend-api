const prisma = require("../prisma");

// ==================================================================
// S6.1 (10 pts) — List books
// ==================================================================
async function listBooks(search) {
  if (search) {
    return prisma.book.findMany({
      where: {
        title: {
          contains: search,
          mode: "insensitive",
        },
      },
      orderBy: { id: "asc" },
    });
  }
  return prisma.book.findMany({
    orderBy: { id: "asc" },
  });
}

// ==================================================================
// S6.3 (15 pts) — Borrow report (RAW SQL REQUIRED)
// ==================================================================
async function getBorrowReport() {
  return prisma.$queryRaw`
    SELECT 
      b."id", 
      b."title", 
      COUNT(l."id")::int AS "timesBorrowed"
    FROM "Book" b
    LEFT JOIN "Loan" l ON b."id" = l."bookId"
    GROUP BY b."id", b."title"
    ORDER BY "timesBorrowed" DESC, b."id" ASC
  `;
}

module.exports = { listBooks, getBorrowReport };