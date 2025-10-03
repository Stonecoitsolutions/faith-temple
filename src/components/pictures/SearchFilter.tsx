"use client";

import { useState } from "react";

type Props = {
  onWeeklyFilter: (month: string | null, year: number | null) => void;
  onEventFilter: (eventType: string | null, year: number | null) => void;
};

const months = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December"
];

const events = [
  { id: "children", label: "Children’s Day" },
  { id: "christmas", label: "Christmas Day" },
  { id: "easter", label: "Easter Celebration" },
  { id: "anniversary", label: "Church Anniversary" },
];

export default function SearchFilter({ onWeeklyFilter, onEventFilter }: Props) {
  const now = new Date();

  // Weekly state
  const [month, setMonth] = useState<string>("");
  const [yearWeekly, setYearWeekly] = useState<string>(`${now.getFullYear()}`);

  // Event state
  const [eventType, setEventType] = useState<string>("");
  const [yearEvent, setYearEvent] = useState<string>(`${now.getFullYear()}`);

  return (
    <div className="grid md:grid-cols-2 gap-6">
      {/* Weekly Services Search */}
      <div className="bg-white shadow rounded p-6">
        <h2 className="text-center text-lg font-bold">Weekly Services Pictures</h2>
        <p className="text-center text-sm text-gray-600 mb-4">
          Search by month and year
        </p>

        <div className="flex flex-col gap-3 items-center">
          <select
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            className="border px-3 py-2 rounded w-48"
          >
            <option value="">Select Month</option>
            {months.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>

          <input
            type="number"
            value={yearWeekly}
            onChange={(e) => setYearWeekly(e.target.value)}
            className="border px-3 py-2 rounded w-32"
          />

          <button
            onClick={() =>
              onWeeklyFilter(month || null, yearWeekly ? Number(yearWeekly) : null)
            }
            className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
          >
            Proceed
          </button>
        </div>
      </div>

      {/* Special Events Search */}
      <div className="bg-white shadow rounded p-6">
        <h2 className="text-center text-lg font-bold">Special Events Pictures</h2>
        <p className="text-center text-sm text-gray-600 mb-4">
          Select event and year
        </p>

        <div className="flex flex-col gap-3 items-center">
          <select
            value={eventType}
            onChange={(e) => setEventType(e.target.value)}
            className="border px-3 py-2 rounded w-48"
          >
            <option value="">Select Event</option>
            {events.map((ev) => (
              <option key={ev.id} value={ev.id}>
                {ev.label}
              </option>
            ))}
          </select>

          <input
            type="number"
            value={yearEvent}
            onChange={(e) => setYearEvent(e.target.value)}
            className="border px-3 py-2 rounded w-32"
          />

          <button
            onClick={() =>
              onEventFilter(eventType || null, yearEvent ? Number(yearEvent) : null)
            }
            className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
          >
            Proceed
          </button>
        </div>
      </div>
    </div>
  );
}
