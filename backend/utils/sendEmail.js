// // backend/utils/sendEmail.js
// import sgMail from "@sendgrid/mail";

// sgMail.setApiKey(process.env.SENDGRID_API_KEY);

// export const sendEmail = async ({ to, subject, html }) => {
//   try {
//     const msg = {
//       to,
//       from: process.env.SENDGRID_SENDER, // Verified sender email
//       subject,
//       html,
//     };
// // console.log("hello");
//     await sgMail.send(msg);
//     console.log("📧 Email sent successfully to", to);
//     return true;
//   } catch (error) {
//     console.error("❌ Error sending email:", error.response?.body || error);
//     return false;
//   }
// };
// import sgMail from "@sendgrid/mail";

// sgMail.setApiKey(process.env.SENDGRID_API_KEY);

// export const sendEmail = async ({ to, subject, html }) => {
//   try {
//     const msg = {
//       to,
//       from: process.env.SENDGRID_SENDER, // Verified sender email
//       subject,
//       html,
//       mailSettings: {
//         sandboxMode: {
//           enable: false, // Make sure sandbox is off
//         },
//       },
//     };

//     const [response] = await sgMail.send(msg); // SendGrid returns array
//     console.log("📧 Email sent successfully to", to);
//     console.log("📄 SendGrid response status:", response.statusCode);
//     console.log("📄 SendGrid headers:", response.headers);
//     return true;
//   } catch (error) {
//     console.error("❌ Error sending email:", error.response?.body || error);
//     return false;
//   }
// };
// backend/utils/sendEmail.js
import dotenv from "dotenv";
dotenv.config(); // load environment variables into process.env

import sgMail from "@sendgrid/mail";

// Set SendGrid API key from process.env
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

export const sendEmail = async ({ to, subject, html }) => {
  try {
    const msg = {
      to,
      from: process.env.SENDGRID_SENDER, // Verified sender email
      subject,
      html,
      mailSettings: {
        sandboxMode: { enable: false }, // ensure sandbox mode is off
      },
    };

    // Send email
    const response = await sgMail.send(msg);

    console.log("📧 Email sent successfully to", to);
    console.log("📄 SendGrid response:", response);

    return true;
  } catch (error) {
    console.error("❌ Error sending email:", error.response?.body || error);
    return false;
  }
};
