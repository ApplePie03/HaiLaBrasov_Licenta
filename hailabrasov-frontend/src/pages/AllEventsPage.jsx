import { useState, useEffect } from "react";
import { Calendar, Loader2 } from "lucide-react";
import { supabase } from "../lib/supabaseClient";
import Navbar from "../components/Navbar";
import ListHero from "../components/ListHero";
import ItemCard from "../components/ItemCard";
import { filterData } from "../../utils/filterData";

const AllEventsPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("Toate");

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState(["Toate"]);

  useEffect(() => {
    const fetchEvents = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("events")
        .select("*")
        .eq("status", "approved")
        .order("created_at", { ascending: false });

      if (!error && data) {
        setEvents(data);

        const rawCategories = [
          ...new Set(data.map((ev) => ev.category).filter(Boolean)),
        ];
        const formattedCategories = rawCategories.map(
          (cat) => cat.charAt(0).toUpperCase() + cat.slice(1).toLowerCase(),
        );

        setCategories(["Toate", ...formattedCategories]);
      }
      setLoading(false);
    };

    fetchEvents();
  }, []);

  const filteredEvents = filterData(events, searchQuery, activeCategory, [
    "title",
    "category",
  ]);

  return (
    <div className="min-h-screen bg-[#FFFBF4]">
      <Navbar />

      <ListHero
        isEvent={true}
        categories={categories}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
      />

      <div className="container mx-auto px-4 py-12 max-w-[95vw]">
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-12 h-12 animate-spin text-amber-900" />
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
              {filteredEvents.map((event) => (
                <ItemCard key={event.id} {...event} isEvent={true} />
              ))}
            </div>

            {filteredEvents.length === 0 && (
              <div className="text-center py-20">
                <Calendar className="h-16 w-16 text-amber-700/30 mx-auto mb-4" />
                <h3 className="text-2xl font-semibold text-amber-900 mb-2">
                  Niciun eveniment găsit
                </h3>
                <p className="text-amber-800/70">
                  Încearcă alte cuvinte cheie sau schimbă categoria selectată.
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default AllEventsPage;
