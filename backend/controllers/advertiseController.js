// import Advertise from "../models/Advertise.js";

// // Save form submission
// export const submitAdvertiseForm = async (req, res) => {
//   try {
//     const { fullName, companyName, email, phoneNumber, requestType, message } = req.body;

//     // Validate required fields
//     if (!fullName || !email) {
//       return res.status(400).json({ message: "Full Name and Email are required." });
//     }

//     const newAdvertise = new Advertise({
//       fullName,
//       companyName,
//       email,
//       phoneNumber,
//       requestType,
//       message,
//     });

//     const savedForm = await newAdvertise.save();

//     res.status(201).json({ message: "Form submitted successfully", data: savedForm });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Server error" });
//   }
// };
import Advertise from "../models/Advertise.js";
import { sendEmail } from "../utils/sendEmail.js";

export const submitAdvertiseForm = async (req, res) => {
  try {
    const { fullName, companyName, email, phoneNumber, requestType, message } = req.body;

    // Validate required fields
    if (!fullName || !email) {
      return res.status(400).json({ message: "Full Name and Email are required." });
    }

    // Save form data
    const newAdvertise = new Advertise({
      fullName,
      companyName,
      email,
      phoneNumber,
      requestType,
      message,
    });

    const savedForm = await newAdvertise.save();

    // ---------------------------------------------------------
    // ✉ Send Email to the User
    // ---------------------------------------------------------
    const userEmailHTML = `<span 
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
      <h2>Hello ${fullName},</h2>
      <p>Thank you for connecting with us regarding <strong>${requestType}</strong>.</p>
      <p>We appreciate your interest and our team will contact you soon to discuss your advertisement.</p>
      <br/>
      <p>Warm regards,<br/><strong>SalentoMe Team</strong></p>
    `;

    await sendEmail({
      to: email,
      subject: "Thank you for contacting SalentoMe!",
      html: userEmailHTML,
    });

   await sendEmail({
      to: "info@salentome.com", 
      subject: `New Advertise Request: ${requestType} from ${fullName}`, // Updated subject line for quick viewing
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
        <h3>New Advertise Form Submission</h3>
        <p><strong>Name:</strong> ${fullName}</p>
        <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
        <p><strong>Company:</strong> ${companyName || 'N/A'}</p>
        <p><strong>Phone:</strong> ${phoneNumber || 'N/A'}</p>
        <p><strong>Request Type:</strong> <strong>${requestType}</strong></p>
        <p>---</p>
        <p><strong>Message:</strong></p>
        <p>${message || 'No message provided.'}</p>
      `,
    });

    res.status(201).json({
      message: "Form submitted successfully! Confirmation email sent.",
      data: savedForm,
    });

  } catch (error) {
    console.error("❌ Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
