import FormAppointment from "@/src/components/FormAppointment";
import TablaCilients from "@/src/components/TablaCilients";



export default function page() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8 items-start">
  <FormAppointment />
  <TablaCilients />
</div>
  )
}
