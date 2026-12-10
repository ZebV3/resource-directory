import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function loginPage() {
    return (
        <main>
            <Card>
                <CardHeader>
                    <CardTitle>Admin Login</CardTitle>
                    <CardContent>
                        <form action="">
                            <div>
                                <Label>Email</Label>
                                <Input type="email" id="email" name="email" autoComplete="email" required />
                            </div>
                            <Button type="submit">
                                Sign In
                            </Button>
                        </form>
                    </CardContent>
                </CardHeader>
            </Card>
        </main>
    );
}