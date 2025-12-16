// import express from "express";
// import cors from "cors";
// import { connectDB } from "./config/db.js";
// import authRoutes from "./routes/authRoutes.js";

// const app = express();
// app.use(express.json());
// app.use(cors());

// connectDB();

// app.use("/api/auth", authRoutes);

// app.listen(5000, () => console.log("Server running on http://localhost:${PORT}"));
// import express from "express";
// import cors from "cors";
// import session from "express-session";
// import passport from "passport";
// import { connectDB } from "./config/db.js";

// import authRoutes from "./routes/authRoutes.js";
// import activityRoutes from "./routes/activityRoutes.js";

// // Passport config
// import "./passportConfig.js";

// const app = express();

// // Middlewares
// app.use(express.json());
// app.use(cors());

// // Session middleware required by Passport
// app.use(
//   session({
//     secret: process.env.SESSION_SECRET || "SECRET_KEY",
//     resave: false,
//     saveUninitialized: false,
//   })
// );

// app.use(passport.initialize());
// app.use(passport.session());

// // DB Connection
// connectDB();

// // Routes
// app.use("/api/auth", authRoutes);
// app.use("/api/activity", activityRoutes);

// // Google OAuth routes
// app.get(
//   "/api/auth/google",
//   passport.authenticate("google", { scope: ["profile", "email"] })
// );

// app.get(
//   "/api/auth/google/callback",
//   passport.authenticate("google", { failureRedirect: "/login" }),
//   (req, res) => {
//     // Generate JWT
//     const token = jwt.sign(
//       { id: req.user._id, email: req.user.email },
//       process.env.JWT_SECRET || "SECRET_KEY",
//       { expiresIn: "7d" }
//     );

//     // Redirect to frontend with token
//     res.redirect(`${process.env.FRONTEND_URL}?token=${token}`);
//   }
// );

// // PORT FIX
// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });
// import express from "express";
// import cors from "cors";
// import session from "express-session";
// import passport from "passport";
// import { connectDB } from "./config/db.js";
// import path from "path";
// import { fileURLToPath } from "url";
// import jwt from "jsonwebtoken";

// import authRoutes from "./routes/authRoutes.js";
// import activityRoutes from "./routes/activityRoutes.js";

// // Passport config
// import "./passportConfig.js";

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// const app = express();

// // Middlewares
// app.use(express.json());
// app.use(cors());

// // Serve uploads folder publicly
// app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// // Session middleware required by Passport
// app.use(
//   session({
//     secret: process.env.SESSION_SECRET || "SECRET_KEY",
//     resave: false,
//     saveUninitialized: false,
//   })
// );

// app.use(passport.initialize());
// app.use(passport.session());

// // DB Connection
// connectDB();

// // Routes
// app.use("/api/auth", authRoutes);
// app.use("/api/activity", activityRoutes);

// // Google OAuth routes
// app.get(
//   "/api/auth/google",
//   passport.authenticate("google", { scope: ["profile", "email"] })
// );

// app.get(
//   "/api/auth/google/callback",
//   passport.authenticate("google", { failureRedirect: "/GOOGLE_REDIRECT_URI" }),
//   (req, res) => {
//     // Generate JWT
//     const token = jwt.sign(
//       { id: req.user._id, email: req.user.email },
//       process.env.JWT_SECRET || "SECRET_KEY",
//       { expiresIn: "7d" }
//     );

//     // Redirect to frontend with token
//     res.redirect(`${process.env.FRONTEND_URL}?token=${token}`);
//   }
// );

// // PORT FIX
// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });
// import dotenv from "dotenv";
// import express from "express";
// import cors from "cors";
// import session from "express-session";
// import passport from "passport";
// import { connectDB } from "./config/db.js";
// import path from "path";
// import { fileURLToPath } from "url";
// import jwt from "jsonwebtoken";

// import authRoutes from "./routes/authRoutes.js";
// import activityRoutes from "./routes/activityRoutes.js";
// dotenv.config();

// // Passport config
// import "./passportConfig.js";

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// const app = express();

// // Middlewares
// app.use(express.json());
// app.use(cors());

// // Serve uploads folder publicly
// app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// // Session middleware required by Passport
// app.use(
//   session({
//     secret: process.env.SESSION_SECRET || "SECRET_KEY",
//     resave: false,
//     saveUninitialized: false,
//   })
// );

// app.use(passport.initialize());
// app.use(passport.session());

// // DB Connection
// connectDB();

// // Routes
// app.use("/api/auth", authRoutes); // This mounts all routes in authRoutes.js
// app.use("/api/activity", activityRoutes);

// // Google OAuth routes (Redefined here, though also in authRoutes.js)
// app.get(
//   "/api/auth/google",
//     );

//     // Redirect to frontend with token
//     res.redirect(`${process.env.FRONTEND_URL}?token=${token}`);
//   }
// );
// // ----------------------------------------------------------------------


// // PORT FIX
// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });
import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import session from "express-session";
import passport from "passport";
import { connectDB } from "./config/db.js";
import path from "path";
import { fileURLToPath } from "url";
import jwt from "jsonwebtoken";

import authRoutes from "./routes/authRoutes.js";
import activityRoutes from "./routes/activityRoutes.js";
import advertiseRoutes from "./routes/advertise.js";
import contributorRoutes from "./routes/contributorRoutes.js";
import favoriteRoutes from "./routes/favoriteRoutes.js";
dotenv.config();

// Passport config
import "./passportConfig.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// Serve uploads folder publicly
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Session middleware required by Passport
app.use(
  session({
    secret: process.env.SESSION_SECRET || "SECRET_KEY",
    resave: false,
    saveUninitialized: false,
  })
);

app.use(passport.initialize());
app.use(passport.session());

// DB Connection
connectDB();

// Routes
app.use("/api/auth", authRoutes); // This mounts all routes in authRoutes.js
app.use("/api/activity", activityRoutes);


// ----------------------------------------------------------------------
app.use("/api/advertise", advertiseRoutes);
app.use("/api/contributor", contributorRoutes);
app.use("/api/favorites", favoriteRoutes);
// PORT FIX
const PORT = process.env.PORT || 3007;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});