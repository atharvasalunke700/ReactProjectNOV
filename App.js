import LeftArrow from './assets/images/left-arrow.png'
import AppleCounter from './components/AppleCounter'
import Count from './components/Count'

const App=({root})=> {
  return (
    <div>
        {/* <h1 onClick={()=>{
           console.log("Click Event ")
        }}>Hello Programmer</h1>
        <input type='text' onChange={(e)=>{console.log(e.target.value)}}></input> */}

        <Count />
        <AppleCounter/>
    </div>
  )
}

export default App