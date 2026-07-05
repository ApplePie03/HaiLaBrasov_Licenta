import { Globe, ArrowRight, Star } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="min-h-[90vh] md:min-h-screen md:gap-5 lg:gap-10 flex flex-col justify-between text-center bg-linear-to-br from-[#8B4513] via-[#A0522D] to-[#2F7A45]">
      <h3 className="text-white text-4xl md:text-7xl font-bold mt-[15vh]">
        Incepe-ti aventura in <span className="text-amber-400">Brasov</span>
      </h3>

      <p className="text-white text-xl md:text-3xl p-3 px-6">
        Exploreaza HaiLaBrasov si descopera tot ce are de oferit orasul. Acces
        instant, direct din browser.
      </p>

      <Link
        to="/locatii"
        className="flex flex-row font-semibold items-center mx-auto text-xl md:text-3xl gap-3 p-5 md:p-6 text-amber-800 w-fit group bg-amber-400 rounded-xl hover:bg-amber-500 transition-all duration-300"
      >
        <Globe className="w-6 h-6 md:w-8 md:h-8" />
        <p>Exploreaza Acum</p>
        <ArrowRight className="w-6 h-6 md:w-8 md:h-8 group-hover:translate-x-2 transition-all duration-300" />
      </Link>

      {/* Testimonial */}
      <div className="flex flex-col justify-around w-[75vw] lg:w-[60vw] xl:w-[40vw] mb-15 mx-auto rounded-xl mt-10 bg-white/10 backdrop-blur-md border border-white">
        {/* Stele */}
        <div className="flex flex-row justify-center mt-5">
          {[...Array(5)].map((_, index) => (
            <Star
              key={index}
              className="w-6 h-6 md:w-8 md:h-8 text-yellow-300 fill-yellow-300"
            />
          ))}
        </div>

        {/* Text */}
        <p className="text-white italic text-lg md:text-2xl p-5 md:p-8">
          "Am descoperit locuri minunate pe care nu le-as fi gasit altfel.
          Site-ul perfect pentru orice vizitator al Brasovului!"
        </p>

        {/* Autor */}
        <p className="text-amber-400 font-semibold text-lg md:text-2xl pb-5">
          Andrei Popescu - Turist
        </p>
      </div>
    </footer>
  );
};

export default Footer;
