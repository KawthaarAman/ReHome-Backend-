 
const mongoose = require("mongoose");

const furnitureSchema = new mongoose.Schema({
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    title: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    price: {
        type: Number,
        required: true
    },

    category: {
        type: String,
        enum: [
            "Living room",
            "Bedroom",
            "Bathroom",
            "Kitchen",
            "Home office",
            "Outdoor",
            "Dining room",
            "Lighting",
            "Other"
        ],
        required: true
    },

    condition: {
        type: String,
        enum: ["New", "Like New", "Good", "Fair", "Poor"],
        required: true
    },

    imageUrl: {
        type: String,
        required: true
    },

    // Updated location to store map coordinates
    location: {
        lat: {
            type: Number,
            required: true
        },
        lng: {
            type: Number,
            required: true
        }
    },

    status: {
        type: String,
        enum: ["Available", "Sold"],
        required: true
    },

    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Furniture", furnitureSchema);
