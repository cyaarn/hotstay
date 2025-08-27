import { prisma } from "@/lib/prisma";

async function getBooking(id: string) {
  return prisma.booking.findUnique({ where: { id } });
}

export default async function Confirmation({ params }: { params: { id: string } }) {
  const booking = await getBooking(params.id);
  return (
    <main>
      <h1>Booking Confirmed!</h1>
      <p>Reference: {booking?.reference}</p>
    </main>
  );
}