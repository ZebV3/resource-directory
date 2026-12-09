import { PrismaClient } from "@/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcryptjs";

const conn = new PrismaPg({connectionString: process.env.DATABASE_URL});
const prisma = new PrismaClient({adapter: conn});

async function seedAdmin() {
    const email = process.env.SEED_ADMIN_EMAIL;
    const password = process.env.SEED_ADMIN_PASSWORD;
    if (!email || !password)
        throw new Error('Admin email and password not set ');

    await prisma.admin.upsert({
        where: {email},
        update: {},
        create: {
            email,
            name: 'Super Admin',
            role: 'SUPER_ADMIN',
            password: await bcrypt.hash(password, 10),
        }
    });
}