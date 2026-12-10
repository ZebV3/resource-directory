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
        <main>
            <Card>
                <CardHeader>
                    <CardTitle>Admin Login</CardTitle>
                </CardHeader>
                <CardContent>
                        <form action={formAction}>
                            <div>
                                <Label>Email</Label>
                                <Input type="email" id="email" name="email" autoComplete="email" required />
                            </div>
                            <div>
                                <Label>Password</Label>
                                <Input type="password" name="password" id="password" required />
                            </div>
                            <Button type="submit" disabled={isPending}>
                                Sign In
                            </Button>
                            
                            {errorMessage && (
                                <p>{errorMessage}</p>
                            )}
                        </form>
                    </CardContent>
            </Card>
        </main>
    );
}