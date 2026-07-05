import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { supabase } from "../lib/supabaseClient";
import PopularEventCard from "./PopularEventCard";

const PopularEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTopEvents = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("events")
        .select("*")
        .eq("status", "approved")
        .order("created_at", { ascending: false })
        .limit(3);

      if (!error && data) setEvents(data);
      setLoading(false);
    };

    fetchTopEvents();
  }, []);

  return (
    <section className="bg-linear-to-b from-orange-100 to-amber-200 text-center mx-auto py-12 md:py-20 w-full px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-amber-900 text-3xl md:text-5xl font-bold mb-4">
          Evenimente Populare
        </h2>
        <p className="text-lg md:text-xl text-amber-900/70 font-medium max-w-2xl mx-auto mb-12">
          Nu rata cele mai interesante evenimente, festivaluri și concerte din
          oraș.
        </p>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-12 h-12 animate-spin text-amber-900" />
          </div>
        ) : events.length === 0 ? (
          <div className="bg-white/50 rounded-2xl p-10 border border-amber-900/10">
            <p className="text-amber-900 text-lg font-medium">
              Momentan nu există evenimente publicate.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {events.map((eveniment) => (
              <PopularEventCard key={eveniment.id} {...eveniment} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default PopularEvents;
