'use client';

import { useState, useEffect } from 'react';
import { db } from '@/lib/firebase';
import { collection, getDocs, query, where, orderBy } from 'firebase/firestore';
import Image from 'next/image';

interface Picture {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  week?: number;
  month?: string;
  year: number;
}

export default function GalleryPage() {
  const [weeklyPictures, setWeeklyPictures] = useState<Picture[]>([]);
  const [eventPictures, setEventPictures] = useState<Picture[]>([]);
  const [showEvents, setShowEvents] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState('');
  const [selectedYear, setSelectedYear] = useState<number>(new Date().getFullYear());
  const [expandedWeeks, setExpandedWeeks] = useState<number[]>([]);
  const [showAll, setShowAll] = useState(false);

  // Current month/year
  const now = new Date();
  const currentMonth = now.toLocaleString('default', { month: 'long' });
  const currentYear = now.getFullYear();

  // Fetch weekly pictures
  useEffect(() => {
    const fetchWeeklyPictures = async () => {
      const q = query(
        collection(db, 'weeklyPictures'),
        where('month', '==', currentMonth),
        where('year', '==', currentYear),
        orderBy('week', 'asc')
      );
      const snapshot = await getDocs(q);
      const pics: Picture[] = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Picture[];
      setWeeklyPictures(pics);
    };
    fetchWeeklyPictures();
  }, [currentMonth, currentYear]);

  // Fetch event pictures
  useEffect(() => {
    if (!selectedEvent || !selectedYear) return;
    const fetchEventPictures = async () => {
      const q = query(
        collection(db, 'eventPictures'),
        where('category', '==', selectedEvent),
        where('year', '==', selectedYear),
        orderBy('title', 'asc')
      );
      const snapshot = await getDocs(q);
      const pics: Picture[] = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Picture[];
      setEventPictures(pics);
    };
    fetchEventPictures();
  }, [selectedEvent, selectedYear]);

  return (
    <div className="p-6 space-y-6 mt-40">
      {/* 🔎 Search Areas */}
      <div className="grid grid-cols-2 gap-6">
        {/* General Search */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">General Search</h2>
          <input
            type="text"
            placeholder="Search weekly pictures..."
            className="w-full p-2 border rounded-lg"
          />
        </div>

        {/* Special Events */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Special Events</h2>
          <select
            value={selectedEvent}
            onChange={(e) => setSelectedEvent(e.target.value)}
            className="w-full p-2 border rounded-lg"
          >
            <option value="">Select Event</option>
            <option value="christmas">Christmas</option>
            <option value="easter">Easter</option>
            <option value="children">Children’s Day</option>
          </select>
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(Number(e.target.value))}
            className="w-full p-2 border rounded-lg"
          >
            {Array.from({ length: 5 }, (_, i) => currentYear - i).map((yr) => (
              <option key={yr} value={yr}>
                {yr}
              </option>
            ))}
          </select>
          <button
            onClick={() => setShowEvents(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg"
          >
            Proceed
          </button>
        </div>
      </div>

      {/* 📅 Weekly Pictures */}
      <div>
        <h2 className="text-2xl font-bold mb-4">
          {currentMonth} {currentYear} – Weekly Pictures
        </h2>
        {weeklyPictures.map((pic) => {
          const isExpanded = expandedWeeks.includes(pic.week!);
          const weekGroup = weeklyPictures.filter((p) => p.week === pic.week);

          return (
            <div key={pic.week} className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-semibold">Week {pic.week}</h3>
                {weekGroup.length > 5 && !isExpanded && (
                  <button
                    onClick={() =>
                      setExpandedWeeks((prev) => [...prev, pic.week!])
                    }
                    className="text-blue-600"
                  >
                    Expand
                  </button>
                )}
                {isExpanded && (
                  <button
                    onClick={() =>
                      setExpandedWeeks((prev) =>
                        prev.filter((w) => w !== pic.week)
                      )
                    }
                    className="text-red-600"
                  >
                    Collapse
                  </button>
                )}
              </div>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {weekGroup
                  .slice(0, isExpanded || showAll ? weekGroup.length : 5)
                  .map((wPic) => (
                    <div key={wPic.id} className="border rounded-lg overflow-hidden">
                      <Image
                        src={wPic.imageUrl}
                        alt={wPic.title}
                        width={200}
                        height={150}
                        className="w-full h-40 object-cover"
                      />
                      <p className="p-2 text-sm">{wPic.title}</p>
                    </div>
                  ))}
              </div>
            </div>
          );
        })}
        {!showAll && weeklyPictures.length > 0 && (
          <button
            onClick={() => setShowAll(true)}
            className="mt-4 px-4 py-2 bg-green-600 text-white rounded-lg"
          >
            View All
          </button>
        )}
      </div>

      {/* 🎉 Event Pictures */}
      {showEvents && (
        <div>
          <h2 className="text-2xl font-bold mb-4">
            {selectedEvent} – {selectedYear}
          </h2>
          {eventPictures.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {eventPictures.map((pic) => (
                <div key={pic.id} className="border rounded-lg overflow-hidden">
                  <Image
                    src={pic.imageUrl}
                    alt={pic.title}
                    width={200}
                    height={150}
                    className="w-full h-40 object-cover"
                  />
                  <p className="p-2 text-sm">{pic.title}</p>
                </div>
              ))}
            </div>
          ) : (
            <p>No pictures found for this event and year.</p>
          )}
        </div>
      )}
    </div>
  );
}
