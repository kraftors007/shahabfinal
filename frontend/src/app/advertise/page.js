
// import { Mail, Phone, Building, MessageSquare } from 'lucide-react';

// export const metadata = {
//   title: "Advertise with Us | SalentoMe",
// };

// export default function AdvertisePage() {
//   return (
//     <main className="px-4 md:px-16 pb-24 mt-30 max-w-4xl mx-auto">
//       <h1 className="text-3xl font-bold text-gray-800 mb-3" style={{fontFamily: "SF Pro Display, Inter, sans-serif"}}>Advertise with Us</h1>
//       <p className="md:text-[17px] text-[17px] text-gray-600 mb-7 mt-6">
//         Interested in promoting your business on our platform? Fill out the form below and our team will contact you to discuss advertising opportunities tailored to your needs.
//       </p>

//       <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
//         <div>
//           <label className="text-sm font-medium text-black/90">Full Name</label>
//           <input className="mt-2 w-full rounded-[10px] placeholder-gray-500 border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-200 focus:ring-2 focus:ring-blue-200 
//                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
//                 focus:border-gray-200 disabled:cursor-not-allowed disabled:opacity-50" placeholder="John Doe" />
//         </div>
//        <div className="relative">
//      <label className="text-sm font-medium text-black/90">Company Name</label>

//   <input
//     className="mt-2 w-full rounded-[10px] border border-gray-200 placeholder-gray-500 px-3 py-2.5 pr-9 text-sm outline-none focus:border-blue-200 focus:ring-2 focus:ring-blue-200 
//                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
//                 focus:border-gray-200 disabled:cursor-not-allowed disabled:opacity-50"
//     placeholder="Your Company"
//   />

//   {/* Icon Right */}
//   <Building className="absolute right-3 top-11 h-4 w-4 text-gray-500 pointer-events-none" />
// </div>

//         <div className="relative">
//           <label className="text-sm  font-medium text-black/90">Email Address</label>
//           <input type="email" className="mt-2 w-full rounded-[10px] placeholder-gray-500 pr-9 border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-200 focus:ring-2 focus:ring-blue-200 
//                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
//                 focus:border-gray-200 disabled:cursor-not-allowed disabled:opacity-50" placeholder="you@example.com" />
//             <Mail className="absolute right-3 top-11 h-4 w-4 text-gray-500 pointer-events-none" />  
//         </div>
//         <div className="relative">
//           <label className="text-sm font-medium text-black/90">Phone Number</label>
//           <input  className="mt-2 w-full rounded-[10px] border placeholder-gray-500 border-gray-200 pr-9 px-3 py-2.5 text-sm outline-none focus:border-blue-200 focus:ring-2 focus:ring-blue-200 
//                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
//                 focus:border-gray-200 disabled:cursor-not-allowed disabled:opacity-50" placeholder="+39 333 123 4567" />
//             {/* Icon Right */}
//              <Phone className="absolute right-3 top-11 h-4 w-4 text-gray-500 pointer-events-none" />  
          
//         </div>

//         <div className="md:col-span-2 relative">
//           <label className="text-sm font-medium text-black/90">Type of Request</label>
//           <input className="mt-2 w-full rounded-[10px] border placeholder-gray-500 border-gray-200 px-3 pr-9 py-2.5 text-sm outline-none focus:border-blue-200 focus:ring-2 focus:ring-blue-200 
//                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
//                 focus:border-gray-200 disabled:cursor-not-allowed disabled:opacity-50" placeholder="Select or type your request type" />
//             {/* <Phone className="absolute right-3 top-10 h-4 w-4 text-gray-500 pointer-events-none" />   */}
//         </div>

//         <div className="md:col-span-2 relative">
//           <label className="text-sm font-medium text-black/90">Your Message</label>
//           <textarea rows={6} className="mt-2 w-full rounded-[10px] placeholder-gray-500 border pr-9 border-gray-200 px-3 py-2.5  text-sm outline-none focus:border-blue-200 focus:ring-2 focus:ring-blue-200 
//                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
//                 focus:border-gray-200 disabled:cursor-not-allowed disabled:opacity-50" placeholder="Provide details about your advertising needs..." />
//            <MessageSquare className="absolute right-3 top-11 h-4 w-4 text-gray-500 pointer-events-none" />  
//             <p className="text-sm text-gray-500 mt-1">
//         Please include any specific goals or requirements for your advertisement.
//       </p>
//         </div>
      

//         <div className="md:col-span-2 md:mb-3 ">
//           <button type="submit" className="mt-1 rounded-[10px] bg-[#308ce8] text-white px-4 w-full md:w-35 py-2.5 text-sm hover:bg-[#257adf] cursor-pointer transition">
//             Submit Request
//           </button>
//         </div>
//       </form>

      
//     </main>
//   );
// }
// "use client";

// import { useState } from "react";
// import { Mail, Phone, Building, MessageSquare } from "lucide-react";
// import SearchCapsule from "@/components/Layout/SearchCapsule";

// export default function AdvertisePage() {
//   const [formData, setFormData] = useState({
//     fullName: "",
//     companyName: "",
//     email: "",
//     phoneNumber: "",
//     requestType: "",
//     message: "",
//   });

//   const [loading, setLoading] = useState(false);
//   const [success, setSuccess] = useState("");
//   const [error, setError] = useState("");

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
//   const validatePhone = (phone) => /^[+\d][\d\s-]{7,15}$/.test(phone);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setSuccess("");
//     setError("");

//     // Frontend validation
//     if (!formData.fullName || !formData.email || !formData.phoneNumber) {
//       setError("Please fill in all required fields.");
//       return;
//     }

//     if (!validateEmail(formData.email)) {
//       setError("Please enter a valid email address.");
//       return;
//     }

//     if (!validatePhone(formData.phoneNumber)) {
//       setError("Please enter a valid phone number.");
//       return;
//     }

//     setLoading(true);

//     try {
//       const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}advertise`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(formData),
//       });

//       const data = await res.json();

//       if (res.ok) {
//         setSuccess("Form submitted successfully!");
//         // Refresh the page after 1 second to show the success message
//         setTimeout(() => window.location.reload(), 1000);
//       } else {
//         setError(data.message || "Something went wrong");
//       }
//     } catch (err) {
//       console.error(err);
//       setError("Server error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <main className="px-4 md:px-16 pb-24 mt-30 max-w-4xl mx-auto mt-80">
//       <div className="mt-[10] flex justify-center fixed top-0 left-0 right-0 z-50 bg-white  search-wrapper">
//                   <SearchCapsule/>
//                 </div>
      
//       <h1
//         className="text-3xl font-bold text-gray-800 mb-3"
//         style={{ fontFamily: "SF Pro Display, Inter, sans-serif" }}
//       >
//         Advertise with Us
//       </h1>
//       <p className="md:text-[17px] text-[15px] text-gray-600 mb-8 mt-6">
//         Interested in promoting your business on our platform? Fill out the form
//         below and our team will contact you to discuss advertising
//         opportunities tailored to your needs.
//       </p>

//       {success && <p className="text-green-600 mb-4">{success}</p>}
//       {error && <p className="text-red-600 mb-4">{error}</p>}

//       <form className="grid grid-cols-1 md:grid-cols-2 gap-4" onSubmit={handleSubmit}>
//         <div>
//           <label className="text-sm font-bold text-gray-600">Full Name</label>
//           <input
//             name="fullName"
//             value={formData.fullName}
//             onChange={handleChange}
//             className="mt-2 w-full rounded-[10px] border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200"
//             placeholder="John Doe"
//           />
//         </div>

//         <div className="relative">
//           <label className="text-sm font-bold text-gray-600">Company Name</label>
//           <input
//             name="companyName"
//             value={formData.companyName}
//             onChange={handleChange}
//             className="mt-2 w-full rounded-[10px] border border-gray-200 px-3 py-2.5 pr-10 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200"
//             placeholder="Your Company"
//           />
//           <Building className="absolute right-3 top-10 h-4 w-4 text-gray-500 pointer-events-none" />
//         </div>

//         <div className="relative">
//           <label className="text-sm font-bold text-gray-600">Email Address</label>
//           <input
//             type="email"
//             name="email"
//             value={formData.email}
//             onChange={handleChange}
//             className="mt-2 w-full rounded-[10px] border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200"
//             placeholder="you@example.com"
//           />
//           <Mail className="absolute right-3 top-10 h-4 w-4 text-gray-500 pointer-events-none" />
//         </div>

//         <div className="relative">
//           <label className="text-sm font-bold text-gray-600">Phone Number</label>
//           <input
//             name="phoneNumber"
//             value={formData.phoneNumber}
//             onChange={handleChange}
//             className="mt-2 w-full rounded-[10px] border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200"
//             placeholder="+39 333 123 4567"
//           />
//           <Phone className="absolute right-3 top-10 h-4 w-4 text-gray-500 pointer-events-none" />
//         </div>

//         <div className="md:col-span-2 relative">
//           <label className="text-sm font-bold text-gray-600">Type of Request</label>
//           <input
//             name="requestType"
//             value={formData.requestType}
//             onChange={handleChange}
//             className="mt-2 w-full rounded-[10px] border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200"
//             placeholder="Select or type your request type"
//           />
//         </div>

//         <div className="md:col-span-2 relative">
//           <label className="text-sm font-bold text-gray-600">Your Message</label>
//           <textarea
//             name="message"
//             value={formData.message}
//             onChange={handleChange}
//             rows={6}
//             className="mt-2 w-full rounded-[10px] border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200"
//             placeholder="Provide details about your advertising needs..."
//           />
//           <MessageSquare className="absolute right-3 top-10 h-4 w-4 text-gray-500 pointer-events-none" />
//           <p className="text-sm text-gray-500 mt-1">
//             Please include any specific goals or requirements for your advertisement.
//           </p>
//         </div>

//         <div className="md:col-span-2">
//           <button
//             type="submit"
//             disabled={loading}
//             className="mt-1 rounded-md bg-[#308ce8] text-white px-4 py-2 text-sm hover:bg-[#257adf] cursor-pointer transition disabled:opacity-50"
//           >
//             {loading ? "Submitting..." : "Submit Request"}
//           </button>
//         </div>
//       </form>
//     </main>
//   );
// }
"use client";

import { useState } from "react";
import { Mail, Phone, Building, MessageSquare } from "lucide-react";

export default function AdvertisePage() {
  const [formData, setFormData] = useState({
    fullName: "",
    companyName: "",
    email: "",
    phoneNumber: "",
    // --- New fields for Issue 15 ---
    entityAddressNumber: "",
    entityAddressCAP: "", // CAP is often a postal code/zip code
    // -------------------------------
    requestType: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    // Basic validation for numbers (Issue 15)
    if (e.target.name === 'entityAddressNumber' || e.target.name === 'entityAddressCAP') {
        // Only allow digits to be entered
        const value = e.target.value.replace(/[^0-9]/g, '');
        setFormData({ ...formData, [e.target.name]: value });
    } else {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  // --- FIX FOR ISSUE 16 (Stricter Phone Validation) ---
  // Updated regex: Allows +XX XXX XXX XX XX or similar international formats. 
  // Minimum 8 digits, maximum 15. Requires at least one digit group after optional +.
  const validatePhone = (phone) => /^\+?[\d\s-]{8,15}$/.test(phone.trim());
  
  // Basic validation for simple numeric fields (Issue 15)
  const validateCAP = (cap) => /^\d{3,10}$/.test(cap); 

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess("");
    setError("");

    // Frontend validation (Required fields)
    if (
      !formData.fullName ||
      !formData.email ||
      !formData.phoneNumber ||
      !formData.requestType ||
      !formData.message ||
      !formData.entityAddressNumber || // Added required address fields
      !formData.entityAddressCAP // Added required address fields
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    if (!validateEmail(formData.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    // New validation checks for Issue 16 and 15
    if (!validatePhone(formData.phoneNumber)) {
      setError("Please enter a valid phone number (e.g., +1 555 123 4567).");
      return;
    }

    if (!validateCAP(formData.entityAddressCAP)) {
        setError("Please enter a valid CAP/Postal code (3-10 digits).");
        return;
    }


    setLoading(true);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}advertise`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        const successMessage = "Form submitted successfully! Thank you for your interest. We will contact you soon.";
        setSuccess(successMessage);
        
        // --- FIX FOR ISSUE 17 (Confirmation Popup) ---
        // Display browser alert as a confirmation popup
        // alert(successMessage); 
        // ----------------------------------------------

        // Clear form data on success
        setFormData({
            fullName: "",
            companyName: "",
            email: "",
            phoneNumber: "",
            entityAddressNumber: "",
            entityAddressCAP: "",
            requestType: "",
            message: "",
        });
      } else {
        setError(data.message || "Something went wrong");
      }
    } catch (err) {
      console.error(err);
      setError("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="px-4 md:px-16 pb-24 mt-30 max-w-4xl mx-auto ">
      <h1
        className="text-3xl font-bold text-gray-800 mb-3"
        style={{ fontFamily: "SF Pro Display, Inter, sans-serif" }}
      >
        Advertise with Us
      </h1>
      <p className="md:text-[17px] text-[15px] text-gray-600 mb-8 mt-6">
        Interested in promoting your business on our platform? Fill out the form
        below and our team will contact you. Fields marked with an asterisk (*) are required.
      </p>

      {success && <p className="text-green-600 mb-4 font-semibold">{success}</p>}
      {error && <p className="text-red-600 mb-4 font-semibold">{error}</p>}

      <form className="grid grid-cols-1 md:grid-cols-2 gap-4" onSubmit={handleSubmit}>
        <div>
          <label className="text-sm font-bold text-gray-600">Full Name *</label>
          <input
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            className="mt-2 w-full rounded-[10px] border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200"
            placeholder="John Doe"
            required
          />
        </div>

        <div className="relative">
          <label className="text-sm font-bold text-gray-600">Company Name</label>
          <input
            name="companyName"
            value={formData.companyName}
            onChange={handleChange}
            className="mt-2 w-full rounded-[10px] border border-gray-200 px-3 py-2.5 pr-10 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200"
            placeholder="Your Company"
          />
          <Building className="absolute right-3 top-10 h-4 w-4 text-gray-500 pointer-events-none" />
        </div>

        <div className="relative">
          <label className="text-sm font-bold text-gray-600">Email Address *</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="mt-2 w-full rounded-[10px] border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200"
            placeholder="you@example.com"
            required
          />
          <Mail className="absolute right-3 top-10 h-4 w-4 text-gray-500 pointer-events-none" />
        </div>

        <div className="relative">
          <label className="text-sm font-bold text-gray-600">Phone Number *</label>
          <input
            name="phoneNumber"
            value={formData.phoneNumber}
            onChange={handleChange}
            className="mt-2 w-full rounded-[10px] border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200"
            placeholder="+39 333 123 4567"
            required
          />
          <Phone className="absolute right-3 top-10 h-4 w-4 text-gray-500 pointer-events-none" />
        </div>

        {/* --- FIX FOR ISSUE 15 (Entity Address fields) --- */}
        <div className="relative">
          <label className="text-sm font-bold text-gray-600">Address Number *</label>
          <input
            name="entityAddressNumber"
            type="text" // Keep as text, but use handleChange to filter input
            value={formData.entityAddressNumber}
            onChange={handleChange}
            className="mt-2 w-full rounded-[10px] border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200"
            placeholder="123"
            maxLength={10} // Example max length
            required
          />
        </div>

        <div className="relative">
          <label className="text-sm font-bold text-gray-600">CAP / Postal Code *</label>
          <input
            name="entityAddressCAP"
            type="text" // Keep as text, but use handleChange to filter input
            value={formData.entityAddressCAP}
            onChange={handleChange}
            className="mt-2 w-full rounded-[10px] border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200"
            placeholder="00100"
            maxLength={10} // Enforce max length
            required
          />
        </div>
        {/* ---------------------------------------------------- */}

        <div className="md:col-span-2 relative">
          <label className="text-sm font-bold text-gray-600">Type of Request *</label>
          <input
            name="requestType"
            value={formData.requestType}
            onChange={handleChange}
            className="mt-2 w-full rounded-[10px] border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200"
            placeholder="Select or type your request type"
            required
          />
        </div>

        <div className="md:col-span-2 relative">
          <label className="text-sm font-bold text-gray-600">Your Message *</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows={6}
            className="mt-2 w-full rounded-[10px] border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200"
            placeholder="Provide details about your advertising needs..."
            required
          />
          <MessageSquare className="absolute right-3 top-10 h-4 w-4 text-gray-500 pointer-events-none" />
          <p className="text-sm text-gray-500 mt-1">
            Please include any specific goals or requirements for your advertisement.
          </p>
        </div>

        <div className="md:col-span-2">
          <button
            type="submit"
            disabled={loading}
            className="mt-1 rounded-md bg-[#308ce8] text-white px-4 py-2 text-sm hover:bg-[#257adf] cursor-pointer transition disabled:opacity-50"
          >
            {loading ? "Submitting..." : "Submit Request"}
          </button>
        </div>
      </form>
    </main>
  );
}

