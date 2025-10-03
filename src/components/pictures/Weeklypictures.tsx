"use client"

import Image from "next/image"

interface Picture {
  id: number
  title: string
  week: number
  month: string
  year: number
  imageUrl: string
}

const mockWeeklyPictures: Picture[] = [
  { id: 1, title: "Youth Fellowship", week: 3, month: "September", year: 2025, imageUrl: "/images/youth1.jpg" },
  { id: 2, title: "Choir Practice", week: 3, month: "September", year: 2025, imageUrl: "/images/choir1.jpg" },
]

export default function WeeklyPictures() {
  return (
    <div className="mb-8">
      <h2 className="text-xl font-bold mb-4">This Week’s Pictures (Week 3 - September 2025)</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {mockWeeklyPictures.map((pic) => (
          <div key={pic.id} className="rounded-lg overflow-hidden shadow-md">
            <Image src={pic.imageUrl} alt={pic.title} width={400} height={300} className="w-full h-48 object-cover" />
            <p className="p-2 text-sm font-medium">{pic.title}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
