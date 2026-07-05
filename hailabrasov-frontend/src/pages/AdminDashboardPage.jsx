import { useState, useEffect } from "react";
import {
  Search,
  CheckCircle2,
  Loader2,
  Calendar,
  MessageSquare,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import AdminHeader from "../components/AdminHeader";
import AdminEventCard from "../components/AdminEventCard";
import AdminReviewCard from "../components/AdminReviewCard";
import { supabase } from "../lib/supabaseClient";
import { useAdminData } from "../hooks/useAdminData";

const AdminDashboardPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [notification, setNotification] = useState(null);
  const [authStatus, setAuthStatus] = useState("checking");
  const navigate = useNavigate();

  const {
    events,
    reviews,
    loading,
    approveEvent,
    rejectEvent,
    approveReview,
    rejectReview,
  } = useAdminData(authStatus);

  useEffect(() => {
    const guard = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        navigate("/autentificare", { replace: true });
        return;
      }

      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();

      if (profile?.role !== "admin") {
        navigate("/", { replace: true });
      } else {
        setAuthStatus("authorized");
      }
    };
    guard();
  }, [navigate]);

  const showNotification = (type, message) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleApproveEvent = async (id) => {
    const { error } = await approveEvent(id);
    showNotification(
      error ? "error" : "success",
      error ? "Eroare la aprobare" : "Eveniment aprobat cu succes!",
    );
  };

  const handleRejectEvent = async (id, feedbackText) => {
    const { error } = await rejectEvent(id, feedbackText);
    showNotification(
      error ? "error" : "success",
      error ? "Eroare la respingere" : "Eveniment respins.",
    );
  };

  const handleApproveReview = async (id) => {
    const { error } = await approveReview(id);
    showNotification(
      error ? "error" : "success",
      error ? "Eroare la aprobare" : "Recenzie aprobată!",
    );
  };

  const handleRejectReview = async (id) => {
    const { error } = await rejectReview(id);
    showNotification(
      error ? "error" : "success",
      error ? "Eroare la respingere" : "Recenzie respinsă.",
    );
  };

  const filteredEvents = events.filter((e) =>
    e.title.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const filteredReviews = reviews.filter((r) =>
    r.targetName.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  if (authStatus !== "authorized") {
    return (
      <div className="min-h-screen flex justify-center items-center bg-[#FFFBF4]">
        <Loader2 className="w-10 h-10 animate-spin text-[#8B4513]" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFFBF4]">
      {notification && (
        <div
          className={`fixed top-4 right-4 z-50 px-6 py-4 rounded-xl shadow-lg text-white font-bold transition-all ${
            notification.type === "success" ? "bg-[#2F7A45]" : "bg-red-500"
          }`}
        >
          {notification.message}
        </div>
      )}

      <AdminHeader pendingCount={events.length + reviews.length} />

      <main className="max-w-6xl mx-auto px-4 py-12">
        <div className="relative group w-full mb-10">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#1A0F08]/40" />
          <input
            type="text"
            placeholder="Caută evenimente, recenzii..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-white border border-[#9A4612]/20 rounded-2xl focus:ring-2 focus:ring-[#9A4612]/20 outline-none"
          />
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-10 h-10 animate-spin text-[#8B4513]" />
          </div>
        ) : filteredEvents.length === 0 && filteredReviews.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-[#9A4612]/10 shadow-sm">
            <CheckCircle2 className="w-10 h-10 text-[#2F7A45] mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-[#8B4513]">
              Toate elementele au fost procesate!
            </h3>
          </div>
        ) : (
          <div className="flex flex-col gap-12">
            {filteredEvents.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <Calendar className="text-[#9A4612]" /> Evenimente (
                  {filteredEvents.length})
                </h2>
                <div className="grid gap-6">
                  {filteredEvents.map((e) => (
                    <AdminEventCard
                      key={e.id}
                      event={e}
                      onApprove={handleApproveEvent}
                      onReject={handleRejectEvent}
                    />
                  ))}
                </div>
              </section>
            )}

            {filteredReviews.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <MessageSquare className="text-[#9A4612]" /> Recenzii (
                  {filteredReviews.length})
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {filteredReviews.map((r) => (
                    <AdminReviewCard
                      key={r.id}
                      review={r}
                      onApprove={handleApproveReview}
                      onReject={handleRejectReview}
                    />
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboardPage;
