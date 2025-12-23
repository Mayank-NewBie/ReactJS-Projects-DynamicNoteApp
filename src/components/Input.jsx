import { RiCloseLine } from "@remixicon/react"
import { useRef, useState } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"

const Input=({input,setInput,data,reference})=>{
  const [description,setDescription]=useState('')
  const [size, setSize]=useState('')
  const [status, setStatus]=useState('')
  const box=useRef(null)
  useGSAP(()=>{
    if(!box.current)return
    gsap.fromTo(box.current,{
      scale:0.8,
      opacity:0
    },
    {
      scale:1.1,
      opacity:1,
      duration:0.4,
      ease:"Expo.easeInOut"
    }
  )
  },{dependencies:[input]})
  const handleClose=()=>{
    if(input){
      gsap.fromTo(box.current,{
        scale:1.1,
        opacity:1,
      },
      {
        scale:0.8,
        opacity:0,
        duration:0.4,
        ease:"Expo.easeInOut",
        onComplete:()=>setInput(false)
      }
    )
    }
  }



  return((input) && 
      <div className=" w-[50%] h-[55%] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 absolute bg-gray-900/80 p-8 rounded-2xl shadow-2xl" ref={box}>
      <RiCloseLine className="absolute right-6 top-4" onClick={handleClose}/>
      <h3 className="text-center text-2xl mb-8 mt-8">INPUT FIELD</h3>
      <div className="flex flex-col items-center justify-center gap-8 mt-4">
        <textarea placeholder="Write Description" className="w-1/2 border-black border-2 rounded-xl text-center overflow-hidden" value={description} onChange={(e)=>{
          setDescription(e.target.value)
        }}></textarea>
        <input type="text" placeholder="Write Size of File" className="w-1/2 border-black border-2 rounded-xl text-center p-2" value={size} onChange={(e)=>{
          setSize(e.target.value)
        }}/>
        <div className="radio w-full flex gap-10  justify-center"> 
          <input type="radio" name="option" id="check" value="Done" checked={status==="Done"} onChange={(e)=>{
            setStatus(e.target.value)
          }}/>
          <label htmlFor="">Done</label>
          <input type="radio" name="option" id="close" value="Pending" checked={status==="Pending"} onChange={(e)=>{
            setStatus(e.target.value)
          }}/>
          <label htmlFor="">Pending</label>
        </div>
        <button className="bg-gray-700/50 px-5 py-2 rounded-xl" onClick={()=>{
          if(description==='' || size==="" || status==="")return
          data({description,size,status})
          setDescription('')
          setSize('')
          setStatus('')
          handleClose()
        }}>Submit</button>
      </div>

    </div>
  )
    
}

export default Input