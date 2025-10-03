'use client'
import React from "react"

// definging props
type SidebarProps = {
  selected: string
  onSelect: (value: string) => void
}

// ✅using the props
export default function Sidebar2({ selected, onSelect }: SidebarProps) {
  return (
    <div className="bg-blue-300 h-full p-4 rounded-lg mt-30 fixed">
      <ul className="space-y-4">

             
        <li
          className={`cursor-pointer p-2 rounded hover:bg-gray-300 ${
            selected === "media" ? "bg-gray-300" : ""
          }`}
          onClick={() => onSelect("media")}
        >
          Media Department
        </li>
        
        <li
          className={`cursor-pointer p-2 rounded hover:bg-gray-300 ${
            selected === "musicandart" ? "bg-gray-300" : ""
          }`}
          onClick={() => onSelect("musicandart")}
        >
          Music and Art
        </li>
   


          <li
          className={`cursor-pointer p-2 rounded hover:bg-gray-300 ${
            selected === "couplesclub" ? "bg-gray-300" : ""
          }`}
          onClick={() => onSelect("couplesclub")}
        >
          Mission and Evangelism
        </li>

      

         <li
          className={`cursor-pointer p-2 rounded hover:bg-gray-300 ${
            selected === "sc" ? "bg-gray-300" : ""
          }`}
          onClick={() => onSelect("sc")}
        >
          Security and Car park
        </li>

          <li
          className={`cursor-pointer p-2 rounded hover:bg-gray-300 ${
            selected === "hk" ? "bg-gray-300" : ""
          }`}
          onClick={() => onSelect("hk")}
        >
          House Keeping
        </li>


    

      </ul>
    </div>
  )
}