'use client'

import SearchFilter from "@/components/Sermons/SearchFilter";
import WeeklySermons from "@/components/Sermons/WeeklySermons";
import { useState } from "react";

export default function SermonsPage() {
  const now = new Date();
  const [filter, setFilter] = useState<{ month: string | null; year: number | null; }>({
    month: null,
    year: now.getFullYear(),
  });

  return (
    <main className="container mx-auto p-6">
      <SearchFilter onFilter={(m,y) => setFilter({ month: m, year: y })} />
      <hr className="my-6" />
      <WeeklySermons month={filter.month} year={filter.year} />
    </main>
  );
}
