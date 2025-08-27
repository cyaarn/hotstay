import { PrismaClient } from '@prisma/client';
import { faker } from '@faker-js/faker'; // Updated import
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // Clear DB
  await prisma.booking.deleteMany();
  await prisma.rate.deleteMany();
  await prisma.room.deleteMany();
  await prisma.hotel.deleteMany();
  await prisma.customer.deleteMany();
  await prisma.banner.deleteMany();
  await prisma.policy.deleteMany();
  await prisma.admin.deleteMany();

  // Seed hotels
  const locations = ['London', 'Paris', 'Dubai', 'New York', 'Tokyo'];
  for (let i = 0; i < 50; i++) {
    const hotel = await prisma.hotel.create({
      data: {
        name: `${faker.company.name()} Hotel`, // Updated
        destination: faker.helpers.arrayElement(locations), // Updated
        stars: faker.number.int({ min: 3, max: 5 }), // Updated
        description: faker.lorem.paragraph(),
        amenities: faker.helpers.arrayElements(['wifi', 'pool', 'gym', 'spa', 'breakfast'], 3), // Updated
        images: [
          'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3',
          'https://images.unsplash.com/photo-1520250497591-112f2f40a101?ixlib=rb-4.0.3',
        ],
      },
    });

    // Rooms
    const roomTypes = ['Standard', 'Deluxe', 'Suite'];
    for (const type of roomTypes) {
      const room = await prisma.room.create({
        data: {
          type,
          hotelId: hotel.id,
        },
      });

      // Rates for 90 days
      for (let d = 0; d < 90; d++) {
        const date = new Date();
        date.setDate(date.getDate() + d);
        await prisma.rate.create({
          data: {
            roomId: room.id,
            hotelId: hotel.id,
            date,
            price: faker.number.int({ min: 100, max: 500 }), // Updated
            boardType: faker.helpers.arrayElement(['Room Only', 'Breakfast', 'Half Board']), // Updated
            cancellable: faker.datatype.boolean(), // Updated
          },
        });
      }
    }
  }

  // Banners
  await prisma.banner.createMany({
    data: [
      { image: 'https://images.unsplash.com/photo-1445019980597-5a916fb39297', text: 'Welcome to Hotstay!', active: true },
    ],
  });

  // Policies
  await prisma.policy.createMany({
    data: [
      { title: 'Privacy Policy', content: faker.lorem.paragraphs(3) },
      { title: 'Terms of Service', content: faker.lorem.paragraphs(3) },
    ],
  });

  // Test customer
  await prisma.customer.create({
    data: {
      email: 'test@user.com',
      password: await bcrypt.hash('password', 10),
      name: 'Test User',
    },
  });

  // Admin
  await prisma.admin.create({
    data: {
      email: 'admin@hotstay.com',
      password: await bcrypt.hash('adminpass', 10),
    },
  });

  // Test booking
  const rate = await prisma.rate.findFirst();
  if (rate) {
    await prisma.booking.create({
      data: {
        rateId: rate.id,
        guestName: 'Guest',
        guestEmail: 'guest@email.com',
        checkIn: new Date(),
        checkOut: new Date(Date.now() + 86400000 * 2),
        totalPrice: rate.price,
        status: 'confirmed',
        reference: faker.string.uuid(), // Updated
      },
    });
  }

  console.log('Seeding complete!');
}

main()
  .catch((e) => console.error(e))
  .finally(async () => await prisma.$disconnect());