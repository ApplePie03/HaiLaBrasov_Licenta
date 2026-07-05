import { Calendar, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section
      className="min-h-screen bg-cover bg-center flex flex-col relative"
      style={{
        backgroundImage: "url('/imgs/a01a3c3ae8aa37b7283d-1024x682.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-black/60 flex flex-col">
        <div className="relative z-10 w-full flex flex-col items-center pt-50 md:pt-80.5 lg:pt-62.5">
          <div className="max-w-7xl mx-auto px-6 text-center w-full">
            <h1 className="text-white text-5xl font-bold md:text-7xl leading-tight">
              Descoperă <span className="text-amber-400">Brașovul</span>
            </h1>

            <p className="text-white/90 font-medium text-lg pt-4 md:text-2xl max-w-2xl mx-auto">
              Ghidul tău complet pentru evenimente și locații turistice în inima
              Transilvaniei
            </p>
          </div>

          <div className="flex flex-col w-full items-center md:flex-row md:w-auto md:justify-center md:gap-10 px-6">
            <Link
              to="/evenimente"
              className="text-lg text-white bg-amber-700 flex flex-row items-center mt-6 p-3 px-6 rounded-xl hover:bg-amber-800 hover:ring-2 hover:ring-amber-800 transition-all duration-300 w-full md:w-auto justify-center"
            >
              <Calendar className="w-6 h-6 mr-2 shrink-0" />
              <span>Vezi evenimente</span>
            </Link>

            <Link
              to="/locatii"
              className="text-lg text-amber-700 bg-amber-50 flex flex-row items-center mt-6 p-3 px-6 rounded-xl hover:bg-amber-100 hover:ring-2 hover:ring-amber-100 transition-all duration-300 w-full md:w-auto justify-center"
            >
              <MapPin className="w-6 h-6 mr-2 shrink-0" />
              <span>Explorează orașul</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
