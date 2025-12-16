import mongoose from "mongoose";

const ActivitySchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Title is required"],
        trim: true,
    },

    description: {
        type: String,
        required: [true, "Description is required"],
    },

    // LOCATION
    address: {
        type: String,
        required: [true, "Address is required"],
    },
    city: {
        type: String,
        required: [true, "City is required"],
    },
    region: {
        type: String,
        required: [true, "Region / Province is required"],
    },

    // CATEGORY
    category: {
        type: String,
        required: [true, "Category is required"],
        enum: [
            "Places & Attractions",
            "Events & Entertainment",
            "Experiences & Activities",
        ],
    },

    subcategory: {
        type: String,
    },

    // PRICING
    price: {
        type: Number,
        default: 0,
    },
    currency: {
        type: String,
        enum: ["EUR", "USD", "CHF"],
    },

    // IMAGES — up to 3
    images: {
        type: [String], // store Cloudinary URLs or file paths
        validate: {
            validator: (arr) => arr.length <= 3,
            message: "Maximum 3 images allowed",
        },
    },

    // SUITABLE FOR
    suitableFor: {
        type: String,
        enum: ["Family with Kids", "Couple", "Single", "Group"],
    },

    // CONTACT INFO
    contactPhone: String,
    websiteLink: String,
    googleMapLink: String,
    instagram: String,
    tiktok: String,
    facebook: String,

    // ORGANIZATOR
    organizerEmail: {
        type: String,
    },
    organizerPhone: {
        type: String,
    },

    createdAt: {
        type: Date,
        default: Date.now,
    },

    // TRACK CREATOR
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
});

export default mongoose.models.Activity ||
    mongoose.model("Activity", ActivitySchema);
