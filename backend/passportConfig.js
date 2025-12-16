//import passport from "passport";
// import { Strategy as GoogleStrategy } from "passport-google-oauth20";
// import User from "./models/user.js";
// import dotenv from "dotenv";
// dotenv.config();

// passport.use(
//   new GoogleStrategy(
//     {
//       clientID: process.env.GOOGLE_CLIENT_ID,
//       clientSecret: process.env.GOOGLE_CLIENT_SECRET,
//       callbackURL: process.env.GOOGLE_REDIRECT_URI,
//     },
//     async (accessToken, refreshToken, profile, done) => {
//       try {
//         const existingUser = await User.findOne({ googleId: profile.id });
//         if (existingUser) return done(null, existingUser);

//         const newUser = await User.create({
//           email: profile.emails[0].value,
//           googleId: profile.id,
//         });

//         done(null, newUser);
//       } catch (err) {
//         done(err, null);
//       }
//     }
//   )
// );

// passport.serializeUser((user, done) => done(null, user));
// passport.deserializeUser((user, done) => done(null, user));
// import passport from "passport";
// import { Strategy as GoogleStrategy } from "passport-google-oauth20";
// import User from "./models/user.js";
// import dotenv from "dotenv";
// dotenv.config();

// passport.use(
//   new GoogleStrategy(
//     {
//       clientID: process.env.GOOGLE_CLIENT_ID,
//       clientSecret: process.env.GOOGLE_CLIENT_SECRET,
//       callbackURL: process.env.GOOGLE_REDIRECT_URI,
//     },
//     async (accessToken, refreshToken, profile, done) => {
//       try {
//         const existingUser = await User.findOne({ googleId: profile.id });
//         if (existingUser) return done(null, existingUser);

//         const newUser = await User.create({
//           email: profile.emails[0].value,
//           googleId: profile.id,
//         });

//         done(null, newUser);
//       } catch (err) {
//         done(err, null);
//       }
//     }
//   )
// );

// passport.serializeUser((user, done) => done(null, user));
// passport.deserializeUser((user, done) => done(null, user));
// import passport from "passport";
// import { Strategy as GoogleStrategy } from "passport-google-oauth20";
// // 👈 Import the Facebook Strategy
// import { Strategy as FacebookStrategy } from "passport-facebook";
// import User from "./models/user.js";
// import dotenv from "dotenv";
// dotenv.config();

// // --- GOOGLE STRATEGY (UNCHANGED) ---
// passport.use(
//   new GoogleStrategy(
//     {
//       clientID: process.env.GOOGLE_CLIENT_ID,
//       clientSecret: process.env.GOOGLE_CLIENT_SECRET,
//       callbackURL: process.env.GOOGLE_REDIRECT_URI,
//     },
//     async (accessToken, refreshToken, profile, done) => {
//       try {
//         const existingUser = await User.findOne({ googleId: profile.id });
//         if (existingUser) return done(null, existingUser);

//         const newUser = await User.create({
//           email: profile.emails[0].value,
//           googleId: profile.id,
//         });

//         done(null, newUser);
//       } catch (err) {
//         done(err, null);
//       }
//     }
//   )
// );

// // --- FACEBOOK STRATEGY (NEW) ---
// passport.use(
//   new FacebookStrategy(
//     {
//       clientID: process.env.FACEBOOK_APP_ID,
//       clientSecret: process.env.FACEBOOK_APP_SECRET,
//       callbackURL: process.env.FACEBOOK_REDIRECT_URI,
//       // IMPORTANT: Request the email field, as it is not granted by default
//       profileFields: ['id', 'displayName', 'emails'] 
//     },
//     async (accessToken, refreshToken, profile, done) => {
//       try {
//         // Find user by Facebook ID
//         const existingUser = await User.findOne({ facebookId: profile.id });
//         if (existingUser) return done(null, existingUser);

//         // Extract email, providing a fallback if email is restricted by the user
//         const userEmail = profile.emails && profile.emails.length > 0 
//           ? profile.emails[0].value 
//           : `${profile.id}@facebook.com`; 

//         // Create a new user
//         const newUser = await User.create({
//           email: userEmail,
//           facebookId: profile.id,
//           // You could also save the display name: name: profile.displayName,
//         });

//         done(null, newUser);
//       } catch (err) {
//         done(err, null);
//       }
//     }
//   )
// );

// passport.serializeUser((user, done) => done(null, user));
// passport.deserializeUser((user, done) => done(null, user));
// import passport from "passport";
// import { Strategy as GoogleStrategy } from "passport-google-oauth20";
// import { Strategy as FacebookStrategy } from "passport-facebook";
// import User from "./models/user.js";
// import dotenv from "dotenv";
// dotenv.config();

// // ------------------- GOOGLE STRATEGY -------------------
// passport.use(
//   new GoogleStrategy(
//     {
//       clientID: process.env.GOOGLE_CLIENT_ID,
//       clientSecret: process.env.GOOGLE_CLIENT_SECRET,
//       callbackURL: process.env.GOOGLE_REDIRECT_URI,
//     },
//     async (accessToken, refreshToken, profile, done) => {
//       console.log("Google profile in Passport:", profile);
//       try {
//         // Check if user already exists by Google ID OR email
//         let user = await User.findOne({
//           $or: [
//             { googleId: profile.id },
//             { email: profile.emails[0].value }
//           ]
//         });

//         if (!user) {
//           // Create new user
//           user = await User.create({
//             email: profile.emails[0].value,
//             googleId: profile.id,
//             isVerified: true,
//           });
//         } else if (!user.googleId) {
//           // Link Google ID to existing account
//           user.googleId = profile.id;
//           user.isVerified = true;
//           await user.save();
//         }

//         return done(null, user);
//       } catch (err) {
//         return done(err, null);
//       }
//     }
//   )
// );

// // ------------------- FACEBOOK STRATEGY -------------------
// passport.use(
//   new FacebookStrategy(
//     {
//       clientID: process.env.FACEBOOK_APP_ID,
//       clientSecret: process.env.FACEBOOK_APP_SECRET,
//       callbackURL: process.env.FACEBOOK_REDIRECT_URI,
//       profileFields: ['id', 'displayName', 'emails'] // Request email
//     },
//     async (accessToken, refreshToken, profile, done) => {
//       try {
//         const userEmail =
//           profile.emails && profile.emails.length > 0
//             ? profile.emails[0].value
//             : `${profile.id}@facebook.com`;

//         // Check if user exists by Facebook ID OR email
//         let user = await User.findOne({
//           $or: [
//             { facebookId: profile.id },
//             { email: userEmail }
//           ]
//         });

//         if (!user) {
//           // Create new user
//           user = await User.create({
//             email: userEmail,
//             facebookId: profile.id,
//             isVerified: true,
//           });
//         } else if (!user.facebookId) {
//           // Link Facebook ID to existing account
//           user.facebookId = profile.id;
//           user.isVerified = true;
//           await user.save();
//         }

//         return done(null, user);
//       } catch (err) {
//         return done(err, null);
//       }
//     }
//   )
// );

// // ------------------- SERIALIZE / DESERIALIZE -------------------
// passport.serializeUser((user, done) => done(null, user._id));
// passport.deserializeUser(async (id, done) => {
//   try {
//     const user = await User.findById(id);
//     done(null, user);
//   } catch (err) {
//     done(err, null);
//   }
// });
// import passport from "passport";
// import { Strategy as GoogleStrategy } from "passport-google-oauth20";
// import { Strategy as FacebookStrategy } from "passport-facebook";
// import User from "./models/user.js";
// import dotenv from "dotenv";
// dotenv.config();
import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import { Strategy as FacebookStrategy } from "passport-facebook";
import User from "./models/user.js";
import dotenv from "dotenv";
dotenv.config();

// --- START DEBUG BLOCK ---
console.log("--- PASSPORT ENV DEBUG START ---");
console.log("GOOGLE_CLIENT_ID:", process.env.GOOGLE_CLIENT_ID);
console.log("GOOGLE_CLIENT_SECRET:", process.env.GOOGLE_CLIENT_SECRET ? 'LOADED' : 'MISSING');
console.log("GOOGLE_REDIRECT_URI:", process.env.GOOGLE_REDIRECT_URI);
console.log("--- PASSPORT ENV DEBUG END ---");
// --- END DEBUG BLOCK ---

// ------------------- GOOGLE STRATEGY -------------------
passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: process.env.GOOGLE_REDIRECT_URI,
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        console.log("Google profile in Passport:", profile);

        // Safely get email
        const email =
          profile.emails && profile.emails.length > 0
            ? profile.emails[0].value
            : null;

        if (!email) {
          return done(new Error("Google account has no email"), null);
        }

        // Check if user exists
        let user = await User.findOne({
          $or: [{ googleId: profile.id }, { email }],
        });

        if (!user) {
          // Create new user
          user = await User.create({
            email,
            googleId: profile.id,
            isVerified: true,
          });
        } else if (!user.googleId) {
          // Link Google ID to existing account
          user.googleId = profile.id;
          user.isVerified = true;
          await user.save();
        }

        return done(null, user);
      } catch (err) {
        console.error("Google Strategy Error:", err);
        return done(err, null);
      }
    }
  )
);

// ------------------- FACEBOOK STRATEGY -------------------
passport.use(
  new FacebookStrategy(
    {
      clientID: process.env.FACEBOOK_APP_ID,
      clientSecret: process.env.FACEBOOK_APP_SECRET,
      callbackURL: process.env.FACEBOOK_REDIRECT_URI,
      profileFields: ["id", "displayName", "emails"], // Request email
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        console.log("Facebook profile in Passport:", profile);

        // Safely get email
        const email =
          profile.emails && profile.emails.length > 0
            ? profile.emails[0].value
            : `${profile.id}@facebook.com`; // fallback

        // Check if user exists
        let user = await User.findOne({
          $or: [{ facebookId: profile.id }, { email }],
        });

        if (!user) {
          // Create new user
          user = await User.create({
            email,
            facebookId: profile.id,
            isVerified: true,
          });
        } else if (!user.facebookId) {
          // Link Facebook ID to existing account
          user.facebookId = profile.id;
          user.isVerified = true;
          await user.save();
        }

        return done(null, user);
      } catch (err) {
        console.error("Facebook Strategy Error:", err);
        return done(err, null);
      }
    }
  )
);

// ------------------- SERIALIZE / DESERIALIZE -------------------
passport.serializeUser((user, done) => done(null, user._id));

passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (err) {
    done(err, null);
  }
});
