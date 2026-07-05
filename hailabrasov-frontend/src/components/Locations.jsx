import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { supabase } from "../lib/supabaseClient";
import LocationCard from "./LocationCard";

const gridLayout = [
  { className: "xl:col-span-2 xl:row-span-2 md:col-span-2", isSmall: false },
  { className: "xl:col-span-2 md:col-span-2", isSmall: false },
  { className: "xl:col-span-1 md:col-span-1", isSmall: true },
  { className: "xl:col-span-1 md:col-span-1", isSmall: true },
  { className: "xl:col-span-4 md:col-span-2", isSmall: false },
];

const Locations = () => {
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTopLocations = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("locations")
        .select("*")
        .order("id", { ascending: true })
        .limit(5);

      if (!error && data) setLocations(data);
      setLoading(false);
    };

    fetchTopLocations();
  }, []);

  return (
    <section className="bg-linear-to-b from-amber-200 to-amber-100 text-center mx-auto py-10 w-full px-6">
      <h1 className="text-amber-900 text-4xl md:text-5xl md:mt-10 font-semibold mt-3">
        Locații de Neratat
      </h1>
      <p className="text-xl text-amber-900/70 font-medium mt-5 md:mt-10 max-w-sm mx-auto leading-relaxed md:max-w-xl md:text-2xl">
        Descoperă cele mai frumoase obiective turistice din Brașov și
        împrejurimi
      </p>

      {loading ? (
        <div className="flex justify-center items-center py-20 mt-10">
          <Loader2 className="w-12 h-12 animate-spin text-amber-900" />
        </div>
      ) : (
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 max-w-[95%] mx-auto auto-rows-[300px] md:auto-rows-[380px]">
          {locations.map((location, index) => {
            if (!gridLayout[index]) return null;

            return (
              <LocationCard
                key={location.id}
                {...location}
                className={gridLayout[index].className}
                isSmall={gridLayout[index].isSmall}
              />
            );
          })}
        </div>
      )}
    </section>
  );
};

export default Locations;
