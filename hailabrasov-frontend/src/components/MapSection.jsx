import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import InteractiveMap from "./InteractiveMap";

const MapSection = () => {
  const [mapItems, setMapItems] = useState([]);

  useEffect(() => {
    const fetchMapData = async () => {
      const { data: locData } = await supabase
        .from("locations")
        .select("id, name, category, lat, lng");
      const { data: evData } = await supabase
        .from("events")
        .select("id, title, category, lat, lng")
        .eq("status", "approved");

      const eventsAndAttractions = [...(locData || []), ...(evData || [])];
      setMapItems(eventsAndAttractions);
    };

    fetchMapData();
  }, []);

  return (
    <section className="bg-amber-100 py-16 px-6">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-10">
          <h2 className="text-[#8B4513] text-4xl font-bold mb-4">
            Explorează Harta
          </h2>
          <p className="text-lg text-[#1A0F08]/70">
            Descoperă atracțiile și evenimentele direct pe harta orașului.
          </p>
        </div>

        <InteractiveMap items={mapItems} />
      </div>
    </section>
  );
};

export default MapSection;
