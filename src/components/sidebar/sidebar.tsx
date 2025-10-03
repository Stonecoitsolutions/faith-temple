'use client'
import React from "react"

//defining the prop values
type SidebarProps = {
  selected: string
  onSelect: (value: string) => void
}

// using props
export default function Sidebar({ selected, onSelect }: SidebarProps) {
  return (
    <div className="bg-blue-300 w-60 h-full p-4 rounded-lg mt-30 fixed">
      <ul className="space-y-4">
        <li
          className={`cursor-pointer p-2 rounded hover:bg-gray-300 ${
            selected === "children" ? "bg-gray-300" : ""
          }`}
          onClick={() => onSelect("children")}
        >
          Children Ministry
        </li>
        <li
          className={`cursor-pointer p-2 rounded hover:bg-gray-300 ${
            selected === "youth" ? "bg-gray-300" : ""
          }`}
          onClick={() => onSelect("youth")}
        >
          Youth Ministry
        </li>

           <li
          className={`cursor-pointer p-2 rounded hover:bg-gray-300 ${
            selected === "mightymen" ? "bg-gray-300" : ""
          }`}
          onClick={() => onSelect("mightymen")}
        >
          Mighty Men
        </li>

          <li
          className={`cursor-pointer p-2 rounded hover:bg-gray-300 ${
            selected === "couplesclub" ? "bg-gray-300" : ""
          }`}
          onClick={() => onSelect("couplesclub")}
        >
          Couples Club
        </li>

          <li
          className={`cursor-pointer p-2 rounded hover:bg-gray-300 ${
            selected === "prayer" ? "bg-gray-300" : ""
          }`}
          onClick={() => onSelect("prayer")}
        >
          Prayer Ministry
        </li>

          <li
          className={`cursor-pointer p-2 rounded hover:bg-gray-300 ${
            selected === "sinples" ? "bg-gray-300" : ""
          }`}
          onClick={() => onSelect("sinples")}
        >
          Singles Ministry
        </li>

      </ul>
    </div>
  )
}