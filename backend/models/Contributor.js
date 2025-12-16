import mongoose from "mongoose";

const contributorSchema = new mongoose.Schema(
  {
    // Personal Info
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    role: { type: String, required: true },

    // Entity Info
    entityWebsite: { type: String, required: true },
    pecEmail: { type: String, required: true },

    street: { type: String, required: true },
    number: { type: String, required: true },
    city: { type: String, required: true },
    cap: { type: String, required: true },
    province: { type: String, required: true },

    // Social Links
    instagram: { type: String },
    facebook: { type: String },
    linkedin: { type: String },
    tiktok: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model("Contributor", contributorSchema);
