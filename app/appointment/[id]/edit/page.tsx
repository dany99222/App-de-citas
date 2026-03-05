import prisma from "@/lib/prisma";
import FormAppointmentEdit from "@/src/components/FormAppointmentEdit";


export default async function page({ params }: { params: Promise<{ id: string }> }) {
    const id = +(await params).id
    const usuario = await prisma.appointment.findUnique({ where: { id } });
     if (!usuario) {
  return <p>Person not found</p>
}
    console.log(usuario)
  return (
    <div>
        <FormAppointmentEdit usuario={usuario} />
    </div>
  )
}
