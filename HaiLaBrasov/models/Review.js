const mongoose = require("mongoose");

const reviewSchema = mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    rating: {
        type: Number,
        required: true,
        min: 1,
        max: 5,
    },
    text: {
        type: String,
    },
    parentType: {
        type: String,
        required: true,
        enum: ["Location", "Event"],
    },
    parentId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        refPath: "parentType",
    },
}, { timestamps: true });

const Review = mongoose.model("Review", reviewSchema);

module.exports = Review;