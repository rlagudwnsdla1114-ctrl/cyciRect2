function Calc({color, setColor}) {
  return (
    <>
        <h1>Calc Page</h1>

        <div style={{
            width: '100px',
            height: '100px',
            border: '1px solid black',
            backgroundColor: color
        }}></div>
    </>
  )
}

export default Calc