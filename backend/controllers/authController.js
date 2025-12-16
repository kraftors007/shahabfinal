// import User from "../models/user.js";
// import bcrypt from "bcryptjs";
// import jwt from "jsonwebtoken";

// // ---------- SIGN UP ----------
// export const registerUser = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     // Check existing user
//     const exists = await User.findOne({ email });
//     if (exists) return res.status(400).json({ message: "Email already registered" });

//     // Hash password
//     const hashedPass = await bcrypt.hash(password, 10);

//     const user = await User.create({ email, password: hashedPass });

//     return res.status(201).json({ message: "User Created", user });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// // ---------- LOGIN ----------
// export const loginUser = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const user = await User.findOne({ email });
//     if (!user) return res.status(400).json({ message: "Invalid Email" });

//     // Compare password
//     const valid = await bcrypt.compare(password, user.password);
//     if (!valid) return res.status(400).json({ message: "Invalid Password" });

//     // Create token
//     const token = jwt.sign(
//       { id: user._id, email: user.email },
//       "SECRET_KEY",
//       { expiresIn: "7d" }
//     );

//     return res.json({ message: "Login Successful", token, user });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// import User from "../models/user.js";
// import bcrypt from "bcryptjs";
// import jwt from "jsonwebtoken";

// // ------------------ SIGN UP ------------------
// export const registerUser = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     // Check if user already exists
//     const exists = await User.findOne({ email });
//     if (exists) return res.status(400).json({ message: "Email already registered" });

//     // Hash password
//     const hashedPass = await bcrypt.hash(password, 10);

//     // Create new user
//     const user = await User.create({ email, password: hashedPass });

//     return res.status(201).json({ message: "User Created", user });
//   } catch (err) {
//     return res.status(500).json({ message: err.message });
//   }
// };

// // ------------------ LOGIN ------------------
// export const loginUser = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     // Find user
//     const user = await User.findOne({ email });
//     if (!user) return res.status(400).json({ message: "Invalid Email" });

//     // Compare password
//     const valid = await bcrypt.compare(password, user.password);
//     if (!valid) return res.status(400).json({ message: "Invalid Password" });

//     // Generate JWT token
//     const token = jwt.sign(
//       { id: user._id, email: user.email },
//       process.env.JWT_SECRET || "SECRET_KEY",
//       { expiresIn: "7d" }
//     );

//     return res.json({ message: "Login Successful", token, user });
//   } catch (err) {
//     return res.status(500).json({ message: err.message });
//   }
// };

// // ------------------ GOOGLE OAUTH CALLBACK ------------------
// export const googleCallback = async (req, res) => {
//   try {
//     const profile = req.user; // Passport stores the user in req.user
//     if (!profile) return res.status(400).json({ message: "No user profile found" });

//     // Check if user already exists
//     let user = await User.findOne({ googleId: profile.id });

//     // If not, create a new user
//     if (!user) {
//       user = await User.create({
//         email: profile.emails[0].value,
//         googleId: profile.id,
//       });
//     }

//     // Generate JWT token
//     const token = jwt.sign(
//       { id: user._id, email: user.email },
//       process.env.JWT_SECRET || "SECRET_KEY",
//       { expiresIn: "7d" }
//     );

//     // Redirect or send token
//     // For frontend SPA, you might redirect with token in query
//     res.redirect(`${process.env.CLIENT_URL}/?token=${token}`);
//   } catch (err) {
//     return res.status(500).json({ message: err.message });
//   }
// };
// // ------------------ FACEBOOK OAUTH CALLBACK ------------------
// export const facebookCallback = async (req, res) => {
//   try {
//     const profile = req.user; // Passport stores the user profile in req.user
//     if (!profile) return res.status(400).json({ message: "No user profile found" });

//     // Check if user already exists using the Facebook ID
//     let user = await User.findOne({ facebookId: profile.id });

//     // If the user doesn't exist, create a new one
//     if (!user) {
//       // NOTE: Facebook profile.emails array might be empty if user restricts email access.
//       // We use a fallback ID if email is not available, but email is highly recommended.
//       const userEmail = profile.emails && profile.emails.length > 0
//         ? profile.emails[0].value
//         : `${profile.id}@facebook.com`; // Fallback email

//       user = await User.create({
//         email: userEmail,
//         facebookId: profile.id,
//         // You can also save profile.displayName (name) here
//       });
//     }

//     // Generate JWT token
//     const token = jwt.sign(
//       { id: user._id, email: user.email },
//       process.env.JWT_SECRET || "SECRET_KEY",
//       { expiresIn: "7d" }
//     );

//     // Redirect the user back to the frontend client with the token
//     res.redirect(`${process.env.CLIENT_URL}/?token=${token}`);
//   } catch (err) {
//     // Log the error for debugging
//     console.error("Facebook Callback Error:", err); 
//     // Redirect to client error page or send a generic error
//     return res.redirect(`${process.env.CLIENT_URL}/login?error=facebook_auth_failed`);
//   }
// };
// import User from "../models/user.js";
// import bcrypt from "bcryptjs";
// import jwt from "jsonwebtoken";
// import { sendEmail } from "../utils/sendEmail.js";

// // ------------------ SIGN UP ------------------
// export const registerUser = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     // Check if user already exists
//     const exists = await User.findOne({ email });
//     if (exists) return res.status(400).json({ message: "Email already registered" });

//     // Hash password
//     const hashedPass = await bcrypt.hash(password, 10);

//     // Create new user
//     const user = await User.create({ email, password: hashedPass });

//     // Send signup email (async, does not block signup)
//     sendEmail({
//       to: email,
//       subject: "Welcome to SalentoMe! 🎉",
//       html: `
//         <h1>Welcome!</h1>
//         <p>Thank you for signing up on SalentoMe.</p>
//         <p>We're excited to have you on board.</p>
//         <p>– The SalentoMe Team</p>
//       `,
//     });

//     return res.status(201).json({ message: "User Created", user });
//   } catch (err) {
//     return res.status(500).json({ message: err.message });
//   }
// };

// // ------------------ LOGIN ------------------
// export const loginUser = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const user = await User.findOne({ email });
//     if (!user) return res.status(400).json({ message: "Invalid Email" });

//     const valid = await bcrypt.compare(password, user.password);
//     if (!valid) return res.status(400).json({ message: "Invalid Password" });

//     const token = jwt.sign(
//       { id: user._id, email: user.email },
//       process.env.JWT_SECRET || "SECRET_KEY",
//       { expiresIn: "7d" }
//     );

//     return res.json({ message: "Login Successful", token, user });
//   } catch (err) {
//     return res.status(500).json({ message: err.message });
//   }
// };

// // ------------------ GOOGLE OAUTH CALLBACK ------------------
// export const googleCallback = async (req, res) => {
//   try {
//     const profile = req.user;
//     if (!profile) return res.status(400).json({ message: "No user profile found" });

//     let user = await User.findOne({ googleId: profile.id });

//     if (!user) {
//       user = await User.create({
//         email: profile.emails[0].value,
//         googleId: profile.id,
//       });
//       // No email trigger here
//     }

//     const token = jwt.sign(
//       { id: user._id, email: user.email },
//       process.env.JWT_SECRET || "SECRET_KEY",
//       { expiresIn: "7d" }
//     );

//     res.redirect(`${process.env.CLIENT_URL}/?token=${token}`);
//   } catch (err) {
//     return res.status(500).json({ message: err.message });
//   }
// };

// // ------------------ FACEBOOK OAUTH CALLBACK ------------------
// export const facebookCallback = async (req, res) => {
//   try {
//     const profile = req.user;
//     if (!profile) return res.status(400).json({ message: "No user profile found" });

//     let user = await User.findOne({ facebookId: profile.id });

//     if (!user) {
//       const userEmail = profile.emails && profile.emails.length > 0
//         ? profile.emails[0].value
//         : `${profile.id}@facebook.com`;

//       user = await User.create({
//         email: userEmail,
//         facebookId: profile.id,
//       });
//       // No email trigger here
//     }

//     const token = jwt.sign(
//       { id: user._id, email: user.email },
//       process.env.JWT_SECRET || "SECRET_KEY",
//       { expiresIn: "7d" }
//     );

//     res.redirect(`${process.env.CLIENT_URL}/?token=${token}`);
//   } catch (err) {
//     console.error("Facebook Callback Error:", err);
//     return res.redirect(`${process.env.CLIENT_URL}/login?error=facebook_auth_failed`);
//   }
// }; 
// import User from "../models/user.js";
// import bcrypt from "bcryptjs";
// import jwt from "jsonwebtoken";
// import { sendEmail } from "../utils/sendEmail.js";

// // Utility to generate 6-digit OTP
// const generateOTP = () => Math.floor(100000 + Math.random() * 900000).toString();

// // Normalise email
// const normalizeEmail = (email) => email.trim().toLowerCase();

// /* ------------------------------------------------------------
//    REGISTER USER  (Signup → Save + Send OTP)
// ------------------------------------------------------------- */
// // export const registerUser = async (req, res) => {
// //   try {
// //     let { email, password } = req.body;

// //     if (!email || !password)
// //       return res.status(400).json({ message: "Email & password required" });

// //     email = normalizeEmail(email);

// //     // Check if email already exists
// //     const exists = await User.findOne({ email });
// //     if (exists) return res.status(400).json({ message: "Email already registered" });

// //     const hashedPass = await bcrypt.hash(password.trim(), 10);

// //     const otp = generateOTP();
// //     const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);

// //     const user = await User.create({
// //       email,
// //       password: hashedPass,
// //       otp,
// //       otpExpiry,
// //       isVerified: false,
// //     });

// //     // Send OTP email
// //     await sendEmail({
// //       to: email,
// //       subject: "Verify Your Email - Salentome",
// //       html: `
// //         <div style="font-family: Arial; padding: 20px;">
// //           <h2>Verify Your Email</h2>
// //           <p>Your OTP is:</p>
// //           <h3>${otp}</h3>
// //           <p>Valid for 10 minutes.</p>
// //         </div>
// //       `,
// //     });

// //     return res.status(201).json({ message: "OTP sent to email", userId: user._id });
// //   } catch (err) {
// //     return res.status(500).json({ message: err.message });
// //   }
// // };
// export const registerUser = async (req, res) => {
//   try {
//     let { email, password } = req.body;
//     if (!email || !password)
//       return res.status(400).json({ message: "Email & password required" });
//     email = normalizeEmail(email);
//     // Check if email already exists
//     const exists = await User.findOne({ email });
//     if (exists) return res.status(400).json({ message: "Email already registered" });
//     const hashedPass = await bcrypt.hash(password.trim(), 10);
//     const otp = generateOTP();
//     const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);
//     const user = await User.create({
//       email,
//       password: hashedPass,
//       otp,
//       otpExpiry,
//       isVerified: false,
//     });
//     // Send OTP email
//     await sendEmail({
//       to: email,
//       subject: "Verify Your Email - Salentome",
//       html: `
//         <div style="font-family: Arial; padding: 20px;">
//           <h2>Verify Your Email</h2>
//           <p>Your OTP is:</p>
//           <h3>${otp}</h3>
//           <p>Valid for 10 minutes.</p>
//         </div>
//       `,
//     });
//     return res.status(201).json({ message: "OTP sent to email", userId: user._id });
//   } catch (err) {
//     return res.status(500).json({ message: err.message });
//   }
// };

// /* ------------------------------------------------------------
//    SEND OTP (For login or "resend OTP")
// ------------------------------------------------------------- */
// export const sendOtp = async (req, res) => {
//   try {
//     let { email } = req.body;

//     if (!email) return res.status(400).json({ message: "Email required" });

//     email = normalizeEmail(email);

//     let user = await User.findOne({ email });

//     // If user doesn't exist, create a temporary account
//     if (!user) {
//       const tempPassword = await bcrypt.hash("TempPass123!", 10);
//       user = await User.create({
//         email,
//         password: tempPassword,
//         isVerified: false,
//       });
//     }

//     const otp = generateOTP();
//     const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);

//     user.otp = otp;
//     user.otpExpiry = otpExpiry;
//     await user.save();

//     await sendEmail({
//       to: email,
//       subject: "Your OTP - Salentome",
//       html: `<span 
//   style="text-align:center;
//     /* Font and Size (text-2xl, font-extrabold, Montserrat) */
//     font-family: 'Montserrat', sans-serif; 
//     font-size: 24px; 
//     font-weight: 800; 
//     display: inline-block;

//     /* Gradient (bg-gradient-to-r from-yellow-400 to-blue-500) */
//     background: linear-gradient(to right, #facc15ff, #3b82f6); 

//     /* Clipping (bg-clip-text text-transparent) */
//     -webkit-background-clip: text;
//     background-clip: text;
//     color: transparent;

//     /* Spacing (tracking-tight) */
//     letter-spacing: -0.025em; 

//     /* Padding (md:ps-6) */
//     padding-left: 1.5rem; /* ~24px */
//   "
// >
//   SalentoMe
// </span>
//         <div style="font-family: Arial; padding: 20px;">
//           <h2>Your OTP for varification</h2>
//           <h3>${otp}</h3>
//         </div>
//       `,
//     });

//     return res.status(200).json({ message: "OTP sent", userId: user._id });
//   } catch (err) {
//     return res.status(500).json({ message: err.message });
//   }
// };

// /* ------------------------------------------------------------
//    VERIFY OTP
// ------------------------------------------------------------- */
// export const verifyOTP = async (req, res) => {
//   try {
//     const { userId, email, otp } = req.body;

//     let user;

//     if (userId) {
//       user = await User.findById(userId);
//     } else if (email) {
//       user = await User.findOne({ email: normalizeEmail(email) });
//     }

//     if (!user) return res.status(400).json({ message: "User not found" });
//     if (user.isVerified) return res.status(400).json({ message: "Already verified" });
//     if (user.otp !== otp) return res.status(400).json({ message: "Invalid OTP" });
//     if (user.otpExpiry < new Date()) return res.status(400).json({ message: "OTP expired" });

//     // Mark verified
//     user.isVerified = true;
//     user.otp = null;
//     user.otpExpiry = null;
//     await user.save();

//     // Send welcome email
//     await sendEmail({
//       to: user.email,
//       subject: "Welcome to Salentome!",
//       html: `<span 
//   style="text-align:center;
//     /* Font and Size (text-2xl, font-extrabold, Montserrat) */
//     font-family: 'Montserrat', sans-serif; 
//     font-size: 24px; 
//     font-weight: 800; 
//     display: inline-block;

//     /* Gradient (bg-gradient-to-r from-yellow-400 to-blue-500) */
//     background: linear-gradient(to right, #facc15ff, #3b82f6); 

//     /* Clipping (bg-clip-text text-transparent) */
//     -webkit-background-clip: text;
//     background-clip: text;
//     color: transparent;

//     /* Spacing (tracking-tight) */
//     letter-spacing: -0.025em; 

//     /* Padding (md:ps-6) */
//     padding-left: 1.5rem; /* ~24px */
//   "
// >
//   SalentoMe
// </span>
//         <div style="font-family: Arial; padding: 20px;">
//           <h2>Welcome to Salentome</h2>
//           <p>Your account has been successfully created and you can now explore salentome.</p>
//         </div>
//       `,
//     });

//     const token = jwt.sign(
//       { id: user._id, email: user.email },
//       process.env.JWT_SECRET || "SECRET_KEY",
//       { expiresIn: "7d" }
//     );

//     return res.status(200).json({
//       message: "Email verified",
//       token,
//       user,
//     });

//   } catch (err) {
//     return res.status(500).json({ message: err.message });
//   }
// };

// /* ------------------------------------------------------------
//    LOGIN
// ------------------------------------------------------------- */
// // export const loginUser = async (req, res) => {
// //   try {
// //     const { email, password } = req.body;
// //     console.log("Login attempt for email:", email);
// //     const user = await User.findOne({ email });
// //     if (!user) return res.status(400).json({ message: "Invalid Email" });
// //     const token = jwt.sign(
// //       { id: user._id, email: user.email },
// //       process.env.JWT_SECRET || "SECRET_KEY",
// //       { expiresIn: "7d" }
// //     );
// //     return res.json({ message: "Login Successful", token, user });
// //   } catch (err) {
// //     return res.status(500).json({ message: err.message });
// //   }
// // };
// export const loginUser = async (req, res) => {
//   try {
//     let { email, password } = req.body;
//     email = email.toLowerCase().trim();

//     const user = await User.findOne({ email });
//     if (!user)
//       return res.status(400).json({ message: "Invalid email or password" });

//     if (!user.password)
//       return res.status(400).json({ message: "Use Google or Facebook login" });

//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch)
//       return res.status(400).json({ message: "Invalid email or password" });

//     if (!user.isVerified)
//       return res.status(403).json({ message: "Please verify your email" });

//     const token = jwt.sign(
//       { id: user._id, email: user.email },
//       process.env.JWT_SECRET,
//       { expiresIn: "7d" }
//     );

//     res.json({ message: "Login successful", token, user });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };


// /* ------------------------------------------------------------
//    GOOGLE CALLBACK  (UNCHANGED)
// ------------------------------------------------------------- */
// export const googleCallback = async (req, res) => {
//   try {
//     const profile = req.user;
//     if (!profile) return res.status(400).json({ message: "No user profile found" });

//     let user = await User.findOne({ googleId: profile.id });

//     if (!user) {
//       user = await User.create({
//         email: profile.emails[0].value,
//         googleId: profile.id,
//         isVerified: true,
//       });
//     }

//     const token = jwt.sign(
//       { id: user._id, email: user.email },
//       process.env.JWT_SECRET || "SECRET_KEY",
//       { expiresIn: "7d" }
//     );

//     res.redirect(`${process.env.CLIENT_URL}/?token=${token}`);
//   } catch (err) {
//     return res.status(500).json({ message: err.message });
//   }
// };

// /* ------------------------------------------------------------
//    FACEBOOK CALLBACK  (UNCHANGED)
// ------------------------------------------------------------- */
// export const facebookCallback = async (req, res) => {
//   try {
//     const profile = req.user;
//     if (!profile) return res.status(400).json({ message: "No user profile found" });

//     let user = await User.findOne({ facebookId: profile.id });

//     if (!user) {
//       const userEmail =
//         profile.emails?.[0]?.value || `${profile.id}@facebook.com`;

//       user = await User.create({
//         email: userEmail,
//         facebookId: profile.id,
//         isVerified: true,
//       });
//     }

//     const token = jwt.sign(
//       { id: user._id, email: user.email },
//       process.env.JWT_SECRET || "SECRET_KEY",
//       { expiresIn: "7d" }
//     );

//     res.redirect(`${process.env.CLIENT_URL}/?token=${token}`);
//   } catch (err) {
//     return res.redirect(`${process.env.CLIENT_URL}/login?error=facebook_auth_failed`);
//   }
// };
import User from "../models/user.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { sendEmail } from "../utils/sendEmail.js";

// Utility to generate 6-digit OTP
const generateOTP = () => Math.floor(100000 + Math.random() * 900000).toString();

// Normalize email
const normalizeEmail = (email) => email.trim().toLowerCase();

/* ------------------------------------------------------------
   REGISTER USER (Signup → Save + Send OTP)
------------------------------------------------------------- */
export const registerUser = async (req, res) => {
  try {
    let { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ message: "Email & password required" });

    email = normalizeEmail(email);

    const exists = await User.findOne({ email });
    if (exists) {
      if (exists.isVerified)
        return res.status(400).json({ message: "Email already registered" });
      else return res.status(400).json({ message: "Email exists but not verified. Please use OTP to verify." });
    }

    const hashedPass = await bcrypt.hash(password.trim(), 10);
    const otp = generateOTP();
    const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);

    const user = await User.create({
      email,
      password: hashedPass,
      otp,
      otpExpiry,
      isVerified: false,
    });

    await sendEmail({
      to: email,
      subject: "Verify Your Email - Salentome",
      html: `
        <div style="font-family: Arial; padding: 20px;">
          <h2>Verify Your Email</h2>
          <p>Your OTP is:</p>
          <h3>${otp}</h3>
          <p>Valid for 10 minutes.</p>
        </div>
      `,
    });

    return res.status(201).json({ message: "OTP sent to email", userId: user._id });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

/* ------------------------------------------------------------
   SEND OTP (For login or "resend OTP")
------------------------------------------------------------- */
export const sendOtp = async (req, res) => {
  try {
    let { email } = req.body;
    if (!email) return res.status(400).json({ message: "Email required" });

    email = normalizeEmail(email);

    let user = await User.findOne({ email });

    if (user && user.isVerified)
      return res.status(400).json({ message: "Email already verified. Please login." });

    if (!user) {
      const tempPassword = await bcrypt.hash("TempPass123!", 10);
      user = await User.create({ email, password: tempPassword, isVerified: false });
    }

    const otp = generateOTP();
    const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);

    user.otp = otp;
    user.otpExpiry = otpExpiry;
    await user.save();

    await sendEmail({
      to: email,
      subject: "Your OTP - Salentome",
      html: `<span 
  style="text-align:center;
    /* Font and Size (text-2xl, font-extrabold, Montserrat) */
    font-family: 'Montserrat', sans-serif; 
    font-size: 24px; 
    font-weight: 800; 
    display: inline-block;

    /* Gradient (bg-gradient-to-r from-yellow-400 to-blue-500) */
    background: linear-gradient(to right, #facc15ff, #3b82f6); 
    
    /* Clipping (bg-clip-text text-transparent) */
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;

    /* Spacing (tracking-tight) */
    letter-spacing: -0.025em; 

    /* Padding (md:ps-6) */
    padding-left: 1.5rem; /* ~24px */">
  SalentoMe
</span>
        <div style="font-family: Arial; padding: 20px;">
          <h2>Your OTP for verification</h2>
          <h3>${otp}</h3>
        </div>
      `,
    });

    return res.status(200).json({ message: "OTP sent", userId: user._id });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

/* ------------------------------------------------------------
   VERIFY OTP
------------------------------------------------------------- */
export const verifyOTP = async (req, res) => {
  try {
    const { userId, email, otp } = req.body;

    let user;
    if (userId) user = await User.findById(userId);
    else if (email) user = await User.findOne({ email: normalizeEmail(email) });

    if (!user) return res.status(400).json({ message: "User not found" });
    if (user.isVerified) return res.status(400).json({ message: "Already verified" });
    if (user.otp !== otp) return res.status(400).json({ message: "Invalid OTP" });
    if (user.otpExpiry < new Date()) return res.status(400).json({ message: "OTP expired" });

    user.isVerified = true;
    user.otp = null;
    user.otpExpiry = null;
    await user.save();

    await sendEmail({
      to: user.email,
      subject: "Welcome to Salentome!",
      html: `<span 
  style="text-align:center;
    /* Font and Size (text-2xl, font-extrabold, Montserrat) */
    font-family: 'Montserrat', sans-serif; 
    font-size: 24px; 
    font-weight: 800; 
    display: inline-block;

    /* Gradient (bg-gradient-to-r from-yellow-400 to-blue-500) */
    background: linear-gradient(to right, #facc15ff, #3b82f6); 
    
    /* Clipping (bg-clip-text text-transparent) */
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;

    /* Spacing (tracking-tight) */
    letter-spacing: -0.025em; 

    /* Padding (md:ps-6) */
    padding-left: 1.5rem; /* ~24px */">
  SalentoMe
</span>
        <div style="font-family: Arial; padding: 20px;">
          <h2>Welcome to Salentome</h2>
          <p>Your account has been successfully created and you can now explore Salentome.</p>
        </div>
      `,
    });

    const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET || "SECRET_KEY", { expiresIn: "7d" });

    return res.status(200).json({ message: "Email verified", token, user });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

/* ------------------------------------------------------------
   LOGIN
------------------------------------------------------------- */
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log("Login attempt for email:", email);
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid Email" });
    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET || "SECRET_KEY",
      { expiresIn: "7d" }
    );
    return res.json({ message: "Login Successful", token, user });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

/* ------------------------------------------------------------
   GOOGLE CALLBACK
------------------------------------------------------------- */
// export const googleCallback = async (req, res) => {
//   try {
//     const profile = req.user;
//      console.log("Google profile:", profile);
//     if (!profile) return res.status(400).json({ message: "No user profile found" });

//     const email = profile.emails?.[0]?.value || `${profile.id}@google.com`;

//     let user = await User.findOne({ $or: [{ googleId: profile.id }, { email }] });

//     if (!user) {
//       user = await User.create({ email, googleId: profile.id, isVerified: true });
//     } else if (!user.googleId) {
//       user.googleId = profile.id;
//       await user.save();
//     }

//     const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET || "SECRET_KEY", { expiresIn: "7d" });

//     res.redirect(`${process.env.CLIENT_URL}/?token=${token}`);
//   } catch (err) {
//     console.error(err);
//     return res.redirect(`${process.env.CLIENT_URL}/login?error=google_auth_failed`);
//   }
// };
export const googleCallback = async (req, res) => {
  try {
    const user = req.user; // Passport strategy already returns the User model
    console.log("FRONTEND_URL:", process.env.FRONTEND_URL);
    console.log("Authenticated User:", user);

    if (!user) {
      return res.redirect(`${process.env.FRONTEND_URL}/?error=auth_failed`);
    }

    // Generate JWT
    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    // Redirect with token
    res.redirect(
      `${process.env.FRONTEND_URL}/?token=${token}`
    );

  } catch (err) {
    console.error("Google callback error:", err);
    return res.redirect(`${process.env.FRONTEND_URL}/?error=google_auth_failed`);
  }
};


/* ------------------------------------------------------------
   FACEBOOK CALLBACK
------------------------------------------------------------- */
export const facebookCallback = async (req, res) => {
  try {
    const user = req.user; // Passport strategy already returns the User model

    if (!user) {
      return res.redirect(`${process.env.FRONTEND_URL}/?error=auth_failed`);
    }

    const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET || "SECRET_KEY", { expiresIn: "7d" });

    res.redirect(`${process.env.FRONTEND_URL}/?token=${token}`);
  } catch (err) {
    console.error(err);
    return res.redirect(`${process.env.FRONTEND_URL}/?error=facebook_auth_failed`);
  }
};
