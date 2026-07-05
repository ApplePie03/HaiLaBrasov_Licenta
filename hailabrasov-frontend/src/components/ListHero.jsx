import { Search } from "lucide-react";

const ListHero = ({
  isEvent = false,
  categories,
  searchQuery,
  setSearchQuery,
  activeCategory,
  setActiveCategory,
}) => {
  const title = isEvent ? "Evenimente in" : "Exploreaza";
  const highlightedText = isEvent ? "Brasov" : "Brasovul";
  const subtitle = isEvent
    ? "Descopera cele mai tari festivaluri si activitati din oras"
    : "Descopera cele mai frumoase locuri din inima Transilvaniei";
  const placeholder = isEvent ? "Cauta evenimente..." : "Cauta locatii...";

  const gradientClass = isEvent
    ? "from-[#D2691E] via-[#CD853F] to-[#8B4513]"
    : "from-[#8B4513] via-[#A0522D] to-[#2F7A45]";

  const activeButtonClass = isEvent ? "bg-amber-700" : "bg-amber-600";

  return (
    <div className={`pt-24 pb-12 bg-linear-to-br ${gradientClass}`}>
      <div className="container mx-auto px-4">
        {/* Titlu */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3 drop-shadow-lg mt-10">
            {title} <span className="text-[#FFD700]">{highlightedText}</span>
          </h1>
          <p className="text-white/90 text-lg max-w-2xl mx-auto">{subtitle}</p>
        </div>

        {/* Cautare */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="search"
              placeholder={placeholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 text-lg border border-amber-900/10 rounded-xl shadow-lg bg-white/95 focus:bg-white focus:outline-hidden text-amber-950"
            />
          </div>
        </div>

        {/* Categorii */}
        <div className="flex flex-wrap justify-center gap-2 max-w-3xl mx-auto">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-5 py-2 font-medium cursor-pointer transition-all duration-300 ${
                activeCategory === category
                  ? `${activeButtonClass} text-white shadow-md scale-105`
                  : "bg-white/20 text-white hover:bg-white/30"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ListHero;
