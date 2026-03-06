



export default function AppointmentLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (
<section className="min-h-screen w-screen flex justify-center items-center bg-linear-to-br from-slate-900 via-blue-900 to-slate-800">
  <main className="flex justify-center items-center">
    {children}
  </main>
</section>

  );
}
