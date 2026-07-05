import { Tag } from "lucide-react";

const CategorySelector = ({ selected, onSelect, categories }) => (
  <div className="bg-white rounded-4xl p-6 shadow-sm border border-[#9A4612]/10">
    <label className="flex items-center gap-3 text-sm font-bold text-[#1A0F08]/70 mb-5">
      <div className="w-10 h-10 bg-[#8B4513]/10 rounded-xl flex items-center justify-center">
        <Tag className="w-5 h-5 text-[#8B4513]" />
      </div>
      Alege categoria
    </label>
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
      {categories.map((cat) => {
        const Icon = cat.icon;
        return (
          <button
            key={cat.value}
            type="button"
            onClick={() => onSelect(cat.value)}
            className={`flex items-center gap-3 p-4 rounded-2xl border-2 cursor-pointer transition-all ${selected === cat.value ? "border-[#9A4612] bg-[#9A4612]/5 text-[#9A4612]" : "border-[#9A4612]/10 text-[#1A0F08]/60"}`}
          >
            <Icon className="w-5 h-5" />
            <span className="font-bold text-sm">{cat.label}</span>
          </button>
        );
      })}
    </div>
  </div>
);

export default CategorySelector;
