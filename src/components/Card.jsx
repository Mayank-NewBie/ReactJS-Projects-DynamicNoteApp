import { useGSAP } from "@gsap/react"
import { RiCloseLine, RiFileTextLine } from "@remixicon/react"
import gsap from "gsap"
import { useRef } from "react"
import { motion } from "framer-motion"


const Card=({data,reference})=>{
  const miniBox=useRef(null)
  useGSAP(()=>{
    gsap.fromTo(miniBox.current,{
      scale:0.8,
      opacity:0
    },
    {
      scale:1,
      opacity:1,
      duration:0.2
    })
  },{
    dependencies:[data]
  })
  return(
    <motion.div className="w-50 h-65 bg-zinc-950/60 shadow-2xl rounded-[18%] m-4 text-white overflow-hidden relative" ref={miniBox} drag dragConstraints={reference} dragTransition={{bounceStiffness:100, bounceDamping:50}}>
      <div className="px-8 py-10">
        <RiFileTextLine/>
        <p className="text-xs h-19 leading-tight mt-4 font-semibold overflow-hidden">{data.description}</p>
        <div className="info w-full h-fit flex justify-between mt-4">
          <h4>{data.size} mb</h4>
          <RiCloseLine className="w-5 h-5 rounded-full bg-gray-500/70"/>
       </div>
      </div>
      <footer className={`w-full py-3 ${data.status==='Done'?"bg-green-600":"bg-blue-400"} text-center -mt-4 absolute bottom-0`}>
        <h4 className="text-xs font-bold">{data.status}</h4>
      </footer>
    </motion.div>
  )
}

export default Card