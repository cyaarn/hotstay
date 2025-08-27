// Adapter for Hotelbeds API
export async function searchHotels(params: any) {
  const apiKey = process.env.HOTELBEDS_API_KEY;
  const apiSecret = process.env.HOTELBEDS_API_SECRET;
  // Generate signature = SHA256(API_KEY + SHARED_SECRET + Timestamp)
  const timestamp = Math.floor(Date.now() / 1000);
  const signature = /* crypto */ ''; // Implement
  const res = await fetch('https://api.test.hotelbeds.com/hotel-api/1.0/hotels', {
    method: 'POST',
    headers: {
      'Api-key': apiKey!,
      'X-Signature': signature,
    },
    body: JSON.stringify(params),
  });
  const data = await res.json();
  // Map to local schema
  return data;
}

// Similar for booking, content