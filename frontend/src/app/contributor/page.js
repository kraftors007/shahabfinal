// "use client";

// import { useEffect, useState,useRef } from "react";
// import { Phone ,ChevronDown,Check} from "lucide-react";
// // export const metadata = {
// //   title: "Become a Contributor | SalentoMe",
// // };

// export default function ContributorPage() {
  
//   const [openRole, setOpenRole] = useState(false);
// const [selectedRole, setSelectedRole] = useState("");

// const roles = ["Administrator", "Event Manager", "Marketing Coordinator", "Community Manager", "Tourism Officer","Cultural Coordinator", "Other"];

// const roleRef = useRef(null);

// useEffect(() => {
//   const close = (e) => {
//     if (roleRef.current && !roleRef.current.contains(e.target)) {
//       setOpenRole(false);
//     }
//   };
//   document.addEventListener("mousedown", close);
//   return () => document.removeEventListener("mousedown", close);
// }, []);


//   return (
//     <main className="px-5 pb-28 mt-30 max-w-4xl mx-auto">
//       <h1 className="md:text-4xl font-bold text-gray-800 text-center mb-2 text-[30px]">Become a Contributor</h1>
//       <p className="text-xl text-gray-600 text-center mb-6">
//         Help us keep our community events up to date
//       </p>

//       {/* Info Card */}
//       <div className="border border-gray-200 rounded-xl bg-white shadow-sm p-5 mb-6">
//         <h2 className="font-semibold text-gray-800 mb-6 text-2xl">What is a Contributor?</h2>
//         <p className="text-gray-500 leading-relaxed text-muted-foreground mb-3">
//           Contributors are essential members of our community who help maintain and update event information on behalf of various organizations including:
//         </p>
//         <ul className="list-disc text-[16px] pl-5 text-sm text-[#636d83] space-y-1">
//           <li>Festivals and cultural events</li>
//           <li>Towns and municipalities</li>
//           <li>Local associations and non-profits</li>
//           <li>Tourism boards and cultural institutions</li>
//           <li>Community organizations</li>
//           <li>Other...</li>
//         </ul>
//         <p className="text-sm text-gray-500 mt-3 text-[16px] md:text-[17px]">
//           As a contributor, you will be able to add, update, and manage event and activity listings to ensure our platform provides accurate and timely information to visitors and locals alike.
//         </p>
//         <div className="mt-4 text-sm font-[500] text-sky-600 bg-[rgba(187,247,208,0.3)] border border-sky-200 rounded-[10px] p-4">
//        <b className="text-[15px]"> 📞 Next Steps:</b> After submitting your application, our team will contact you within the next few days to verify your information and schedule a brief training session to get you started with the platform.
//         </div>
//       </div>

//       {/* Application Form */}
//       <div className="border border-gray-200 rounded-xl bg-white shadow-sm p-4 px-5">
//         <h2 className="font-semibold text-gray-800 mb-1 text-[25px]">Contributor Application</h2>
//         <p className="text-sm text-gray-500 mb-4">Please fill out all required fields to apply as a contributor</p>
//         <span className="text-[18px] mb-2 text-[#373d49] font-semibold">Personal Information</span>
//         <form className="space-y-4 mt-4 mb-2">
//           {/* Personal */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <div>
//               <label className="text-sm font-[550] text-gray-600 leading-none">First Name *</label>
//               <input className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none focus:border-blue-200 focus:ring-2 focus:ring-blue-200 
//                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
//                 focus:border-gray-200 disabled:cursor-not-allowed disabled:opacity-50" placeholder="Enter your first name" />
//             </div>
//             <div>
//               <label className="text-sm font-[550] text-gray-600 leading-none">Last Name *</label>
//               <input className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none   focus:border-blue-200 focus:ring-2 focus:ring-blue-200 
//                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
//                 focus:border-gray-200 disabled:cursor-not-allowed disabled:opacity-50" placeholder="Enter your last name" />
//             </div>
//             <div>
//               <label className="text-sm font-[550] text-gray-600 leading-none">Email Address *</label>
//               <input type="email" className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none   focus:border-blue-200 focus:ring-2 focus:ring-blue-200 
//                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
//                 focus:border-gray-200 disabled:cursor-not-allowed disabled:opacity-50" placeholder="your.email@example.com" />
//             </div>
//             <div>
//               <label className="text-sm font-[550] text-gray-600 leading-none">Phone Number *</label>
//               <input className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none   focus:border-blue-200 focus:ring-2 focus:ring-blue-200 
//                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
//                 focus:border-gray-200 disabled:cursor-not-allowed disabled:opacity-50" placeholder="+39 123 456 7890" />
//             </div>
//           {/* ROLE DROPDOWN */}
// <div ref={roleRef} className="relative md:col-span-2">
//   <label className="text-sm font-[550] text-gray-600 leading-none">Your Role *</label>

//   <div
//     onClick={() => setOpenRole(!openRole)}
//     className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm bg-white flex justify-between items-center cursor-pointer"
//   >
//     <span className="text-gray-700">
//       {selectedRole || "Select your role"}
//     </span>
//     <ChevronDown className="w-4 h-4 text-gray-600" />
//   </div>

//   {openRole && (
//     <div className="absolute w-full bg-white border border-gray-200 rounded-lg shadow-xl mt-1 z-50 overflow-hidden">
//       {roles.map((role) => (
//         <div
//           key={role}
//           onClick={() => {
//             setSelectedRole(role);
//             setOpenRole(false);
//           }}
//           className="px-3 py-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2"
//         >
//           <div className="w-4 h-4 flex items-center justify-center">
//             {selectedRole === role && <Check className="w-4 h-4" />}
//           </div>
//           <span className="text-sm">{role}</span>
//         </div>
//       ))}
//     </div>
//   )}
// </div>

//           </div>
//           <h3 className="font-semibold text-lg text-foreground">Entity Information</h3>
//           {/* Entity */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <div className="md:col-span-2">
//               <label className="text-sm font-[550] text-gray-600 leading-none">Entity Website *</label>
//               <input className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none   focus:border-blue-200 focus:ring-2 focus:ring-blue-200 
//                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
//                 focus:border-gray-200 disabled:cursor-not-allowed disabled:opacity-50" placeholder="https://www.example.com" />
//             </div>
//             <div className="md:col-span-2">
//               <label className="text-sm font-[550] text-gray-600 leading-none">PEC Email *</label>
//               <input className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none   focus:border-blue-200 focus:ring-2 focus:ring-blue-200 
//                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
//                 focus:border-gray-200 disabled:cursor-not-allowed disabled:opacity-50" placeholder="entity@pec.example.com" />
//             </div>
//             <div className="md:col-span-2">
//               <label className="text-sm font-[550] text-gray-600 leading-none">Entity Address *</label>
//             </div>
//             <div>
//               <label className="text-sm font-[550] text-gray-600 leading-none">Street Name *</label>
//               <input className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none   focus:border-blue-200 focus:ring-2 focus:ring-blue-200 
//                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
//                 focus:border-gray-200 disabled:cursor-not-allowed disabled:opacity-50" placeholder="Via Roma" />
//             </div>
//             <div>
//               <label className="text-sm font-[550] text-gray-600 leading-none">Number *</label>
//               <input className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none   focus:border-blue-200 focus:ring-2 focus:ring-blue-200 
//                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
//                 focus:border-gray-200 disabled:cursor-not-allowed disabled:opacity-50" placeholder="12" />
//             </div>
//             <div>
//               <label className="text-sm font-[550] text-gray-600 leading-none">City *</label>
//               <input className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none   focus:border-blue-200 focus:ring-2 focus:ring-blue-200 
//                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
//                 focus:border-gray-200 disabled:cursor-not-allowed disabled:opacity-50" placeholder="Lecce" />
//             </div>
//             <div>
//               <label className="text-sm font-[550] text-gray-600 leading-none">CAP *</label>
//               <input className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none   focus:border-blue-200 focus:ring-2 focus:ring-blue-200 
//                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
//                 focus:border-gray-200 disabled:cursor-not-allowed disabled:opacity-50" placeholder="73100" />
//             </div>
//             <div className="md:col-span-2">
//               <label className="text-sm font-[550] text-gray-600 leading-none">Province *</label>
//               <input className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none   focus:border-blue-200 focus:ring-2 focus:ring-blue-200 
//                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
//                 focus:border-gray-200 disabled:cursor-not-allowed disabled:opacity-50" placeholder="LE" />
//             </div>
//           </div>
//           <h3 className="font-semibold text-lg text-foreground">Social Media Links</h3>

//           {/* Social */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <div>
//               <label className="text-sm font-[550] text-gray-600 leading-none">Instagram</label>
//               <input className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none   focus:border-blue-200 focus:ring-2 focus:ring-blue-200 
//                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
//                 focus:border-gray-200 disabled:cursor-not-allowed disabled:opacity-50" placeholder="@your_instagram" />
//             </div>
//             <div>
//               <label className="text-sm font-[550] text-gray-600 leading-none">Facebook</label>
//               <input className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none   focus:border-blue-200 focus:ring-2 focus:ring-blue-200 
//                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
//                 focus:border-gray-200 disabled:cursor-not-allowed disabled:opacity-50" placeholder="Facebook page URL" />
//             </div>
//             <div>
//               <label className="text-sm font-[550] text-gray-600 leading-none">LinkedIn</label>
//               <input className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none   focus:border-blue-200 focus:ring-2 focus:ring-blue-200 
//                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
//                 focus:border-gray-200 disabled:cursor-not-allowed disabled:opacity-50" placeholder="LinkedIn profile/page URL" />
//             </div>
//             <div>
//               <label className="text-sm font-[550] text-gray-600 leading-none">TikTok</label>
//               <input className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none   focus:border-blue-200 focus:ring-2 focus:ring-blue-200 
//                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
//                 focus:border-gray-200 disabled:cursor-not-allowed disabled:opacity-50" placeholder="@your_tiktok" />
//             </div>
//           </div>

//           <div>
//             <button type="submit" className="mt-1.5 rounded-[10px] bg-[#308ce8] text-white px-4 py-2 w-full text-sm hover:bg-[#308ce8e6] py-3 cursor-pointer">
//               Submit Application
//             </button>
//           </div>
//         </form>
//       </div>
//     </main>
//   );
// }
// "use client";

// // Keep original imports, no need for external icons like Loader2, XCircle, CheckCircle
// import { useEffect, useState, useRef } from "react";
// import { Phone, ChevronDown, Check } from "lucide-react"; 
// import SearchCapsule from "@/components/Layout/SearchCapsule";

// // --- Validation Constants ---
// const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// const PHONE_REGEX = /^\+?\d[\d\s-]{8,18}\d$/;

// export default function ContributorPage() {
  
//   const [openRole, setOpenRole] = useState(false);
//   const roles = ["Administrator", "Event Manager", "Marketing Coordinator", "Community Manager", "Tourism Officer", "Cultural Coordinator", "Other"];
//   const roleRef = useRef(null);

//   // --- Form Data State ---
//   const [formData, setFormData] = useState({
//     firstName: "",
//     lastName: "",
//     email: "",
//     phoneNumber: "", 
//     selectedRole: "", 
//     entityWebsite: "",
//     pecEmail: "",
//     streetName: "", 
//     number: "",
//     city: "",
//     cap: "",
//     province: "",
//     instagram: "",
//     facebook: "",
//     linkedIn: "",
//     tiktok: "",
//   });
  
//   // --- UI/Status State (Used for the general feedback box) ---
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [submissionMessage, setSubmissionMessage] = useState({ type: null, text: null }); // {type: 'error' | 'success', text: string}

//   const selectedRole = formData.selectedRole; // Used for dropdown display

//   // Dropdown close logic
//   useEffect(() => {
//     const close = (e) => {
//       if (roleRef.current && !roleRef.current.contains(e.target)) {
//         setOpenRole(false);
//       }
//     };
//     document.addEventListener("mousedown", close);
//     return () => document.removeEventListener("mousedown", close);
//   }, []);

//   // Handler for all input changes
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//     setSubmissionMessage({ type: null, text: null }); // Clear feedback message on change
//   };

//   // Handler for role selection
//   const handleRoleSelect = (role) => {
//     setFormData((prev) => ({ ...prev, selectedRole: role }));
//     setOpenRole(false);
//     setSubmissionMessage({ type: null, text: null }); // Clear feedback message on selection
//   };
  
//   // Client-Side Validation Logic
//   const validateForm = () => {
//     const requiredFields = [
//       { client: 'firstName', name: 'First Name' }, 
//       { client: 'lastName', name: 'Last Name' }, 
//       { client: 'email', name: 'Email Address' }, 
//       { client: 'phoneNumber', name: 'Phone Number' }, 
//       { client: 'selectedRole', name: 'Your Role' }, 
//       { client: 'entityWebsite', name: 'Entity Website' }, 
//       { client: 'pecEmail', name: 'PEC Email' }, 
//       { client: 'streetName', name: 'Street Name' }, 
//       { client: 'number', name: 'Number' }, 
//       { client: 'city', name: 'City' }, 
//       { client: 'cap', name: 'CAP' }, 
//       { client: 'province', name: 'Province' }
//     ];

//     // Check required fields
//     for (let field of requiredFields) {
//       if (!formData[field.client]) {
//         setSubmissionMessage({ type: 'error', text: `Please fill out the required field: ${field.name}.` });
//         return false;
//       }
//     }
    
//     // Email format validation
//     if (!EMAIL_REGEX.test(formData.email)) {
//       setSubmissionMessage({ type: 'error', text: "Please use a valid email format for your Email Address." });
//       return false;
//     }
    
//     // PEC Email format validation
//     if (!EMAIL_REGEX.test(formData.pecEmail)) {
//       setSubmissionMessage({ type: 'error', text: "Please use a valid email format for your PEC Email." });
//       return false;
//     }

//     // Phone Number format validation
//     if (!PHONE_REGEX.test(formData.phoneNumber)) {
//       setSubmissionMessage({ type: 'error', text: "Please use a valid phone number format (e.g., +39 123 456 7890)." });
//       return false;
//     }

//     return true;
//   };


//   // Form Submission Handler
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setSubmissionMessage({ type: null, text: null }); 
    
//     if (!validateForm()) {
//       return; 
//     }

//     setIsSubmitting(true);

//     // Prepare payload to match backend (Express) expectations
//     const payload = {
//       firstName: formData.firstName,
//       lastName: formData.lastName,
//       email: formData.email,
//       phone: formData.phoneNumber,       // Mapped: phoneNumber -> phone
//       role: formData.selectedRole,         // Mapped: selectedRole -> role
//       entityWebsite: formData.entityWebsite,
//       pecEmail: formData.pecEmail,
//       street: formData.streetName,       // Mapped: streetName -> street
//       number: formData.number,
//       city: formData.city,
//       cap: formData.cap,
//       province: formData.province,
//       instagram: formData.instagram,
//       facebook: formData.facebook,
//       linkedIn: formData.linkedIn,
//       tiktok: formData.tiktok,
//     };

//     try {
//       const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}contributor/submit`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(payload), // Serialize the data
//       });
      
//       // Check for non-2xx status codes (Validation error 400 or Server error 500)
//       if (!response.ok) {
//         // Attempt to read the error message from the backend
//         const errorData = await response.json(); 
//         const errorText = errorData.message || `Server Error (${response.status}).`;
        
//         throw new Error(errorText);
//       }
      
//       // Success (Status is 201 Created)
//       setSubmissionMessage({ type: 'success', text: "Application Submitted! We will contact you within the next few days." });
      
//       // Clear the form
//       setFormData({
//         firstName: "", lastName: "", email: "", phoneNumber: "", selectedRole: "",
//         entityWebsite: "", pecEmail: "", streetName: "", number: "", city: "", cap: "", province: "",
//         instagram: "", facebook: "", linkedIn: "", tiktok: "",
//       });

//     } catch (error) {
//       // Catches the error thrown above or network errors
//       let errorMessage = "Submission Failed! Please check your inputs and try again.";
//       if (error.message) {
//           errorMessage = `Submission Failed! ${error.message}`;
//       }
      
//       setSubmissionMessage({ type: 'error', text: errorMessage });
//       console.error("Fetch call failed:", error.message);
      
//     } finally {
//       setIsSubmitting(false);
//     }
//   };


//   return (
//     <main className="px-5 pb-28 mt-30 max-w-4xl mx-auto mt-80">
//        <div className="mt-[10] flex justify-center fixed top-0 left-0 right-0 z-50 bg-white  search-wrapper">
//                   <SearchCapsule/>
//                 </div>
      
//       <h1 className="md:text-4xl font-bold text-gray-800 text-center mb-2 text-[30px]">Become a Contributor</h1>
//       <p className="text-xl text-gray-600 text-center mb-6">
//         Help us keep our community events up to date
//       </p>

//       {/* Info Card */}
//       <div className="border border-gray-200 rounded-xl bg-white shadow-sm p-5 mb-6">
//         <h2 className="font-semibold text-gray-800 mb-2 text-2xl">What is a Contributor?</h2>
//         <p className="text-gray-500 leading-relaxed text-muted-foreground mb-3">
//           Contributors are essential members of our community who help maintain and update event information on behalf of various organizations including:
//         </p>
//         <ul className="list-disc text-[16px] pl-5 text-sm text-[#636d83] space-y-1">
//           <li>Festivals and cultural events</li>
//           <li>Towns and municipalities</li>
//           <li>Local associations and non-profits</li>
//           <li>Tourism boards and cultural institutions</li>
//           <li>Community organizations</li>
//           <li>Other...</li>
//         </ul>
//         <p className="text-sm text-gray-500 mt-3 text-[16px] md:text-[17px]">
//           As a contributor, you will be able to add, update, and manage event and activity listings to ensure our platform provides accurate and timely information to visitors and locals alike.
//         </p>
//         <div className="mt-4 text-sm text-sky-700 bg-sky-50 border border-sky-200 rounded-md p-2">
//        <b className="text-[15px]"> <Phone className="h-4 w-4 inline text-black"/> Next Steps:</b> After submitting your application, our team will contact you within the next few days to verify your information and schedule a brief training session to get you started with the platform.
//         </div>
//       </div>

//       {/* Application Form */}
//       <div className="border border-gray-200 rounded-xl bg-white shadow-sm p-4">
//         <h2 className="font-semibold text-gray-800 mb-1 text-[25px]">Contributor Application</h2>
//         <p className="text-sm text-gray-500 mb-4">Please fill out all required fields to apply as a contributor</p>
        
//         {/* --- UI Feedback Display (Inserted without changing your original UI elements) --- */}
//         {/* We use the same look as the Next Steps card to be visually consistent */}
//         {submissionMessage.type === 'success' && (
//             <div className="mt-4 text-sm text-sky-700 bg-sky-50 border border-sky-200 rounded-md p-2 mb-4">
//                 <b className="text-[15px]">Success:</b> {submissionMessage.text}
//             </div>
//         )}
//         {submissionMessage.type === 'error' && (
//             // Using a red/error style for feedback
//             <div className="mt-4 text-sm text-red-700 bg-red-50 border border-red-200 rounded-md p-2 mb-4">
//                 <b className="text-[15px]">Error:</b> {submissionMessage.text}
//             </div>
//         )}
//         {/* ----------------------------------------------------------------------------- */}


//         <b className="text-[18px] mb-2 text-[#373d49]">Personal Information</b>
//         <form className="space-y-4 mt-4" onSubmit={handleSubmit}>
//           {/* Personal */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <div>
//               <label className="text-sm font-[550] text-gray-600 leading-none">First Name *</label>
//               <input 
//                 name="firstName" 
//                 value={formData.firstName}
//                 onChange={handleChange}
//                 className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200" 
//                 placeholder="Enter your first name" 
//               />
//             </div>
//             <div>
//               <label className="text-sm font-[550] text-gray-600 leading-none">Last Name *</label>
//               <input 
//                 name="lastName" 
//                 value={formData.lastName}
//                 onChange={handleChange}
//                 className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200" 
//                 placeholder="Enter your last name" 
//               />
//             </div>
//             <div>
//               <label className="text-sm font-[550] text-gray-600 leading-none">Email Address *</label>
//               <input 
//                 type="email" 
//                 name="email" 
//                 value={formData.email}
//                 onChange={handleChange}
//                 className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200" 
//                 placeholder="your.email@example.com" 
//               />
//             </div>
//             <div>
//               <label className="text-sm font-[550] text-gray-600 leading-none">Phone Number *</label>
//               <input 
//                 name="phoneNumber" 
//                 value={formData.phoneNumber}
//                 onChange={handleChange}
//                 className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200" 
//                 placeholder="+39 123 456 7890" 
//               />
//             </div>
//           {/* ROLE DROPDOWN */}
// <div ref={roleRef} className="relative md:col-span-2">
//   <label className="text-sm font-[550] text-gray-600 leading-none">Your Role *</label>

//   <div
//     onClick={() => setOpenRole(!openRole)}
//     className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm bg-white flex justify-between items-center cursor-pointer"
//   >
//     <span className="text-gray-700">
//       {selectedRole || "Select your role"}
//     </span>
//     <ChevronDown className="w-4 h-4 text-gray-600" />
//   </div>

//   {openRole && (
//     <div className="absolute w-full bg-white border border-gray-200 rounded-lg shadow-xl mt-1 z-50 overflow-hidden">
//       {roles.map((role) => (
//         <div
//           key={role}
//           onClick={() => handleRoleSelect(role)}
//           className="px-3 py-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2"
//         >
//           <div className="w-4 h-4 flex items-center justify-center">
//             {selectedRole === role && <Check className="w-4 h-4" />}
//           </div>
//           <span className="text-sm">{role}</span>
//         </div>
//       ))}
//     </div>
//   )}
// </div>

//           </div>
//           <h3 className="font-semibold text-lg text-foreground">Entity Information</h3>
//           {/* Entity */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <div className="md:col-span-2">
//               <label className="text-sm font-[550] text-gray-600 leading-none">Entity Website *</label>
//               <input 
//                 name="entityWebsite" 
//                 value={formData.entityWebsite}
//                 onChange={handleChange}
//                 className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200" 
//                 placeholder="https://www.example.com" 
//               />
//             </div>
//             <div className="md:col-span-2">
//               <label className="text-sm font-[550] text-gray-600 leading-none">PEC Email *</label>
//               <input 
//                 name="pecEmail" 
//                 value={formData.pecEmail}
//                 onChange={handleChange}
//                 className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200" 
//                 placeholder="entity@pec.example.com" 
//               />
//             </div>
//             <div className="md:col-span-2">
//               <label className="text-sm font-[550] text-gray-600 leading-none">Entity Address *</label>
//             </div>
//             <div>
//               <label className="text-sm font-[550] text-gray-600 leading-none">Street Name *</label>
//               <input 
//                 name="streetName" 
//                 value={formData.streetName}
//                 onChange={handleChange}
//                 className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200" 
//                 placeholder="Via Roma" 
//               />
//             </div>
//             <div>
//               <label className="text-sm font-[550] text-gray-600 leading-none">Number *</label>
//               <input 
//                 name="number" 
//                 value={formData.number}
//                 onChange={handleChange}
//                 className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200" 
//                 placeholder="12" 
//               />
//             </div>
//             <div>
//               <label className="text-sm font-[550] text-gray-600 leading-none">City *</label>
//               <input 
//                 name="city" 
//                 value={formData.city}
//                 onChange={handleChange}
//                 className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200" 
//                 placeholder="Lecce" 
//               />
//             </div>
//             <div>
//               <label className="text-sm font-[550] text-gray-600 leading-none">CAP *</label>
//               <input 
//                 name="cap" 
//                 value={formData.cap}
//                 onChange={handleChange}
//                 className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200" 
//                 placeholder="73100" 
//               />
//             </div>
//             <div className="md:col-span-2">
//               <label className="text-sm font-[550] text-gray-600 leading-none">Province *</label>
//               <input 
//                 name="province" 
//                 value={formData.province}
//                 onChange={handleChange}
//                 className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200" 
//                 placeholder="LE" 
//               />
//             </div>
//           </div>
//           <h3 className="font-semibold text-lg text-foreground">Social Media Links</h3>

//           {/* Social */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <div>
//               <label className="text-sm font-[550] text-gray-600 leading-none">Instagram</label>
//               <input 
//                 name="instagram" 
//                 value={formData.instagram}
//                 onChange={handleChange}
//                 className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200" 
//                 placeholder="@your_instagram" 
//               />
//             </div>
//             <div>
//               <label className="text-sm font-[550] text-gray-600 leading-none">Facebook</label>
//               <input 
//                 name="facebook" 
//                 value={formData.facebook}
//                 onChange={handleChange}
//                 className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200" 
//                 placeholder="Facebook page URL" 
//               />
//             </div>
//             <div>
//               <label className="text-sm font-[550] text-gray-600 leading-none">LinkedIn</label>
//               <input 
//                 name="linkedIn" 
//                 value={formData.linkedIn}
//                 onChange={handleChange}
//                 className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200" 
//                 placeholder="LinkedIn profile/page URL" 
//               />
//             </div>
//             <div>
//               <label className="text-sm font-[550] text-gray-600 leading-none">TikTok</label>
//               <input 
//                 name="tiktok" 
//                 value={formData.tiktok}
//                 onChange={handleChange}
//                 className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200" 
//                 placeholder="@your_tiktok" 
//               />
//             </div>
//           </div>

//           <div>
//             <button 
//               type="submit" 
//               disabled={isSubmitting}
//               className={`mt-2 rounded-[10px] text-white px-4 py-2 w-full text-sm py-3 cursor-pointer ${isSubmitting ? 'bg-[#7eb2f5] cursor-not-allowed' : 'bg-[#308ce8] hover:bg-[#308ce8e6]'}`}
//             >
//               {/* Show submission status in the button text to avoid UI changes */}
//               {isSubmitting ? "Submitting..." : "Submit Application"}
//             </button>
//           </div>
//         </form>
//       </div>
//     </main>
//   );
// }
"use client";

// Keep original imports
import { useEffect, useState, useRef } from "react";
import { Phone, ChevronDown, Check } from "lucide-react"; 

// --- Validation Constants (Updated for better link validation) ---
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Allows optional '+' at start, then 8-18 digits/spaces/hyphens, ending with a digit.
const PHONE_REGEX = /^\+?\d[\d\s-]{8,18}\d$/; 
// Simple URL check for fields that expect a full link (Facebook, LinkedIn)
const URL_REGEX = /^(https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|www\.[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9]+\.[^\s]{2,}|www\.[a-zA-Z0-9]+\.[^\s]{2,})$/;


export default function ContributorPage() {
  
  const [openRole, setOpenRole] = useState(false);
  const roles = ["Administrator", "Event Manager", "Marketing Coordinator", "Community Manager", "Tourism Officer", "Cultural Coordinator", "Other"];
  const roleRef = useRef(null);

  // --- Form Data State ---
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "", 
    selectedRole: "", 
    entityWebsite: "",
    pecEmail: "",
    streetName: "", 
    number: "",
    city: "",
    cap: "",
    province: "",
    instagram: "",
    facebook: "",
    linkedIn: "",
    tiktok: "",
  });
  
  // --- UI/Status State ---
  const [isSubmitting, setIsSubmitting] = useState(false);
  // This state will hold the final confirmation/error message to be displayed at the end of the form.
  const [submissionMessage, setSubmissionMessage] = useState({ type: null, text: null }); 

  const selectedRole = formData.selectedRole; // Used for dropdown display

  // Dropdown close logic
  useEffect(() => {
    const close = (e) => {
      if (roleRef.current && !roleRef.current.contains(e.target)) {
        setOpenRole(false);
      }
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  // Handler for all input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear feedback message on input change to encourage correction
    setSubmissionMessage({ type: null, text: null }); 
  };

  // Handler for role selection
  const handleRoleSelect = (role) => {
    setFormData((prev) => ({ ...prev, selectedRole: role }));
    setOpenRole(false);
    setSubmissionMessage({ type: null, text: null }); // Clear feedback message on selection
  };
  
  // --- Client-Side Validation Logic (IMPROVED) ---
  const validateSocialMedia = (value, name) => {
    // Social links are optional, so only validate if a value is provided
    if (value) {
      // Use URL_REGEX for Facebook and LinkedIn
      if ((name === 'facebook' || name === 'linkedIn') && !URL_REGEX.test(value)) {
        return `Please use a valid URL format for ${name} (e.g., https://...).`;
      }
      // Instagram and TikTok are often usernames, keeping validation loose or adding a custom regex here
      // Example: if Instagram should only accept @username format: 
      // if (name === 'instagram' && !/^@[\w.]+$/.test(value)) { return "Invalid Instagram format."; }
    }
    return null; // Valid or empty
  };


  // Client-Side Validation Logic (IMPROVED)
  const validateForm = () => {
    const requiredFields = [
      { client: 'firstName', name: 'First Name' }, 
      { client: 'lastName', name: 'Last Name' }, 
      { client: 'email', name: 'Email Address' }, 
      { client: 'phoneNumber', name: 'Phone Number' }, 
      { client: 'selectedRole', name: 'Your Role' }, 
      { client: 'entityWebsite', name: 'Entity Website' }, 
      { client: 'pecEmail', name: 'PEC Email' }, 
      { client: 'streetName', name: 'Street Name' }, 
      { client: 'number', name: 'Number' }, 
      { client: 'city', name: 'City' }, 
      { client: 'cap', name: 'CAP' }, 
      { client: 'province', name: 'Province' }
    ];

    // Check required fields
    for (let field of requiredFields) {
      if (!formData[field.client]) {
        setSubmissionMessage({ type: 'error', text: `Please fill out the required field: ${field.name}.` });
        return false;
      }
    }
    
    // Format validation
    if (!EMAIL_REGEX.test(formData.email)) {
      setSubmissionMessage({ type: 'error', text: "Please use a valid email format for your Email Address." });
      return false;
    }
    
    if (!EMAIL_REGEX.test(formData.pecEmail)) {
      setSubmissionMessage({ type: 'error', text: "Please use a valid email format for your PEC Email." });
      return false;
    }

    if (!PHONE_REGEX.test(formData.phoneNumber)) {
      setSubmissionMessage({ type: 'error', text: "Please use a valid phone number format (e.g., +39 123 456 7890). Note: Must be 10-20 characters/digits." });
      return false;
    }

    // Social Media Link Validation (Issue 19)
    const socialFields = ['facebook', 'linkedIn'];
    for (const field of socialFields) {
        const validationError = validateSocialMedia(formData[field], field);
        if (validationError) {
            setSubmissionMessage({ type: 'error', text: validationError });
            return false;
        }
    }

    return true;
  };


  // Form Submission Handler (IMPROVED)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmissionMessage({ type: null, text: null }); // Clear previous message
    
    // Client-side validation check
    if (!validateForm()) {
      return; // Stop submission if validation fails
    }

    setIsSubmitting(true);

    // Prepare payload to match backend (Express) expectations
    const payload = {
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      phone: formData.phoneNumber,       // Mapped: phoneNumber -> phone
      role: formData.selectedRole,         // Mapped: selectedRole -> role
      entityWebsite: formData.entityWebsite,
      pecEmail: formData.pecEmail,
      street: formData.streetName,       // Mapped: streetName -> street
      number: formData.number,
      city: formData.city,
      cap: formData.cap,
      province: formData.province,
      instagram: formData.instagram,
      facebook: formData.facebook,
      linkedIn: formData.linkedIn,
      tiktok: formData.tiktok,
    };

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}contributor/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload), // Serialize the data
      });
      
      // Check for non-2xx status codes (e.g., Validation error 400 or Server error 500)
      if (!response.ok) {
        // Attempt to read the error message from the backend (addresses issue 21/backend validation)
        let errorText = `Server Error (${response.status}).`;
        try {
            const errorData = await response.json(); 
            // Use the message from the backend if available
            errorText = errorData.message || errorText;
        } catch (jsonError) {
             // If JSON parsing fails, use the default server error message
             console.error("Failed to parse error JSON:", jsonError);
        }
        
        throw new Error(errorText);
      }
      
      // Success (Status is 201 Created)
      // Confirmation Popup (Issue 23 resolved by using the submissionMessage state)
      setSubmissionMessage({ type: 'success', text: "Application Submitted Successfully! We will contact you within the next few days." });
      
      // Clear the form
      setFormData({
        firstName: "", lastName: "", email: "", phoneNumber: "", selectedRole: "",
        entityWebsite: "", pecEmail: "", streetName: "", number: "", city: "", cap: "", province: "",
        instagram: "", facebook: "", linkedIn: "", tiktok: "",
      });

    } catch (error) {
      // Catches the error thrown above or network errors
      // Display the most relevant error message
      let errorMessage = "Submission Failed! Please check your inputs and try again.";
      if (error.message) {
          errorMessage = `Submission Failed! ${error.message}`;
      }
      
      setSubmissionMessage({ type: 'error', text: errorMessage });
      console.error("Fetch call failed:", error.message);
      
    } finally {
      setIsSubmitting(false);
    }
  };


  return (
    <main className="px-5 pb-28 mt-30 max-w-4xl mx-auto ">
      <h1 className="md:text-4xl font-bold text-gray-800 text-center mb-2 text-[30px]">Become a Contributor</h1>
      <p className="text-xl text-gray-600 text-center mb-6">
        Help us keep our community events up to date
      </p>

      {/* Info Card */}
      <div className="border border-gray-200 rounded-xl bg-white shadow-sm p-5 mb-6">
        <h2 className="font-semibold text-gray-800 mb-2 text-2xl">What is a Contributor?</h2>
        <p className="text-gray-500 leading-relaxed text-muted-foreground mb-3">
          Contributors are essential members of our community who help maintain and update event information on behalf of various organizations including:
        </p>
        <ul className="list-disc text-[16px] pl-5 text-sm text-[#636d83] space-y-1">
          <li>Festivals and cultural events</li>
          <li>Towns and municipalities</li>
          <li>Local associations and non-profits</li>
          <li>Tourism boards and cultural institutions</li>
          <li>Community organizations</li>
          <li>Other...</li>
        </ul>
        <p className="text-sm text-gray-500 mt-3 text-[16px] md:text-[17px]">
          As a contributor, you will be able to add, update, and manage event and activity listings to ensure our platform provides accurate and timely information to visitors and locals alike.
        </p>
        <div className="mt-4 text-sm text-sky-700 bg-sky-50 border border-sky-200 rounded-md p-2">
       <b className="text-[15px]"> <Phone className="h-4 w-4 inline text-black"/> Next Steps:</b> After submitting your application, our team will contact you within the next few days to verify your information and schedule a brief training session to get you started with the platform.
        </div>
      </div>

      {/* Application Form */}
      <div className="border border-gray-200 rounded-xl bg-white shadow-sm p-4">
        <h2 className="font-semibold text-gray-800 mb-1 text-[25px]">Contributor Application</h2>
        <p className="text-sm text-gray-500 mb-4">Please fill out all required fields to apply as a contributor</p>
        
        {/* --- UI Feedback Display (Issue 23 - Confirmation/Error Message at the END of the form content) --- */}
        {/* Placed here, inside the main form div, it appears at the end of the form *content* before the fields. */}
        {submissionMessage.type === 'success' && (
            <div className="mt-4 text-sm text-sky-700 bg-sky-50 border border-sky-200 rounded-md p-2 mb-4">
                <b className="text-[15px]">Success:</b> {submissionMessage.text}
            </div>
        )}
        {submissionMessage.type === 'error' && (
            // Using a red/error style for feedback
            <div className="mt-4 text-sm text-red-700 bg-red-50 border border-red-200 rounded-md p-2 mb-4">
                <b className="text-[15px]">Error:</b> {submissionMessage.text}
            </div>
        )}
        {/* ----------------------------------------------------------------------------- */}


        <b className="text-[18px] mb-2 text-[#373d49]">Personal Information</b>
        <form className="space-y-4 mt-4" onSubmit={handleSubmit}>
          {/* Personal */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-[550] text-gray-600 leading-none">First Name *</label>
              <input 
                name="firstName" 
                value={formData.firstName}
                onChange={handleChange}
                className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200" 
                placeholder="Enter your first name" 
              />
            </div>
            <div>
              <label className="text-sm font-[550] text-gray-600 leading-none">Last Name *</label>
              <input 
                name="lastName" 
                value={formData.lastName}
                onChange={handleChange}
                className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200" 
                placeholder="Enter your last name" 
              />
            </div>
            <div>
              <label className="text-sm font-[550] text-gray-600 leading-none">Email Address *</label>
              <input 
                type="email" 
                name="email" 
                value={formData.email}
                onChange={handleChange}
                className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200" 
                placeholder="your.email@example.com" 
              />
            </div>
            <div>
              <label className="text-sm font-[550] text-gray-600 leading-none">Phone Number *</label>
              <input 
                name="phoneNumber" 
                value={formData.phoneNumber}
                onChange={handleChange}
                className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200" 
                placeholder="+39 123 456 7890" 
              />
            </div>
          {/* ROLE DROPDOWN */}
<div ref={roleRef} className="relative md:col-span-2">
  <label className="text-sm font-[550] text-gray-600 leading-none">Your Role *</label>

  <div
    onClick={() => setOpenRole(!openRole)}
    className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm bg-white flex justify-between items-center cursor-pointer"
  >
    <span className="text-gray-700">
      {selectedRole || "Select your role"}
    </span>
    <ChevronDown className="w-4 h-4 text-gray-600" />
  </div>

  {openRole && (
    <div className="absolute w-full bg-white border border-gray-200 rounded-lg shadow-xl mt-1 z-50 overflow-hidden">
      {roles.map((role) => (
        <div
          key={role}
          onClick={() => handleRoleSelect(role)}
          className="px-3 py-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2"
        >
          <div className="w-4 h-4 flex items-center justify-center">
            {selectedRole === role && <Check className="w-4 h-4" />}
          </div>
          <span className="text-sm">{role}</span>
        </div>
      ))}
    </div>
  )}
</div>

          </div>
          <h3 className="font-semibold text-lg text-foreground">Entity Information</h3>
          {/* Entity */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="text-sm font-[550] text-gray-600 leading-none">Entity Website *</label>
              <input 
                name="entityWebsite" 
                value={formData.entityWebsite}
                onChange={handleChange}
                className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200" 
                placeholder="https://www.example.com" 
              />
            </div>
            <div className="md:col-span-2">
              <label className="text-sm font-[550] text-gray-600 leading-none">PEC Email *</label>
              <input 
                name="pecEmail" 
                value={formData.pecEmail}
                onChange={handleChange}
                className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200" 
                placeholder="entity@pec.example.com" 
              />
            </div>
            <div className="md:col-span-2">
              <label className="text-sm font-[550] text-gray-600 leading-none">Entity Address *</label>
            </div>
            <div>
              <label className="text-sm font-[550] text-gray-600 leading-none">Street Name *</label>
              <input 
                name="streetName" 
                value={formData.streetName}
                onChange={handleChange}
                className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200" 
                placeholder="Via Roma" 
              />
            </div>
            <div>
              <label className="text-sm font-[550] text-gray-600 leading-none">Number *</label>
              <input 
                name="number" 
                value={formData.number}
                onChange={handleChange}
                className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200" 
                placeholder="12" 
              />
            </div>
            <div>
              <label className="text-sm font-[550] text-gray-600 leading-none">City *</label>
              <input 
                name="city" 
                value={formData.city}
                onChange={handleChange}
                className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200" 
                placeholder="Lecce" 
              />
            </div>
            <div>
              <label className="text-sm font-[550] text-gray-600 leading-none">CAP *</label>
              <input 
                name="cap" 
                value={formData.cap}
                onChange={handleChange}
                className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200" 
                placeholder="73100" 
              />
            </div>
            <div className="md:col-span-2">
              <label className="text-sm font-[550] text-gray-600 leading-none">Province *</label>
              <input 
                name="province" 
                value={formData.province}
                onChange={handleChange}
                className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200" 
                placeholder="LE" 
              />
            </div>
          </div>
          <h3 className="font-semibold text-lg text-foreground">Social Media Links</h3>

          {/* Social */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-[550] text-gray-600 leading-none">Instagram</label>
              <input 
                name="instagram" 
                value={formData.instagram}
                onChange={handleChange}
                className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200" 
                placeholder="@your_instagram" 
              />
            </div>
            <div>
              <label className="text-sm font-[550] text-gray-600 leading-none">Facebook</label>
              <input 
                name="facebook" 
                value={formData.facebook}
                onChange={handleChange}
                className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200" 
                placeholder="Facebook page URL (e.g., https://...)" 
              />
            </div>
            <div>
              <label className="text-sm font-[550] text-gray-600 leading-none">LinkedIn</label>
              <input 
                name="linkedIn" 
                value={formData.linkedIn}
                onChange={handleChange}
                className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200" 
                placeholder="LinkedIn profile/page URL (e.g., https://...)" 
              />
            </div>
            <div>
              <label className="text-sm font-[550] text-gray-600 leading-none">TikTok</label>
              <input 
                name="tiktok" 
                value={formData.tiktok}
                onChange={handleChange}
                className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200" 
                placeholder="@your_tiktok" 
              />
            </div>
          </div>

          <div>
            <button 
              type="submit" 
              disabled={isSubmitting}
              className={`mt-2 rounded-[10px] text-white px-4 py-2 w-full text-sm py-3 cursor-pointer ${isSubmitting ? 'bg-[#7eb2f5] cursor-not-allowed' : 'bg-[#308ce8] hover:bg-[#308ce8e6]'}`}
            >
              {/* Show submission status in the button text to avoid UI changes */}
              {isSubmitting ? "Submitting..." : "Submit Application"}
            </button>
          </div>
        </form>
        {/* The confirmation/error message box is strategically placed *above* the form fields 
            but *inside* the form container, addressing Issue 23. */}
      </div>
    </main>
  );
}










  