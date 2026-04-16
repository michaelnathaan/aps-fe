import { Header } from "@/components/layout/header";
import { PublicHeader } from "@/components/layout/public-header";

function PublicContent({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <PublicHeader />
      <main className="flex-1 p-4 lg:p-6">{children}</main>

      {/* Footer */}
      <footer className="border-t py-3 text-center text-sm text-slate-500 mt-auto">
        Apartment Booking System © {new Date().getFullYear()}
      </footer>
    </div>
  );
}

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PublicContent>{children}</PublicContent>;
}
