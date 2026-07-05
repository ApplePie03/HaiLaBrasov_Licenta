import { Calendar, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const MainFeatureCard = () => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate("/evenimente")}
      className="p-7 md:p-10 rounded-2xl min-h-87.5 md:h-full md:col-span-2 md:row-span-2 bg-red-600 flex flex-col justify-between items-start md:gap-10 leading-tight hover:scale-[1.02] transition-all duration-300 ease-in-out hover:bg-red-500 cursor-pointer"
    >
      <div className="flex flex-col gap-8 w-full">
        <div className="bg-white/40 h-16 w-16 md:h-27 md:w-27 rounded-2xl flex items-center justify-center">
          <Calendar className="h-8 w-8 md:h-14 md:w-14 text-white" />
        </div>

        <div className="flex flex-col gap-3 w-full text-left">
          <h2 className="text-white text-xl md:text-3xl font-bold">
            Evenimente Live
          </h2>
          <p className="text-white text-lg md:text-xl">
            Toate evenimentele culturale, festivaluri și concerte din oraș
          </p>
        </div>
      </div>

      <div>
        <button className="flex flex-row items-center gap-2 hover:translate-x-2 transition-all duration-300">
          <span className="text-white text-lg md:text-xl font-semibold ">
            Află mai multe
          </span>
          <ArrowRight className="w-6 h-6 text-white" />
        </button>
      </div>
    </div>
  );
};

export default MainFeatureCard;
