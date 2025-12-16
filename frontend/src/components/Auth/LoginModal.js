// "use client";

// import { useEffect, useState } from "react";
// import { createPortal } from "react-dom";
// import { X } from "lucide-react";

// export default function LoginModal({ open, onClose }) {
//   if (!open) return null;

//   const [show, setShow] = useState(false);
//   useEffect(() => {
//     const id = requestAnimationFrame(() => setShow(true));
//     return () => cancelAnimationFrame(id);
//   }, []);

//   // lock body scroll while modal open
//   useEffect(() => {
//     const prev = document.body.style.overflow;
//     document.body.style.overflow = "hidden";
//     return () => {
//       document.body.style.overflow = prev;
//     };
//   }, []);

//   // close on Escape
//   useEffect(() => {
//     function onKey(e) {
//       if (e.key === "Escape") onClose?.();
//     }
//     window.addEventListener("keydown", onKey);
//     return () => window.removeEventListener("keydown", onKey);
//   }, [onClose]);

//   const content = (
//     <div className="fixed inset-0 z-[4000] flex items-center justify-center">
//       <div
//         className={`absolute inset-0 bg-black/60 backdrop-blur-[1px] transition-opacity duration-200 ${
//           show ? "opacity-100" : "opacity-0"
//         }`}
//         onClick={onClose}
//       />

//       <div
//         className={`relative z-[4001] w-full max-w-sm rounded-2xl bg-white shadow-2xl border border-gray-100 transform transition-all duration-200 ${
//           show ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-3 scale-95"
//         }`}
//       >
//         <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100">
//           <h3 className="text-base font-semibold text-gray-800">Sign In to SalentoMe</h3>
//           <button onClick={onClose} className="p-1 rounded hover:bg-gray-100">
//             <X size={18} />
//           </button>
//         </div>

//         <div className="px-5 py-4 space-y-3">
//           <button className="w-full rounded-md border border-gray-200 px-3 py-2 text-sm hover:bg-gray-50">
//             Continue with Google
//           </button>
//           <button className="w-full rounded-md border border-gray-200 px-3 py-2 text-sm hover:bg-gray-50">
//             Continue with Facebook
//           </button>
//           <button className="w-full rounded-md border border-gray-200 px-3 py-2 text-sm hover:bg-gray-50">
//             Continue with Apple
//           </button>

//           <div className="flex items-center justify-center gap-2 text-xs text-gray-400 py-2">
//             <span className="h-px w-12 bg-gray-200" /> OR <span className="h-px w-12 bg-gray-200" />
//           </div>

//           <label className="block text-xs text-gray-600">Email address</label>
//           <input autoFocus className="w-full rounded-md border border-gray-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-200 px-3 py-2 text-sm outline-none" placeholder="Email address" />

//           <label className="block text-xs text-gray-600">Password</label>
//           <input type="password" className="w-full rounded-md border border-gray-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-200 px-3 py-2 text-sm outline-none" placeholder="Password" />

//           <button className="mt-2 w-full rounded-md bg-blue-600 text-white px-3 py-2 text-sm hover:bg-blue-700">Sign In</button>

//           <div className="text-center text-xs text-gray-600 pt-2 pb-1">
//             Don't have an account? <button className="text-blue-600 hover:underline">Sign Up</button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );

//   return typeof window !== "undefined" ? createPortal(content, document.body) : null;
// }


"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { Mail, X, Lock, Facebook , Apple} from "lucide-react";

export default function LoginModal({ open, onClose, goToSignup }) {
  // if (!open) return null;

  const [show, setShow] = useState(false);
  // ✅ Form fields
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  // login states
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // ⭐ Success popup state
  const [success, setSuccess] = useState(false);

  // ---------- Login API Function ----------
  async function handleLogin() {
    if (!email || !password) {
      return;
    }

    try {
      setIsLoggingIn(true);
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}auth/signin`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setIsLoggingIn(false);
        return;
      }

      // Save JWT token
      localStorage.setItem("token", data.token);

      // Dispatch a global login event so other components (Header, etc.) can react
      try {
        if (typeof window !== "undefined") {
          window.dispatchEvent(
            new CustomEvent("salentome:login", {
              detail: { token: data.token, user: data.user || null },
            })
          );
        }
      } catch (e) {
        // ignore if dispatch fails
      }

      // Show success icon in button
      setIsLoggedIn(true);
      setIsLoggingIn(false);

      // ⭐ Show success popup
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        onClose?.();
      }, 4000); // 1 second popup
    } catch (err) {
      console.error(err);
      setIsLoggingIn(false);
    }
  }


  useEffect(() => {
    const id = requestAnimationFrame(() => setShow(true));
    return () => cancelAnimationFrame(id);
  }, []);

  // ✅ Lock body scroll while modal open
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  // ✅ Close on Escape
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") onClose?.();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const content = (
    <div className="fixed inset-0 z-[4000] flex items-center justify-center">
      {/* Overlay */}
      <div
        className={`absolute inset-0 bg-black/80 backdrop-blur-[1px] transition-opacity duration-200 ${
          show ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
      />

      {/* Modal box */}
      <div
        className={`relative px-2 md:px-1 z-[4001] w-[400px] sm:w-[400px] md:w-[450px] h-[500px] rounded-xl  bg-white shadow-2xl border border-gray-100 transform transition-all duration-200 ${
          show
            ? "opacity-100 translate-y-0 scale-100"
            : "opacity-0 translate-y-3 scale-95"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3 pb-4 mb-1 border-gray-100">
          <h3 className="text-base font-semibold text-[20px] text-gray-800 mx-auto mt-2.5 text-center w-full">
            Sign In to SalentoMe
          </h3>
          <button
            onClick={onClose}
            className="absolute  right-3 top-3 p-1 rounded hover:bg-gray-100"
          >
            <X size={16} className="text-gray-500 cursor-pointer" />
          </button>
        </div>

        {/* Body */}
        <div className="px-5 py-3 space-y-2">
          {/* Social Buttons */}
          <button className="w-full mb-3 flex items-center justify-center gap-2 rounded-[10px] bg-white text-black border border-gray-200 px-3 py-2 text-[15px] hover:bg-gray-100 cursor-pointer transition"
           onClick={() => {
              window.location.href = `${process.env.NEXT_PUBLIC_API_URL}auth/google`;
            }}>
            {/* <Image
              src="/assets/logo/G-logo.png"
              alt="Google"
              width={18}
              height={18}
            /> */}
            <svg data-lov-id="src/components/SignInDialog.tsx:89:14" data-lov-name="svg" data-component-path="src/components/SignInDialog.tsx" data-component-line="89" data-component-file="SignInDialog.tsx" data-component-name="svg" data-component-content="%7B%22className%22%3A%22w-5%20h-5%22%7D" className="w-4 h-4" viewBox="0 0 24 24"><path data-lov-id="src/components/SignInDialog.tsx:90:16" data-lov-name="path" data-component-path="src/components/SignInDialog.tsx" data-component-line="90" data-component-file="SignInDialog.tsx" data-component-name="path" data-component-content="%7B%7D" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path><path data-lov-id="src/components/SignInDialog.tsx:91:16" data-lov-name="path" data-component-path="src/components/SignInDialog.tsx" data-component-line="91" data-component-file="SignInDialog.tsx" data-component-name="path" data-component-content="%7B%7D" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path><path data-lov-id="src/components/SignInDialog.tsx:92:16" data-lov-name="path" data-component-path="src/components/SignInDialog.tsx" data-component-line="92" data-component-file="SignInDialog.tsx" data-component-name="path" data-component-content="%7B%7D" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"></path><path data-lov-id="src/components/SignInDialog.tsx:93:16" data-lov-name="path" data-component-path="src/components/SignInDialog.tsx" data-component-line="93" data-component-file="SignInDialog.tsx" data-component-name="path" data-component-content="%7B%7D" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path></svg>
            Continue with Google
          </button>

          <button className="w-full mb-3 flex items-center justify-center gap-2 rounded-[10px] bg-white text-black border border-gray-200 px-3 py-2 text-[15px] hover:bg-gray-100 cursor-pointer transition"
          onClick={() => {
              window.location.href = `${process.env.NEXT_PUBLIC_API_URL}auth/facebook`;
            }}
          >
            <Facebook size={17} className="text-blue-600" />
            {/* <Image
              src="/assets/logo/f-logo.webp"
              alt="Facebook"
              width={22}
              height={22}
            /> */}
            Continue with Facebook
          </button>

          <button className="w-full mb-3 flex items-center justify-center gap-2 rounded-[10px] bg-white text-black border border-gray-200 px-3 py-2 text-[15px] hover:bg-gray-100 cursor-pointer transition"
           onClick={() => {
              alert("Apple sign-in requires Apple developer account setup.");
            }}
          >
            {/* <Image
              src="/assets/logo/A-logo.jpeg"
              alt="Apple"
              width={18}
              height={18}
            /> */}
            <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-apple" data-lov-id="src/components/SignInDialog.tsx:104:14" data-lov-name="Apple" data-component-path="src/components/SignInDialog.tsx" data-component-line="104" data-component-file="SignInDialog.tsx" data-component-name="Apple" data-component-content="%7B%7D"><path d="M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z"></path><path d="M10 2c1 .5 2 2 2 5"></path></svg>
            Continue with Apple
          </button>

          {/* Divider */}
          <div className="flex items-center justify-center gap-2 text-xs text-gray-400 py-1">
            <span className="h-px w-50 bg-gray-200 my-2" /> <span className="text-[15px] text-gray-500">OR</span>{" "}
            <span className="h-px w-50 bg-gray-200 my-2" />
          </div>

          {/* Email / Password Inputs */}
       <div className="relative mt-1">
  <Mail className="absolute left-3 top-5 -translate-y-1/2 text-gray-500" size={17} />

  <input
value={email}
 onChange={(e) => setEmail(e.target.value)}    
    className="w-full rounded-[10px] border border-gray-200 placeholder-gray-500 text-[15px]
               focus:border-blue-200 focus:ring-2 focus:ring-blue-200 
                 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
                focus:border-gray-200 disabled:cursor-not-allowed disabled:opacity-50
               px-3 pl-10 py-2 text-sm outline-none"
    placeholder="Email address"
  />
</div>

<div className="relative">
  <Lock className="absolute left-3 top-5 -translate-y-1/2 text-gray-500" size={16} />

  <input
     type="password"
  value={password}
 onChange={(e) => setPassword(e.target.value)}
     className="w-full mb-2 rounded-[10px] border border-gray-200 placeholder-gray-500 text-[15px]
               focus:border-blue-200 focus:ring-2 focus:ring-blue-200 
                 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
                focus:border-gray-200 disabled:cursor-not-allowed disabled:opacity-50
               px-3 pl-10 py-2 text-[sm] outline-none"
    placeholder="Password"
  />
</div>

               {/* Login Button */}
          <button 
           onClick={handleLogin}
           disabled={isLoggingIn || isLoggedIn}
           className=" w-full rounded-[10px] bg-blue-500 text-white px-3 py-2 text-[15px] hover:bg-blue-700">
            Sign In
          </button>

          <div className="text-center text-[15px] text-gray-700 pt-2 pb-1 mb-5">
            Don’t have an account?{" "}
            <button className="text-[#308CE8] hover:underline cursor-pointer" onClick={() => {
    onClose();     // login close
    goToSignup();  // signup open
  }}
  >
    Sign Up </button>
          </div>
        </div>
      </div>

      {/* ⭐ Success popup */}
      {success && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50 z-[5000]">
          <div className="bg-white rounded-xl p-5 shadow-lg text-center">
            <h4 className="text-blue-400 font-semibold text-sm mb-2">Login Successful!</h4>
            <p className="text-gray-500 text-sm">Welcome back!</p>
          </div>
        </div>
      )}
    </div>
  );

  return typeof window !== "undefined"
    ? createPortal(content, document.body)
    : null;
}
