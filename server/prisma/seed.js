import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

const { Pool } = pg;
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  // בדיקה: אם כבר יש מלונות במסד הנתונים, לא מוחקים ולא מוסיפים כלום
  const existingHotels = await prisma.hotel.count();
  if (existingHotels > 0) {
    console.log('Database already has hotels. Skipping seed to protect existing data.');
    return;
  }

  const hotelsData = [
    {
      name: 'Coral Bay Resort',
      stars: 5,
      country: 'Israel',
      city: 'Eilat',
      numberOfRooms: 120,
      description: 'Beachfront luxury resort with private lagoon access and infinity pools.',
      rooms: [
        { name: 'Lagoon View Double', size: 32, price: 890, maxGuests: 2 },
        { name: 'Royal Sea Suite', size: 65, price: 1750, maxGuests: 4 },
      ],
    },
    {
      name: 'White City Boutique',
      stars: 4,
      country: 'Israel',
      city: 'Tel Aviv',
      numberOfRooms: 45,
      description: 'Stylish Bauhaus-inspired boutique hotel steps from Rothschild Boulevard.',
      rooms: [
        { name: 'Urban Studio', size: 26, price: 720, maxGuests: 2 },
        { name: 'Rooftop Terrace Suite', size: 50, price: 1350, maxGuests: 3 },
      ],
    },
    {
      name: 'Golden Walls Hotel',
      stars: 5,
      country: 'Israel',
      city: 'Jerusalem',
      numberOfRooms: 90,
      description: 'Elegant stone architecture blending historic charm with modern comfort.',
      rooms: [
        { name: 'Classic Deluxe Room', size: 30, price: 950, maxGuests: 2 },
        { name: 'Old City Panorama Suite', size: 60, price: 1900, maxGuests: 4 },
      ],
    },
    {
      name: 'Carmel Breeze Spa & Hotel',
      stars: 4,
      country: 'Israel',
      city: 'Haifa',
      numberOfRooms: 75,
      description: 'Peaceful mountain retreat overlooking the Mediterranean bay and Bahai Gardens.',
      rooms: [
        { name: 'Forest View Room', size: 28, price: 640, maxGuests: 2 },
        { name: 'Executive Family Room', size: 48, price: 1120, maxGuests: 4 },
      ],
    },
    {
      name: 'Galilee Olive Estate',
      stars: 3,
      country: 'Israel',
      city: 'Tiberias',
      numberOfRooms: 35,
      description: 'Cozy countryside hotel surrounded by olive groves near the Sea of Galilee.',
      rooms: [
        { name: 'Garden Standard Room', size: 24, price: 480, maxGuests: 2 },
        { name: 'Kinneret Family Villa', size: 55, price: 980, maxGuests: 5 },
      ],
    },
  ];

  for (const hotel of hotelsData) {
    const { rooms, ...hotelInfo } = hotel;
    await prisma.hotel.create({
      data: {
        ...hotelInfo,
        rooms: {
          create: rooms,
        },
      },
    });
  }

  console.log('Seed completed! 5 hotels and 10 rooms were created.');
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });