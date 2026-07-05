import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";
import { Loader2 } from "lucide-react";
import Navbar from "../components/Navbar";
import ItemHero from "../components/ItemHero";
import ItemBody from "../components/ItemBody";

const EventPage = () => {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvent = async () => {
      setLoading(true);

      const { data, error } = await supabase
        .from("events")
        // Cerem tot din events (*), plus coloana fullName din tabelul profiles asociat
        .select("*, profiles(fullName)")
        .eq("id", id)
        .single();

      if (!error && data) {
        // Normalizăm datele pentru ItemDetails, astfel încât să preia numele extras din profil
        const eventData = {
          ...data,
          // Extragem numele din obiectul relațional generat de Supabase
          organizer: data.profiles?.fullName || "Organizator independent",
        };

        setEvent(eventData);
      } else if (error) {
        console.error("Eroare la extragerea evenimentului:", error.message);
      }

      setLoading(false);
    };

    if (id) {
      fetchEvent();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-linear-to-b from-orange-200 to-white flex flex-col">
        <Navbar />
        <div className="flex-1 flex justify-center items-center mt-20">
          <Loader2 className="w-12 h-12 animate-spin text-amber-900" />
        </div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="min-h-screen bg-linear-to-b from-orange-200 to-white flex flex-col">
        <Navbar />
        <div className="flex-1 flex flex-col justify-center items-center mt-20 text-center px-4">
          <h1 className="text-3xl font-bold text-amber-900 mb-4">
            Evenimentul nu a fost găsit
          </h1>
          <p className="text-amber-800/70">
            Este posibil ca acest eveniment să fi fost anulat sau linkul să fie
            greșit.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-linear-to-b from-orange-200 to-white">
      <Navbar />
      <ItemHero {...event} isEvent={true} />
      <ItemBody item={event} isEvent={true} />
    </div>
  );
};

export default EventPage;
