const mongoose = require("mongoose");

const locationSchema = mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true,
    },
    description: {
        type: String,
        required: true,
    },
    category: {
        type: [String],
    },
    address: {
        type: String,
        required: true,
    },
    coordinates: {
        latitude: {
            type: Number,
            required: true,
        },
        longitude: {
            type: Number,
            required: true,
        },
    },
    images: {
        type: [String],
        required: false,
    },
    rating: {
        type: Number,
        default: 0,
    },
    reviewsCount: {
        type: Number,
        default: 0,
    },
}, { timestamps: true });

const Location = mongoose.model("Location", locationSchema);

module.exports = Location;