import React, { useState } from 'react'

const App = () => {
  const [counter, setCounter]= useState(0)
  const Add =() =>{
    setCounter(counter+1)
  }
  const Remove =()=>{
    setCounter(counter-1)
  }
  const Reset = () =>{
    setCounter(0)
  }
  return (
    <div>

      <h1>This is Counter Application using useState</h1>
       <h2>Counter Value is {counter}</h2>
      <button onClick={Add}>Increase</button> <br /> <br />
      <button onClick={Remove} disabled={counter===0}>Decrease</button>  <br /> <br />
      <button onClick={Reset}>Reset</button>
    </div>
  )
}
export default App
