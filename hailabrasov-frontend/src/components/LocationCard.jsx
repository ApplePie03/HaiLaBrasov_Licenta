import { Star } from "lucide-react";
import { Link } from "react-router-dom";

const LocationCard = ({
  className,
  isSmall,
  category,
  name,
  description,
  reviewAvg,
  imageUrl,
  id,
}) => {
  const displayImage =
    imageUrl || "/imgs/untold-festival-homepage-favourites-gallery.jpg";

  return (
    <Link
      to={`/locatie/${id}`}
      className={`md:min-h-87.5 overflow-hidden group relative p-7 md:p-10 rounded-2xl h-full flex flex-col justify-end items-start md:gap-10 leading-tight cursor-pointer ${className}`}
    >
      <img
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
        src={displayImage}
        alt={name}
      />
      <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent"></div>

      <div className="flex flex-col justify-between h-full w-full z-10">
        <div className="flex flex-row justify-between">
          {category ? (
            <p className="text-white text-left bg-amber-700 rounded-xl px-3 py-2 w-fit text-sm font-medium capitalize">
              {category}
            </p>
          ) : (
            <div></div>
          )}
          <div
            className={`flex flex-row items-center gap-2 bg-white rounded-xl font-semibold w-fit px-3 py-1 text-sm md:text-base ${isSmall ? "lg:text-base" : "lg:text-lg"}`}
          >
            <Star className="w-4 h-4 md:w-5 md:h-5 text-amber-400 fill-amber-400" />
            <p className="text-black">{reviewAvg || "Nou"}</p>
          </div>
        </div>

        <div className="flex flex-col gap-3 md:gap-5 mt-4">
          <h3
            className={`text-white text-left font-bold ${isSmall ? "text-2xl line-clamp-2" : "text-2xl md:text-3xl lg:text-4xl line-clamp-1"}`}
          >
            {name}
          </h3>
          <p
            className={`text-white/90 text-left line-clamp-2 ${isSmall ? "text-sm md:text-base" : "text-base md:text-lg lg:text-xl"}`}
          >
            {description}
          </p>
          <div className="bg-white text-black font-medium p-2.5 text-xs rounded-lg w-fit md:rounded-lg lg:rounded-xl lg:text-sm lg:p-3 md:p-2 group-hover:scale-[1.05] transition-transform duration-300">
            Vezi Locația
          </div>
        </div>
      </div>
    </Link>
  );
};

export default LocationCard;
