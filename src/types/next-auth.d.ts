import { AdminRole } from "@/generated/prisma/enums";

declare module "next-auth" {
    interface User {
        role: AdminRole;
    }
}