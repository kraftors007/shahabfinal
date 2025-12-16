"use client";
import { useEffect, useRef, useState } from "react";
import Header from "@/components/comman/Header/Header";
import HomeTopSection from "@/components/Home/HomeTopSection";
import HomeMainContent from "@/components/Home/HomeMainContent";
import MapPlaceholder from "@/components/Map/MapPlaceholder";
import RevealFooter from "@/components/comman/footer/RevealFooter";
import { Map as MapIcon, } from "lucide-react";
import dynamic from "next/dynamic";
const LoginModal = dynamic(() => import("@/components/Auth/LoginModal"), { ssr: false });
const SignupModal = dynamic(() => import("@/components/Auth/SignupModal"), { ssr: false });

export default function Home() {
  const [isMapView, setIsMapView] = useState(false);
  const [isContentView, setIsContentView] = useState(true); // list or map
  // const [isContentView, setIsContentView] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [showFooter, setShowFooter] = useState(false);
  const scrollRef = useRef(null);
  const endRef = useRef(null);

  useEffect(() => {
    const rootEl = scrollRef.current;
    const targetEl = endRef.current;
    if (!rootEl || !targetEl) return;
    const observer = new IntersectionObserver(
      (entries) => setShowFooter(entries[0].isIntersecting),
      { root: rootEl, threshold: 0.6 }
    );
    observer.observe(targetEl);
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <Header isMapView={isMapView} onToggleMapView={() => setIsMapView((v) => !v)} onLoginClick={() => setShowLogin(true)} onSignupClick={() => setShowSignup(true)} />
      <main className="md:px-8 pb-10 px-3  overflow-y-auto">
        <HomeTopSection isMapView={isMapView} isContentView={isContentView}
          onShowList={() => setIsContentView(true)}
          onShowMap={() => setIsContentView(false)}/>

    
            {/* Scrollbar for the whole section under the heading     overflow-y-auto */}
            <div ref={scrollRef} className="max-h-[calc(100vh-240px)] scrollbar-hide">
           
             {isMapView ? (
                <div className="fixed left-0 right-0 bottom-0 z-40" style={{ top: "220px" }}>
            <MapPlaceholder fullScreen />
          </div>
             ): (
              
           <HomeMainContent onLikeClick={() => setShowLogin(true)}
               isMapView={isMapView}
              isContentView={isContentView}
              onShowList={() => setIsContentView(true)}
              onShowMap={() => setIsContentView(false)} />
             )}
           
           
            
              {/* Sentinel to toggle footer when the end is reached */}
              <div ref={endRef} className="h-6" />
            </div>
      </main>

        <RevealFooter />
      {showLogin ? <LoginModal open={showLogin} onClose={() => setShowLogin(false)} goToSignup={() => {
      setShowLogin(false);
      setShowSignup(true);
    }} /> : null}
      {showSignup ? <SignupModal open={showSignup} onClose={() => setShowSignup(false)} goToLogin={() => {
      setShowLogin(true);
      setShowSignup(false);
    }}/> : null}
     
    </>
  );
}


