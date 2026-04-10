import { Header } from "@/components/layout/header";
import { PublicHeader } from "@/components/layout/public-header";

function PublicContent({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <PublicHeader />
      <main className="flex-1 p-4 lg:p-6">{children}</main>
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
