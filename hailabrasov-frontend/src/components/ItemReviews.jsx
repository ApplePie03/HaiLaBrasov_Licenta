import { useState } from "react";
import { Star, MessageSquare, Loader2, CheckCircle2, X } from "lucide-react";
import { useItemReviews } from "../hooks/useItemReviews";

const ItemReviews = ({ id, isEvent = false }) => {
  const {
    reviews,
    loading,
    currentUser,
    isSubmitting,
    submitSuccess,
    isAutoApproved,
    errorMsg,
    notification,
    submitReview,
    deleteReview,
  } = useItemReviews(id, isEvent);

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [hoveredStar, setHoveredStar] = useState(0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const isSuccess = await submitReview(rating, comment);
    if (isSuccess) {
      setComment("");
      setRating(5);
    }
  };

  return (
    <section className="flex flex-col gap-8 rounded-xl bg-[#FFFBF4] w-full shadow-lg p-7 relative">
      {notification && (
        <div
          className={`fixed top-24 left-1/2 -translate-x-1/2 z-50 px-6 py-4 rounded-xl shadow-2xl text-white font-bold text-center w-[90%] max-w-lg transition-all duration-300 animate-in slide-in-from-top-8 fade-in ${
            notification.type === "success" ? "bg-[#2F7A45]" : "bg-red-600"
          }`}
        >
          {notification.message}
        </div>
      )}

      <div className="flex flex-row items-center border-b border-amber-200/50 pb-4">
        <div className="w-2 h-7 bg-amber-600 rounded-3xl mr-2" />
        <h3 className="text-amber-700 text-2xl font-bold flex items-center gap-2">
          Recenzii{" "}
          <span className="text-sm font-medium text-amber-600/70 bg-amber-100 px-2 py-1 rounded-lg">
            {reviews.length}
          </span>
        </h3>
      </div>

      <div className="bg-white rounded-2xl p-6 border border-amber-100 shadow-sm">
        <h4 className="text-lg font-semibold text-amber-900 mb-4">
          Lasa o recenzie
        </h4>

        {submitSuccess ? (
          <div className="flex flex-col items-center justify-center p-6 bg-green-50 rounded-xl border border-green-100 text-green-700 text-center">
            <CheckCircle2 className="w-10 h-10 mb-2 text-green-500" />
            <p className="font-bold text-lg">
              {isAutoApproved
                ? "Recenzia a fost publicată cu succes!"
                : "Multumim pentru recenzie!"}
            </p>
            <p className="text-sm mt-1">
              {isAutoApproved
                ? "Fiind administrator, recenzia a apărut direct pe platformă."
                : "Aceasta va fi vizibila publicului dupa ce va fi aprobata."}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {errorMsg && (
              <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm font-medium">
                {errorMsg}
              </div>
            )}

            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onMouseEnter={() => setHoveredStar(star)}
                  onMouseLeave={() => setHoveredStar(0)}
                  onClick={() => setRating(star)}
                  className="focus:outline-none transition-transform hover:scale-110"
                >
                  <Star
                    className={`w-8 h-8 transition-colors ${
                      star <= (hoveredStar || rating)
                        ? "text-amber-400 fill-amber-400"
                        : "text-gray-300"
                    }`}
                  />
                </button>
              ))}
              <span className="ml-2 text-sm text-amber-900/60 font-medium">
                ({rating} din 5)
              </span>
            </div>

            <textarea
              placeholder="Cum ti s-a parut aceasta experienta?"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full p-4 rounded-xl border border-amber-200 focus:outline-none focus:ring-2 focus:ring-amber-500/50 bg-amber-50/30 resize-none h-32"
            />

            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 px-6 rounded-xl transition-colors w-fit flex items-center gap-2 disabled:opacity-70 cursor-pointer"
            >
              {isSubmitting ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <MessageSquare className="w-5 h-5" />
              )}
              Trimite recenzia
            </button>
          </form>
        )}
      </div>

      <div className="flex flex-col gap-4 mt-2">
        {loading ? (
          <div className="flex justify-center py-10">
            <Loader2 className="w-8 h-8 animate-spin text-amber-600" />
          </div>
        ) : reviews.length === 0 ? (
          <p className="text-center text-amber-900/60 py-6 font-medium">
            Nu exista nicio recenzie inca.
          </p>
        ) : (
          reviews.map((review) => (
            <div
              key={review.id}
              className="bg-white p-5 rounded-2xl border border-amber-100 shadow-sm relative pr-12"
            >
              {currentUser &&
                (currentUser.role === "admin" ||
                  currentUser.id === review.userId) && (
                  <button
                    onClick={() => deleteReview(review.id)}
                    className="absolute top-4 right-4 text-gray-300 hover:text-black transition-colors cursor-pointer"
                    title="Șterge recenzia"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}

              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-3 gap-2">
                <p className="font-bold text-amber-900">
                  {review.profiles && review.profiles.fullName
                    ? review.profiles.fullName
                    : "Turist Anonim"}
                </p>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < review.rating
                          ? "text-amber-400 fill-amber-400"
                          : "text-gray-200"
                      }`}
                    />
                  ))}
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                {review.comment}
              </p>
              <p className="text-xs text-gray-400 mt-4">
                {new Date(review.created_at).toLocaleDateString("ro-RO")}
              </p>
            </div>
          ))
        )}
      </div>
    </section>
  );
};

export default ItemReviews;
