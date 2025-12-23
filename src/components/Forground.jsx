import { RiAddLine } from "@remixicon/react"
import { useRef, useState } from "react"
import Card from "./Card"
import Input from "./Input"
import gsap from "gsap"


const Forground=()=>{
  const [input,setInput]=useState(false)
  const [actualData,setActualData]=useState([])
  const plus=useRef(null)
  const forGround=useRef(null)

  const handleClick=()=>{
    if(!input){
      gsap.set(plus.current,{rotate:0})
      gsap.to(plus.current,{
        rotate:'100deg'
      })
    }

  }

  function data(data){
    setActualData(prev=>[...prev,data])
  }
  return(
    <div className="w-full h-screen absolute text-white z-3 flex gap-4 overflow-hidden" ref={forGround}>
      <RiAddLine className="plus absolute right-[2%] top-[2%]" onClick={()=>{
        setInput(true)
        handleClick()
      }} ref={plus}/>
      {actualData.map((e,idx)=>{
        return(
          <div key={idx}><Card data={e} reference={forGround}/></div>
        )
      })}
      <Input input={input} setInput={setInput} data={data} reference={forGround}/>
    </div>
  )
}

export default Forground