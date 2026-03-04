import FormAppointment from "@/src/components/FormAppointment";
import TablaCilients from "@/src/components/TablaCilients";



export default function page() {
  return (
    <div className="grid grid-cols-1 items-center justify-around lg:grid-cols-2">
      
        <FormAppointment />
     
      <TablaCilients />
    </div>
  )
}
