interface ServiceslayoutProps {
    children : React.ReactNode;
}

const Serviceslayout = ({children}: ServiceslayoutProps) => {
  return (
    <main className="p-8">
         <h1 className='mb-6 text-3xl font-bold'>What we do!</h1>
        {children}</main>
  )
}

export default Serviceslayout