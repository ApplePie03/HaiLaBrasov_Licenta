import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { supabase } from "../lib/supabaseClient";
import {
  Clock,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Image as ImageIcon,
} from "lucide-react";

const MyEventsPage = () => {
  const [myEvents, setMyEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyEvents();
  }, []);

  const fetchMyEvents = async () => {
    setLoading(true);
    const { data: authData } = await supabase.auth.getSession();
    const session = authData.session;

    if (session && session.user) {
      const { data, error } = await supabase
        .from("events")
        .select("*")
        .eq("organizerId", session.user.id)
        .order("created_at", { ascending: false });

      if (!error && data) {
        setMyEvents(data);
      }
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#FFFBF4]">
      <Navbar />
      <div className="container mx-auto px-4 pt-32 pb-12 max-w-4xl">
        <h1 className="text-3xl font-bold text-[#8B4513] mb-8 border-b border-[#8B4513]/20 pb-4">
          Evenimentele propuse de mine
        </h1>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-10 h-10 animate-spin text-[#8B4513]" />
          </div>
        ) : myEvents.length === 0 ? (
          <div className="bg-white p-8 rounded-xl shadow-sm text-center border border-[#9A4612]/10">
            <p className="text-xl text-[#1A0F08]/60 font-medium">
              Nu ai adăugat niciun eveniment încă.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {myEvents.map((event) => (
              <div
                key={event.id}
                className="p-5 border border-[#9A4612]/15 rounded-xl bg-white shadow-sm flex flex-col sm:flex-row gap-4 items-start sm:items-center"
              >
                <div className="relative w-full sm:w-32 h-24 shrink-0">
                  {event.imageUrl || event.image_url ? (
                    <img
                      src={event.imageUrl || event.image_url}
                      alt={event.title}
                      className="w-full h-full object-cover rounded-lg shadow-sm"
                      onError={(e) => {
                        e.target.style.display = "none";
                        if (e.target.nextSibling) {
                          e.target.nextSibling.style.display = "flex";
                        }
                      }}
                    />
                  ) : null}

                  <div
                    className={`w-full h-full bg-amber-100/50 border border-amber-200/50 rounded-lg flex-col items-center justify-center text-amber-500 ${
                      event.imageUrl || event.image_url ? "hidden" : "flex"
                    }`}
                  >
                    <ImageIcon className="w-8 h-8 opacity-50" />
                  </div>
                </div>

                {/* Detalii */}
                <div className="flex-1 w-full">
                  <h3 className="font-bold text-xl text-[#1A0F08]">
                    {event.title}
                  </h3>

                  <p className="text-sm text-[#1A0F08]/60 mt-1 capitalize">
                    Propus pe:{" "}
                    {new Date(event.created_at).toLocaleDateString("ro-RO")} •{" "}
                    {event.category}
                  </p>

                  {/* Status */}
                  <div className="mt-3">
                    {event.status === "pending" && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-sm font-semibold">
                        <Clock className="w-4 h-4" /> În așteptare
                      </span>
                    )}
                    {event.status === "approved" && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
                        <CheckCircle2 className="w-4 h-4" /> Aprobat
                      </span>
                    )}
                    {event.status === "rejected" && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-semibold">
                        <AlertCircle className="w-4 h-4" /> Respins
                      </span>
                    )}
                  </div>

                  {/* Feedback */}
                  {event.status === "rejected" && event.rejection_reason && (
                    <div className="mt-4 p-3 bg-red-50 border border-red-100 rounded-lg">
                      <p className="text-red-800 text-sm">
                        <strong className="font-bold">
                          Motivul respingerii:
                        </strong>{" "}
                        {event.rejection_reason}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyEventsPage;
