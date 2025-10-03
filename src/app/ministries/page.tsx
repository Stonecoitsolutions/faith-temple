"use client"

import { useState } from "react"
import ChildreMinistry from "../children/page"
import Sidebar from "@/components/sidebar/sidebar"
import Newbreed from "../newbreed/page"
import Mightymen from "../mightymen/page"
import CoupleClub from "../couplesclub/page"

export default function Ministries() {
  const [selected, setSelected] = useState("children")

  return (
    <div className="container mx-auto flex md:flex-row flex-col space-x-4">
      <div className="md:w-[20%] bg-red-500 h-full">
        <Sidebar selected={selected} onSelect={setSelected} />
      </div>
      <div className="md:w-[80%]">
        {selected === "children" && <ChildreMinistry />}
        {selected === "youth" && <Newbreed />}
        {selected === "mightymen" && <Mightymen/>}
        {selected === "couplesclub" && <CoupleClub/>}
      </div>
    </div>
  )
}
