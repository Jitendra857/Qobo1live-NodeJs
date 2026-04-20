import prisma from './src/config/prisma';

async function main() {
  const sellers = [
    {
      name: 'Global Coins Merchant',
      email: 'global@seller.com',
      password: 'password123',
      whatsapp: '+1234567890',
      country: 'Global',
      coinsBalance: 50000,
      isOfficial: true,
      status: 'active'
    },
    {
      name: 'India Premier Coins',
      email: 'india@seller.com',
      password: 'password123',
      whatsapp: '+919876543210',
      country: 'India',
      coinsBalance: 25000,
      isOfficial: true,
      status: 'active'
    },
    {
      name: 'USA Digital Assets',
      email: 'usa@seller.com',
      password: 'password123',
      whatsapp: '+1987654321',
      country: 'USA',
      coinsBalance: 10000,
      isOfficial: false,
      status: 'active'
    },
    {
      name: 'Pakistan Coin Hub',
      email: 'pak@seller.com',
      password: 'password123',
      whatsapp: '+923001234567',
      country: 'Pakistan',
      coinsBalance: 15000,
      isOfficial: true,
      status: 'active'
    },
    {
      name: 'Bangladesh Elite Coins',
      email: 'bd@seller.com',
      password: 'password123',
      whatsapp: '+8801700000000',
      country: 'Bangladesh',
      coinsBalance: 8000,
      isOfficial: false,
      status: 'inactive'
    }
  ];

  for (const seller of sellers) {
    await prisma.admin.upsert({
      where: { email: seller.email },
      update: seller,
      create: {
        ...seller,
        role: 'seller_admin'
      }
    });
  }

  console.log('5 Sellers seeded successfully');
}

main().catch(console.error).finally(() => prisma.$disconnect());
