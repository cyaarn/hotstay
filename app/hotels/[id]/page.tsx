import { prisma } from "@/lib/prisma";

async function getHotel(id: string) {
  if (process.env.USE_API === "true") {
    // Hotelbeds content API
    return null;
  }
  return prisma.hotel.findUnique({
    where: { id },
    include: { rooms: { include: { rates: true } } },
  });
}

export default async function HotelDetails({ params }: { params: { id: string } }) {
  const hotel = await getHotel(params.id);
  if (!hotel) return <p>Not found</p>;

  return (
    <main className="container mx-auto p-4">
      <h1 className="text-3xl font-bold">{hotel.name}</h1>
      {/* Gallery, description, amenities */}
      <div>
        {hotel.rooms.map((room) => (
          <div key={room.id}>
            <h3>{room.type}</h3>
            {/* Rates list with Select button to /booking/[rateId] */}
          </div>
        ))}
      </div>
    </main>
  );
}