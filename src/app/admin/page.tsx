import { AdminPanel } from "@/components/AdminPanel";

export const dynamic = "force-dynamic";

export default function AdminPage() {
  return (
    <div className="min-h-[80vh] bg-[#f7f1ea] text-[#4a3b30]">
      <AdminPanel />
    </div>
  );
}
