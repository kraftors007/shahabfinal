"use client";

import { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import SiteFooter from "./SiteFooter";

const LoginModal = dynamic(() => import("@/components/Auth/LoginModal"), { ssr: false });
const SignupModal = dynamic(() => import("@/components/Auth/SignupModal"), { ssr: false });

export default function RevealFooter({ children }) {
  const [showFooter, setShowFooter] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const endRef = useRef(null);

  // Intersection observer to reveal footer at the end
  useEffect(() => {
    if (!endRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => setShowFooter(entries[0].isIntersecting),
      { root: null, threshold: 0.1 } // trigger when 10% of sentinel visible
    );

    observer.observe(endRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Render children normally */}
      {children}

      {/* Sentinel div to detect end of content */}
      <div ref={endRef} className="h-6" />

      {/* Footer appears when sentinel visible */}
      {showFooter && <SiteFooter />}

      {/* Login/Signup modals */}
      {showLogin && <LoginModal open={showLogin} onClose={() => setShowLogin(false)} />}
      {showSignup && <SignupModal open={showSignup} onClose={() => setShowSignup(false)} />}
    </>
  );
}


