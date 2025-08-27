"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const schema = z.object({
  destination: z.string().min(1),
  checkIn: z.date(),
  checkOut: z.date(),
  guests: z.number().min(1),
  rooms: z.number().min(1),
});

type FormData = z.infer<typeof schema>;

interface Props {
  onSubmit: (data: FormData) => void;
}

export default function SearchForm({ onSubmit }: Props) {
  const { register, handleSubmit } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-5 gap-4">
      <div>
        <Label>Destination</Label>
        <Input {...register("destination")} />
      </div>
      <div>
        <Label>Check-in</Label>
        <Input type="date" {...register("checkIn")} />
      </div>
      <div>
        <Label>Check-out</Label>
        <Input type="date" {...register("checkOut")} />
      </div>
      <div>
        <Label>Guests</Label>
        <Input type="number" {...register("guests")} />
      </div>
      <div>
        <Label>Rooms</Label>
        <Input type="number" {...register("rooms")} />
      </div>
      <Button type="submit" className="col-span-5">Search</Button>
    </form>
  );
}