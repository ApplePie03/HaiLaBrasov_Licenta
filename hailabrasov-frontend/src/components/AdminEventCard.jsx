import { useState } from "react";
import {
  Calendar,
  MapPin,
  CheckCircle2,
  XCircle,
  Image as ImageIcon,
} from "lucide-react";
import { formatDateRange, formatSubmittedDate } from "../../utils/dateUtils";

const categoryColors = {
  muzica: "bg-purple-100 text-purple-700",
  traditie: "bg-amber-100 text-amber-700",
  arta: "bg-pink-100 text-pink-700",
  sport: "bg-green-100 text-green-700",
  gastronomie: "bg-orange-100 text-orange-700",
  altele: "bg-gray-100 text-gray-700",
  Muzica: "bg-purple-100 text-purple-700",
  Traditii: "bg-amber-100 text-amber-700",
  Natura: "bg-[#2F7A45]/10 text-[#2F7A45]",
  Cultural: "bg-blue-100 text-blue-700",
};

const AdminEventCard = ({ event, onApprove, onReject }) => {
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);
  const [feedbackText, setFeedbackText] = useState("");

  const handleInitialReject = () => {
    setIsFeedbackOpen(!isFeedbackOpen);
  };

  const handleFinalReject = () => {
    onReject(event.id, feedbackText);
  };

  const displayImage = event.image || event.imageUrl || event.image_url;
  const displayLocation =
    event.location || event.address || "Locație nespecificată";

  const finalStart = event.startDate || event.start_date || event.date;
  const finalEnd = event.endDate || event.end_date;
  const displayDate =
    formatDateRange(finalStart, finalEnd) || "Dată nespecificată";

  const displaySubmittedAt = formatSubmittedDate(
    event.submittedAt || event.created_at,
  );
  const categoryColorClass =
    categoryColors[event.category] || "bg-[#9A4612]/10 text-[#9A4612]";

  return (
    <div className="bg-white rounded-3xl border border-[#9A4612]/10 overflow-hidden hover:shadow-xl hover:border-[#9A4612]/30 transition-all shadow-sm">
      <div className="flex flex-col md:flex-row">
        {/* Imagine */}
        <div className="w-full md:w-64 h-56 md:h-auto relative shrink-0 group overflow-hidden bg-gray-100 flex items-center justify-center">
          {displayImage ? (
            <img
              src={displayImage}
              alt={event.title || "Eveniment"}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="flex flex-col items-center justify-center text-gray-400">
              <ImageIcon className="w-10 h-10 mb-2 opacity-50" />
              <span className="text-xs font-bold uppercase">Fără imagine</span>
            </div>
          )}
        </div>

        {/* Conținut */}
        <div className="flex-1 p-5 sm:p-6 md:p-8">
          <div className="flex flex-col lg:flex-row items-start justify-between gap-6">
            <div className="flex-1 w-full">
              {/* Etichete */}
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                {event.category && (
                  <span
                    className={`px-3 py-1.5 rounded-full text-xs font-bold capitalize ${categoryColorClass}`}
                  >
                    {event.category}
                  </span>
                )}
                <span className="text-xs font-bold text-[#1A0F08]/40 bg-[#FFFBF4] px-3 py-1.5 rounded-full border border-[#9A4612]/10">
                  {displaySubmittedAt}
                </span>
              </div>

              {/* Titlu */}
              <h3 className="text-xl sm:text-2xl font-bold text-[#8B4513] mb-4">
                {event.title || event.name || "Eveniment fără nume"}
              </h3>

              {/* Detalii */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 text-sm font-medium text-[#1A0F08]/60 mb-5">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 shrink-0 text-[#9A4612]" />
                  <span>{displayDate}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 shrink-0 text-[#9A4612]" />
                  <span className="line-clamp-1">{displayLocation}</span>
                </div>
              </div>

              {/* Descriere */}
              <p className="text-sm font-medium text-[#1A0F08]/70 line-clamp-2 leading-relaxed mb-4">
                {event.description ||
                  "Acest eveniment nu are o descriere setată."}
              </p>

              {/* Organizator */}
              <p className="text-xs font-bold text-[#1A0F08]/50 mt-2 bg-[#FFFBF4] inline-block px-3 py-1.5 rounded-lg border border-[#9A4612]/10">
                Organizator:{" "}
                <span className="text-[#8B4513] ml-1">
                  {event.organizer || "Necunoscut"}
                </span>
              </p>
            </div>

            {/* Butoane Acțiune */}
            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 w-full lg:w-48 mt-4 lg:mt-0">
              <button
                onClick={() => onApprove(event.id)}
                className="flex-1 flex items-center justify-center gap-2 px-5 py-3.5 bg-[#2F7A45] text-white rounded-xl font-bold hover:bg-[#235D34] transition-all cursor-pointer shadow-md"
              >
                <CheckCircle2 className="w-5 h-5" /> Aprobă
              </button>
              <button
                onClick={handleInitialReject}
                className={`flex-1 flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-bold transition-all cursor-pointer shadow-md ${
                  isFeedbackOpen
                    ? "bg-red-50 text-red-600 border border-red-200"
                    : "bg-red-500 text-white hover:bg-red-600"
                }`}
              >
                <XCircle className="w-5 h-5" />
                {isFeedbackOpen ? "Anulează" : "Respinge"}
              </button>
            </div>
          </div>

          {/* Formular Feedback */}
          {isFeedbackOpen && (
            <div className="mt-6 pt-6 border-t border-[#9A4612]/10">
              <label className="block text-sm font-bold text-[#8B4513] mb-3">
                De ce respingi acest eveniment?
              </label>
              <textarea
                value={feedbackText}
                onChange={(e) => setFeedbackText(e.target.value)}
                rows={3}
                placeholder="Introdu un scurt motiv pentru organizator (opțional)..."
                className="w-full px-4 py-4 bg-[#FFFBF4] border border-red-200 rounded-xl mb-4 outline-none focus:ring-2 focus:ring-red-200"
              />
              <div className="flex justify-end">
                <button
                  onClick={handleFinalReject}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 bg-red-500 text-white rounded-xl font-bold hover:bg-red-600 cursor-pointer shadow-md"
                >
                  <XCircle className="w-5 h-5" /> Confirmă Respingerea
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminEventCard;
