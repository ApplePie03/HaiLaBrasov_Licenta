import MainFeatureCard from "./MainFeatureCard";
import SubFeatureCard from "./SubFeatureCard";
import {
  MapPin,
  Search,
  Map,
  PlusCircle,
  MessageSquareHeart,
} from "lucide-react";

const featureList = [
  {
    id: 1,
    header: "Atracții Turistice",
    text: "Descoperă cele mai importante obiective și monumente istorice.",
    icon: MapPin,
    bgColor: "bg-orange-500",
    hoverBgColor: "hover:bg-orange-600",
  },
  {
    id: 2,
    header: "Căutare & Filtrare",
    text: "Găsește instant locații și evenimente folosind filtre inteligente.",
    icon: Search,
    bgColor: "bg-emerald-600",
    hoverBgColor: "hover:bg-emerald-700",
  },
  {
    id: 3,
    header: "Hartă Interactivă",
    text: "Explorează orașul vizual și descoperă totul în jurul tău.",
    icon: Map,
    bgColor: "bg-blue-600",
    hoverBgColor: "hover:bg-blue-700",
  },
  {
    id: 4,
    header: "Adaugă Evenimente",
    text: "Ești organizator? Promovează-ți gratuit evenimentul pe platformă.",
    icon: PlusCircle,
    bgColor: "bg-purple-600",
    hoverBgColor: "hover:bg-purple-700",
  },
  {
    id: 5,
    header: "Recenzii & Comunitate",
    text: "Împărtășește-ți experiența și ajută alți turiști prin evaluări reale.",
    icon: MessageSquareHeart,
    bgColor: "bg-rose-500",
    hoverBgColor: "hover:bg-rose-600",
  },
];

const Features = () => {
  return (
    <section className="bg-linear-to-b from-[#FFFBF4] to-orange-100 text-center mx-auto py-10 w-full px-6">
      <h1 className="text-amber-900 text-4xl md:text-5xl md:mt-10 font-bold">
        Fii propriul tău ghid în Brașov
      </h1>
      <p className="text-xl text-amber-900/70 font-medium mt-10 max-w-sm mx-auto leading-relaxed md:max-w-xl md:text-2xl">
        Toate instrumentele de care ai nevoie pentru o experiență de neuitat.
      </p>

      <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-[95%] mx-auto md:auto-rows-[250px]">
        <MainFeatureCard />

        {featureList.map((feature) => (
          <SubFeatureCard key={feature.id} {...feature} />
        ))}
      </div>
    </section>
  );
};

export default Features;
