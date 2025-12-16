// "use client";

// import { useEffect, useState } from "react";
// import { createPortal } from "react-dom";
// import Image from "next/image";
// import { X, Mail, Lock, Facebook, Apple, Check } from "lucide-react";

// export default function SignupModal({ open, onClose, goToLogin }) {
//   // if (!open) return null;

//   const [show, setShow] = useState(false);

//   // ⭐ Input States
//   const [email, setEmail] = useState("");
//   const [emailError, setEmailError] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");

//   // ⭐ Add Required Checkbox State
//   const [agreeTerms, setAgreeTerms] = useState(false);

//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   // ⭐ Success popup state
//   const [success, setSuccess] = useState(false);

//   useEffect(() => {
//     const id = requestAnimationFrame(() => setShow(true));
//     return () => cancelAnimationFrame(id);
//   }, []);

//   // ✅ Lock body scroll while modal open
//   useEffect(() => {
//     const prev = document.body.style.overflow;
//     document.body.style.overflow = "hidden";
//     return () => {
//       document.body.style.overflow = prev;
//     };
//   }, []);

//   // ✅ Close on Escape
//   useEffect(() => {
//     function onKey(e) {
//       if (e.key === "Escape") onClose?.();
//     }
//     window.addEventListener("keydown", onKey);
//     return () => window.removeEventListener("keydown", onKey);
//   }, [onClose]);

//   // ⭐ API Signup
//   const handleSignup = async () => {
//     setError("");

//     if (!email || !password || !confirmPassword) {
//       setError("All fields are required");
//       return;
//     }

//     // Email format validation
//     const emailRegex = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(".+"))@(([^<>()[\]\\.,;:\s@\"]+\.)+[^<>()[\]\\.,;:\s@\"]{2,})$/i;
//     if (!emailRegex.test(email)) {
//       setEmailError("Please enter a valid email address.");
//       return;
//     }
//     setEmailError("");

//     if (password !== confirmPassword) {
//       setError("Passwords do not match");
//       return;
//     }

//     if (!agreeTerms) {
//       setError("You must agree to the Terms of Service and Privacy Policy.");
//       return;
//     }

//     try {
//       setLoading(true);

//       const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}auth/signup`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ email, password }),
//       });

//       const data = await res.json();

//       if (!res.ok) {
//         setLoading(false);
//         setError(data.message);
//         return;
//       }

//       setLoading(false);

//       // If backend returned a token, persist it. Also dispatch a global login event
//       try {
//         if (typeof window !== "undefined") {
//           if (data?.token) {
//             localStorage.setItem("token", data.token);
//           }

//           const user = data?.user || { email };
//           window.dispatchEvent(
//             new CustomEvent("salentome:login", { detail: { user } })
//           );
//         }
//       } catch (e) {
//         // ignore errors
//       }

//       // ⭐ Show success popup
//       setSuccess(true);
//       setTimeout(() => {
//         setSuccess(false);
//         onClose();
//       }, 2000);

//     } catch (err) {
//       setLoading(false);
//       setError("Something went wrong.");
//     }
//   };

//   // ⭐ Google Signup
//   const handleGoogleSignup = () => {
//     window.location.href = `${process.env.NEXT_PUBLIC_API_URL}auth/google`;
//   };

//   // ⭐ Facebook Signup
//   const handleFacebookSignup = () => {
//     window.location.href = `${process.env.NEXT_PUBLIC_API_URL}auth/facebook`;
//   };
// const [isChecked, setIsChecked] = useState(false);
// const [isChecked2, setIsChecked2] = useState(false);

//   const content = (
//     <div className="fixed inset-0 z-[4000] flex items-center justify-center">
//       {/* Overlay */}
//       <div
//         className={`absolute inset-0 bg-black/80 backdrop-blur-[1px] transition-opacity duration-200 ${
//           show ? "opacity-100" : "opacity-0"
//         }`}
//         onClick={onClose}
//       />

//       {/* Modal box */}
//       <div
//         className={`relative z-[4001] px-2 md:px-1 w-[400px] md:w-[450px] sm:w-[400px] h-[655px] md:h-[640px] rounded-[10px] bg-white shadow-2xl border border-gray-100 transform transition-all duration-200 ${
//           show
//             ? "opacity-100 translate-y-0 scale-100"
//             : "opacity-0 translate-y-3 scale-95"
//         }`}
//       >
//         {/* Header */}
//         <div className="flex items-center justify-between px-5 py-2 pt-5.5 border-gray-100">
//           <h3 className="text-base font-semibold text-gray-800 mx-auto text-[20px] text-center w-full">
//             Sign Up
//           </h3>
//           <button
//             onClick={onClose}
//             className="absolute right-3.5 top-2.5 p-1 rounded hover:bg-gray-100"
//             aria-label="Close"
//           >
//             <X size={16} className="text-gray-500 cursor-pointer" />
//           </button>
//         </div>

//         {/* Body */}
//         <div className="px-5 py-3 space-y-2 mt-3">
//           {/* Social Buttons */}
//           <button
//           onClick={handleGoogleSignup}
//           className="w-full flex items-center justify-center gap-2 rounded-[8px] bg-white text-black/90 border border-gray-200 px-3 py-2 mb-3 text-[15px] hover:bg-gray-100 cursor-pointer transition">
//             {/* <Image
//               src="/assets/logo/G-logo.png"
//               alt="Google"
//               width={18}
//               height={18}
//             /> */}
//           <svg data-lov-id="src/components/SignInDialog.tsx:89:14" data-lov-name="svg" data-component-path="src/components/SignInDialog.tsx" data-component-line="89" data-component-file="SignInDialog.tsx" data-component-name="svg" data-component-content="%7B%22className%22%3A%22w-5%20h-5%22%7D" class="w-4 h-4" viewBox="0 0 24 24"><path data-lov-id="src/components/SignInDialog.tsx:90:16" data-lov-name="path" data-component-path="src/components/SignInDialog.tsx" data-component-line="90" data-component-file="SignInDialog.tsx" data-component-name="path" data-component-content="%7B%7D" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path><path data-lov-id="src/components/SignInDialog.tsx:91:16" data-lov-name="path" data-component-path="src/components/SignInDialog.tsx" data-component-line="91" data-component-file="SignInDialog.tsx" data-component-name="path" data-component-content="%7B%7D" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path><path data-lov-id="src/components/SignInDialog.tsx:92:16" data-lov-name="path" data-component-path="src/components/SignInDialog.tsx" data-component-line="92" data-component-file="SignInDialog.tsx" data-component-name="path" data-component-content="%7B%7D" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"></path><path data-lov-id="src/components/SignInDialog.tsx:93:16" data-lov-name="path" data-component-path="src/components/SignInDialog.tsx" data-component-line="93" data-component-file="SignInDialog.tsx" data-component-name="path" data-component-content="%7B%7D" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path></svg>

//             Continue with Google
//           </button>

//           <button
//           onClick={handleFacebookSignup}
//           className="w-full flex items-center justify-center gap-2 rounded-[8px] bg-white text-black border border-gray-200 px-3 py-2 mb-3 text-[15px] hover:bg-gray-100 cursor-pointer transition">
//             {/* <Image
//               src="/assets/logo/f-logo.webp"
//               alt="Facebook"
//               width={22}
//               height={22}
//             /> */}

//              <Facebook size={17} className="text-blue-600" />
//             Continue with Facebook
//           </button>

//           <button className="w-full flex items-center justify-center gap-2 rounded-md bg-white text-black border border-gray-200 px-3 py-2 mb-3 text-[15px] hover:bg-gray-100 cursor-pointer transition">
//             {/* <Image
//               src="/assets/logo/A-logo.jpeg"
//               alt="Apple"
//               width={18}
//               height={18}
//             /> */}
//               <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-apple" data-lov-id="src/components/SignInDialog.tsx:104:14" data-lov-name="Apple" data-component-path="src/components/SignInDialog.tsx" data-component-line="104" data-component-file="SignInDialog.tsx" data-component-name="Apple" data-component-content="%7B%7D"><path d="M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z"></path><path d="M10 2c1 .5 2 2 2 5"></path></svg>

//             Continue with Apple
//           </button>

//           {/* Divider */}
//           <div className="flex items-center justify-center gap-2 text-xs text-gray-400 py-1">
//             <span className="h-px w-50 bg-gray-300 my-2" /> <span className="text-[15px] text-gray-500">OR</span>{" "}
//             <span className="h-px w-50 bg-gray-300 my-2" />
//           </div>

//           {/* Form Fields */}
//           <div className="relative mb-2">
//   <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={17} />

//   <input
    
//     type="email"
//      value={email}
//               onChange={(e) => {
//                 setEmail(e.target.value);
//                 if (emailError) setEmailError("");
//                 if (error) setError("");
//               }}
//     className="w-full rounded-[8px] border border-gray-300 placeholder-gray-500 text-[15px]
//                focus:border-blue-200 focus:ring-2 focus:ring-blue-200 
//                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
//                 focus:border-gray-200 disabled:cursor-not-allowed disabled:opacity-50
//                px-3 pl-10 py-[8px] text-sm outline-none"
//     placeholder="Email address"
//   />
//   {emailError && (
//               <p className="text-red-500 text-xs mt-1">{emailError}</p>
//             )}
// </div>

//          <div className="relative mb-2">
//   <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />

//   <input
//     type="password"
//      value={password}
//               onChange={(e) => setPassword(e.target.value)}
//     className="w-full rounded-[8px] border border-gray-200 placeholder-gray-500 text-[15px]
//                focus:border-blue-200 focus:ring-2 focus:ring-blue-200 
//                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
//                 focus:border-gray-200 disabled:cursor-not-allowed disabled:opacity-50
//                px-3 pl-10 py-[8px] text-sm outline-none"
//     placeholder="Password"
//   />
// </div>

//         <div className="relative mb-2">
//   <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />

//   <input    
//     type="password"
//      value={confirmPassword}
//               onChange={(e) => setConfirmPassword(e.target.value)}
//     className="w-full rounded-[8px] border border-gray-200 placeholder-gray-500 text-[15px] 
//                focus:border-blue-200 focus:ring-2 focus:ring-blue-200 
//                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
//                 focus:border-gray-200 disabled:cursor-not-allowed disabled:opacity-50
//                px-3 pl-10 py-[8px] text-sm outline-none"
//     placeholder="Confirm Password"
//   />
// </div>
//   {/* Error message */}
//           {error && <p className="text-red-500 text-sm text-center">{error}</p>}

// <hr className="my-2 mb-7 md:mb-5 border-gray-200" />


//           {/* ✅ Checkboxes with circular tick */}
//           <div className="flex items-start gap-2 text-xs text-gray-600 mt-8 items-center">
//             <label className="flex items-start gap-2 cursor-pointer relative select-none">
//              <input
//     id="agree"
//     type="checkbox"
//     checked={agreeTerms}
//                 onChange={(e) => setAgreeTerms(e.target.checked)}
//     className="peer appearance-none h-4 w-4 border border-blue-500 rounded-full hidden
//               checked:bg-blue-500 checked:border-blue-500 transition-all duration-200 cursor-pointer"
//   />
//  <div
//     onClick={() => setIsChecked(!isChecked)}
//     className={`
//       h-4 w-4 rounded-full border flex items-center justify-center cursor-pointer transition-all duration-200
//       ${isChecked ? "bg-blue-500 border-blue-500" : "bg-transparent border-blue-500"}
//     `}
//   >
//   {isChecked && <Check size={16} className="text-white pt-[2px]" />}
//   </div>

//   {/* <Check
//     size={14}
//     className="absolute left-0 top-0 w-4 h-4 text-white hidden peer-checked:block"
//   /> */}
            
              

//               <span className="ml-1 font-medium text-black/90 text-[14px]">
//                 I agree to the{" "}
//                 <button className="text-blue-600 hover:underline">
//                   Terms of Service
//                 </button>{" "}
//                 and{" "}
//                 <button className="text-blue-600 hover:underline">
//                   Privacy Policy
//                 </button>
                
//               </span>
//             </label>
//           </div>

//           <div className="flex items-start gap-2 text-xs text-gray-600">
//             <label className="flex items-start gap-2 cursor-pointer relative select-none">
//               {/* <input
//                 id="newsletter"
//                 type="checkbox"
//                 className="peer appearance-none h-4 w-5 border border-blue-500 rounded-full  
//                           checked:bg-blue-500 checked:border-blue-500 
//                           transition-all duration-200 cursor-pointer"
//               /> */}

//               <div
//     onClick={() => setIsChecked2(!isChecked2)}
//     className={`
//       h-4 w-4 rounded-full border flex items-center justify-center cursor-pointer transition-all duration-200
//       ${isChecked2 ? "bg-blue-500 border-blue-500" : "bg-transparent border-blue-500"}
//     `}
//   >
//     {isChecked2 && <Check size={15} className="text-white pt-[1px]" />}
//   </div>
//               <span className="ml-1 text-[14px] font-medium text-black/90">
//                 I consent to receive updates and news (you can <br/> unsubscribe any 
//                 time).
//               </span>
              
//             </label>
//           </div>

//           {/* Submit */}
//           <button
//            onClick={handleSignup}
//             disabled={!agreeTerms || loading}
//           className={`w-full rounded-[10px] bg-blue-500 text-white px-3 py-2.5 text-sm hover:bg-blue-700
//               ${!agreeTerms
//                 ? "bg-blue-300 cursor-not-allowed"
//                 : "bg-blue-500 hover:bg-blue-700"}`}
//           >
//             {loading ? "Creating account..." : "Sign Up"}
//           </button>

//           <div className="text-center text-[15px] text-gray-600 pt-1 pb-1 mb-5">
//             Already have an account?{" "}
//             <button className="text-[#308CE8] hover:underline cursor-pointer" onClick={() => {
//     onClose();    // signup close
//     goToLogin();  // login open
//   }} >Sign In</button>
//           </div>
//         </div>
//       </div>

//       {/* ⭐ Success popup */}
//       {success && (
//         <div className="absolute inset-0 flex items-center justify-center bg-black/50 z-[5000]">
//           <div className="bg-white rounded-xl p-5 shadow-lg text-center">
//             <h4 className="text-green-600 font-semibold text-lg mb-2">Signup Successful!</h4>
//             <p className="text-gray-700 text-sm">Welcome to salentome</p>
//           </div>
//         </div>
//       )}
//     </div>
//   );

//   return typeof window !== "undefined"
//     ? createPortal(content, document.body)
//     : null;
// }
// "use client";

// import { useEffect, useState } from "react";
// import { createPortal } from "react-dom";
// import Image from "next/image";
// import { X, Mail, Lock, Facebook, Apple } from "lucide-react";

// export default function SignupModal({  open,onClose, goToLogin }) {
//   // if (!open) return null;

//   const [show, setShow] = useState(false);

//   // Step: 1=email+password, 2=OTP
//   const [step, setStep] = useState(1);

//   const [email, setEmail] = useState("");
//   const [emailError, setEmailError] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [otp, setOtp] = useState("");
//   const [otpError, setOtpError] = useState("");

//   const [agreeTerms, setAgreeTerms] = useState(false); // Compulsory
//   const [consentUpdates, setConsentUpdates] = useState(false); // Optional
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [success, setSuccess] = useState(false);

//   useEffect(() => {
//     const id = requestAnimationFrame(() => setShow(true));
//     return () => cancelAnimationFrame(id);
//   }, []);

//   useEffect(() => {
//     const prev = document.body.style.overflow;
//     document.body.style.overflow = "hidden";
//     return () => {
//       document.body.style.overflow = prev;
//     };
//   }, []);

//   useEffect(() => {
//     function onKey(e) {
//       if (e.key === "Escape") onClose?.();
//     }
//     window.addEventListener("keydown", onKey);
//     return () => window.removeEventListener("keydown", onKey);
//   }, [onClose]);

//   // ⭐ Step 1: Send OTP
//   const handleSendOtp = async () => {
//     setError("");

//     if (!email || !password || !confirmPassword) {
//       setError("All fields are required");
//       return;
//     }

//     const emailRegex = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(".+"))@(([^<>()[\]\\.,;:\s@\"]+\.)+[^<>()[\]\\.,;:\s@\"]{2,})$/i;
//     if (!emailRegex.test(email)) {
//       setEmailError("Please enter a valid email address.");
//       return;
//     }
//     setEmailError("");

//     if (password !== confirmPassword) {
//       setError("Passwords do not match");
//       return;
//     }

//     if (!agreeTerms) {
//       setError("You must agree to the Terms of Service and Privacy Policy.");
//       return;
//     }

//     setLoading(true);

//     try {
//       const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}auth/send-otp`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email, password }),
//       });

//       const data = await res.json();
//       setLoading(false);

//       if (!res.ok) {
//         setError(data.message || "Failed to send OTP");
//         return;
//       }

//       // Save temp user ID returned by backend
//       localStorage.setItem("tempUserId", data.tempUserId);

//       // Move to OTP step
//       setStep(2);
//     } catch (err) {
//       setLoading(false);
//       setError("Something went wrong.");
//     }
//   };

//   // ⭐ Step 2: Verify OTP
//   // const handleVerifyOtp = async () => {
//   //   setError("");
//   //   if (!otp) {
//   //     setOtpError("OTP is required");
//   //     return;
//   //   }
//   //   setOtpError("");
//   //   setLoading(true);

//   //   try {
//   //     const tempUserId = localStorage.getItem("tempUserId");
//   //     const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}auth/verify-otp`, {
//   //       method: "POST",
//   //       headers: { "Content-Type": "application/json" },
//   //       body: JSON.stringify({ tempUserId, otp, email, password }),
//   //     });

//   //     const data = await res.json();
//   //     setLoading(false);

//   //     if (!res.ok) {
//   //       setError(data.message || "OTP verification failed");
//   //       return;
//   //     }

//   //     if (data?.token) {
//   //       localStorage.setItem("token", data.token);

//   //       const user = data?.user || { email };
//   //       window.dispatchEvent(new CustomEvent("salentome:login", { detail: { user } }));
//   //     }

//   //     setSuccess(true);
//   //     setTimeout(() => {
//   //       setSuccess(false);
//   //       localStorage.removeItem("tempUserId");
//   //       onClose();
//   //     }, 2000);
//   //   } catch (err) {
//   //     setLoading(false);
//   //     setError("Something went wrong.");
//   //   }
//   // };
// const handleVerifyOtp = async () => {
//   setError("");
//   if (!otp) {
//     setOtpError("OTP is required");
//     return;
//   }
//   setOtpError("");
//   setLoading(true);

//   try {
//     const tempUserId = localStorage.getItem("tempUserId");
//     const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}auth/verify-otp`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ tempUserId, otp, email, password }),
//     });

//     const data = await res.json();
//     setLoading(false);

//     if (!res.ok) {
//       setError(data.message || "OTP verification failed");
//       return;
//     }

//     // ✅ Show success message from backend
//     // setSuccess(true);
//     // if (data.message) {
//     //   setError(""); // clear previous error
//     //   alert(data.message); // <-- temporary, or you can display in modal
//     // }

//     // ✅ Store token
//     if (data?.token) localStorage.setItem("token", data.token);
// // Dispatch login event globally
// window.dispatchEvent(
//   new CustomEvent("salentome:login", {
//     detail: {
//       user: data.user || { email }
//     }
//   })
// );

//     // ✅ Close modal after 2s
//     setTimeout(() => {
//       setSuccess(false);
//       localStorage.removeItem("tempUserId");
//       onClose();
//     }, 2000);

//   } catch (err) {
//     setLoading(false);
//     setError("Something went wrong.");
//   }
// };

//   const handleGoogleSignup = () => {
//     window.location.href = `${process.env.NEXT_PUBLIC_API_URL}auth/google`;
//   };

//   const handleFacebookSignup = () => {
//     window.location.href = `${process.env.NEXT_PUBLIC_API_URL}auth/facebook`;
//   };

//   const content = (
//     <div className="fixed inset-0 z-[4000] flex items-center justify-center">
//       <div
//         className={`absolute inset-0 bg-black/60 backdrop-blur-[1px] transition-opacity duration-200 ${
//           show ? "opacity-100" : "opacity-0"
//         }`}
//         onClick={onClose}
//       />

//       <div
//         className={`relative z-[4001] w-[400px] md:w-[450px] sm:w-[400px] h-[640px] rounded-2xl bg-white shadow-2xl border border-gray-100 transform transition-all duration-200 ${
//           show ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-3 scale-95"
//         }`}
//       >
//         <div className="flex items-center justify-between px-5 py-2 pt-5 border-gray-100">
//           <h3 className="text-base font-semibold text-gray-800 mx-auto text-[20px] text-center w-full">
//             Sign Up
//           </h3>
//           <button
//             onClick={onClose}
//             className="absolute right-4 top-2 p-1 rounded hover:bg-gray-100"
//             aria-label="Close"
//           >
//             <X size={20} className="text-gray-600 cursor-pointer" />
//           </button>
//         </div>

//         {/* <div className="px-5 py-3 space-y-2 mt-3"> */}
//         <div className={`px-5 py-3 mt-3 ${step === 2 ? "flex flex-col justify-center h-full" : "space-y-2"}`}>
//           {step === 1 && (
//             <>
//               {/* Social Buttons */}
//               <button
//                 onClick={handleGoogleSignup}
//                 className="w-full flex items-center justify-center gap-2 rounded-md bg-white text-black border border-gray-200 px-3 py-2 mb-3 text-sm hover:bg-gray-100 cursor-pointer transition"
//               >
//                 <Image src="/assets/logo/G-logo.png" alt="Google" width={18} height={18} />
//                 Sign up with Google
//               </button>
//               <button
//                 onClick={handleFacebookSignup}
//                 className="w-full flex items-center justify-center gap-2 rounded-md bg-white text-black border border-gray-200 px-3 py-2 mb-3 text-sm hover:bg-gray-100 cursor-pointer transition"
//               >
//                 <Facebook size={17} className="text-blue-600" />
//                 Sign up with Facebook
//               </button>
//               <button className="w-full flex items-center justify-center gap-2 rounded-md bg-white text-black border border-gray-200 px-3 py-2 mb-3 text-sm hover:bg-gray-100 cursor-pointer transition">
//                 <Apple size={17} className="text-black" />
//                 Continue with Apple
//               </button>

//               <div className="flex items-center justify-center gap-2 text-xs text-gray-400 py-1">
//                 <span className="h-px w-50 bg-gray-200 my-2" /> OR{" "}
//                 <span className="h-px w-50 bg-gray-200 my-2" />
//               </div>

//               {/* Email & Password */}
//               <div className="relative mb-3">
//                 <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
//                 <input
//                   type="email"
//                   value={email}
//                   onChange={(e) => {
//                     setEmail(e.target.value);
//                     if (emailError) setEmailError("");
//                     if (error) setError("");
//                   }}
//                   className="w-full rounded-md border border-gray-200 px-3 pl-10 py-2 text-sm outline-none"
//                   placeholder="Email address"
//                 />
//                 {emailError && <p className="text-red-500 text-xs mt-1">{emailError}</p>}
//               </div>
//               <div className="relative mb-3">
//                 <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
//                 <input
//                   type="password"
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   className="w-full rounded-md border border-gray-200 px-3 pl-10 py-2 text-sm outline-none"
//                   placeholder="Password"
//                 />
//               </div>
//               <div className="relative mb-3">
//                 <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
//                 <input
//                   type="password"
//                   value={confirmPassword}
//                   onChange={(e) => setConfirmPassword(e.target.value)}
//                   className="w-full rounded-md border border-gray-200 px-3 pl-10 py-2 text-sm outline-none"
//                   placeholder="Confirm Password"
//                 />
//               </div>

//               {error && <p className="text-red-500 text-sm text-center">{error}</p>}

//               {/* Compulsory Terms Checkbox */}
//               <div className="flex items-start gap-2 text-xs text-gray-600 mt-2">
//                 <label className="flex items-start gap-2 cursor-pointer relative select-none">
//                   <input
//                     type="checkbox"
//                     checked={agreeTerms}
//                     onChange={(e) => setAgreeTerms(e.target.checked)}
//                     className="peer appearance-none h-4 w-4 border border-gray-400 rounded-full checked:bg-blue-500 checked:border-blue-500 transition-all duration-200"
//                   />
//                   <span className="ml-1 text-sm">
//                     I agree to the{" "}
//                     <button className="text-blue-600 hover:underline">Terms of Service</button>{" "}
//                     and{" "}
//                     <button className="text-blue-600 hover:underline">Privacy Policy</button>.
//                   </span>
//                 </label>
//               </div>

//               {/* Optional newsletter/updates checkbox */}
//               <div className="flex items-start gap-2 text-xs text-gray-600">
//                 <label className="flex items-start gap-2 cursor-pointer relative select-none">
//                   <input
//                     type="checkbox"
//                     checked={consentUpdates}
//                     onChange={(e) => setConsentUpdates(e.target.checked)}
//                     className="peer appearance-none h-4 w-4 border border-gray-400 rounded-full checked:bg-blue-500 checked:border-blue-500 transition-all duration-200"
//                   />
//                   <span className="ml-1 text-sm">
//                     I consent to receive updates and news (you can unsubscribe any time).
//                   </span>
//                 </label>
//               </div>

//               <button
//                 onClick={handleSendOtp}
//                 disabled={!agreeTerms || loading}
//                 className={`mt-1 w-full rounded-md px-3 py-2 text-sm text-white ${
//                   !agreeTerms ? "bg-blue-300 cursor-not-allowed" : "bg-blue-500 hover:bg-blue-700"
//                 }`}
//               >
//                 {loading ? "Sending OTP..." : "Sign Up"}
//               </button>

//               <div className="text-center text-sm text-gray-600 pt-1 pb-1 mb-5">
//                 Already have an account?{" "}
//                 <button
//                   className="text-blue-600 hover:underline cursor-pointer"
//                   onClick={() => {
//                     onClose();
//                     goToLogin();
//                   }}
//                 >
//                   Sign In
//                 </button>
//               </div>
//             </>
//           )}

//           {step === 2 && (
//             <>
//               {/* <div className="relative mb-3">
//                 <input
//                   type="text"
//                   value={otp}
//                   onChange={(e) => {
//                     setOtp(e.target.value);
//                     setOtpError("");
//                     setError("");
//                   }}
//                   className="w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none"
//                   placeholder="Enter OTP"
//                 />
//                 {otpError && <p className="text-red-500 text-xs mt-1">{otpError}</p>}
//               </div> */}
//               <p className="text-center text-sm text-gray-600 mb-2">
//   Enter the OTP sent to your email
// </p>
// <div className="relative mb-3 flex justify-center gap-2">
//   {Array.from({ length: 6 }).map((_, i) => (
//     <input
//       key={i}
//       maxLength={1}
//       value={otp[i] || ""}
//       onChange={(e) => {
//         let val = e.target.value.replace(/\D/g, ""); // numbers only
//         let newOtp = otp.split("");

//         newOtp[i] = val;
//         setOtp(newOtp.join(""));

//         setOtpError("");
//         setError("");

//         // Auto-focus next box
//         if (val && i < 5) {
//           document.getElementById(`otp-box-${i + 1}`).focus();
//         }
//       }}
//       onKeyDown={(e) => {
//         // Backspace to previous box
//         if (e.key === "Backspace" && !otp[i] && i > 0) {
//           document.getElementById(`otp-box-${i - 1}`).focus();
//         }
//       }}
//       id={`otp-box-${i}`}
//       className="w-10 h-12 text-center text-lg rounded-md border border-gray-300 outline-none focus:border-blue-500"
//     />
//   ))}
// </div>

// {otpError && <p className="text-red-500 text-xs mt-1 text-center">{otpError}</p>}

//               {error && <p className="text-red-500 text-sm text-center">{error}</p>}

//               <button
//                 onClick={handleVerifyOtp}
//                 disabled={loading}
//                 className="mt-1 w-full rounded-md px-3 py-2 text-sm text-white bg-blue-500 hover:bg-blue-700"
//               >
//                 {loading ? "Verifying OTP..." : "Verify & Register"}
//               </button>
//             </>
//           )}
//         </div>
//       </div>

//       {success && (
//         <div className="absolute inset-0 flex items-center justify-center bg-black/50 z-[5000]">
//           <div className="bg-white rounded-xl p-5 shadow-lg text-center">
//             <h4 className="text-green-600 font-semibold text-lg mb-2">Signup Successful!</h4>
//             <p className="text-gray-700 text-sm">Welcome to salentome</p>
//           </div>
//         </div>
//       )}
//     </div>
//   );

//   return typeof window !== "undefined" ? createPortal(content, document.body) : null;
// }
"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { X, Mail, Lock, Facebook, Apple } from "lucide-react";
export default function SignupModal({  open,onClose, goToLogin }) {
  // if (!open) return null;

  const [show, setShow] = useState(false);

  // Step: 1=email+password, 2=OTP
  const [step, setStep] = useState(1);

  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState("");

  const [agreeTerms, setAgreeTerms] = useState(false); // Compulsory
  const [consentUpdates, setConsentUpdates] = useState(false); // Optional
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setShow(true));
    return () => cancelAnimationFrame(id);
  }, []);
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") onClose?.();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  // ⭐ Step 1: Send OTP
  const handleSendOtp = async () => {
    setError("");

    if (!email || !password || !confirmPassword) {
      setError("All fields are required");
      return;
    }

    const emailRegex = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(".+"))@(([^<>()[\]\\.,;:\s@\"]+\.)+[^<>()[\]\\.,;:\s@\"]{2,})$/i;
    if (!emailRegex.test(email)) {
      setEmailError("Please enter a valid email address.");
      return;
    }
    setEmailError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (!agreeTerms) {
      setError("You must agree to the Terms of Service and Privacy Policy.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}auth/send-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      setLoading(false);

      if (!res.ok) {
        setError(data.message || "Failed to send OTP");
        return;
      }

      // Save temp user ID returned by backend
      localStorage.setItem("tempUserId", data.tempUserId);

      // Move to OTP step
      setStep(2);
    } catch (err) {
      setLoading(false);
      setError("Something went wrong.");
    }
  };

  // ⭐ Step 2: Verify OTP
const handleVerifyOtp = async () => {
  setError("");
  if (!otp) {
    setOtpError("OTP is required");
    return;
  }
  setOtpError("");
  setLoading(true);

  try {
    const tempUserId = localStorage.getItem("tempUserId");
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}auth/verify-otp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ tempUserId, otp, email, password }),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.message || "OTP verification failed");
      return;
    }

    // ✅ Store token
    if (data?.token) localStorage.setItem("token", data.token);
// Dispatch login event globally
window.dispatchEvent(
  new CustomEvent("salentome:login", {
    detail: {
      user: data.user || { email }
    }
  })
);

    // ✅ Close modal after 2s
    setTimeout(() => {
      setSuccess(false);
      localStorage.removeItem("tempUserId");
      onClose();
    }, 2000);

  } catch (err) {
    setLoading(false);
    setError("Something went wrong.");
  }
};

  const handleGoogleSignup = () => {
    window.location.href = `${process.env.NEXT_PUBLIC_API_URL}auth/google`;
  };

  const handleFacebookSignup = () => {
    window.location.href = `${process.env.NEXT_PUBLIC_API_URL}auth/facebook`;
  };

  const content = (
    <div className="fixed inset-0 z-[4000] flex items-center justify-center">
      <div
        className={`absolute inset-0 bg-black/60 backdrop-blur-[1px] transition-opacity duration-200 ${
          show ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
      />

      <div
        // 1. DYNAMIC HEIGHT: Large for Step 1, Small (h-[300px]) for Step 2
        className={`relative z-[4001] w-[400px] md:w-[450px] sm:w-[400px] rounded-2xl bg-white shadow-2xl border border-gray-100 transform transition-all duration-200 ${
          step === 1 ? "h-[640px]" : "h-[230px]" // <-- Dynamic Height
        } ${
          show ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-3 scale-95"
        }`}
      >
        <div className="flex items-center justify-between px-5 py-2 pt-5 border-gray-100">
          <h3 className="text-base font-semibold text-gray-800 mx-auto text-[20px] text-center w-full">
            Sign Up
          </h3>
          <button
            onClick={onClose}
            className="absolute right-4 top-2 p-1 rounded hover:bg-gray-100"
            aria-label="Close"
          >
            <X size={20} className="text-gray-600 cursor-pointer" />
          </button>
        </div>

        {/* 2. CONDITIONAL CONTENT WRAPPER: Centers content in Step 2 */}
        <div className={`px-5 py-3 mt-3 ${step === 2 ? "flex mt-[-20px] flex-col justify-center h-[calc(100%-60px)]" : "space-y-2"}`}>
          {step === 1 && (
            <>
              {/* Social Buttons */}
              <button
                onClick={handleGoogleSignup}
                className="w-full flex items-center justify-center gap-2 rounded-md bg-white text-black border border-gray-200 px-3 py-2 mb-3 text-sm hover:bg-gray-100 cursor-pointer transition"
              >
                <Image src="/assets/logo/G-logo.png" alt="Google" width={18} height={18} />
                Sign up with Google
              </button>
              <button
                onClick={handleFacebookSignup}
                className="w-full flex items-center justify-center gap-2 rounded-md bg-white text-black border border-gray-200 px-3 py-2 mb-3 text-sm hover:bg-gray-100 cursor-pointer transition"
              >
                <Facebook size={17} className="text-blue-600" />
                Sign up with Facebook
              </button>
              <button className="w-full flex items-center justify-center gap-2 rounded-md bg-white text-black border border-gray-200 px-3 py-2 mb-3 text-sm hover:bg-gray-100 cursor-pointer transition">
                <Apple size={17} className="text-black" />
                Continue with Apple
              </button>

              <div className="flex items-center justify-center gap-2 text-xs text-gray-400 py-1">
                <span className="h-px w-50 bg-gray-200 my-2" /> OR{" "}
                <span className="h-px w-50 bg-gray-200 my-2" />
              </div>

              {/* Email & Password */}
              <div className="relative mb-3">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (emailError) setEmailError("");
                    if (error) setError("");
                  }}
                  className="w-full rounded-md border border-gray-200 px-3 pl-10 py-2 text-sm outline-none"
                  placeholder="Email address"
                />
                {emailError && <p className="text-red-500 text-xs mt-1">{emailError}</p>}
              </div>
              <div className="relative mb-3">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-md border border-gray-200 px-3 pl-10 py-2 text-sm outline-none"
                  placeholder="Password"
                />
              </div>
              <div className="relative mb-3">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full rounded-md border border-gray-200 px-3 pl-10 py-2 text-sm outline-none"
                  placeholder="Confirm Password"
                />
              </div>

              {error && <p className="text-red-500 text-sm text-center">{error}</p>}

              {/* Compulsory Terms Checkbox */}
              <div className="flex items-start gap-2 text-xs text-gray-600 mt-2">
                <label className="flex items-start gap-2 cursor-pointer relative select-none">
                  <input
                    type="checkbox"
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    className="peer appearance-none h-4 w-4 border border-gray-400 rounded-full checked:bg-blue-500 checked:border-blue-500 transition-all duration-200"
                  />
                  <span className="ml-1 text-sm">
                    I agree to the{" "}
                    <button className="text-blue-600 hover:underline">Terms of Service</button>{" "}
                    and{" "}
                    <button className="text-blue-600 hover:underline">Privacy Policy</button>.
                  </span>
                </label>
              </div>

              {/* Optional newsletter/updates checkbox */}
              <div className="flex items-start gap-2 text-xs text-gray-600">
                <label className="flex items-start gap-2 cursor-pointer relative select-none">
                  <input
                    type="checkbox"
                    checked={consentUpdates}
                    onChange={(e) => setConsentUpdates(e.target.checked)}
                    className="peer appearance-none h-4 w-4 border border-gray-400 rounded-full checked:bg-blue-500 checked:border-blue-500 transition-all duration-200"
                  />
                  <span className="ml-1 text-sm">
                    I consent to receive updates and news (you can unsubscribe any time).
                  </span>
                </label>
              </div>

              <button
                onClick={handleSendOtp}
                disabled={!agreeTerms || loading}
                className={`mt-1 w-full rounded-md px-3 py-2 text-sm text-white ${
                  !agreeTerms ? "bg-blue-300 cursor-not-allowed" : "bg-blue-500 hover:bg-blue-700"
                }`}
              >
                {loading ? "Sending OTP..." : "Sign Up"}
              </button>

              <div className="text-center text-sm text-gray-600 pt-1 pb-1 mb-5">
                Already have an account?{" "}
                <button
                  className="text-blue-600 hover:underline cursor-pointer"
                  onClick={() => {
                    onClose();
                    goToLogin();
                  }}
                >
                  Sign In
                </button>
              </div>
            </>
          )}

          {step === 2 && (
            <div className="flex flex-col items-center">
              <p className="text-center text-sm text-gray-600 mb-2">
                Enter the OTP sent to your email
              </p>
              <div className="relative mb-3 flex justify-center gap-2">
                {Array.from({ length: 6 }).map((_, i) => (
                  <input
                    key={i}
                    maxLength={1}
                    value={otp[i] || ""}
                    onChange={(e) => {
                      let val = e.target.value.replace(/\D/g, ""); // numbers only
                      let newOtp = otp.split("");

                      newOtp[i] = val;
                      setOtp(newOtp.join(""));

                      setOtpError("");
                      setError("");

                      // Auto-focus next box
                      if (val && i < 5) {
                        document.getElementById(`otp-box-${i + 1}`).focus();
                      }
                    }}
                    onKeyDown={(e) => {
                      // Backspace to previous box
                      if (e.key === "Backspace" && !otp[i] && i > 0) {
                        document.getElementById(`otp-box-${i - 1}`).focus();
                      }
                    }}
                    id={`otp-box-${i}`}
                    // 3. SMALL OTP INPUT SIZE
                    className="w-8 h-8 text-center text-base rounded-md border border-gray-300 outline-none focus:border-blue-500"
                  />
                ))}
              </div>

              {otpError && <p className="text-red-500 text-xs mt-1 text-center">{otpError}</p>}

              {error && <p className="text-red-500 text-sm text-center">{error}</p>}

              <button
                onClick={handleVerifyOtp}
                disabled={loading}
                className="mt-2 cursor-pointer w-full rounded-md px-3 py-2 text-sm text-white bg-blue-500 hover:bg-blue-700 max-w-sm"
              >
                {loading ? "Verifying OTP..." : "Verify & Register"}
              </button>
            </div>
          )}
        </div>
      </div>

      {success && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50 z-[5000]">
          <div className="bg-white rounded-xl p-5 shadow-lg text-center">
            <h4 className="text-green-600 font-semibold text-lg mb-2">Signup Successful!</h4>
            <p className="text-gray-700 text-sm">Welcome to salentome</p>
          </div>
        </div>
      )}
    </div>
  );

  return typeof window !== "undefined" ? createPortal(content, document.body) : null;
}