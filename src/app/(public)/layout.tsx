import Header from "@/components/public/Header";
import Footer from "@/components/shared/Footer/Footer";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="overflow-hidden">{children}</main>
      <Footer />
    </div>
  );
}
