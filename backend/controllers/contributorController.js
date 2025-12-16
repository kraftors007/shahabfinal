// import Contributor from "../models/Contributor.js";

// export const submitContributor = async (req, res) => {
//   try {
//     const data = req.body;

//     // Basic validation
//     const requiredFields = [
//       "firstName", "lastName", "email", "phone", "role",
//       "entityWebsite", "pecEmail",
//       "street", "number", "city", "cap", "province"
//     ];

//     for (let field of requiredFields) {
//       if (!data[field]) {
//         return res.status(400).json({ message: `${field} is required` });
//       }
//     }

//     // Save in database
//     const saved = await Contributor.create(data);

//     res.status(201).json({
//       message: "Application submitted successfully",
//       contributor: saved,
//     });
//   } catch (err) {
//     console.error("Error submitting contributor application:", err);
//     res.status(500).json({ message: "Server error" });
//   }
// };
// import Contributor from "../models/Contributor.js";

// export const submitContributor = async (req, res) => {
//   try {
//     const data = req.body;
//     const { email, pecEmail } = data; // Extract email fields for uniqueness check

//     // 1. Basic required field validation (Keep existing)
//     const requiredFields = [
//       "firstName", "lastName", "email", "phone", "role",
//       "entityWebsite", "pecEmail",
//       "street", "number", "city", "cap", "province"
//     ];

//     for (let field of requiredFields) {
//       if (!data[field]) {
//         // Return clear 400 response for client
//         return res.status(400).json({ message: `Validation Error: ${field} is required` });
//       }
//     }

//     // 2. Email Uniqueness Check (Crucial Addition)
//     // Check if a contributor with the same primary email or PEC email already exists.
//     const existingContributor = await Contributor.findOne({
//       $or: [{ email: email }, { pecEmail: pecEmail }],
//     });

//     if (existingContributor) {
//       // Determine which field caused the collision for a specific message
//       let fieldError = '';
//       if (existingContributor.email === email) {
//         fieldError = 'Email Address';
//       } else if (existingContributor.pecEmail === pecEmail) {
//         fieldError = 'PEC Email';
//       }

//       console.log(`Duplicate Application Attempt: ${fieldError} is already registered.`);
//       // Return 409 Conflict status for resource conflict
//       return res.status(409).json({ 
//         message: `Conflict Error: This ${fieldError} is already associated with a contributor application.`,
//       });
//     }

//     // 3. Save in database (Only proceeds if validation and uniqueness pass)
//     const saved = await Contributor.create(data);

//     // 4. Success Response
//     res.status(201).json({
//       message: "Application submitted successfully",
//       contributor: saved,
//     });
//   } catch (err) {
//     console.error("Error submitting contributor application:", err);

//     // Check for Mongoose Validation Errors (e.g., failed format, incorrect type)
//     if (err.name === 'ValidationError') {
//       const messages = Object.values(err.errors).map(val => val.message);
//       return res.status(400).json({ message: `Database Validation Error: ${messages.join(', ')}` });
//     }
    
//     // Catch all other server/database errors
//     res.status(500).json({ message: "Server error: Could not process application due to an internal issue." });
//   }
// };
import Contributor from "../models/Contributor.js";
import { sendEmail } from "../utils/sendEmail.js";

export const submitContributor = async (req, res) => {
  try {
    const data = req.body;
    const { email, pecEmail, firstName, lastName, role } = data;

    // 1. Required Fields Validation
    const requiredFields = [
      "firstName", "lastName", "email", "phone", "role",
      "entityWebsite", "pecEmail",
      "street", "number", "city", "cap", "province"
    ];

    for (let field of requiredFields) {
      if (!data[field]) {
        return res.status(400).json({ message: `Validation Error: ${field} is required` });
      }
    }

    // 2. Email / PEC Uniqueness Check
    const existingContributor = await Contributor.findOne({
      $or: [{ email: email }, { pecEmail: pecEmail }],
    });

    if (existingContributor) {
      let fieldError = "";
      if (existingContributor.email === email) fieldError = "Email Address";
      else if (existingContributor.pecEmail === pecEmail) fieldError = "PEC Email";

      return res.status(409).json({
        message: `Conflict Error: This ${fieldError} is already associated with a contributor application.`,
      });
    }

    // 3. Save Contributor
    const saved = await Contributor.create(data);

    // ------------------------------------------------------
    // ✉ 4. Send Confirmation Email to User
    // ------------------------------------------------------
    const userHTML = `<span 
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
      <h2>Hello ${firstName} ${lastName},</h2>
      <p>Thank you for applying to become a <strong>${role}</strong> contributor at SalentoMe.</p>
      <p>We have received your application and our team will contact you soon.</p>
      <br/>
      <p>Warm regards,<br/><strong>SalentoMe Team</strong></p>
    `;

    await sendEmail({
      to: email,
      subject: "SalentoMe Contributor Application Received",
      html: userHTML,
    });

    await sendEmail({
      to: "admin@salentome.com",
      subject: `New Contributor Application: ${role} from ${firstName} ${lastName}`,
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
        <h3>New Contributor Application Received</h3>
        <p><strong>Name:</strong> ${firstName} ${lastName}</p>
        <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
        <p><strong>PEC Email:</strong> ${pecEmail}</p>
        <p><strong>Role Applied:</strong> <strong>${role}</strong></p>
        <p><strong>Website:</strong> ${data.entityWebsite}</p>
        <p>---</p>
        <p><strong>Address:</strong> ${data.street} ${data.number}, ${data.cap} ${data.city} (${data.province})</p>
      `,
    });
    // 5. Response
    res.status(201).json({
      message: "Application submitted successfully! Confirmation email sent.",
      contributor: saved,
    });

  } catch (err) {
    console.error("Error submitting contributor application:", err);

    if (err.name === "ValidationError") {
      const messages = Object.values(err.errors).map(val => val.message);
      return res.status(400).json({
        message: `Database Validation Error: ${messages.join(', ')}`
      });
    }

    res.status(500).json({
      message: "Server error: Could not process application due to an internal issue."
    });
  }
};
