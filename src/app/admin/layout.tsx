import { signOut } from "@/auth";
import { Button } from "@/components/ui/button";
import { requireAdmin } from "@/lib/require-admin";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const admin = await requireAdmin();

  return (
    <div>
      <header>
        <span>Admin portal</span>
        <div>
          <span>{admin.name}</span>
          <form
            action={async () => {
              "use server";
              await signOut({ redirectTo: "/login" });
            }}
          >
            <Button type="submit">
              Log out
            </Button>
          </form>
        </div>
      </header>
      <main>{children}</main>
    </div>
  );
}