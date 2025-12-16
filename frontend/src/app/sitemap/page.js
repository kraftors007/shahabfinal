// // app/sitemap/page.js
// import Link from "next/link";

// export default function SitemapPage() {
//   const sitemap = [
//     {
//       title: "Explore Salentome",
//       links: [
//         { name: "Home", href: "/" },
//         { name: "About Salentome", href: "/about" },
//         { name: "Features Overview", href: "/features" },
//         { name: "How It Works", href: "/how-it-works" },
//         { name: "Pricing Plans", href: "/pricing" },
//       ],
//     },
//     {
//       title: "Get Started",
//       links: [
//         { name: "Sign Up", href: "/signup" },
//         { name: "Login", href: "/login" },
//         { name: "User Dashboard", href: "/dashboard" },
//         { name: "Account Settings", href: "/account" },
//       ],
//     },
//     {
//       title: "Content & Resources",
//       links: [
//         { name: "Blog", href: "/blog" },
//         { name: "Guides & Tutorials", href: "/guides" },
//         { name: "FAQs", href: "/faq" },
//       ],
//     },
//     {
//       title: "Community",
//       links: [
//         { name: "Contributors", href: "/contributors" },
//         { name: "Events & Meetups", href: "/events" },
//         { name: "Forums", href: "/community" },
//       ],
//     },
//     {
//       title: "About Us",
//       links: [
//         { name: "Mission & Vision", href: "/about/mission" },
//         { name: "Team", href: "/about/team" },
//         { name: "Careers", href: "/careers" },
//         { name: "Contact Us", href: "/contact" },
//       ],
//     },
//     {
//       title: "Legal & Policies",
//       links: [
//         { name: "Terms of Use", href: "/legal/terms" },
//         { name: "Privacy Policy", href: "/legal/privacy" },
//         { name: "Cookie Policy", href: "/legal/cookies" },
//       ],
//     },
//   ];

//   return (
//     <div className="min-h-screen bg-gray-50 p-8">
//       <h1 className="text-4xl font-bold mb-10 text-center">Salentome Sitemap</h1>

//       {/* Grid layout for sitemap */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//         {sitemap.map((section) => (
//           <div
//             key={section.title}
//             className="bg-white shadow rounded-lg p-6 border border-gray-200"
//           >
//             <h2 className="text-xl font-semibold mb-4 border-b pb-2">{section.title}</h2>
//             <ul className="space-y-2">
//               {section.links.map((link) => (
//                 <li key={link.href}>
//                   <Link
//                     href={link.href}
//                     className="text-blue-600 hover:underline transition-colors"
//                   >
//                     {link.name}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
"use client";

import { useState } from "react";
import Link from "next/link";

// Import your actual modal components
import LoginModal from "@/components/Auth/LoginModal";
import SignupModal from "@/components/Auth/SignupModal";
import AddActivityModal from "@/components/comman/Header/AddActivityModal";

export default function SitemapPage() {
  // State to control which modal is open
  const [modal, setModal] = useState(null); // 'login' | 'signup' | 'addActivity' | null

  const sitemap = [
    {
      title: "Explore Salentome",
      links: [
        { name: "Home", href: "/" },
        { name: "About Salentome", href: "/" },
      ],
    },
    {
      title: "Get Started",
      links: [
        { name: "Sign Up", modal: "signup" },
        { name: "Login", modal: "login" },
      ],
    },
    {
      title: "Activity Overview",
      links: [
        { name: "Create Activity", modal: "addActivity" },
        { name: "Activity Dashboard", href: "/" },
      ],
    },
    {
      title: "About Us",
      links: [
        { name: "Terms", href: "/terms" },
        { name: "Privacy", href: "/privacy" },
        { name: "Support", href: "/support" },
      ],
    },
    {
      title: "Contact Us",
      links: [
        { name: "Advertise Here", href: "/advertise" },
        { name: "Book a Contributor", href: "/contributor" },
      ],
    },
  ];

  const handleLinkClick = (link) => {
    if (link.modal) {
      setModal(link.modal);
    }
  };

  // Helper to close modals when the internal 'onClose' is called
  const closeModal = () => setModal(null);

  // Helper functions for modal switching (Login <-> Signup)
  const goToSignup = () => setModal("signup");
  const goToLogin = () => setModal("login");

  return (
    
    <div className="min-h-screen bg-gray-50 p-8 ">
      
      <h1 className="text-4xl font-bold mb-10 text-center">Salentome Sitemap</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {sitemap.map((section) => (
          <div
            key={section.title}
            className="bg-white shadow rounded-lg p-6 border border-gray-200"
          >
            <h2 className="text-xl font-semibold mb-4 border-b pb-2">{section.title}</h2>
            <ul className="space-y-2">
              {section.links.map((link) => (
                <li key={link.name}>
                  {link.modal ? (
                    <button
                      onClick={() => handleLinkClick(link)}
                      className="text-blue-600 hover:underline transition-colors"
                      aria-haspopup="dialog"
                      aria-expanded={modal === link.modal}
                    >
                      {link.name}
                    </button>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-blue-600 hover:underline transition-colors"
                    >
                      {link.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Render actual modal components, passing handlers */}
      {modal === "login" && <LoginModal onClose={closeModal} goToSignup={goToSignup} />}
      {modal === "signup" && <SignupModal onClose={closeModal} goToLogin={goToLogin} />}
      {modal === "addActivity" && <AddActivityModal onClose={closeModal} />}
    </div>
  );
}