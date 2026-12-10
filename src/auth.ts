import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import {z} from "zod";
import { prisma } from "./lib/prisma";
import bcrypt from "bcryptjs";

const credentials = z.object({
    email: z.email(),
    password: z.string().min(4)
});

export const {handlers, auth, signIn, signOut} = NextAuth({
    session: {strategy: "jwt", maxAge: 60*60*12},
    pages: {signIn: '/login'},
    providers: [
        Credentials({
            async authorize(data) {
                const parsed = credentials.safeParse(data);
                if (!parsed.success)
                    return null;

                const admin = await prisma.admin.findUnique({where: {email: parsed.data.email}});
                if (!admin || admin.status !== "ACTIVE")
                    return null;

                const passwordCheck = await bcrypt.compare(
                    parsed.data.password, admin.password
                );
                if (!passwordCheck)
                    return null;

                return {id: admin.id, email: admin.email, name: admin.name, role: admin.role};
            }
        })
    ],
    callbacks: {
        jwt({token, user}) {
            if (user?.id) {
                token.id = user.id;
                token.role = user.role;
            }
            return token;
        },
        session({session, token}) {
            if (session.user) {
                session.user.id = token.id;
                session.user.role = token.role;
            }
            return session;
        }
    }
})