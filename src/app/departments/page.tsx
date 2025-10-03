"use client"

import { useState } from "react"
import Sidebar2 from "@/components/sidebar2/sidebar2"
import Media from "../media/page"
import MA from "../musicandart/page"
import SecurityandTrafic from "../sc/page"
import HouseKeeping from "../hk/page"



export default function Departments() {
  const [selected, setSelected] = useState("media")

  return (
    <div className="container mx-auto flex md:flex-row flex-col space-x-4">
      <div className="md:w-[20%]">
        <Sidebar2 selected={selected} onSelect={setSelected} />
      </div>
      <div className="md:w-[80%]">
        {selected === "media" && <Media />}
        {selected === "musicandart" && <MA />}
        {selected === "sc" && <SecurityandTrafic/>}
        {selected === "hk" && <HouseKeeping/>}
       
     
      
      </div>
    </div>
  )
}
