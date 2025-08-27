"use client";

import { useSession } from "next-auth/react";
import BookingForm from "@/components/BookingForm";
import { useRouter } from "next/navigation";
import { loadStripe } from "@stripe/stripe-js";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

export default function BookingPage({ params }: { params: { id: string } }) {
  const { data: session } = useSession();
  const router = useRouter();

  const handleBooking = async (data: any) => {
    // Create booking in DB via server action or API
    const booking = await fetch(`/api/bookings`, { method: 'POST', body: JSON.stringify({ ...data, rateId: params.id }) }).then(res => res.json());

    // Stripe checkout
    const stripe = await stripePromise;
    const { error } = await stripe!.redirectToCheckout({
      lineItems: [{ price: 'price_id_placeholder', quantity: 1 }], // Map to booking total
      mode: 'payment',
      successUrl: `${window.location.origin}/booking/confirmation/${booking.id}`,
      cancelUrl: window.location.href,
    });
    if (error) console.error(error);
  };

  return (
    <main className="container mx-auto p-4">
      <h1>Book Your Stay</h1>
      <BookingForm onSubmit={handleBooking} user={session?.user} />
    </main>
  );
}