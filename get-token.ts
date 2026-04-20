import prisma from './src/config/prisma';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

async function main() {
    let admin = await prisma.user.findFirst({ where: { role: 'admin' } });
    if (!admin) {
        admin = await prisma.user.create({
            data: {
                id: 'admin_jitendra',
                name: 'Jitendra Admin',
                email: 'admin@qobo1live.com',
                phone: '9999999999',
                otp: '123456',
                role: 'admin',
                authType: 'phone',
                wallet: { create: {} }
            }
        });
    }
    const token = jwt.sign({ id: admin.id }, process.env.JWT_SECRET!);
    console.log('ADMIN_TOKEN=' + token);
}

main().catch(console.error);
