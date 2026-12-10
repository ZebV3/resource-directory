import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { prisma } from "./prisma";

export async function requireAdmin() {
    const session = await auth();
    if (!session?.user.id)
        redirect('/login');

    const admin = await prisma.admin.findUnique({
        where: {id: session.user.id},
        select: {id: true, email: true, name: true, role: true, status: true}
    });

    if (!admin || admin.status === 'INACTIVE')
        redirect ('/login')
    return admin;
}