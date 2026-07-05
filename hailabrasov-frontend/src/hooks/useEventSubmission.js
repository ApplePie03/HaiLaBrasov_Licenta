import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";

export const useEventSubmission = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notification, setNotification] = useState(null);
  const navigate = useNavigate();

  const showNotification = (type, message) => {
    setNotification({ type, message });
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => setNotification(null), 4000);
  };

  const submitEvent = async (formData, imageMode, imageFile) => {
    setIsSubmitting(true);

    let finalImageUrl = formData.imageUrl || "";

    // Upload imagine
    if (imageMode === "upload" && imageFile) {
      const fileExt = imageFile.name.split(".").pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from("event-images")
        .upload(fileName, imageFile);

      if (uploadError) {
        showNotification(
          "error",
          "Eroare la încărcarea imaginii: " + uploadError.message,
        );
        setIsSubmitting(false);
        return;
      }

      const { data: publicUrlData } = supabase.storage
        .from("event-images")
        .getPublicUrl(fileName);

      finalImageUrl = publicUrlData.publicUrl;
    }

    // Verificare sesiune
    const { data: authData } = await supabase.auth.getSession();
    const session = authData.session;
    let eventStatus = "pending";

    if (session && session.user) {
      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", session.user.id)
        .maybeSingle();

      if (profile && profile.role === "admin") {
        eventStatus = "approved";
      } else {
        eventStatus = "pending";
      }
    }

    // Geocoding
    let lat = null;
    let lng = null;
    try {
      const res = await fetch(
        "https://nominatim.openstreetmap.org/search?format=json&q=" +
          encodeURIComponent(formData.address + ", Brasov"),
      );
      const data = await res.json();

      if (data && data.length > 0) {
        lat = parseFloat(data[0].lat);
        lng = parseFloat(data[0].lon);
      }
    } catch (err) {
      console.error("Eroare geocoding:", err);
    }

    // Salvare
    const eventObject = {
      title: formData.title,
      description: formData.description,
      start_date: formData.startDate,
      end_date: formData.endDate,
      date: formData.startDate,
      address: formData.address,
      category: formData.category,
      imageUrl: finalImageUrl,
      status: eventStatus,
      organizerId: session && session.user ? session.user.id : null,
      lat: lat,
      lng: lng,
    };

    const { error } = await supabase.from("events").insert([eventObject]);

    setIsSubmitting(false);

    if (error) {
      showNotification("error", "Eroare la salvare: " + error.message);
    } else {
      const msg =
        eventStatus === "approved"
          ? "Evenimentul a fost publicat!"
          : "Evenimentul a fost trimis spre moderare.";
      showNotification("success", msg);
      setTimeout(function () {
        navigate("/");
      }, 3500);
    }
  };

  return { submitEvent, isSubmitting, notification };
};
