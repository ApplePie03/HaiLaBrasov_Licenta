import { useState } from "react";
import Navbar from "../components/Navbar";
import EventForm from "../components/EventForm";
import { useEventSubmission } from "../hooks/useEventSubmission";
import {
  Music,
  PartyPopper,
  Palette,
  Trophy,
  UtensilsCrossed,
  MoreHorizontal,
} from "lucide-react";

const categories = [
  { value: "muzica", label: "Muzică", icon: Music },
  { value: "traditie", label: "Tradiție", icon: PartyPopper },
  { value: "arta", label: "Artă", icon: Palette },
  { value: "sport", label: "Sport", icon: Trophy },
  { value: "gastronomie", label: "Gastronomie", icon: UtensilsCrossed },
  { value: "altele", label: "Altele", icon: MoreHorizontal },
];

const AddEventPage = () => {
  const { submitEvent, isSubmitting, notification } = useEventSubmission();

  const [formData, setFormData] = useState({
    title: "",
    startDate: "",
    endDate: "",
    category: "",
    address: "",
    imageUrl: "",
    description: "",
  });

  const [imageMode, setImageMode] = useState("upload");
  const [preview, setPreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
      setImageFile(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    submitEvent(formData, imageMode, imageFile);
  };

  return (
    <div className="min-h-screen bg-[#FFFBF4]">
      {notification && (
        <div
          id="notification"
          className={`fixed top-24 left-1/2 -translate-x-1/2 z-50 px-6 py-4 rounded-xl shadow-2xl text-white font-bold text-center w-[90%] max-w-lg ${
            notification.type === "success" ? "bg-[#2F7A45]" : "bg-red-600"
          }`}
        >
          {notification.message}
        </div>
      )}

      <Navbar />

      <div className="container mx-auto px-4 pt-32 pb-12">
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-[#8B4513] mb-4">
              Fă-ți evenimentul cunoscut
            </h1>
            <p className="text-[#1A0F08]/60 text-lg font-medium">
              Ești organizator și vrei ca evenimentul să ajungă la cât mai mulți
              turiști? Prezintă-l aici!
            </p>
          </div>

          <EventForm
            formData={formData}
            handleChange={handleChange}
            handleFileChange={handleFileChange}
            preview={preview}
            imageMode={imageMode}
            setImageMode={setImageMode}
            categories={categories}
            setFormData={setFormData}
            onSubmit={handleSubmit}
            isSubmitting={isSubmitting}
          />
        </div>
      </div>
    </div>
  );
};

export default AddEventPage;
