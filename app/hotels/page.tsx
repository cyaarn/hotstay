import { prisma } from "@/lib/prisma";
import HotelCard from "@/components/HotelCard";
import Filters from "@/components/Filters";
import { useSearchParams } from "next/navigation";
import { env } from "process";

async function getHotels(searchParams: any) {
  if (env.USE_API === "true") {
    // Call hotelbeds.ts adapter
    return []; // Placeholder
  } else {
    // Local DB query with filters
    const hotels = await prisma.hotel.findMany({
      where: {
        destination: { contains: searchParams.destination },
        // Add date, guest filters logic
      },
      include: {
        rooms: {
          include: { rates: true },
        },
      },
    });
    // Apply sorting, filters
    return hotels;
  }
}

export default async function HotelsPage() {
  const searchParams = useSearchParams();
  const hotels = await getHotels(Object.fromEntries(searchParams));

  return (
    <main className="container mx-auto p-4 grid grid-cols-4 gap-4">
      <Filters />
      <div className="col-span-3">
        {hotels.map((hotel) => (
          <HotelCard key={hotel.id} hotel={hotel} />
        ))}
      </div>
    </main>
  );
}