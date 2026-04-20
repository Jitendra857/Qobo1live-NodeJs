import prisma from './src/config/prisma';

async function main() {
    // 1. Seed some Users
    const users = await prisma.user.createMany({
        data: [
            { id: 'u1', name: 'Alok Singh', phone: '1111111111', email: 'alok@example.com', authType: 'phone', coins: 500, diamonds: 100 },
            { id: 'u2', name: 'Priyam Vats', phone: '2222222222', email: 'priyam@example.com', authType: 'phone', coins: 1500, diamonds: 50 },
        ],
        skipDuplicates: true
    });

    // 2. Seed Host Applications
    await prisma.hostApplication.createMany({
        data: [
            { hostName: 'Riya Host', birthday: new Date('2000-01-01'), hostIdNumber: 'H001', whatsapp: '9000000001', gmail: 'riya@gmail.com', category: 'Singing', realPhoto: 'photo1.jpg', agencyCode: 'AG01' },
            { hostName: 'Sam Video', birthday: new Date('1995-05-10'), hostIdNumber: 'H002', whatsapp: '9000000002', gmail: 'sam@gmail.com', category: 'Gaming', realPhoto: 'photo2.jpg', agencyCode: 'AG02' }
        ],
        skipDuplicates: true
    });

    // 3. Seed Store Packages
    await prisma.storePackage.createMany({
        data: [
            { name: 'Starter Pack', amount: 100, price: 99, type: 'COINS' },
            { name: 'Diamond Bundle', amount: 50, price: 499, type: 'DIAMONDS' }
        ],
        skipDuplicates: true
    });

    // 4. Seed Ad Config
    await prisma.adConfig.createMany({
        data: [
            { title: 'Summer Sale', imageUrl: 'ad1.jpg', type: 'BANNER', status: 'active' },
            { title: 'Level Up Reward', imageUrl: 'ad2.jpg', type: 'REWARDED', status: 'active' }
        ],
        skipDuplicates: true
    });

    console.log('Seeding completed');
}

main().catch(console.error);
