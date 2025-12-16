// "use client";
// import { useEffect, useRef, useState } from "react";
// import Header from "@/components/comman/Header/Header";
// import HomeTopSection from "@/components/Home/HomeTopSection";
// import HomeMainContent from "@/components/Home/HomeMainContent";
// import MapPlaceholder from "@/components/Map/MapPlaceholder";
// import RevealFooter from "@/components/comman/footer/RevealFooter";
// import { Map as MapIcon, } from "lucide-react";
// import dynamic from "next/dynamic";
// const LoginModal = dynamic(() => import("@/components/Auth/LoginModal"), { ssr: false });
// const SignupModal = dynamic(() => import("@/components/Auth/SignupModal"), { ssr: false });

// export default function Home() {
//   const [isMapView, setIsMapView] = useState(false);
//   const [isContentView, setIsContentView] = useState(true); // list or map
//   // const [isContentView, setIsContentView] = useState(false);
//   const [showLogin, setShowLogin] = useState(false);
//   const [showSignup, setShowSignup] = useState(false);
//   const [showFooter, setShowFooter] = useState(false);
//   const scrollRef = useRef(null);
//   const endRef = useRef(null);
//  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false); 
//   useEffect(() => {
//     const rootEl = scrollRef.current;
//     const targetEl = endRef.current;
//     if (!rootEl || !targetEl) return;
//     const observer = new IntersectionObserver(
//       (entries) => setShowFooter(entries[0].isIntersecting),
//       { root: rootEl, threshold: 0.6 }
//     );
//     observer.observe(targetEl);
//     return () => observer.disconnect();
//   }, []);
//   return (
//     <>
//       <Header isMapView={isMapView} onToggleMapView={() => setIsMapView((v) => !v)} onLoginClick={() => setShowLogin(true)} onSignupClick={() => setShowSignup(true)}   toggleFavorites={() => setShowFavoritesOnly((prev) => !prev)} />
//       <main className="md:px-8 pb-10 px-3  overflow-y-auto">
//         <HomeTopSection isMapView={isMapView} isContentView={isContentView}
//           onShowList={() => setIsContentView(true)}
//           onShowMap={() => setIsContentView(false)}/>

    
//             {/* Scrollbar for the whole section under the heading     overflow-y-auto */}
//             <div ref={scrollRef} className="md:max-h-[calc(100vh-240px)] md:scrollbar-hide">
           
//              {isMapView ? (
//                 <div className="fixed left-0 right-0 bottom-0 z-40" style={{ top: "220px" }}>
//             <MapPlaceholder fullScreen />
//           </div>
//              ): (
              
//            <HomeMainContent onLikeClick={() => setShowLogin(true)}
//                isMapView={isMapView}
//               isContentView={isContentView}
//               onShowList={() => setIsContentView(true)}
//               onShowMap={() => setIsContentView(false)} 
//                showFavoritesOnly={showFavoritesOnly} />
//              )}
           
           
            
//               {/* Sentinel to toggle footer when the end is reached */}
//               <div ref={endRef} className="h-6" />
//             </div>
//       </main>

//         <RevealFooter />
//       {showLogin ? <LoginModal open={showLogin} onClose={() => setShowLogin(false)} goToSignup={() => {
//       setShowLogin(false);
//       setShowSignup(true);
//     }} /> : null}
//       {showSignup ? <SignupModal open={showSignup} onClose={() => setShowSignup(false)} goToLogin={() => {
//       setShowLogin(true);
//       setShowSignup(false);
//     }}/> : null}
     
//     </>
//   );
// }
// "use client";

// import { useEffect, useRef, useState } from "react";
// import Header from "@/components/comman/Header/Header";
// import HomeTopSection from "@/components/Home/HomeTopSection";
// import HomeMainContent from "@/components/Home/HomeMainContent";
// import MapPlaceholder from "@/components/Map/MapPlaceholder";
// import RevealFooter from "@/components/comman/footer/RevealFooter";
// import dynamic from "next/dynamic";

// const LoginModal = dynamic(() => import("@/components/Auth/LoginModal"), { ssr: false });
// const SignupModal = dynamic(() => import("@/components/Auth/SignupModal"), { ssr: false });

// export default function Home() {
//   const [isMapView, setIsMapView] = useState(false);
//   const [isContentView, setIsContentView] = useState(true);
//   const [showLogin, setShowLogin] = useState(false);
//   const [showSignup, setShowSignup] = useState(false);
//   const [showFooter, setShowFooter] = useState(false);
//   const [showFavoritesOnly, setShowFavoritesOnly] = useState(false); // ❤️ Heart toggle

//   const scrollRef = useRef(null);
//   const endRef = useRef(null);

//   useEffect(() => {
//     const rootEl = scrollRef.current;
//     const targetEl = endRef.current;
//     if (!rootEl || !targetEl) return;

//     const observer = new IntersectionObserver(
//       (entries) => setShowFooter(entries[0].isIntersecting),
//       { root: rootEl, threshold: 0.6 }
//     );

//     observer.observe(targetEl);
//     return () => observer.disconnect();
//   }, []);

//   return (
//     <>
//       <Header
//         isMapView={isMapView}
//         onToggleMapView={() => setIsMapView((v) => !v)}
//         onLoginClick={() => setShowLogin(true)}
//         onSignupClick={() => setShowSignup(true)}
//         toggleFavorites={() => setShowFavoritesOnly((prev) => !prev)} // ❤️ Heart toggle
//       />

//       <main className="md:px-8 pb-10 px-3 overflow-y-auto">
//         <HomeTopSection
//           isMapView={isMapView}
//           isContentView={isContentView}
//           onShowList={() => setIsContentView(true)}
//           onShowMap={() => setIsContentView(false)}
//         />

//         <div ref={scrollRef} className="md:max-h-[calc(100vh-240px)] md:scrollbar-hide">
//           {isMapView ? (
//             <div className="fixed left-0 right-0 bottom-0 z-40" style={{ top: "220px" }}>
//               <MapPlaceholder fullScreen />
//             </div>
//           ) : (
//             <HomeMainContent
//               isMapView={isMapView}
//               isContentView={isContentView}
//               onShowList={() => setIsContentView(true)}
//               onShowMap={() => setIsContentView(false)}
//               onLikeClick={() => setShowLogin(true)}
//               showFavoritesOnly={showFavoritesOnly} // pass to ActivityCardsSection
//             />
//           )}

//           <div ref={endRef} className="h-6" />
//         </div>
//       </main>

//       <RevealFooter />

//       {showLogin && (
//         <LoginModal
//           open={showLogin}
//           onClose={() => setShowLogin(false)}
//           goToSignup={() => {
//             setShowLogin(false);
//             setShowSignup(true);
//           }}
//         />
//       )}

//       {showSignup && (
//         <SignupModal
//           open={showSignup}
//           onClose={() => setShowSignup(false)}
//           goToLogin={() => {
//             setShowLogin(true);
//             setShowSignup(false);
//           }}
//         />
//       )}
//     </>
//   );
// }
"use client";

import { useEffect, useRef, useState, useCallback } from "react"; // Added useCallback
import Header from "@/components/comman/Header/Header";
import HomeTopSection from "@/components/Home/HomeTopSection";
import HomeMainContent from "@/components/Home/HomeMainContent";
import MapPlaceholder from "@/components/Map/MapPlaceholder";
import RevealFooter from "@/components/comman/footer/RevealFooter";
import dynamic from "next/dynamic";

const LoginModal = dynamic(() => import("@/components/Auth/LoginModal"), { ssr: false });
const SignupModal = dynamic(() => import("@/components/Auth/SignupModal"), { ssr: false });

export default function Home() {
  const [isMapView, setIsMapView] = useState(false);
  const [isContentView, setIsContentView] = useState(true);
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [showFooter, setShowFooter] = useState(false);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false); // ❤️ Heart view state

  const scrollRef = useRef(null);
  const endRef = useRef(null);

  // --- Favorites View Toggle Handler ---
  // This function is passed to the Header
  const handleFavoritesViewToggle = useCallback((shouldShowFavorites) => {
    // If called without an argument, it toggles the current state
    const newState = typeof shouldShowFavorites === 'boolean' ? shouldShowFavorites : !showFavoritesOnly;
    setShowFavoritesOnly(newState);

    // Optional: Scroll to the top when switching views
    if (typeof window !== 'undefined' && scrollRef.current) {
        scrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [showFavoritesOnly]);

  // --- Logout Handler ---
  // This is crucial: ensures we switch back to All Activities view on logout
  const handleLogout = () => {
      // Logic to trigger global logout events/state updates if necessary
      // ... 
      
      // Automatically switch the view back to All Activities (false)
      handleFavoritesViewToggle(false); 
  }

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
      <Header
        isMapView={isMapView}
        onToggleMapView={() => setIsMapView((v) => !v)}
        onLoginClick={() => setShowLogin(true)}
        onSignupClick={() => setShowSignup(true)}
        onLogoutClick={handleLogout} // Pass the dedicated logout handler
        
        // ⭐ CORRECTED PROP NAMES: Aligning with refactored Header.js
        onFavoritesViewToggle={handleFavoritesViewToggle} 
        isFavoritesView={showFavoritesOnly} 
      />

      <main className="md:px-8 pb-10 px-3 overflow-y-auto">
        <HomeTopSection
          isMapView={isMapView}
          isContentView={isContentView}
          onShowList={() => setIsContentView(true)}
          onShowMap={() => setIsContentView(false)}
        />

        {/* Use a simple div if scrollRef is not needed for the map placeholder, 
            or adjust max-h to account for the header */}
        <div ref={scrollRef} className="md:max-h-[calc(100vh-240px)] md:scrollbar-hide">
          {isMapView ? (
            <div className="fixed left-0 right-0 bottom-0 z-40" style={{ top: "220px" }}>
              <MapPlaceholder fullScreen />
            </div>
          ) : (
            <HomeMainContent
              isMapView={isMapView}
              isContentView={isContentView}
              onShowList={() => setIsContentView(true)}
              onShowMap={() => setIsContentView(false)}
              onLikeClick={() => setShowLogin(true)}
              // Pass the favorites state down to ActivityCardsSection
              showFavoritesOnly={showFavoritesOnly} 
            />
          )}

          <div ref={endRef} className="h-6" />
        </div>
      </main>

      <RevealFooter />

      {/* Login Modal */}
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

      {/* Signup Modal */}
      {showSignup && (
        <SignupModal
          open={showSignup}
          onClose={() => setShowSignup(false)}
          goToLogin={() => {
            setShowLogin(true);
            setShowSignup(false);
          }}
        />
      )}
    </>
  );
}

