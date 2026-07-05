import { useState, useEffect } from "react";
import { MapPin, Loader2 } from "lucide-react";
import { supabase } from "../lib/supabaseClient";
import Navbar from "../components/Navbar";
import ListHero from "../components/ListHero";
import ItemCard from "../components/ItemCard";
import { filterData } from "../../utils/filterData";

export default function AllLocationsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("Toate");

  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState(["Toate"]);

  useEffect(() => {
    const fetchLocations = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("locations")
        .select("*")
        .order("name", { ascending: true });

      if (!error && data) {
        setLocations(data);

        const rawCategories = [
          ...new Set(data.map((loc) => loc.category).filter(Boolean)),
        ];

        const formattedCategories = rawCategories.map((category) => {
          return category
            .split(" ")
            .map(
              (word) =>
                word.charAt(0).toUpperCase() + word.slice(1).toLowerCase(),
            )
            .join(" ");
        });

        setCategories(["Toate", ...formattedCategories]);
      }
      setLoading(false);
    };

    fetchLocations();
  }, []);

  const filteredLocations = filterData(locations, searchQuery, activeCategory, [
    "name",
    "description",
  ]);

  return (
    <div className="min-h-screen bg-[#FFFBF4]">
      <Navbar />

      <ListHero
        isEvent={false}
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
              {filteredLocations.map((location) => (
                <ItemCard key={location.id} {...location} isEvent={false} />
              ))}
            </div>

            {filteredLocations.length === 0 && (
              <div className="text-center py-20">
                <MapPin className="h-16 w-16 text-amber-700/30 mx-auto mb-4" />
                <h3 className="text-2xl font-semibold text-amber-900 mb-2">
                  Nicio locație găsită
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
}
