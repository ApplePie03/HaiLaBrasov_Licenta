import { Calendar, MapPin, Image as ImageIcon } from "lucide-react";
import { Link } from "react-router-dom";

const formatDateRange = (startStr, endStr) => {
  if (!startStr) return null;
  try {
    const d1 = new Date(startStr);
    if (isNaN(d1.getTime())) return startStr;

    if (!endStr) {
      return d1.toLocaleDateString("ro-RO", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
    }

    const d2 = new Date(endStr);
    if (isNaN(d2.getTime()))
      return d1.toLocaleDateString("ro-RO", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });

    if (d1.getTime() === d2.getTime()) {
      return d1.toLocaleDateString("ro-RO", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
    }

    if (
      d1.getMonth() === d2.getMonth() &&
      d1.getFullYear() === d2.getFullYear()
    ) {
      return `${d1.getDate()} - ${d2.getDate()} ${d1.toLocaleDateString("ro-RO", { month: "long", year: "numeric" })}`;
    }

    if (d1.getFullYear() === d2.getFullYear()) {
      return `${d1.getDate()} ${d1.toLocaleDateString("ro-RO", { month: "long" })} - ${d2.getDate()} ${d2.toLocaleDateString("ro-RO", { month: "long", year: "numeric" })}`;
    }

    return `${d1.toLocaleDateString("ro-RO", { day: "numeric", month: "long", year: "numeric" })} - ${d2.toLocaleDateString("ro-RO", { day: "numeric", month: "long", year: "numeric" })}`;
  } catch {
    return startStr;
  }
};

const PopularEventCard = ({
  id,
  title,
  name,
  date,
  startDate,
  start_date,
  endDate,
  end_date,
  location,
  address,
  imageUrl,
  category,
}) => {
  const displayTitle = title || name;
  const displayLocation = location || address || "Locație nespecificată";

  const finalStart = startDate || start_date || date;
  const finalEnd = endDate || end_date;
  const displayDate = formatDateRange(finalStart, finalEnd) || "În curând";

  return (
    <Link
      to={`/eveniment/${id}`}
      className="overflow-hidden group relative p-6 md:p-8 rounded-2xl h-100 md:h-112.5 lg:h-125 flex flex-col justify-between items-start leading-tight cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500 w-full bg-amber-900"
    >
      {imageUrl ? (
        <img
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
          src={imageUrl}
          alt={displayTitle}
        />
      ) : (
        <div className="absolute inset-0 w-full h-full flex flex-col items-center justify-center bg-amber-800 text-amber-500/50 transition-transform duration-700 ease-in-out group-hover:scale-105">
          <ImageIcon className="w-16 h-16 mb-3" />
          <span className="text-sm font-medium uppercase tracking-widest">
            Imagine indisponibilă
          </span>
        </div>
      )}

      <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-transparent pointer-events-none"></div>

      <div className="relative z-10 w-full flex justify-start">
        {category && (
          <span className="bg-amber-700 text-white text-sm font-semibold px-4 py-1.5 rounded-full capitalize tracking-wide shadow-sm">
            {category}
          </span>
        )}
      </div>

      <div className="flex flex-col justify-end gap-5 h-full w-full z-10">
        <h3 className="text-white text-left text-2xl md:text-3xl font-bold line-clamp-2">
          {displayTitle}
        </h3>

        <div className="flex flex-col text-left text-white/90 text-sm md:text-base gap-2.5">
          <div className="flex flex-row gap-2 items-center">
            <Calendar className="w-5 h-5 text-amber-400 shrink-0" />
            <p className="font-medium capitalize">{displayDate}</p>
          </div>

          <div className="flex flex-row gap-2 items-center">
            <MapPin className="w-5 h-5 text-amber-400 shrink-0" />
            <p className="line-clamp-1 font-medium">{displayLocation}</p>
          </div>
        </div>

        <div className="bg-white text-amber-900 w-full text-center font-bold rounded-xl p-3 mt-2 group-hover:bg-amber-50 transition-colors duration-300">
          Vezi detaliile
        </div>
      </div>
    </Link>
  );
};

export default PopularEventCard;
