"use client"

import { useState } from "react"
import Image from "next/image"

interface Picture {
  id: number
  title: string
  week: number
  month: string
  year: number
  imageUrl: string
}

const mockArchive: Picture[] = [
  { id: 3, title: "Children’s Choir", week: 2, month: "August", year: 2025, imageUrl: "/images/children1.jpg" },
  { id: 4, title: "Youth Campfire", week: 2, month: "August", year: 2025, imageUrl: "/images/youth2.jpg" },
  { id: 5, title: "Prayer Night", week: 4, month: "July", year: 2025, imageUrl: "/images/event1.jpg" },
]

export default function MonthlyArchive() {
  const [expanded, setExpanded] = useState(false)

  // group by month
  const grouped = mockArchive.reduce((acc: Record<string, Picture[]>, pic) => {
    const key = `${pic.month} ${pic.year}`
    if (!acc[key]) acc[key] = []
    acc[key].push(pic)
    return acc
  }, {})

  return (
    <div>
      <button
        onClick={() => setExpanded(!expanded)}
        className="px-4 py-2 bg-blue-600 text-white rounded-md mb-4"
      >
        {expanded ? "Hide Previous Months" : "Show Previous Months"}
      </button>

      {expanded && (
        <div>
          {Object.entries(grouped).map(([monthYear, pics]) => (
            <div key={monthYear} className="mb-8">
              <h3 className="text-lg font-semibold mb-3">{monthYear}</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {pics.map((pic) => (
                  <div key={pic.id} className="rounded-lg overflow-hidden shadow-md">
                    <Image src={pic.imageUrl} alt={pic.title} width={400} height={300} className="w-full h-48 object-cover" />
                    <p className="p-2 text-sm font-medium">{pic.title}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
