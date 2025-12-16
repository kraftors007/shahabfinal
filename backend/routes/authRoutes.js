// import express from "express";
// import { registerUser, loginUser } from "../controllers/authController.js";

// const router = express.Router();

// // Public Routes
// // Public Routes
// router.post("/signup", registerUser);
// router.post("/signin", loginUser);

// export default router;
// import express from "express";
// import passport from "passport";
// import { registerUser, loginUser, googleCallback } from "../controllers/authController.js";

// const router = express.Router();

// // -------------------- Public Routes --------------------
// // Email/password signup & login
// router.post("/signup", registerUser);
// router.post("/signin", loginUser);

// // -------------------- Google OAuth Routes --------------------
// // Initiate Google login
// router.get(
//   "/auth/google",
//   passport.authenticate("google", { scope: ["profile", "email"] })
// );

// // Google callback
// router.get(
//   "/",
//   passport.authenticate("google", { session: false, failureRedirect: "/" }),
//   googleCallback
// );

// export default router;
// import express from "express";
// import passport from "passport";
// import { registerUser, loginUser, googleCallback, facebookCallback } from "../controllers/authController.js";

// const router = express.Router();

// // -------------------- Public Routes --------------------
// // Email/password signup & login
// router.post("/signup", registerUser);
// router.post("/signin", loginUser);

// // -------------------- Google OAuth Routes --------------------
// // Initiate Google login
// router.get(
//   "/auth/google",
//   passport.authenticate("google", { scope: ["profile", "email"] })
// );

// // Google callback
// router.get(
//   "/auth/google/callback", // 👈 IMPORTANT: Changed this route path for clarity
//   passport.authenticate("google", { session: false, failureRedirect: "/" }),
//   googleCallback
// );

// // -------------------- Facebook OAuth Routes --------------------
// // Initiate Facebook login
// router.get(
//   "/auth/facebook",
//   passport.authenticate("facebook", { scope: ["public_profile", "email"] })
// );

// // Facebook callback
// router.get(
//   "/auth/facebook/callback",
//   passport.authenticate("facebook", { session: false, failureRedirect: "/" }),
//   facebookCallback
// );

// export default router;
import express from "express";
import passport from "passport";
import {
  registerUser,

  sendOtp,
  verifyOTP,
  loginUser,
  googleCallback,
  facebookCallback,
} from "../controllers/authController.js";

const router = express.Router();

// -------------------- SIGNUP (Requires OTP) --------------------
router.post("/signup", registerUser);

// -------------------- LOGIN (Email + Password ONLY) --------------------

// -------------------- OTP SEND --------------------
router.post("/send-otp", sendOtp);

// -------------------- OTP VERIFY --------------------
router.post("/verify-otp", verifyOTP);
router.post("/signin", loginUser);

// -------------------- GOOGLE AUTH --------------------
// -------------------- GOOGLE AUTH --------------------
router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

router.get(
  "/google/callback",
  passport.authenticate("google", { session: false, failureRedirect: `${process.env.FRONTEND_URL}/` }),
  googleCallback
);

// -------------------- FACEBOOK AUTH --------------------
router.get(
  "/facebook",
  passport.authenticate("facebook", { scope: ["public_profile"] })
);

router.get(
  "/facebook/callback",
  passport.authenticate("facebook", { session: false, failureRedirect: `${process.env.FRONTEND_URL}/` }),
  facebookCallback
);

export default router;
