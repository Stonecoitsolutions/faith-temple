// components/SearchFilter.tsx
"use client";

import { useState } from "react";

type Props = {
  onFilter: (month: string | null, year: number | null) => void;
};

const months = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December"
];

export default function SearchFilter({ onFilter }: Props) {
  const now = new Date();
  const [month, setMonth] = useState<string | "">("");
  const [year, setYear] = useState<string | "">(`${now.getFullYear()}`);

  const handleProceed = () => {
    onFilter(month || null, year ? Number(year) : null);
  };

  return (
    <div className="bg-white shadow rounded p-6">
      <h2 className="text-center text-lg font-bold">Listen to the undiluted word of God</h2>
      <p className="text-center text-sm text-blue-600 underline mb-4">For old sermons kindly select here</p>

      <div className="flex flex-col md:flex-row items-center justify-center gap-3">
        <select
          value={month}
          onChange={(e) => setMonth(e.target.value)}
          className="border px-3 py-2 rounded w-48"
        >
          <option value="">Select Month</option>
          {months.map((m) => <option key={m} value={m}>{m}</option>)}
        </select>

        <input
          type="number"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          className="border px-3 py-2 rounded w-32"
        />

        <button
          onClick={handleProceed}
          className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
        >
          Proceed
        </button>
      </div>

      <p className="text-center text-xs text-gray-500 mt-4">
        Tip: Leave month empty to query all months (filter by year).
      </p>
    </div>
  );
}
