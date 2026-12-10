import { requireAdmin } from "@/lib/require-admin";

export default function AdminPage() {
    const admin = requireAdmin();
    return (
        <div>
            <h2>Dashboard</h2>
        </div>
    );
}