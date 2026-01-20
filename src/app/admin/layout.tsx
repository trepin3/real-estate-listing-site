import { auth } from "@/auth";
import Sidebar from "@/components/admin/Sidebar";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar userName={session?.user?.name || session?.user?.email} />

      {/* Main Content */}
      <main className="lg:pl-64">
        {/* Mobile top padding for header */}
        <div className="pt-14 lg:pt-0">
          <div className="px-4 sm:px-6 lg:px-8 py-6 sm:py-8">{children}</div>
        </div>
      </main>
    </div>
  );
}
