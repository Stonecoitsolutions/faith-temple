'use client';

import { useState, useEffect } from 'react';
import { db } from '@/lib/firebase';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';
import EventCard, { Event } from '@/components/events/EventCard';

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'events'), orderBy('date', 'asc'));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const now = new Date();
      const gracePeriod = 10 * 60 * 1000; // 10 minutes

      const upcomingEvents: Event[] = snapshot.docs
        .map((doc) => ({ id: doc.id, ...doc.data() } as Event))
        .filter((event) => {
          const eventDate = new Date(event.date);
          return eventDate.getTime() + gracePeriod > now.getTime();
        });

      setEvents(upcomingEvents);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Upcoming Events</h1>

      {loading ? (
        <p>Loading events...</p>
      ) : events.length === 0 ? (
        <p className="text-gray-600">No upcoming events at the moment.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      )}
    </div>
  );
}
