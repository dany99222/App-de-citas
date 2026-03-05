
import NavHistorial from "@/src/components/NavHistorial";

export default function AppointmentLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (
    <section className="min-h-screen flex flex-col">
      <NavHistorial />

      <main className="flex-1">{children}</main>

      
    </section>
  );
}
