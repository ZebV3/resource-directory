import { PrismaClient } from "@/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcryptjs";
import { categoryNames, closeMessage, openMessage, surveyFields, surveyTitle, terms } from "./seed/survey-fields";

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

async function seedCategories() {
    for (const name of categoryNames) {
        await prisma.category.upsert({
            where: {name},
            update: {},
            create: {name}
        });
    }
}

async function seedSurveyResponses() {
    const existing = await prisma.survey.findFirst({where: {title: surveyTitle}});
    if (existing) {
        console.log('Record exists');
        return;
    }

    const survey = await prisma.survey.create({
        data: {
            title: surveyTitle,
            openMessage: openMessage,
            closeMessage: closeMessage,
            terms: terms,
            isPublished: true,
            fields: {
                create: surveyFields.map((field, index) => ({
                    key: field.key,
                    label: field.label,
                    type: field.type,
                    required: field.required,
                    allowNA: field.allowNA,
                    allowOther: field.allowOther,
                    cardDetails: field.cardDetails,
                    position: index,
                    options: {
                        create: field.options?.map((label, position) => ({label, position}))
                    }
                }))
            }
        }
    });
}

async function main() {
    await seedAdmin();
    await seedCategories();
    await seedSurveyResponses();
    console.log('DB seed completed');
}

main().catch((error: unknown) => {
    console.error(error);
}).finally(() => prisma.$disconnect());