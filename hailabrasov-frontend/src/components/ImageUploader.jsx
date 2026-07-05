import { Upload, Link as LinkIcon, Image as ImageIcon } from "lucide-react";

const ImageUploader = ({
  mode,
  setMode,
  formData,
  onChange,
  preview,
  onFileChange,
}) => (
  <div className="bg-white rounded-4xl p-6 shadow-sm border border-[#9A4612]/10">
    <div className="flex items-center justify-between mb-6">
      <label className="flex items-center gap-3 text-sm font-bold text-[#1A0F08]/70">
        <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center">
          <ImageIcon className="w-5 h-5 text-amber-600" />
        </div>
        Imagine de cover
      </label>
      <div className="flex bg-[#FFFBF4] p-1 rounded-xl border border-[#9A4612]/10">
        <button
          type="button"
          onClick={() => setMode("upload")}
          className={`px-4 py-2 rounded-lg text-sm font-bold transition-all cursor-pointer ${mode === "upload" ? "bg-white text-[#9A4612] shadow-sm" : "text-[#1A0F08]/40"}`}
        >
          <Upload className="w-4 h-4 inline mr-1" /> Încarcă
        </button>
        <button
          type="button"
          onClick={() => setMode("url")}
          className={`px-4 py-2 rounded-lg text-sm font-bold transition-all cursor-pointer ${mode === "url" ? "bg-white text-[#9A4612] shadow-sm" : "text-[#1A0F08]/40"}`}
        >
          <LinkIcon className="w-4 h-4 inline mr-1" /> Link
        </button>
      </div>
    </div>
    {mode === "url" ? (
      <input
        type="url"
        name="image_url"
        value={formData.image_url}
        onChange={onChange}
        placeholder="https://..."
        className="w-full border border-[#9A4612]/15 rounded-xl py-3.5 px-4 bg-[#FFFBF4] focus:ring-4 focus:ring-[#9A4612]/10 outline-none"
      />
    ) : (
      <div className="relative border-2 border-dashed border-[#9A4612]/20 rounded-2xl bg-[#FFFBF4] h-48 flex items-center justify-center overflow-hidden cursor-pointer">
        <input
          type="file"
          accept="image/*"
          onChange={onFileChange}
          className="absolute inset-0 opacity-0 cursor-pointer"
        />
        {preview ? (
          <img src={preview} className="w-full h-full object-cover" />
        ) : (
          <p className="font-bold text-[#1A0F08]/50">
            Apasă pentru a alege poza
          </p>
        )}
      </div>
    )}
  </div>
);

export default ImageUploader;
