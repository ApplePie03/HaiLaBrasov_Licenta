import { useState, useEffect } from "react";
import { supabase } from "../lib/supabaseClient";

export const useAdminData = (authStatus) => {
    const [events, setEvents] = useState([]);
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (authStatus === "authorized") {
            fetchPendingData();
        }
    }, [authStatus]);

    const fetchPendingData = async() => {
        setLoading(true);
        const [eventsResponse, reviewsResponse] = await Promise.all([
            supabase
            .from("events")
            .select(`*, profiles!organizerId(fullName)`)
            .eq("status", "pending"),
            supabase
            .from("reviews")
            .select(`*, profiles(fullName), locations(name), events(title)`)
            .eq("status", "pending"),
        ]);

        if (eventsResponse.data) {
            setEvents(
                eventsResponse.data.map((evt) => ({
                    ...evt,
                    organizer: (evt.profiles && evt.profiles.fullName) || "Necunoscut",
                })),
            );
        }
        if (reviewsResponse.data) {
            setReviews(
                reviewsResponse.data.map((rev) => ({
                    ...rev,
                    targetName:
                        (rev.locations && rev.locations.name) ||
                        (rev.events && rev.events.title) ||
                        "Necunoscut",
                    author: (rev.profiles && rev.profiles.fullName) || "Anonim",
                })),
            );
        }
        setLoading(false);
    };

    const approveEvent = async(id) => {
        const { error } = await supabase
            .from("events")
            .update({ status: "approved" })
            .eq("id", id);
        if (!error) setEvents(events.filter((e) => e.id !== id));
        return { error };
    };

    const rejectEvent = async(id, feedback) => {
        const { error } = await supabase
            .from("events")
            .update({ status: "rejected", rejection_reason: feedback || "Respins." })
            .eq("id", id);
        if (!error) setEvents(events.filter((e) => e.id !== id));
        return { error };
    };

    const approveReview = async(id) => {
        const { error } = await supabase
            .from("reviews")
            .update({ status: "approved" })
            .eq("id", id);
        if (!error) setReviews(reviews.filter((r) => r.id !== id));
        return { error };
    };

    const rejectReview = async(id) => {
        const { error } = await supabase
            .from("reviews")
            .update({ status: "rejected" })
            .eq("id", id);
        if (!error) setReviews(reviews.filter((r) => r.id !== id));
        return { error };
    };

    return {
        events,
        reviews,
        loading,
        approveEvent,
        rejectEvent,
        approveReview,
        rejectReview,
    };
};