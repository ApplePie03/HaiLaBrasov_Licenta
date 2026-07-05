import { Check, X, Star } from "lucide-react";

const AdminReviewCard = ({ review, onApprove, onReject }) => {
  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[#9A4612]/15 shadow-sm flex flex-col gap-4">
      {/* Header */}
      <div className="flex justify-between items-start gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#9A4612] bg-[#9A4612]/10 px-2.5 py-1 rounded-md">
            {review.targetName}
          </span>
          <p className="text-sm font-medium text-[#1A0F08]/60 mt-2">
            Scris de:{" "}
            <span className="font-bold text-[#1A0F08]">{review.author}</span>
            {review.submittedAt}
          </p>
        </div>

        {/* Rating */}
        <div className="flex items-center bg-amber-50 px-2 py-1 rounded-lg border border-amber-100">
          <span className="text-amber-600 font-bold mr-1">{review.rating}</span>
          <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
        </div>
      </div>

      {/* Comentariu */}
      <div className="bg-[#FFFBF4] border border-[#9A4612]/10 rounded-xl p-4 relative">
        <p className="text-[#1A0F08] italic text-sm sm:text-base leading-relaxed">
          "{review.comment}"
        </p>
      </div>

      {/* Butoane */}
      <div className="flex gap-3 mt-1">
        <button
          onClick={() => onApprove(review.id)}
          className="flex-1 bg-[#2F7A45] hover:bg-[#235e34] text-white py-2.5 rounded-xl flex justify-center items-center gap-2 transition-colors font-semibold"
        >
          <Check className="w-5 h-5" /> Aproba
        </button>
        <button
          onClick={() => onReject(review.id)}
          className="flex-1 border border-red-200 text-red-600 hover:bg-red-50 py-2.5 rounded-xl flex justify-center items-center gap-2 transition-colors font-semibold"
        >
          <X className="w-5 h-5" /> Respinge
        </button>
      </div>
    </div>
  );
};

export default AdminReviewCard;
