interface Props {
  hotel: any;
}

export default function HotelCard({ hotel }: Props) {
  return (
    <div className="border rounded p-4 mb-4">
      <h2 className="text-xl font-bold">{hotel.name}</h2>
      <p>{hotel.destination} - {hotel.stars} stars</p>
      <p>From ${Math.min(...hotel.rooms.flatMap((r: any) => r.rates.map((rate: any) => rate.price)))}</p>
      <a href={`/hotels/${hotel.id}`}>View Details</a>
    </div>
  );
}