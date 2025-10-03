import Image from 'next/image';
import { format } from 'path';
// import { format } from 'date-fns';

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string; 
  location: string;
  bannerUrl?: string;
}

export default function EventCard({ event }: { event: Event }) {
  return (
    <div className="border rounded-2xl overflow-hidden shadow-lg bg-white">
      {/* Banner */}
      {event.bannerUrl && (
        <Image
          src={event.bannerUrl}
          alt={event.title}
          width={600}
          height={300}
          className="w-full h-48 object-cover"
        />
      )}

      {/* Details */}
      <div className="p-4 space-y-2">
        <h2 className="text-xl font-semibold">{event.title}</h2>
        <p className="text-gray-600 text-sm">{event.description}</p>

        <div className="text-sm text-gray-500">
       
            {/* <p>📅 {format(new Date(event.date), 'EEEE, MMMM d, yyyy – h:mm a')}</p> */}
          <p>📍 {event.location}</p>
        </div>
      </div>
    </div>
  );
}
