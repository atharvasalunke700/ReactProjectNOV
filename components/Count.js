import { useState } from "react"

const Count = () => {
  const [count,stateCount]=useState(0)
  console.log("Rerendering")

 const increment=()=>{
          
          stateCount(count+1)
       }

  return (
    <div>
       <h1>{count}</h1>
       <button onClick={increment}>Increment</button> 
    </div>
  )
}

export default Count