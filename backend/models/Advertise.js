import mongoose from "mongoose";

const AdvertiseSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    companyName: { type: String },
    email: { type: String, required: true },
    phoneNumber: { type: String },
    requestType: { type: String },
    message: { type: String },
  },
  { timestamps: true } // Automatically adds createdAt and updatedAt
);

const Advertise = mongoose.models.Advertise || mongoose.model("Advertise", AdvertiseSchema);

export default Advertise;
