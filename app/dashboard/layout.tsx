import NavBarClient from "@/src/components/NavBarClient";

export default function AppointmentLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (
    <section className="min-h-screen flex flex-col">
      <NavBarClient />

      <main className="flex-1">{children}</main>

      <footer className=" block md:hidden">
        <NavBarClient />
      </footer>
    </section>
  );
}
