const Review = require("../models/Review");
const Location = require("../models/Location");
const Event = require("../models/Event");
const { text } = require("express");

const updateRating = async (parentId, parentType) => {
  try {
    const mongoose = require("mongoose");
    const stats = await Review.aggregate([
      {
        $match: { parentId: new mongoose.Types.ObjectId(parentId) },
      },
      {
        $group: {
          _id: "$parentId",
          averageRating: { $avg: "$rating" },
          nReviews: { $sum: 1 },
        },
      },
    ]);

    const Model = parentType === "Location" ? Location : Event;

    if (stats.length > 0) {
      await Model.findByIdAndUpdate(parentId, {
        rating: stats[0].averageRating.toFixed(1),
        reviewsCount: stats[0].nReviews,
      });
    } else {
      await Model.findByIdAndUpdate(parentId, {
        rating: 0,
        reviewsCount: 0,
      });
    }
  } catch (e) {
    console.error("Eroare la actualizarea rating-ului:", e);
  }
};

const addReview = async (req, res) => {
  try {
    const { rating, text, parentType, parentId } = req.body;

    const userId = req.user._id;

    if (rating < 1 || rating > 5) {
      return res
        .status(400)
        .json({ message: "Rating-ul trebuie să fie între 1 și 5 steluțe" });
    }

    let target;
    if (parentType === "Location") {
      target = await Location.findById(parentId);
    } else if (parentType === "Event") {
      target = await Event.findById(parentId);
    } else {
      return res.status(400).json({ message: "Tip de părinte invalid" });
    }

    if (!target) {
      return res
        .status(404)
        .json({ message: "Locația sau Evenimentul nu există" });
    }

    const existingReview = await Review.findOne({ userId, parentId });
    if (existingReview) {
      return res
        .status(400)
        .json({ message: "Ai lăsat deja o recenzie pentru acest obiectiv" });
    }

    const review = await Review.create({
      userId,
      rating,
      text,
      parentType,
      parentId,
    });

    await updateRating(parentId, parentType);

    res.status(201).json({
      message: "Recenzie adăugată cu succes",
      review,
    });
  } catch (e) {
    res.status(400).json({ message: `Eroare la server: ${e.message}` });
  }
};

const editReview = async (req, res) => {
  try {
    const user = req.user;
    const reviewId = req.params.id;
    const review = await Review.findById(reviewId);

    if (!review)
      return res.status(404).json({ message: "Review-ul nu exista" });

    if (review.userId.toString() !== user._id.toString())
      return res
        .status(403)
        .json({ message: "Nu sunteti autorizat pentru a face asta" });

    const { text, rating } = req.body;

    const updatedReview = await Review.findByIdAndUpdate(
      reviewId,
      { text, rating },
      {
        new: true,
        runValidators: true,
      }
    );

    const { parentId, parentType } = updatedReview;

    await updateRating(parentId, parentType);

    return res.status(200).json(updatedReview);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

const deleteReview = async (req, res) => {
  try {
    const user = req.user;
    const reviewId = req.params.id;
    const review = await Review.findById(reviewId);

    if (!review)
      return res.status(404).json({ message: "Review ul nu exista" });

    if (review.userId.toString() !== user._id.toString())
      return res.status(403).json({ message: "Nu aveti permisiunea necesara" });

    const { parentId, parentType } = review;

    await Review.findByIdAndDelete(reviewId);

    await updateRating(parentId, parentType);

    res.status(200).json({ message: "Review ul a fost sters cu succes" });
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

module.exports = { addReview, editReview, deleteReview };
