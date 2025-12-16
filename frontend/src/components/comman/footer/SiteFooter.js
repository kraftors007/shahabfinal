// "use client";
// import { useState, useRef, useEffect } from "react";
// import Link from "next/link";
// import {
//   CreditCard,
//   HelpCircle,
//   FileText,
//   Link as LinkIcon,
//   Mail,
//   ChevronDown,
// } from "lucide-react";

// export default function SiteFooter() {
//   const [showCurrency, setShowCurrency] = useState(false);
//   const currencyRef = useRef(null);

//   useEffect(() => {
//     function onDocClick(e) {
//       if (!currencyRef.current) return;
//       if (!currencyRef.current.contains(e.target)) setShowCurrency(false);
//     }
//     document.addEventListener("mousedown", onDocClick);
//     return () => document.removeEventListener("mousedown", onDocClick);
//   }, []);

//   return (
//     <footer className="fixed bottom-0 left-0 right-0 z-50 w-full bg-white border-t border-gray-200 shadow-[0_-1px_8px_rgba(0,0,0,0.04)]">
//       <div className="mx-auto max-w-[1440px] px-4 py-3 text-xs text-gray-600">
//         <div className="flex flex-col md:flex-row justify-between items-center md:items-center gap-3 w-full">

//           {/* Left Side */}
//           <div className="text-gray-500 text-center md:text-left">
//             © 2025 SalentoMe. All rights reserved.
//           </div>

//           {/* Right Side */}
//           <div className="flex flex-wrap justify-center md:justify-end items-center gap-4 text-[11px] sm:text-xs">

//             <Link href="/terms" className="inline-flex items-center gap-1 hover:text-gray-800 cursor-pointer">
//               <FileText size={14} /> Terms
//             </Link>

//             <button className="inline-flex items-center gap-1 hover:text-gray-800 cursor-pointer">
//               <LinkIcon size={14} /> Sitemap
//             </button>

//             <button className="inline-flex items-center gap-1 hover:text-gray-800 cursor-pointer">
//               <FileText size={14} /> Privacy
//             </button>

//             <Link href="/advertise" className="inline-flex items-center gap-1 hover:text-gray-800 cursor-pointer">
//               <Mail size={14} /> Advertise here
//             </Link>

//             <Link href="/contributor" className="inline-flex items-center gap-1 hover:text-gray-800 cursor-pointer">
//               <LinkIcon size={14} /> Become a Contributor
//             </Link>

//             {/* Currency Dropdown */}
//             <div ref={currencyRef} className="relative">
//               <button
//                 onClick={() => setShowCurrency((v) => !v)}
//                 className="inline-flex items-center gap-1 hover:text-gray-800 cursor-pointer"
//               >
//                 <CreditCard size={14} /> Currency <ChevronDown size={14} />
//               </button>

//               {showCurrency && (
//                 <div className="absolute right-0 bottom-7 min-w-[220px] rounded-md border border-gray-200 py-2 bg-white shadow-lg z-[999]">
//                   <div className="px-4 py-1.5 text-sm hover:bg-gray-100 rounded flex items-center gap-3">
//                     <span>EUR - Euro (€)</span>
//                     <span className="text-green-600 text-xs">Default</span>
//                   </div>
//                   <button className="w-full text-left px-2 py-1.5 text-sm hover:bg-gray-100 rounded px-4">
//                     USD - US Dollar ($)
//                   </button>
//                   <button className="w-full text-left px-2 py-1.5 text-sm hover:bg-gray-100 rounded px-4">
//                     CHF - Swiss Franc (CHF)
//                   </button>
//                 </div>
//               )}
//             </div>

//             <button className="inline-flex items-center gap-1 hover:text-gray-800 cursor-pointer">
//               <HelpCircle size={14} /> Support
//             </button>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// }
"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  CreditCard,
  HelpCircle,
  FileText,
  Link as LinkIcon,
  Mail,
  ChevronDown,
} from "lucide-react";

export default function SiteFooter() {
  const [showCurrency, setShowCurrency] = useState(false);
  const currencyRef = useRef(null);

  useEffect(() => {
    function onDocClick(e) {
      if (!currencyRef.current) return;
      if (!currencyRef.current.contains(e.target)) setShowCurrency(false);
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-50 w-full bg-white border-t border-gray-200 shadow-[0_-1px_8px_rgba(0,0,0,0.04)]">
      <div className="mx-auto max-w-[1440px] px-4 py-3 text-xs text-gray-600">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-center gap-3 w-full">

          {/* Left Side */}
          <div className="text-gray-500 text-center md:text-left">
            © 2025 SalentoMe. All rights reserved.
          </div>

          {/* Right Side */}
          <div className="flex flex-wrap justify-center md:justify-end items-center gap-4 text-[11px] sm:text-xs">

            <Link href="/terms" className="inline-flex items-center gap-1 hover:text-gray-800 cursor-pointer">
              <FileText size={14} /> Terms
            </Link>

            {/* <button className="inline-flex items-center gap-1 hover:text-gray-800 cursor-pointer">
              <LinkIcon size={14} /> Sitemap
            </button> */}
            <Link href="/sitemap" className="inline-flex items-center gap-1 hover:text-gray-800 cursor-pointer">
              <FileText size={14} /> Sitemap
            </Link>
            <Link href="/privacy" className="inline-flex items-center gap-1 hover:text-gray-800 cursor-pointer">
              <LinkIcon size={14} /> Privacy
            </Link>

            <Link href="/advertise" className="inline-flex items-center gap-1 hover:text-gray-800 cursor-pointer">
              <Mail size={14} /> Advertise here
            </Link>

            <Link href="/contributor" className="inline-flex items-center gap-1 hover:text-gray-800 cursor-pointer">
              <LinkIcon size={14} /> Become a Contributor
            </Link>

            {/* Currency Dropdown */}
            {/* <div ref={currencyRef} className="relative">
              <button
                onClick={() => setShowCurrency((v) => !v)}
                className="inline-flex items-center gap-1 hover:text-gray-800 cursor-pointer"
              >
                <CreditCard size={14} /> Currency <ChevronDown size={14} />
              </button>

              {showCurrency && (
                <div className="absolute right-0 bottom-7 min-w-[220px] rounded-md border border-gray-200 bg-white shadow-lg p-2 z-[999]">
                  <div className="px-2 py-1.5 text-sm hover:bg-gray-50 rounded flex items-center justify-between">
                    <span>EUR - Euro (€)</span>
                    <span className="text-green-600 text-xs">Default</span>
                  </div>
                  <button className="w-full text-left px-2 py-1.5 text-sm hover:bg-gray-50 rounded">
                    USD - US Dollar ($)
                  </button>
                  <button className="w-full text-left px-2 py-1.5 text-sm hover:bg-gray-50 rounded">
                    CHF - Swiss Franc (CHF)
                  </button>
                </div>
              )}
            </div> */}

            <Link href="/support" className="inline-flex items-center gap-1 hover:text-gray-800 cursor-pointer">
              <LinkIcon size={14} /> Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
