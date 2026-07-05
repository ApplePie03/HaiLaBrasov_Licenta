import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";
import Navbar from "../components/Navbar";
import ItemHero from "../components/ItemHero";
import ItemBody from "../components/ItemBody";
import { Loader2 } from "lucide-react";

const LocationPage = () => {
  const { id } = useParams();
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLocation = async () => {
      setLoading(true);

      const { data, error } = await supabase
        .from("locations")
        .select("*")
        .eq("id", id)
        .single();

      if (!error && data) {
        setLocation(data);
      } else if (error) {
        console.error("Eroare la extragerea locației:", error.message);
      }

      setLoading(false);
    };

    if (id) {
      fetchLocation();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FFFBF4] flex flex-col">
        <Navbar />
        <div className="flex-1 flex justify-center items-center mt-20">
          <Loader2 className="w-12 h-12 animate-spin text-amber-900" />
        </div>
      </div>
    );
  }

  if (!location) {
    return (
      <div className="min-h-screen bg-[#FFFBF4] flex flex-col">
        <Navbar />
        <div className="flex-1 flex flex-col justify-center items-center mt-20">
          <h1 className="text-3xl font-bold text-amber-900 mb-4">
            Locația nu a fost găsită
          </h1>
          <p className="text-amber-800/70">
            Este posibil ca această locație să fi fost ștearsă sau linkul să fie
            greșit.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-linear-to-b from-orange-200 to-white">
      <Navbar />
      <ItemHero {...location} isEvent={false} />
      <ItemBody item={location} isEvent={false} />
    </div>
  );
};

export default LocationPage;
