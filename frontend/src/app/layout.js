"use client";
import { useState } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/comman/Header/Header";
import RevealFooter from "@/components/comman/footer/RevealFooter";
import dynamic from "next/dynamic";
import MapPlaceholder from "@/components/Map/MapPlaceholder";
import { ActivityProvider } from "@/context/ActivityContext";

const LoginModal = dynamic(() => import("@/components/Auth/LoginModal"), { ssr: false });
const SignupModal = dynamic(() => import("@/components/Auth/SignupModal"), { ssr: false });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({ children }) {
  const [isMapView, setIsMapView] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);

  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ActivityProvider>
          <Header isMapView={isMapView}
            onToggleMapView={() => setIsMapView((prev) => !prev)}
            onLoginClick={() => setShowLogin(true)}
            onSignupClick={() => setShowSignup(true)}
          />

          {isMapView ? (
            <div className="fixed left-0 right-0 bottom-0 z-40" style={{ top: "90px" }}>
              <MapPlaceholder fullScreen />
            </div>
          ) : children}

          <RevealFooter />

          {showLogin && (
            <LoginModal
              open={showLogin}
              onClose={() => setShowLogin(false)}
              goToSignup={() => {
                setShowLogin(false);
                setShowSignup(true);
              }}
            />
          )}

          {showSignup && (
            <SignupModal
              open={showSignup}
              onClose={() => setShowSignup(false)}
              goToLogin={() => {
                setShowSignup(false);
                setShowLogin(true);
              }}
            />
          )}
        </ActivityProvider>
      </body>
    </html>
  );
}
