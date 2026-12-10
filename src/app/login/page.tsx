"use client"

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useActionState } from "react";
import { loginSubmit } from "./login";

export default function LoginPage() {
    const [errorMessage, formAction , isPending] = useActionState(loginSubmit, undefined);
    return (
        <main className="flex min-h-screen items-center justify-center p-4">
            <Card className="w-full max-w-sm">
                <CardHeader>
                    <CardTitle>Admin Login</CardTitle>
                </CardHeader>
                <CardContent>
                        <form action={formAction} className="space-y-4">
                            <div className="space-y-2">
                                <Label>Email</Label>
                                <Input type="email" id="email" name="email" autoComplete="email" required />
                            </div>
                            <div className="space-y-2">
                                <Label>Password</Label>
                                <Input type="password" name="password" id="password" required />
                            </div>
                            <Button type="submit" disabled={isPending} className="cursor-pointer min-h-11 w-full">
                                Sign In
                            </Button>
                            
                            {errorMessage && (
                                <p role="alert" className="text-sm text-red-500">{errorMessage}</p>
                            )}
                        </form>
                    </CardContent>
            </Card>
        </main>
    );
}