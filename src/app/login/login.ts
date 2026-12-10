"use server"

import { signIn } from "@/auth"

export async function loginSubmit(_previousState: string | undefined, formData: FormData) {
    try {
        await signIn("credentials", {
            email: formData.get('email'),
            password: formData.get('password'),
            redirectTo: '/admin'
        });
    } catch(error) {
        return 'Invalid Email or Password';
    }
}