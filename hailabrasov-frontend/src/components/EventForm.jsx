import { FileText, Calendar, MapPin, Rocket, Loader2 } from "lucide-react";
import CategorySelector from "./CategorySelector";
import ImageUploader from "./ImageUploader";

const EventForm = ({
  formData,
  handleChange,
  handleFileChange,
  preview,
  imageMode,
  setImageMode,
  categories,
  setFormData,
  onSubmit,
  isSubmitting,
}) => {
  const today = new Date().toISOString().split("T")[0];

  return (
    <form onSubmit={onSubmit} className="space-y-8">
      {/* Titlu */}
      <div className="bg-white rounded-3xl p-8 shadow-sm border border-[#9A4612]/10">
        <label className="block text-sm font-bold text-[#1A0F08]/50 uppercase tracking-wider mb-3">
          Numele evenimentului
        </label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Dă-i un nume memorabil..."
          required
          className="w-full border-b-2 border-[#9A4612]/20 py-4 text-2xl font-bold bg-transparent outline-none focus:border-[#9A4612]"
        />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Perioada desfasurarii */}
        <div className="bg-white rounded-4xl p-6 shadow-sm border border-[#9A4612]/10 flex flex-col justify-center">
          <label className="flex items-center gap-3 text-sm font-bold text-[#1A0F08]/70 mb-4">
            <Calendar className="w-5 h-5 text-[#9A4612]" /> Perioada
            desfășurării
          </label>
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-xs font-semibold text-[#1A0F08]/50 mb-1 uppercase tracking-wide">
                Început
              </label>
              <input
                type="date"
                name="startDate"
                value={formData.startDate}
                min={today}
                onChange={handleChange}
                required
                className="w-full rounded-xl py-3 px-4 bg-[#FFFBF4] border border-[#9A4612]/15 outline-none focus:border-[#9A4612]/40"
              />
            </div>
            <div className="flex-1">
              <label className="block text-xs font-semibold text-[#1A0F08]/50 mb-1 uppercase tracking-wide">
                Final
              </label>
              <input
                type="date"
                name="endDate"
                value={formData.endDate}
                min={formData.startDate || today}
                onChange={handleChange}
                required
                className="w-full rounded-xl py-3 px-4 bg-[#FFFBF4] border border-[#9A4612]/15 outline-none focus:border-[#9A4612]/40"
              />
            </div>
          </div>
        </div>

        {/* Adresa */}
        <div className="bg-white rounded-4xl p-6 shadow-sm border border-[#9A4612]/10 flex flex-col justify-center">
          <label className="flex items-center gap-3 text-sm font-bold text-[#1A0F08]/70 mb-4">
            <MapPin className="w-5 h-5 text-[#2F7A45]" /> Adresa
          </label>
          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Unde se desfășoară?"
            required
            className="w-full rounded-xl py-3.5 px-4 bg-[#FFFBF4] border border-[#9A4612]/15 outline-none focus:border-[#9A4612]/40 mt-1"
          />
        </div>
      </div>

      <CategorySelector
        categories={categories}
        selected={formData.category}
        onSelect={(val) => setFormData({ ...formData, category: val })}
      />

      <div className="bg-white rounded-4xl p-6 shadow-sm border border-[#9A4612]/10">
        <ImageUploader
          mode={imageMode}
          setMode={setImageMode}
          formData={formData}
          onChange={handleChange}
          onFileChange={handleFileChange}
        />

        {preview && (
          <div className="relative w-full mt-6 bg-[#FFFBF4] border border-[#9A4612]/15 rounded-2xl overflow-hidden flex justify-center items-center p-2">
            <img
              src={preview}
              alt="Previzualizare eveniment"
              className="w-full h-auto max-h-125 object-contain rounded-xl shadow-sm"
            />
          </div>
        )}
      </div>

      {/* Descriere */}
      <div className="bg-white rounded-4xl p-6 shadow-sm border border-[#9A4612]/10">
        <label className="flex items-center gap-3 text-sm font-bold text-[#1A0F08]/70 mb-4">
          <FileText className="w-5 h-5 text-sky-600" /> Descriere
        </label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
          rows={5}
          className="w-full p-4 rounded-xl border border-[#9A4612]/15 bg-[#FFFBF4] focus:ring-4 focus:ring-[#9A4612]/10 outline-none resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-[#8B4513] text-white font-bold py-5 rounded-2xl flex items-center justify-center gap-3 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed hover:bg-[#7a3c10] transition-colors shadow-lg shadow-[#8B4513]/20"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" /> Se trimite...
          </>
        ) : (
          <>
            <Rocket className="w-5 h-5" /> Trimite spre validare
          </>
        )}
      </button>
    </form>
  );
};

export default EventForm;
