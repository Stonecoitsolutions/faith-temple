// src/components/pictures/EventGallery.tsx
"use client"

import { useEffect, useState } from "react"
import { collection, onSnapshot, query, where, orderBy } from "firebase/firestore"
import { db } from "@/lib/firebase"

type PicDoc = {
  id: string
  imageUrl: string
  title?: string
  year: number
  month?: string
  event?: string
  createdAt?: number
}

export default function EventGallery({ eventType, year }: { eventType: string; year: number }) {
  const [items, setItems] = useState<PicDoc[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    const col = collection(db, "pictures")
    const q = query(
      col,
      where("event", "==", eventType),
      where("year", "==", year),
      orderBy("createdAt", "desc")
    )
    const unsub = onSnapshot(q, (snap) => {
      const docs = snap.docs.map(d => ({ id: d.id, ...(d.data() as any) }))
      setItems(docs)
      setLoading(false)
    }, (err) => {
      console.error("Event snapshot error:", err)
      setLoading(false)
    })
    return () => unsub()
  }, [eventType, year])

  if (loading) return <p className="text-center py-8">Loading event pictures...</p>
  if (!items.length) return <p className="text-center py-8 text-gray-600">No pictures for {eventType} {year}.</p>

  return (
    <section>
      <h2 className="text-xl font-bold text-center mb-4">{eventType.toUpperCase()} — {year}</h2>

      {/* Big first image */}
      <div className="mb-6">
        <img src={items[0].imageUrl} alt={items[0].title ?? ""} className="w-full h-64 object-cover rounded" />
        {items[0].title && <p className="mt-2 font-semibold">{items[0].title}</p>}
      </div>

      {/* show next 4 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {items.slice(1, 5).map(p => (
          <div key={p.id} className="rounded overflow-hidden bg-gray-50">
            <img src={p.imageUrl} alt={p.title ?? ""} className="w-full h-40 object-cover" />
            {p.title && <p className="p-2 text-xs">{p.title}</p>}
          </div>
        ))}
      </div>

      {items.length > 5 && (
        <div className="text-center mt-4">
          <button className="px-4 py-2 bg-indigo-600 text-white rounded">View All</button>
        </div>
      )}
    </section>
  )
}
