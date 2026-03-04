
export const DateRes = (date: Date) =>{
    const dateResult = date.toLocaleDateString("es-MX", {
                year: "numeric",
                month: "long",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })

              return dateResult
} 
