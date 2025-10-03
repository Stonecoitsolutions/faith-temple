
"use client";

import { useEffect, useMemo, useState } from "react";
import {
  collection,
  getDocs,
  query,
  where,
  orderBy,
  QueryConstraint,
} from "firebase/firestore";
import { db, storage } from "@/lib/firebase";
import { getDownloadURL, ref as storageRef } from "firebase/storage";

type SermonDoc = {
  id: string;
  week: number;
  month?: string;
  year?: number;
  speaker?: string;
  title?: string;
  bannerUrl?: string;   // optional: direct URL
  bannerPath?: string;  // optional: path in storage (e.g. "banners/2025/sep/abc.jpg")
  youtubeUrl: string;   // admin-provided URL (any YouTube format)
  createdAt?: any;
};

function toEmbedUrl(youtubeUrl: string) {
  if (!youtubeUrl) return "";
  // handle different common YouTube URL formats
  const u = youtubeUrl.trim();
  // youtu.be short link
  const short = /youtu\.be\/([A-Za-z0-9_-]{6,})/i.exec(u);
  if (short) return `https://www.youtube.com/embed/${short[1]}`;

  // watch?v= or v= in query
  const vMatch = /[?&]v=([A-Za-z0-9_-]{6,})/.exec(u);
  if (vMatch) return `https://www.youtube.com/embed/${vMatch[1]}`;

  // embed url already
  const embedMatch = /youtube\.com\/embed\/([A-Za-z0-9_-]{6,})/.exec(u);
  if (embedMatch) return `https://www.youtube.com/embed/${embedMatch[1]}`;

  // fallback: return original
  return youtubeUrl;
}

export default function WeeklySermons({ month, year }: { month: string | null; year: number | null; }) {
  const [items, setItems] = useState<SermonDoc[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedWeeks, setExpandedWeeks] = useState<number[]>([]);
  const [playing, setPlaying] = useState<{ embedUrl: string; title?: string } | null>(null);

  useEffect(() => {
    let mounted = true;
    async function fetchSermons() {
      setLoading(true);
      try {
        const constraints: QueryConstraint[] = [];
        const col = collection(db, "sermons");

        if (month) constraints.push(where("month", "==", month));
        if (year) constraints.push(where("year", "==", year));
        // order by week and createdAt to keep consistent
        constraints.push(orderBy("week", "asc"));
        // build query
        const q = query(col, ...constraints);
        const snap = await getDocs(q);

        const docs = await Promise.all(
          snap.docs.map(async (d) => {
            const data = d.data() as any;
            let bannerUrl: string | undefined = data.bannerUrl;
            // if admin saved bannerPath instead of direct URL, resolve from Storage:
            if (!bannerUrl && data.bannerPath) {
              try {
                bannerUrl = await getDownloadURL(storageRef(storage, data.bannerPath));
              } catch (err) {
                console.error("Error resolving bannerPath", data.bannerPath, err);
              }
            }
            return {
              id: d.id,
              week: data.week,
              month: data.month,
              year: data.year,
              speaker: data.speaker,
              title: data.title,
              bannerUrl,
              bannerPath: data.bannerPath,
              youtubeUrl: data.youtubeUrl,
            } as SermonDoc;
          })
        );

        if (!mounted) return;
        setItems(docs);
      } catch (err) {
        console.error(err);
      } finally {
        if (mounted) setLoading(false);
      }
    }

    fetchSermons();
    return () => { mounted = false; };
  }, [month, year]);

  const weeks = useMemo(() => {
    const ws = Array.from(new Set(items.map((i) => i.week))).sort((a, b) => a - b);
    return ws;
  }, [items]);

  if (loading) return <p className="text-center py-8">Loading sermons...</p>;
  if (!weeks.length) return <p className="text-center py-8 text-gray-600">No sermons found for selection.</p>;

  return (
    <>
      <div className="space-y-6">
        {weeks.map((week) => {
          const weekItems = items.filter((s) => s.week === week);
          const isExpanded = expandedWeeks.includes(week);
          const visible = isExpanded ? weekItems : weekItems.slice(0, 4);

          return (
            <section key={week} className="bg-white rounded shadow p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold">Week {week}</h3>
                <p className="text-sm text-gray-500">{weekItems.length} post(s)</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                {visible.map((s) => (
                  <div key={s.id} className="bg-gray-50 rounded overflow-hidden">
                    <div className="relative w-full h-36 bg-gray-200">
                      {s.bannerUrl ? (
                        // using regular img to avoid Next image domain config; it's fine
                        <img src={s.bannerUrl} alt={s.title ?? "banner"} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-500">No image</div>
                      )}
                    </div>

                    <div className="p-3">
                      <p className="text-sm font-semibold text-gray-800">{s.speaker ?? "Unknown"}</p>
                      <p className="text-xs text-gray-600">{s.title ?? "Untitled message"}</p>

                      <div className="mt-3 flex items-center gap-2">
                        <button
                          onClick={() => {
                            const embed = toEmbedUrl(s.youtubeUrl);
                            setPlaying({ embedUrl: embed, title: s.title });
                          }}
                          className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700"
                        >
                          ▶ Play
                        </button>

                        <button
                          onClick={() => {
                            // maybe open the youtube in new tab if desired
                            window.open(s.youtubeUrl, "_blank");
                          }}
                          className="text-sm text-gray-600 underline"
                        >
                          Open on YouTube
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {weekItems.length > 4 && (
                <div className="text-right mt-3">
                  <button
                    onClick={() => setExpandedWeeks((prev) => prev.includes(week) ? prev.filter(w => w !== week) : [...prev, week])}
                    className="bg-emerald-500 text-white px-4 py-1 rounded hover:bg-emerald-600"
                  >
                    {isExpanded ? "Show less" : "Show all"}
                  </button>
                </div>
              )}
            </section>
          );
        })}
      </div>

      {/* Play Modal */}
      {playing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-lg w-[90%] md:w-3/4 max-w-4xl">
            <div className="p-3 flex items-center justify-between border-b">
              <h4 className="font-semibold">{playing.title || "Playing"}</h4>
              <button onClick={() => setPlaying(null)} className="text-gray-600 px-2">Close</button>
            </div>
            <div className="aspect-video bg-black">
              <iframe
                src={playing.embedUrl}
                title={playing.title || "sermon video"}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
