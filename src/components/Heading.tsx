import { ReactNode } from 'react'

type Props = {
  children: ReactNode
}

export default function Heading({ children }: Props) {
  return (
    <h2 className='font-bold text-3xl md:text-4xl lg:text-6xl text-white text-center '>{children}</h2>
  )
}
