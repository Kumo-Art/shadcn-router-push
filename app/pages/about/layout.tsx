interface AboutlayoutProps {
    children : React.ReactNode;
}

const Aboutlayout = ({children}: AboutlayoutProps) => {
  return (
    <main className="p-8">{children}</main>
  )
}

export default Aboutlayout