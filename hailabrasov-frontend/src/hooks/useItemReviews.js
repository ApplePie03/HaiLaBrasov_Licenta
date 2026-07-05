import { useState, useEffect } from "react";
import { supabase } from "../lib/supabaseClient";

export const useItemReviews = (id, isEvent) => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [isAutoApproved, setIsAutoApproved] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [notification, setNotification] = useState(null);

  const showNotification = (type, message) => {
    setNotification({ type, message });
    setTimeout(function () {
      setNotification(null);
    }, 4000);
  };

  const fetchReviewsAndUser = async () => {
    setLoading(true);

    const { data: authData } = await supabase.auth.getSession();
    const session = authData.session;

    if (session && session.user) {
      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", session.user.id)
        .maybeSingle();

      setCurrentUser({
        id: session.user.id,
        role: profile && profile.role ? profile.role : "user",
      });
    }

    const targetColumn = isEvent ? "eventId" : "locationId";
    const { data, error } = await supabase
      .from("reviews")
      .select("*, profiles(fullName)")
      .eq(targetColumn, id)
      .eq("status", "approved")
      .order("created_at", { ascending: false });

    if (!error && data) {
      setReviews(data);
    }

    setLoading(false);
  };

  useEffect(() => {
    if (id) {
      fetchReviewsAndUser();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, isEvent]);

  const submitReview = async (rating, comment) => {
    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const { data: userData } = await supabase.auth.getUser();
      const user = userData.user;

      if (!user) {
        throw new Error("Trebuie sa fii conectat pentru a lasa un review.");
      }

      if (comment.trim().length < 10) {
        throw new Error(
          "Te rugam sa scrii un review de cel putin 10 caractere.",
        );
      }

      let reviewStatus = "pending";

      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .maybeSingle();

      if (profile && profile.role === "admin") {
        reviewStatus = "approved";
      }

      const reviewData = {
        userId: user.id,
        rating: rating,
        comment: comment.trim(),
        status: reviewStatus,
      };

      if (isEvent) {
        reviewData.eventId = id;
      } else {
        reviewData.locationId = id;
      }

      const { error } = await supabase.from("reviews").insert([reviewData]);

      if (error) throw error;

      setSubmitSuccess(true);

      if (reviewStatus === "approved") {
        setIsAutoApproved(true);
        fetchReviewsAndUser();
      } else {
        setIsAutoApproved(false);
      }

      setIsSubmitting(false);
      return true; // Indică succesul pentru a reseta formularul
    } catch (err) {
      setErrorMsg(err.message);
      setIsSubmitting(false);
      return false;
    }
  };

  const deleteReview = async (reviewId) => {
    const { error } = await supabase
      .from("reviews")
      .delete()
      .eq("id", reviewId);

    if (!error) {
      setReviews(
        reviews.filter(function (review) {
          return review.id !== reviewId;
        }),
      );
      showNotification("success", "Feedback șters cu succes!");
    } else {
      showNotification(
        "error",
        "Eroare la ștergerea recenziei: " + error.message,
      );
    }
  };

  return {
    reviews,
    loading,
    currentUser,
    isSubmitting,
    submitSuccess,
    isAutoApproved,
    errorMsg,
    notification,
    submitReview,
    deleteReview,
  };
};
