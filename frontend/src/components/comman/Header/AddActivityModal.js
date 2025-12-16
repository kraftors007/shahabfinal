// "use client";

// import { useEffect, useState,useRef } from "react";
// import Link from "next/link";
// import Image from "next/image";
// import { createPortal } from "react-dom";
// import { X, Upload, MapPin,ChevronDown,Check } from "lucide-react";

// export default function AddActivityModal({ open, onClose }) {
//   // if (!open) return null;

//   // category dropdown states start here
//    // ----------------------------
//   // FORM STATES
//   // ----------------------------
//   const [title, setTitle] = useState("");
//   const [description, setDescription] = useState("");

//   const [address, setAddress] = useState("");
//   const [city, setCity] = useState("");
//   const [region, setRegion] = useState("");

//   const [price, setPrice] = useState("");
//   const [images, setImages] = useState([]);

//   const [suitableFor, setSuitableFor] = useState("");

//   const [phone, setPhone] = useState("");
//   const [website, setWebsite] = useState("");
//   const [googleMap, setGoogleMap] = useState("");
//   const [instagram, setInstagram] = useState("");
//   const [tiktok, setTiktok] = useState("");
//   const [facebook, setFacebook] = useState("");

//   const [orgEmail, setOrgEmail] = useState("");
//   const [orgPhone, setOrgPhone] = useState("");

//   // ----------------------------
//   // INLINE ERROR STATES
//   // ----------------------------
//   const [phoneError, setPhoneError] = useState("");
//   const [emailError, setEmailError] = useState("");

//   // ----------------------------
//   const [openCategory, setOpenCategory] = useState(false);
//   const [openSubcategory, setOpenSubcategory] = useState(false);

//   const [selectedCategory, setSelectedCategory] = useState("");
//   const [selectedSubcategory, setSelectedSubcategory] = useState("");

//   const categoryRef = useRef(null);
//   const subcategoryRef = useRef(null);

//   const categories = [
//     "Places & Attractions",
//     "Events & Entertainment",
//     "Experiences & Activities",
//   ];

//   const subcategories = {
//     "Places & Attractions": ["Beach", "Castle", "Museum", "Natural Reserve","Zoo","Aquarium","Cave","Sea Cave","Marine Cave","Tower","Harbor","Port"],
//     "Events & Entertainment": ["Festival", "Sagra", "Celebration", "Concert","Musical","Ice Skating"],
//     "Experiences & Activities": ["Wine Tasting", "Olive Oil Tasting", "Private Chef", "Cooking Class","Cheese Tasting","Pizza Experience","BBQ Experience","Fresh Pasta Experience","Balloon Ride","Panoramic Flight"],
//   };

//   // Close dropdown on outside click
//   useEffect(() => {
//     const handler = (e) => {
//       if (categoryRef.current && !categoryRef.current.contains(e.target)) {
//         setOpenCategory(false);
//       }
//       if (subcategoryRef.current && !subcategoryRef.current.contains(e.target)) {
//         setOpenSubcategory(false);
//       }
//     };
//     document.addEventListener("mousedown", handler);
//     return () => document.removeEventListener("mousedown", handler);
//   }, []);

//   // category dropdown states end here

//   // currency dropdown states start here

//    const [openCurrency, setOpenCurrency] = useState(false);
//   const [selectedCurrency, setSelectedCurrency] = useState("");

//   const currencyRef = useRef(null);
//   const currencies = ["EUR", "USD", "CHF"];

//   // Close dropdown when clicking outside
//   useEffect(() => {
//     function handleClickOutside(e) {
//       if (currencyRef.current && !currencyRef.current.contains(e.target)) {
//         setOpenCurrency(false);
//       }
//     }
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);
//   // currency dropdown states end here

//   const [show, setShow] = useState(false);
//   useEffect(() => {
//     const id = requestAnimationFrame(() => setShow(true));
//     return () => cancelAnimationFrame(id);
//   }, []);

//   // ----------------------------
//     // SUCCESS POPUP
//     // ----------------------------
//     const [successPopup, setSuccessPopup] = useState(false);

//     // ----------------------------
//     // IMAGE UPLOAD
//     // ----------------------------
//     const handleImageUpload = (e) => {
//       const files = Array.from(e.target.files);
//       if (files.length + images.length > 3) {
//         alert("Maximum 3 images allowed.");
//         return;
//       }
//       setImages([...images, ...files]);
//     };

//     // ----------------------------
//     // VALIDATION
//     // ----------------------------
//     const validateForm = () => {
//       let valid = true;

//       const phoneRegex = /^\+?\d{7,15}$/;
//       const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//       // clear errors
//       setPhoneError("");
//       setEmailError("");

//       if (phone && !phoneRegex.test(phone)) {
//         setPhoneError("Please enter a valid phone number");
//         valid = false;
//       }

//       if (orgEmail && !emailRegex.test(orgEmail)) {
//         setEmailError("Please enter a valid email");
//         valid = false;
//       }

//       if (!title || !description) {
//         alert("Title and description are required");
//         valid = false;
//       }

//       return valid;
//     };

//     // ----------------------------
//     // SUBMIT HANDLER
//     // ----------------------------
//     const handleSubmit = async () => {
//       if (!validateForm()) return;

//       try {
//         const formData = new FormData();

//         formData.append("title", title);
//         formData.append("description", description);
//         formData.append("category", selectedCategory);
//         formData.append("subcategory", selectedSubcategory);

//         formData.append("address", address);
//         formData.append("city", city);
//         formData.append("region", region);

//         formData.append("price", price);
//         formData.append("currency", selectedCurrency);

//         formData.append("suitableFor", suitableFor);

//         formData.append("phone", phone);
//         formData.append("website", website);
//         formData.append("googleMap", googleMap);
//         formData.append("instagram", instagram);
//         formData.append("tiktok", tiktok);
//         formData.append("facebook", facebook);

//         formData.append("orgEmail", orgEmail);
//         formData.append("orgPhone", orgPhone);

//         images.forEach((img) => formData.append("images", img));

//         const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}activity/create`, {
//           method: "POST",
//           body: formData,
//         });

//         const data = await res.json();
//         console.log(data);

//         setSuccessPopup(true);

//         setTimeout(() => {
//           setSuccessPopup(false);
//           onClose();
//         }, 1500);
//       } catch (err) {
//         console.error(err);
//         alert("Failed to submit activity");
//       }
//     };

//   const inputBase =
//     "w-full rounded-[10px] border border-gray-200 px-3 py-2 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-300 transition-all duration-150";
//   const selectBase =
//     "w-full rounded-[10px] border border-gray-200 px-2 py-2 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-300 transition-all duration-150";

//   const content = (
//     <div className="fixed inset-0 z-[2000] flex items-start justify-center pt-5">
//       {/* Backdrop */}
//       <div
//         className={`absolute inset-0 bg-black/40 transition-opacity duration-200 ${show ? "opacity-100" : "opacity-0"
//           }`}
//         onClick={onClose}
//       />

//       {/* Modal Panel */}
//       <div
//         className={`relative z-[2001] md:mt-5 w-full max-w-2xl bg-white rounded-xl shadow-xl border border-gray-200 transform transition-all duration-200 ${show
//             ? "opacity-100 translate-y-0 scale-100"
//             : "opacity-0 translate-y-2 scale-95"
//           } max-h-[88vh] flex flex-col overflow-hidden`}
//       >
//         {/* Body with scroll */}
//         <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
//           {/* Heading inside scroll */}
//           <div className="flex items-center justify-between mt-1 mb-4">
//             <h3 className="text-2xl font-semibold text-gray-700">
//               Propose New Activity
//             </h3>
//             <button
//               onClick={onClose}
//               className="p-1 rounded hover:bg-gray-100 text-gray-700 cursor-pointer"
//             >
//               <X size={18} />
//             </button>
//           </div>

//           {/* Info banner */}
//           <div className="rounded-md px-4 py-4 border-blue-100 bg-blue-50 text-sm text-gray-700">
//             This form is for proposing a single activity or event. If you need
//             to manage multiple events regularly, consider becoming a{" "}
//             <Link href="/" className="text-blue-500 hover:underline">
//               contributor
//             </Link>{" "}
//             instead.
//           </div>

//           {/* Basic Information */}
//           <section>
//             <div className="text-lg font-bold text-gray-900 mb-3">
//               Basic Information
//             </div>

//             <label className="block text-sm text-gray-800 mb-1 font-medium">
//               Title <span className="text-black">*</span>
//             </label>
//             <input className={inputBase} placeholder="Enter activity title" value={title}
//               onChange={(e) => setTitle(e.target.value)} />

//             <label className="block text-sm text-gray-800 mt-3 mb-1 font-medium">
//               Description <span className="text-black">*</span>
//             </label>
//             <textarea
//               className={`${inputBase} resize-none`}
//               rows={4}
//               placeholder="Describe your activity in detail."
//                value={description}
//               onChange={(e) => setDescription(e.target.value)}
//             />
//           </section>

//           {/* Location */}
//           <section>
//             <div className="flex items-center gap-2 mb-2">
//               <MapPin className="text-gray-700 w-4 h-4" />
//               <span className="text-lg font-semibold text-gray-800">
//                 Location
//               </span>
//             </div>

//             <label className="block text-sm text-gray-800 mb-1 font-medium">
//               Address <span className="text-black">*</span>
//             </label>
//             <input
//              className={inputBase}
//              placeholder="Street address" 
//               value={address}
//               onChange={(e) => setAddress(e.target.value)}
//               />

//             <div className="mt-3 grid grid-cols-2 gap-3">
//               <div>
//                 <label className="block text-sm text-gray-800 mb-1 font-medium">
//                   City
//                 </label>
//                 <input 
//                 className={inputBase}
//                  placeholder="City"
//                  value={city}
//                   onChange={(e) => setCity(e.target.value)}
//                    />
//               </div>
//               <div>
//                 <label className="block text-sm text-gray-800 mb-1 font-medium">
//                   Region/Province
//                 </label>
//                 <input 
//                 className={inputBase} 
//                 placeholder="Region/Province"
//                 value={region}
//                   onChange={(e) => setRegion(e.target.value)}
//                    />
//               </div>
//             </div>
//           </section>

//          <section className="relative">
//   <div className="text-lg font-semibold text-gray-800 mb-2">
//     Category & Type
//   </div>

//   <div className="grid grid-cols-2 gap-4">
//     {/* CATEGORY */}
//     <div ref={categoryRef} className="relative">
//       <label className="block text-sm text-gray-800 mb-1 font-medium">
//         Category <span className="text-black">*</span>
//       </label>

//       {/* Dropdown input */}
//       <div
//         onClick={() => setOpenCategory(!openCategory)}
//         className="border border-gray-300 rounded-lg px-3 py-2 flex justify-between items-center cursor-pointer bg-white"
//       >
//         <span className="text-gray-700 text-sm">
//           {selectedCategory || "Select category"}
//         </span>
//         <ChevronDown className="w-4 h-4 text-gray-600" />
//       </div>

//       {/* CATEGORY DROPDOWN */}
//       {openCategory && (
//         <div className="absolute w-full bg-white border border-gray-300 rounded-lg shadow-xl mt-1 z-50 overflow-hidden">
//           {categories.map((item) => (
//             <div
//               key={item}
//               onClick={() => {
//                 setSelectedCategory(item);
//                 setSelectedSubcategory("");
//                 setOpenCategory(false);
//               }}
//               className="px-3 py-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2"
//             >
//               {/* Fixed width check icon holder */}
//               <div className="w-5 flex justify-center">
//                 {selectedCategory === item && <Check className="w-4 h-4" />}
//               </div>

//               <span className={`text-sm ${selectedCategory === item ? "font-medium" : ""}`}>
//                 {item}
//               </span>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>

//     {/* SUBCATEGORY */}
//     <div ref={subcategoryRef} className="relative">
//       <label className="block text-sm text-gray-800 mb-1 font-medium">
//         Subcategory
//       </label>

//       <div
//         onClick={() => selectedCategory && setOpenSubcategory(!openSubcategory)}
//         className={`border border-gray-300 rounded-lg px-3 py-2 flex justify-between items-center bg-white cursor-pointer ${
//           !selectedCategory && "opacity-60 cursor-not-allowed"
//         }`}
//       >
//         <span className="text-gray-700 text-sm">
//           {selectedSubcategory || "Select subcategory"}
//         </span>
//         <ChevronDown className="w-4 h-4 text-gray-600" />
//       </div>

//       {openSubcategory && selectedCategory && (
//         <div className="absolute w-full bg-white border border-gray-300 rounded-lg shadow-xl mt-1 z-50 overflow-hidden  max-h-48 overflow-y-auto thin-scrollbar">
//           {subcategories[selectedCategory].map((sub) => (
//             <div
//               key={sub}
//               onClick={() => {
//                 setSelectedSubcategory(sub);
//                 setOpenSubcategory(false);
//               }}
//               className="px-3 py-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2"
//             >
//               <div className="w-5 flex justify-center">
//                 {selectedSubcategory === sub && <Check className="w-4 h-4" />}
//               </div>

//               <span className={`text-sm ${selectedSubcategory === sub ? "font-medium" : ""}`}>
//                 {sub}
//               </span>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   </div>
// </section>

// <section className="relative">
//   <div className="text-lg font-semibold text-gray-800 mb-2">
//     Pricing
//   </div>

//   <div className="grid grid-cols-2 gap-4">
//     {/* PRICE */}
//     <div>
//       <label className="block text-sm text-gray-800 mb-1 font-medium">
//         Price
//       </label>
//       <input 
//       className={inputBase}
//        type="number" 
//       placeholder="0.00"
//        value={price}
//                   onChange={(e) => setPrice(e.target.value)}
//                    />
//     </div>

//     {/* CURRENCY DROPDOWN */}
//     <div ref={currencyRef} className="relative">
//       <label className="block text-sm text-gray-800 mb-1 font-medium">
//         Currency
//       </label>

//       <div
//         onClick={() => setOpenCurrency(!openCurrency)}
//         className="border border-gray-300 rounded-lg px-3 py-2 flex justify-between items-center cursor-pointer bg-white"
//       >
//         <span className="text-gray-700 text-sm">
//           {selectedCurrency || "Select currency"}
//         </span>
//         <ChevronDown className="w-4 h-4 text-gray-600" />
//       </div>

//       {openCurrency && (
//         <div className="absolute w-full bg-white border border-gray-300 rounded-lg shadow-xl mt-1 z-50 overflow-hidden">
//           {currencies.map((cur) => (
//             <div
//               key={cur}
//               onClick={() => {
//                 setSelectedCurrency(cur);
//                 setOpenCurrency(false);
//               }}
//               className="px-3 py-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2"
//             >
//               {/* Check placeholder so text alignment never moves */}
//               <div className="w-4 flex items-center justify-center">
//                 {selectedCurrency === cur && <Check className="w-4 h-4" />}
//               </div>

//               <span className="text-sm">{cur}</span>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   </div>
// </section>


//         {/* Image Upload */}
// <section>
//   <div className="text-lg font-semibold text-gray-800 mb-2">
//     Image (Up to 3)
//   </div>
//     <div className="grid grid-cols-3 gap-3">
//               {images.map((img, i) => (
//                 <div
//                   key={i}
//                   className="h-28 w-full border rounded-[10px] overflow-hidden"
//                 >
//                   <Image
//                     src={URL.createObjectURL(img)}
//                     alt=""
//                     width={200}
//                     height={200}
//                     className="w-full h-full object-cover"
//                   />
//                 </div>
//               ))}

//               {images.length < 3 && (
//                 <label className="h-28 w-full border border-dashed border-2 border-gray-300 rounded-[10px] flex flex-col items-center justify-center text-sm text-gray-500 cursor-pointer hover:bg-gray-50 transition">
//                   <Upload className="h-6 w-6 mb-1" />
//                   <input
//                     type="file"
//                     className="hidden"
//                     accept="image/*"
//                     multiple
//                     onChange={handleImageUpload}
//                   />
//                   <span>Upload Image</span>
//                 </label>
//               )}
//             </div>
// </section>
//           {/* Suitable For */}
//           <section>
//             <div className="text-lg font-semibold text-gray-800 mb-2">
//               Suitable For
//             </div>
//             <div className="grid grid-cols-2 gap-3 text-sm text-gray-800">
//               {["Family with Kids", "Couple", "Single", "Group"].map((opt) => (
//                 <label key={opt} className="inline-flex items-center gap-2">
//                   <input 
//                   type="radio"
//                    name="suitable" 
//                     value={opt}
//                     checked={suitableFor === opt}
//                     onChange={(e) => setSuitableFor(e.target.value)}
//                     />
//                   {opt}
//                 </label>
//               ))}
//             </div>
//           </section>

//           {/* Contact Information */}
//           <section>
//             <div className="text-lg font-semibold text-gray-800 mb-2">
//               Contact Information
//             </div>
//             <div className="grid grid-cols-2 gap-3">
//               <div>
//                 <label className="block text-sm text-gray-800 mb-1 font-medium">
//                   Phone Number
//                 </label>
//                 <input 
//                 className={inputBase} 
//                 placeholder="+39 123 456 7890" 
//                  value={phone}
//                   onChange={(e) => {
//                     setPhone(e.target.value);
//                     setPhoneError("");
//                   }}
//                 />
//                 {phoneError && (
//                   <p className="text-red-500 text-xs mt-1">{phoneError}</p>
//                 )}
//               </div>
//               <div>
//                 <label className="block text-sm text-gray-800 mb-1 font-medium">
//                   Link web
//                 </label>
//                 <input
//                   className={inputBase}
//                   placeholder="https://www.example.com"
//                    value={website}
//                   onChange={(e) => setWebsite(e.target.value)}
//                 />
//               </div>
//             </div>
//             <div className="mt-3">
//               <label className="block text-sm text-gray-800 mb-1 font-medium">
//                 Link Google Map
//               </label>
//               <input
//                 className={inputBase}
//                 placeholder="https://maps.google.com/..."
//                 value={googleMap}
//                 onChange={(e) => setGoogleMap(e.target.value)}
//               />
//             </div>

//             {/* Social Links */}
//             <div className="grid grid-cols-3 gap-3 mb-4 mt-3">
//               <div>
//                 <label className="block text-sm text-gray-800 mb-1 font-medium">
//                   Instagram
//                 </label>
//                 <input
//                   className={inputBase}
//                   placeholder="https://instagram.com/..."
//                    value={instagram}
//                   onChange={(e) => setInstagram(e.target.value)}
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm text-gray-800 mb-1 font-medium">
//                   TikTok
//                 </label>
//                 <input
//                   className={inputBase}
//                   placeholder="https://tiktok.com/..."
//                    value={tiktok}
//                   onChange={(e) => setTiktok(e.target.value)}
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm text-gray-800 mb-1 font-medium">
//                   Facebook
//                 </label>
//                 <input
//                   className={inputBase}
//                   placeholder="https://facebook.com/..."
//                    value={facebook}
//                   onChange={(e) => setFacebook(e.target.value)}
//                 />
//               </div>
//             </div>

//           </section>

//           <section>
//             {/* Organizator */}
//             <div className="text-lg font-semibold text-gray-800 mb-2">
//               Organizator
//             </div>
//             <div className="grid grid-cols-2 gap-3">
//               <div>
//                 <label className="block text-sm text-gray-800 mb-1 font-medium">
//                   Email
//                 </label>
//                 <input
//                   className={inputBase}
//                   placeholder="your@email.com"
//                   value={orgEmail}
//                   onChange={(e) => {
//                     setOrgEmail(e.target.value);
//                     setEmailError("");
//                   }}
//                 />
//                   {emailError && (
//                   <p className="text-red-500 text-xs mt-1">{emailError}</p>
//                 )}
//               </div>
//               <div>
//                 <label className="block text-sm text-gray-800 mb-1 font-medium">
//                   Phone Number
//                 </label>
//                 <input
//                   className={inputBase}
//                   placeholder="+39 123 456 7890"
//                    value={phone}
//                   onChange={(e) => {
//                     setPhone(e.target.value);
//                     setPhoneError("");
//                   }}
//                 />
//                  {phoneError && (
//                   <p className="text-red-500 text-xs mt-1">{phoneError}</p>
//                 )}

//               </div>
//             </div>
//           </section>
//           <hr className="my-4 text-gray-200" />


//           {/* Actions */}
//           <div className="flex items-center justify-end gap-2 pt-2">
//             <button
//               onClick={onClose}
//               className="px-5 py-2 text-sm rounded-lg font-bold border border-gray-200 text-gray-900 hover:bg-gray-50"
//             >
//               Cancel
//             </button>
//             <button 
//             onClick={handleSubmit} 
//             className="px-5 py-2 text-sm rounded-lg font-bold bg-gradient-to-br from-yellow-500 to-pink-400 text-white shadow-sm hover:shadow-md transition">
//               Submit Proposal
//             </button>
//           </div>
//         </div>
//       </div>
//  {/* SUCCESS POPUP */}
//       {successPopup && (
//         <div className="fixed inset-0 z-[3000] flex items-center justify-center">
//           <div className="bg-white rounded-xl p-5 shadow-xl flex flex-col items-center justify-center gap-2 animate-fade-in-out">
//             <Check size={32} className="text-green-500" />
//             <h4 className="text-lg font-semibold text-gray-800">
//               Activity Submitted!
//             </h4>
//             <p className="text-gray-600 text-sm">
//               Your proposal was sent successfully.
//             </p>
//           </div>
//         </div>
//       )}
//           </div>
//   );

//   return typeof window !== "undefined"
//     ? createPortal(content, document.body)
//     : null;
// }
"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { createPortal } from "react-dom";
import { X, Upload, MapPin, ChevronDown, Check } from "lucide-react";
import { useActivity } from "@/context/ActivityContext";

export default function AddActivityModal({ open, onClose }) {
  const { refreshActivities } = useActivity();
  // ----------------------------
  // FORM STATES
  // ----------------------------
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [region, setRegion] = useState("");

  const [price, setPrice] = useState("");
  const [images, setImages] = useState([]);

  const [suitableFor, setSuitableFor] = useState("");

  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState("");
  const [googleMap, setGoogleMap] = useState("");
  const [instagram, setInstagram] = useState("");
  const [tiktok, setTiktok] = useState("");
  const [facebook, setFacebook] = useState("");

  // ISSUE 9 FIX: New separate state for Organizer Phone, as it was sharing 'phone' state.
  const [orgEmail, setOrgEmail] = useState("");
  const [orgPhone, setOrgPhone] = useState(""); // <-- Dedicated state for Organiser Phone

  // ----------------------------
  // INLINE ERROR STATES (Used for both validation and submission errors)
  // ----------------------------
  const [phoneError, setPhoneError] = useState("");
  const [emailError, setEmailError] = useState("");
  // ISSUE 7 & 9 FIX: New states for required field errors
  const [orgPhoneError, setOrgPhoneError] = useState("");
  const [orgEmailError, setOrgEmailError] = useState("");
  const [titleError, setTitleError] = useState("");
  const [descriptionError, setDescriptionError] = useState("");
  const [addressError, setAddressError] = useState("");
  const [categoryError, setCategoryError] = useState("");
  const [currencyError, setCurrencyError] = useState("");

  // ----------------------------
  // DROPDOWN STATES (Unchanged)
  // ----------------------------
  const [openCategory, setOpenCategory] = useState(false);
  const [openSubcategory, setOpenSubcategory] = useState(false);

  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedSubcategory, setSelectedSubcategory] = useState("");

  const categoryRef = useRef(null);
  const subcategoryRef = useRef(null);

  const categories = [
    "Places & Attractions",
    "Events & Entertainment",
    "Experiences & Activities",
  ];

  const subcategories = {
    "Places & Attractions": ["Beach", "Castle", "Museum", "Natural Reserve", "Zoo", "Aquarium", "Cave", "Sea Cave", "Marine Cave", "Tower", "Harbor", "Port"],
    "Events & Entertainment": ["Festival", "Sagra", "Celebration", "Concert", "Musical", "Ice Skating"],
    "Experiences & Activities": ["Wine Tasting", "Olive Oil Tasting", "Private Chef", "Cooking Class", "Cheese Tasting", "Pizza Experience", "BBQ Experience", "Fresh Pasta Experience", "Balloon Ride", "Panoramic Flight"],
  };

  const [openCurrency, setOpenCurrency] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState("");

  const currencyRef = useRef(null);
  const currencies = ["EUR", "USD", "CHF"];

  // Modal visibility states (Unchanged)
  const [show, setShow] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setShow(true));
    return () => cancelAnimationFrame(id);
  }, []);

  // ISSUE 8 FIX: Add a state for forced UI refresh
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successPopup, setSuccessPopup] = useState(false);

  // Close dropdown on outside click (Unchanged)
  useEffect(() => {
    const handler = (e) => {
      if (categoryRef.current && !categoryRef.current.contains(e.target)) {
        setOpenCategory(false);
      }
      if (subcategoryRef.current && !subcategoryRef.current.contains(e.target)) {
        setOpenSubcategory(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  useEffect(() => {
    function handleClickOutside(e) {
      if (currencyRef.current && !currencyRef.current.contains(e.target)) {
        setOpenCurrency(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // ----------------------------
  // IMAGE UPLOAD (Unchanged)
  // ----------------------------
  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    if (files.length + images.length > 3) {
      alert("Maximum 3 images allowed.");
      return;
    }
    setImages([...images, ...files]);
  };

  // ----------------------------
  // VALIDATION (ISSUE 7 & 9 FIX)
  // ----------------------------
  const validateForm = () => {
    let valid = true;

    const phoneRegex = /^\+?\d{7,15}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // 1. Clear all errors
    setPhoneError("");
    setEmailError("");
    setOrgPhoneError("");
    setOrgEmailError("");
    setTitleError("");
    setDescriptionError("");
    setAddressError("");
    setCategoryError("");
    setCurrencyError("");

    // 2. Validate format for optional fields
    // Contact Phone
    if (phone && !phoneRegex.test(phone)) {
      setPhoneError("Please enter a valid phone number (+digits)");
      valid = false;
    }
    // Organizer Phone
    if (orgPhone && !phoneRegex.test(orgPhone)) {
      setOrgPhoneError("Please enter a valid phone number (+digits)");
      valid = false;
    }
    // Organizer Email
    if (orgEmail && !emailRegex.test(orgEmail)) {
      setOrgEmailError("Please enter a valid email");
      valid = false;
    }

    // 3. Validate REQUIRED fields (ISSUE 7 & 9)
    if (!title) {
      setTitleError("Title is required.");
      valid = false;
    }
    if (!description) {
      setDescriptionError("Description is required.");
      valid = false;
    }
    if (!address) {
      setAddressError("Address is required.");
      valid = false;
    }
    if (!selectedCategory) {
      setCategoryError("Category is required.");
      valid = false;
    }
    if (!selectedCurrency) {
      setCurrencyError("Currency is required.");
      valid = false;
    }

    // Issue 9: Required Contact Info (Organizer)
    if (!orgEmail) {
      setOrgEmailError("Organizer Email is required.");
      valid = false;
    }
    if (!orgPhone) {
      setOrgPhoneError("Organizer Phone Number is required.");
      valid = false;
    }

    return valid;
  };

  // ----------------------------
  // SUBMIT HANDLER
  // ----------------------------
  const handleSubmit = async () => {
    if (isSubmitting) return; // Prevent double submission

    if (!validateForm()) {
      // ISSUE 7 FIX: Stop submission if validation fails
      // We no longer need the alert as inline errors will show.
      return;
    }

    setIsSubmitting(true);

    try {
      const formData = new FormData();

      formData.append("title", title);
      formData.append("description", description);
      formData.append("category", selectedCategory);
      formData.append("subcategory", selectedSubcategory);

      formData.append("address", address);
      formData.append("city", city);
      formData.append("region", region);

      formData.append("price", price);
      formData.append("currency", selectedCurrency);

      formData.append("suitableFor", suitableFor);

      formData.append("contactPhone", phone);
      formData.append("websiteLink", website);
      formData.append("googleMapLink", googleMap);
      formData.append("instagram", instagram);
      formData.append("tiktok", tiktok);
      formData.append("facebook", facebook);

      formData.append("organizerEmail", orgEmail);
      formData.append("organizerPhone", orgPhone); // Use dedicated orgPhone state

      images.forEach((img) => formData.append("images", img));

      const token = localStorage.getItem("token");
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}activity/create`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (!res.ok) {
        throw new Error("Server failed to process activity");
      }

      const data = await res.json();
      console.log(data);

      setSuccessPopup(true);
      setSuccessPopup(true);
      // const { refreshActivities } = useActivity(); // REMOVED: Invalid hook call
      refreshActivities(); // Trigger refresh using the function from component scope

      // ISSUE 8 FIX: If parent component uses a global state management (like Redux, Zustand) or a custom hook that expects a return value or an event to refresh data, you might need to:
      // 1. **(Recommended)** Call a refresh function passed down from the parent component.
      // 2. Or, if you use a library that auto-refetches (like SWR/React Query), you are good.
      // Since we don't know the parent logic, the *best* temporary solution in vanilla React is to ensure the modal closes correctly and let the parent handle the refresh. We'll rely on the `onClose` to trigger the parent's refresh logic if implemented there.

      setTimeout(() => {
        setSuccessPopup(false);
        onClose();
        setIsSubmitting(false);
      }, 1500);

    } catch (err) {
      console.error(err);
      alert("Failed to submit activity. Check console for details.");
      setIsSubmitting(false);
    }
  };

  const inputBase =
    "w-full rounded-[10px] border border-gray-200 px-3 py-2 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-300 transition-all duration-150";
  const errorInputClass = "border-red-400 focus:ring-red-200 focus:border-red-400"; // New class for error highlighting

  const content = (
    <div className="fixed inset-0 z-[2000] flex items-start justify-center pt-5">
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-black/40 transition-opacity duration-200 ${show ? "opacity-100" : "opacity-0"
          }`}
        onClick={onClose}
      />

      {/* Modal Panel */}
      <div
        className={`relative z-[2001] md:mt-5 w-full max-w-2xl bg-white rounded-xl shadow-xl border border-gray-200 transform transition-all duration-200 ${show
          ? "opacity-100 translate-y-0 scale-100"
          : "opacity-0 translate-y-2 scale-95"
          } max-h-[88vh] flex flex-col overflow-hidden`}
      >
        {/* Body with scroll */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
          {/* Heading inside scroll */}
          <div className="flex items-center justify-between mt-1 mb-4">
            <h3 className="text-2xl font-semibold text-gray-700">
              Propose New Activity
            </h3>
            <button
              onClick={onClose}
              className="p-1 rounded hover:bg-gray-100 text-gray-700 cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>

          {/* Info banner */}
          <div className="rounded-md px-4 py-4 border-blue-100 bg-blue-50 text-sm text-gray-700">
            This form is for proposing a single activity or event. If you need
            to manage multiple events regularly, consider becoming a{" "}
            <Link href="/" className="text-blue-500 hover:underline">
              contributor
            </Link>{" "}
            instead.
          </div>

          {/* Basic Information */}
          <section>
            <div className="text-lg font-bold text-gray-900 mb-3">
              Basic Information
            </div>

            <label className="block text-sm text-gray-800 mb-1 font-medium">
              Title <span className="text-red-500">*</span>
            </label>
            <input
              className={`${inputBase} ${titleError ? errorInputClass : ""}`}
              placeholder="Enter activity title"
              value={title}
              onChange={(e) => { setTitle(e.target.value); setTitleError(""); }}
            />
            {titleError && (
              <p className="text-red-500 text-xs mt-1">{titleError}</p>
            )}

            <label className="block text-sm text-gray-800 mt-3 mb-1 font-medium">
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              className={`${inputBase} ${descriptionError ? errorInputClass : ""} resize-none`}
              rows={4}
              placeholder="Describe your activity in detail."
              value={description}
              onChange={(e) => { setDescription(e.target.value); setDescriptionError(""); }}
            />
            {descriptionError && (
              <p className="text-red-500 text-xs mt-1">{descriptionError}</p>
            )}
          </section>

          {/* Location */}
          <section>
            <div className="flex items-center gap-2 mb-2">
              <MapPin className="text-gray-700 w-4 h-4" />
              <span className="text-lg font-semibold text-gray-800">
                Location
              </span>
            </div>

            <label className="block text-sm text-gray-800 mb-1 font-medium">
              Address <span className="text-red-500">*</span>
            </label>
            <input
              className={`${inputBase} ${addressError ? errorInputClass : ""}`}
              placeholder="Street address"
              value={address}
              onChange={(e) => { setAddress(e.target.value); setAddressError(""); }}
            />
            {addressError && (
              <p className="text-red-500 text-xs mt-1">{addressError}</p>
            )}

            <div className="mt-3 grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm text-gray-800 mb-1 font-medium">
                  City
                </label>
                <input
                  className={inputBase}
                  placeholder="City"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm text-gray-800 mb-1 font-medium">
                  Region/Province
                </label>
                <input
                  className={inputBase}
                  placeholder="Region/Province"
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                />
              </div>
            </div>
          </section>

          {/* Category & Type */}
          <section className="relative">
            <div className="text-lg font-semibold text-gray-800 mb-2">
              Category & Type
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* CATEGORY */}
              <div ref={categoryRef} className="relative">
                <label className="block text-sm text-gray-800 mb-1 font-medium">
                  Category <span className="text-red-500">*</span>
                </label>

                {/* Dropdown input */}
                <div
                  onClick={() => { setOpenCategory(!openCategory); setCategoryError(""); }}
                  className={`border rounded-lg px-3 py-2 flex justify-between items-center cursor-pointer bg-white ${categoryError ? errorInputClass : "border-gray-300"}`}
                >
                  <span className="text-gray-700 text-sm">
                    {selectedCategory || "Select category"}
                  </span>
                  <ChevronDown className="w-4 h-4 text-gray-600" />
                </div>
                {categoryError && (
                  <p className="text-red-500 text-xs mt-1">{categoryError}</p>
                )}

                {/* CATEGORY DROPDOWN */}
                {openCategory && (
                  <div className="absolute w-full bg-white border border-gray-300 rounded-lg shadow-xl mt-1 z-50 overflow-hidden">
                    {categories.map((item) => (
                      <div
                        key={item}
                        onClick={() => {
                          setSelectedCategory(item);
                          setSelectedSubcategory("");
                          setOpenCategory(false);
                          setCategoryError("");
                        }}
                        className="px-3 py-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2"
                      >
                        <div className="w-5 flex justify-center">
                          {selectedCategory === item && <Check className="w-4 h-4" />}
                        </div>
                        <span className={`text-sm ${selectedCategory === item ? "font-medium" : ""}`}>
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* SUBCATEGORY */}
              <div ref={subcategoryRef} className="relative">
                <label className="block text-sm text-gray-800 mb-1 font-medium">
                  Subcategory
                </label>
                <div
                  onClick={() => selectedCategory && setOpenSubcategory(!openSubcategory)}
                  className={`border border-gray-300 rounded-lg px-3 py-2 flex justify-between items-center bg-white cursor-pointer ${!selectedCategory && "opacity-60 cursor-not-allowed"
                    }`}
                >
                  <span className="text-gray-700 text-sm">
                    {selectedSubcategory || "Select subcategory"}
                  </span>
                  <ChevronDown className="w-4 h-4 text-gray-600" />
                </div>

                {openSubcategory && selectedCategory && (
                  <div className="absolute w-full bg-white border border-gray-300 rounded-lg shadow-xl mt-1 z-50 overflow-hidden  max-h-48 overflow-y-auto thin-scrollbar">
                    {subcategories[selectedCategory].map((sub) => (
                      <div
                        key={sub}
                        onClick={() => {
                          setSelectedSubcategory(sub);
                          setOpenSubcategory(false);
                        }}
                        className="px-3 py-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2"
                      >
                        <div className="w-5 flex justify-center">
                          {selectedSubcategory === sub && <Check className="w-4 h-4" />}
                        </div>
                        <span className={`text-sm ${selectedSubcategory === sub ? "font-medium" : ""}`}>
                          {sub}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Pricing */}
          <section className="relative">
            <div className="text-lg font-semibold text-gray-800 mb-2">
              Pricing
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* PRICE */}
              <div>
                <label className="block text-sm text-gray-800 mb-1 font-medium">
                  Price
                </label>
                <input
                  className={inputBase}
                  type="number"
                  placeholder="0.00"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
              </div>

              {/* CURRENCY DROPDOWN */}
              <div ref={currencyRef} className="relative">
                <label className="block text-sm text-gray-800 mb-1 font-medium">
                  Currency <span className="text-red-500">*</span>
                </label>

                <div
                  onClick={() => { setOpenCurrency(!openCurrency); setCurrencyError(""); }}
                  className={`border rounded-lg px-3 py-2 flex justify-between items-center cursor-pointer bg-white ${currencyError ? errorInputClass : "border-gray-300"}`}
                >
                  <span className="text-gray-700 text-sm">
                    {selectedCurrency || "Select currency"}
                  </span>
                  <ChevronDown className="w-4 h-4 text-gray-600" />
                </div>
                {currencyError && (
                  <p className="text-red-500 text-xs mt-1">{currencyError}</p>
                )}

                {openCurrency && (
                  <div className="absolute w-full bg-white border border-gray-300 rounded-lg shadow-xl mt-1 z-50 overflow-hidden">
                    {currencies.map((cur) => (
                      <div
                        key={cur}
                        onClick={() => {
                          setSelectedCurrency(cur);
                          setOpenCurrency(false);
                          setCurrencyError("");
                        }}
                        className="px-3 py-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2"
                      >
                        <div className="w-4 flex items-center justify-center">
                          {selectedCurrency === cur && <Check className="w-4 h-4" />}
                        </div>
                        <span className="text-sm">{cur}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Image Upload */}
          <section>
            <div className="text-lg font-semibold text-gray-800 mb-2">
              Image (Up to 3)
            </div>
            <div className="grid grid-cols-3 gap-3">
              {images.map((img, i) => (
                <div
                  key={i}
                  className="h-28 w-full border rounded-[10px] overflow-hidden"
                >
                  <Image
                    src={URL.createObjectURL(img)}
                    alt=""
                    width={200}
                    height={200}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}

              {images.length < 3 && (
                <label className="h-28 w-full border border-dashed border-2 border-gray-300 rounded-[10px] flex flex-col items-center justify-center text-sm text-gray-500 cursor-pointer hover:bg-gray-50 transition">
                  <Upload className="h-6 w-6 mb-1" />
                  <input
                    type="file"
                    className="hidden"
                    accept="image/*"
                    multiple
                    onChange={handleImageUpload}
                  />
                  <span>Upload Image</span>
                </label>
              )}
            </div>
          </section>

          {/* Suitable For */}
          <section>
            <div className="text-lg font-semibold text-gray-800 mb-2">
              Suitable For
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm text-gray-800">
              {["Family with Kids", "Couple", "Single", "Group"].map((opt) => (
                <label key={opt} className="inline-flex items-center gap-2">
                  <input
                    type="radio"
                    name="suitable"
                    value={opt}
                    checked={suitableFor === opt}
                    onChange={(e) => setSuitableFor(e.target.value)}
                  />
                  {opt}
                </label>
              ))}
            </div>
          </section>

          {/* Contact Information (Activity/Place) */}
          <section>
            <div className="text-lg font-semibold text-gray-800 mb-2">
              Activity Contact Information (Optional)
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm text-gray-800 mb-1 font-medium">
                  Phone Number
                </label>
                <input
                  className={`${inputBase} ${phoneError ? errorInputClass : ""}`}
                  placeholder="+39 123 456 7890"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    setPhoneError("");
                  }}
                />
                {phoneError && (
                  <p className="text-red-500 text-xs mt-1">{phoneError}</p>
                )}
              </div>
              <div>
                <label className="block text-sm text-gray-800 mb-1 font-medium">
                  Link web
                </label>
                <input
                  className={inputBase}
                  placeholder="https://www.example.com"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>
            </div>
            <div className="mt-3">
              <label className="block text-sm text-gray-800 mb-1 font-medium">
                Link Google Map
              </label>
              <input
                className={inputBase}
                placeholder="https://maps.google.com/..."
                value={googleMap}
                onChange={(e) => setGoogleMap(e.target.value)}
              />
            </div>

            {/* Social Links */}
            <div className="grid grid-cols-3 gap-3 mb-4 mt-3">
              <div>
                <label className="block text-sm text-gray-800 mb-1 font-medium">
                  Instagram
                </label>
                <input
                  className={inputBase}
                  placeholder="https://instagram.com/..."
                  value={instagram}
                  onChange={(e) => setInstagram(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm text-gray-800 mb-1 font-medium">
                  TikTok
                </label>
                <input
                  className={inputBase}
                  placeholder="https://tiktok.com/..."
                  value={tiktok}
                  onChange={(e) => setTiktok(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm text-gray-800 mb-1 font-medium">
                  Facebook
                </label>
                <input
                  className={inputBase}
                  placeholder="https://facebook.com/..."
                  value={facebook}
                  onChange={(e) => setFacebook(e.target.value)}
                />
              </div>
            </div>

          </section>

          <section>
            {/* Organizator */}
            {/* ISSUE 9 FIX: Added * for required fields */}
            <div className="text-lg font-semibold text-gray-800 mb-2">
              Organizer Information <span className="text-red-500 text-sm font-normal">(Required for Submission)</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm text-gray-800 mb-1 font-medium">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  className={`${inputBase} ${orgEmailError ? errorInputClass : ""}`}
                  placeholder="your@email.com"
                  value={orgEmail}
                  onChange={(e) => {
                    setOrgEmail(e.target.value);
                    setOrgEmailError("");
                  }}
                />
                {orgEmailError && (
                  <p className="text-red-500 text-xs mt-1">{orgEmailError}</p>
                )}
              </div>
              <div>
                <label className="block text-sm text-gray-800 mb-1 font-medium">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <input
                  className={`${inputBase} ${orgPhoneError ? errorInputClass : ""}`}
                  placeholder="+39 123 456 7890"
                  value={orgPhone} // ISSUE 9 FIX: Using dedicated orgPhone state
                  onChange={(e) => {
                    setOrgPhone(e.target.value);
                    setOrgPhoneError("");
                  }}
                />
                {orgPhoneError && (
                  <p className="text-red-500 text-xs mt-1">{orgPhoneError}</p>
                )}

              </div>
            </div>
          </section>
          <hr className="my-4 text-gray-200" />


          {/* Actions */}
          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              onClick={onClose}
              className="px-5 py-2 text-sm rounded-lg font-bold border border-gray-200 text-gray-900 hover:bg-gray-50"
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              className={`px-5 py-2 text-sm rounded-lg font-bold bg-gradient-to-br from-yellow-500 to-pink-400 text-white shadow-sm transition ${isSubmitting ? 'opacity-60 cursor-not-allowed' : 'hover:shadow-md'}`}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting..." : "Submit Proposal"}
            </button>
          </div>
        </div>
      </div>
      {/* SUCCESS POPUP */}
      {successPopup && (
        <div className="fixed inset-0 z-[3000] flex items-center justify-center">
          <div className="bg-white rounded-xl p-5 shadow-xl flex flex-col items-center justify-center gap-2 animate-fade-in-out">
            <Check size={32} className="text-green-500" />
            <h4 className="text-lg font-semibold text-gray-800">
              Activity Submitted!
            </h4>
            <p className="text-gray-600 text-sm">
              Your proposal was sent successfully.
            </p>
          </div>
        </div>
      )}
    </div>
  );

  return typeof window !== "undefined"
    ? createPortal(content, document.body)
    : null;
}