// interface Picture {
//   id: number;
//   title: string;
//   category: string;
//   imageUrl: string;
//   year: number;
//   month?: string; // only for weekly
// }

// interface Props {
//   mode: "weekly" | "event";
//   pictures: Picture[];
//   year: number | null;
//   month?: string | null;
//   eventType?: string | null;
// }

// export default function Gallery({ mode, pictures, year, month, eventType }: Props) {
//   if (!pictures || pictures.length === 0) {
//     return <p className="text-center text-gray-500 p-6">No pictures found.</p>;
//   }

//   if (mode === "weekly") {
//     return (
//       <div className="p-6">
//         <h3 className="text-xl font-bold mb-4">
//           {month ? `${month}, ${year}` : `Year ${year}`} – Weekly Services
//         </h3>
//         <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
//           {pictures.map((pic) => (
//             <div key={pic.id} className="rounded shadow overflow-hidden">
//               <img src={pic.imageUrl} alt={pic.title} className="w-full h-40 object-cover" />
//               <p className="text-center p-2">{pic.title}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     );
//   }

//   // Special Events Mode
//   return (
//     <div className="p-6">
//       <h3 className="text-xl font-bold mb-4">
//         {eventType?.toUpperCase()} – {year}
//       </h3>
//       {/* Show first image big */}
//       <div className="mb-6">
//         <img
//           src={pictures[0].imageUrl}
//           alt={pictures[0].title}
//           className="w-full h-64 object-cover rounded"
//         />
//         <p className="mt-2 font-semibold">{pictures[0].title}</p>
//       </div>

//       {/* Show next 4 images */}
//       <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
//         {pictures.slice(1, 5).map((pic) => (
//           <div key={pic.id} className="rounded shadow overflow-hidden">
//             <img src={pic.imageUrl} alt={pic.title} className="w-full h-40 object-cover" />
//             <p className="text-center p-2">{pic.title}</p>
//           </div>
//         ))}
//       </div>

//       {pictures.length > 5 && (
//         <div className="text-center mt-6">
//           <button className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
//             View All
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }
