import { Star } from "lucide-react";
import { Link } from "react-router-dom";

const LocationListCard = ({ id, name, category, description, reviewAvg }) => {
  return (
    <Link to={`/locatie/${id}`} className="block h-full group">
      {/* Container */}
      <div className="flex flex-col h-full bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-amber-900/10">
        {/* Imagine */}
        <div className="relative h-48 overflow-hidden shrink-0">
          <img
            src="imgs/untold-festival-homepage-favourites-gallery.jpg"
            alt={name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />

          {/* Eticheta */}
          <div className="absolute top-3 left-3">
            <span className="bg-amber-700 text-white text-xs font-semibold px-3 py-1 rounded-full">
              {category}
            </span>
          </div>

          {/* Rating */}
          <div className="absolute top-3 right-3 bg-white/95 rounded-full px-2.5 py-1 flex items-center gap-1 shadow-sm">
            <Star className="h-3.5 w-3.5 text-amber-500 fill-amber-500" />
            <span className="text-sm font-bold text-amber-950">
              {reviewAvg}
            </span>
          </div>
        </div>

        {/* Continut */}
        <div className="p-5 flex flex-col flex-1 justify-between text-left">
          <div>
            <h3 className="text-xl font-bold text-amber-900 mb-2 group-hover:text-amber-600 transition-colors line-clamp-1">
              {name}
            </h3>
            <p className="text-[#654321] text-sm mb-4 line-clamp-3 leading-relaxed">
              {description}
            </p>
          </div>

          {/* Footer */}
          <div className="pt-3 border-t border-amber-900/5 text-amber-700 font-medium text-sm">
            <span>Vezi detalii locatie &rarr;</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default LocationListCard;
