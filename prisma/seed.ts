import { PrismaClient } from "@/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcryptjs";
import { categoryNames, closeMessage, openMessage, surveyFields, surveyTitle, terms } from "./seed/survey-fields";
import { resourceSamples } from "./seed/resource-sample";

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

async function seedSurveyResources() {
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

    const versiom = await prisma.surveyVersion.create({
        data: {
            surveyId: survey.id,
            version: 1,
            versionDefinition: {title: surveyTitle, openMessage, closeMessage, terms, fields: surveyFields}
        }
    });

    for (const resource of resourceSamples) {
        await prisma.resource.create({
            data: {
                name: resource.name,
                address: resource.address,
                latitude: resource.latitude,
                longitude: resource.longitude,
                answers: resource.answers,
                versionId: versiom.id,
                categories: {connect: resource.categories.map((name) => ({name}))}
            }
        });
    }
}

async function main() {
    await seedAdmin();
    await seedCategories();
    await seedSurveyResources();
    console.log('DB seed completed');
}

main().catch((error: unknown) => {
    console.error(error);
}).finally(() => prisma.$disconnect());