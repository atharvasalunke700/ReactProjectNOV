import Button from "./Button"
import AppleBasket from "./AppleBasket"
import './AppleCounter.css'
import { Fragment, useState } from "react"



// import LeftArrow from '../assets/images/left-arrow.png'
// import RightArrow from '../assets/images/right-arrow.png'
const LeftArrow=new URL('../assets/images/left-arrow.png',import.meta.url)
const RightArrow=new URL('../assets/images/right-arrow.png',import.meta.url)



const AppleCounter=({})=> {
const totalAppleCount=10
// let rightAppleCount=0
// let leftAppleCount=totalAppleCount-rightAppleCount

const [rightAppleCount,setRightAppleCount]=useState(0)
const [leftAppleCount,setLeftAppleCount]=useState(totalAppleCount-rightAppleCount)

  const leftClickHandler=()=>{
            if(rightAppleCount>0)
            {
              setLeftAppleCount(leftAppleCount+1)
              setRightAppleCount(rightAppleCount-1)
            }
         
        }
  const rightClickHandler=()=>{
         if(leftAppleCount>0)
         {
          setLeftAppleCount(leftAppleCount-1)
          setRightAppleCount(rightAppleCount+1)
         }
  }
  return (
    <>
      <section>
          <AppleBasket applecount={leftAppleCount} basketName="Basket 1" />
          <Button clickHandler={leftClickHandler} imageurl={LeftArrow} >
            Left Arrow
          </Button>
          <Button clickHandler={rightClickHandler} imageurl={RightArrow} >
            Right Arrow
          </Button>
          <AppleBasket applecount={rightAppleCount} basketName="Basket2" />
      </section>
      <p>Hello Programmer</p>
    </>
  )
}
export default AppleCounter