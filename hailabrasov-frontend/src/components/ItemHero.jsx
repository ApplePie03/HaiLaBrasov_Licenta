import { useState, useEffect } from "react";
import { ArrowLeft, Star, Maximize2, X } from "lucide-react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";

const ItemHero = ({
  id,
  name,
  title,
  category,
  description,
  imageUrl,
  image_url,
  isEvent = false,
}) => {
  const [ratingAvg, setRatingAvg] = useState(null);
  const [ratingCount, setRatingCount] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const fetchReviews = async () => {
      if (!id) return;

      const targetColumn = isEvent ? "eventId" : "locationId";
      const { data, error } = await supabase
        .from("reviews")
        .select("rating")
        .eq(targetColumn, id)
        .eq("status", "approved");

      if (data && data.length > 0) {
        const sum = data.reduce((acc, review) => acc + review.rating, 0);
        setRatingAvg((sum / data.length).toFixed(1));
        setRatingCount(data.length);
      }
    };

    fetchReviews();
  }, [id, isEvent]);

  const displayName = name || title || "Fara nume";
  const displayImage =
    imageUrl ||
    image_url ||
    "/imgs/untold-festival-homepage-favourites-gallery.jpg";

  return (
    <>
      <section
        className="min-h-[60vh] md:min-h-[75vh] bg-cover bg-center relative flex flex-col"
        style={{ backgroundImage: `url('${displayImage}')` }}
      >
        <div className="absolute inset-0 bg-linear-to-t from-black via-black/40 to-transparent flex flex-col justify-between pt-24 pb-6 px-6 md:pt-32 md:pb-12 md:px-12">
          <Link
            to={isEvent ? "/evenimente" : "/locatii"}
            className="relative z-30 flex flex-row items-center gap-2 cursor-pointer group w-fit mb-6 px-4 py-2 rounded-xl transition-all"
          >
            <ArrowLeft className="w-5 h-5 text-white group-hover:-translate-x-1 transition-transform" />
            <p className="text-white font-medium md:text-lg">
              {isEvent ? "Inapoi la evenimente" : "Inapoi la locatii"}
            </p>
          </Link>

          <div className="relative z-10 flex flex-col gap-4 mb-10">
            {category && (
              <p className="text-white bg-amber-500 px-3 py-1 w-fit rounded-full font-bold text-sm md:text-base capitalize shadow-sm">
                {category}
              </p>
            )}

            <h1 className="text-white font-bold text-4xl md:text-6xl leading-tight text-left drop-shadow-md pr-16 md:pr-48">
              {displayName}
            </h1>

            <div className="flex flex-row items-center gap-2">
              <p className="text-white font-semibold md:text-lg drop-shadow-sm flex items-center gap-1">
                {ratingAvg ? ratingAvg.replace(".", ",") : "Nou"}
                <Star className="w-5 h-5 md:w-6 md:h-6 text-amber-400 fill-amber-400" />
                <span className="font-light ml-1 md:text-lg">
                  ({ratingCount})
                </span>
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="absolute bottom-6 right-6 md:bottom-12 md:right-12 z-40 bg-black/40 hover:bg-black/70 backdrop-blur-md text-white p-3 rounded-full flex items-center gap-2 transition-all border border-white/20"
            title="Vezi imaginea completă"
          >
            <Maximize2 className="w-5 h-5" />
            <span className="hidden md:inline text-sm font-medium pr-1">
              Vezi imaginea completă
            </span>
          </button>
        </div>
      </section>

      {isModalOpen && (
        <div
          className="fixed inset-0 z-100 flex items-center justify-center bg-black/90 p-4 md:p-12 animate-in fade-in duration-200"
          onClick={() => setIsModalOpen(false)}
        >
          <button
            className="absolute top-6 right-6 md:top-10 md:right-10 text-white/70 hover:text-white transition-colors p-2 bg-black/50 rounded-full"
            onClick={() => setIsModalOpen(false)}
            title="Închide"
          >
            <X className="w-8 h-8" />
          </button>

          <img
            src={displayImage}
            alt={displayName}
            className="w-full h-full max-h-[90vh] object-contain rounded-xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
};

export default ItemHero;
