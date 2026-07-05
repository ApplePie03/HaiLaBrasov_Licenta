import { MapPin, Image as ImageIcon } from "lucide-react";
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

const ItemCard = ({
  id,
  name,
  title,
  date,
  startDate,
  start_date,
  endDate,
  end_date,
  address,
  category,
  description,
  imageUrl,
  image_url,
  image,
  isEvent = false,
}) => {
  const targetRoute = isEvent ? `/eveniment/${id}` : `/locatie/${id}`;
  const displayName = name || title || "Fără nume";
  const displayImage = imageUrl || image_url || image;
  const displayAddress = address
    ? address.split(",")[0]
    : "Adresă nespecificată";

  const finalStart = startDate || start_date || date;
  const finalEnd = endDate || end_date;
  const displayDate = formatDateRange(finalStart, finalEnd);

  return (
    <Link to={targetRoute} className="block h-full group">
      <div className="flex flex-col h-full bg-white rounded-3xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100">
        <div className="relative h-52 overflow-hidden shrink-0 bg-gray-100">
          {displayImage ? (
            <img
              src={displayImage}
              alt={displayName}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out"
            />
          ) : (
            <div className="absolute inset-0 w-full h-full flex flex-col items-center justify-center bg-gray-100 text-gray-400 transition-transform duration-500 ease-in-out group-hover:scale-105">
              <ImageIcon className="w-12 h-12 mb-2 opacity-40" />
              <span className="text-xs font-bold uppercase tracking-wider opacity-60">
                Imagine indisponibilă
              </span>
            </div>
          )}

          {category && (
            <div className="absolute top-4 left-4">
              <span className="bg-[#2F7A45] text-white text-sm font-semibold px-4 py-1.5 rounded-full tracking-wide capitalize shadow-sm">
                {category}
              </span>
            </div>
          )}
        </div>

        <div className="p-6 flex flex-col flex-1 justify-between text-left bg-white">
          <div>
            <h3 className="text-xl font-bold text-[#9A4612] mb-2 line-clamp-1 tracking-tight">
              {displayName}
            </h3>

            <p className="text-gray-600 text-sm leading-relaxed line-clamp-2">
              {description ||
                `Apasă pentru a vedea detaliile despre acest ${isEvent ? "eveniment" : "obiectiv"}.`}
            </p>
          </div>

          <div className="flex items-center justify-between pt-4 mt-5 border-t border-gray-50">
            <div className="flex items-center gap-1.5 text-gray-500 text-sm">
              <MapPin className="h-4 w-4 text-gray-400 shrink-0" />
              <span className="line-clamp-1 font-medium">{displayAddress}</span>
            </div>

            {isEvent && (
              <span className="text-[#9A4612] font-bold text-sm shrink-0 text-right">
                {displayDate || "În curând"}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ItemCard;
