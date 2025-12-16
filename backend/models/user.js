// import mongoose from "mongoose";

// const userSchema = new mongoose.Schema({
//   email: { type: String, required: true, unique: true },
//   password: { type: String, required: true }
// }, { timestamps: true });

// export default mongoose.model("User", userSchema);
// import mongoose from "mongoose";

// const userSchema = new mongoose.Schema({
//   email: { 
//     type: String, 
//     required: true, 
//     unique: true 
//   },
//   password: { 
//     type: String, 
//     required: true, 
//     // 💡 FIX: Set a large maxlength to prevent bcrypt hash truncation
//     maxlength: 100 
//   },
//   otp: { 
//     type: String 
//   },                  
//   otpExpiry: { 
//     type: Date 
//   },              
//   isVerified: { 
//     type: Boolean, 
//     default: false 
//   }
// }, { timestamps: true });

// export default mongoose.model("User", userSchema);
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },

  password: {
    type: String,
    required: function () {
      return !this.googleId && !this.facebookId;
    }
  },

  googleId: { type: String, unique: true, sparse: true },
  facebookId: { type: String, unique: true, sparse: true },

  otp: String,
  otpExpiry: Date,

  isVerified: { type: Boolean, default: false }
}, { timestamps: true });

const User = mongoose.model("User", userSchema);

export default User;
