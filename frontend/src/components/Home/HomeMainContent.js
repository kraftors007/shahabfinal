// "use client";
// import { useState } from "react";

// import ActivityCardsSection from "@/components/Cards/ActivityCardsSection";
// import MapPlaceholder from "@/components/Map/MapPlaceholder";

// export default function HomeMainContent({ onLikeClick, isContentView, onShowList, onShowMap, isMapView }) {
//     const [selectedLocation, setSelectedLocation] = useState("Lecce, Italy");

//   return (
//     <div className="mx-auto md:mt-[-32px] grid max-w-full grid-cols-12 gap-5">
//       <ActivityCardsSection onLikeClick={onLikeClick} onLocationSelect={(loc) => setSelectedLocation(loc)} // ⬅️ receive updated location
//       isMapView={isMapView}
//       isContentView={isContentView}
//         onShowList={onShowList}
//         onShowMap={onShowMap}
//       />
//       <aside className="col-span-12 lg:col-span-6 lg:mt-6">
//         <div className="fixed top-83 right-0  w-full max-w-[50%] hidden md:block">
//           <MapPlaceholder location={selectedLocation}/>
//         </div>
//       </aside>
//     </div>
//   );
// }
// "use client";
// import { useState } from "react";
// import ActivityCardsSection from "@/components/Cards/ActivityCardsSection";
// import MapPlaceholder from "@/components/Map/MapPlaceholder";

// export default function HomeMainContent({
//   onLikeClick,
//   isContentView,
//   onShowList,
//   onShowMap,
//   isMapView,
// }) {
//   const [selectedLocation, setSelectedLocation] = useState("Lecce, Italy");
//   const [showFavoritesOnly, setShowFavoritesOnly] = useState(false); // ⭐ NEW

//   return (
//     <div className="mx-auto md:mt-[-32px] grid max-w-full grid-cols-12 gap-5">
//       <ActivityCardsSection
//         onLikeClick={onLikeClick}
//         onLocationSelect={(loc) => setSelectedLocation(loc)}
//         isMapView={isMapView}
//         isContentView={isContentView}
//         onShowList={onShowList}
//         onShowMap={onShowMap}
//         showFavoritesOnly={showFavoritesOnly} // ⭐ PASS DOWN
//       />

//       <aside className="col-span-12 lg:col-span-6 lg:mt-6">
//         <div className="fixed top-83 right-0 w-full max-w-[50%] hidden md:block">
//           <MapPlaceholder location={selectedLocation} />
//         </div>
//       </aside>
//     </div>
//   );
// }
// "use client";
// import { useState } from "react";
// import ActivityCardsSection from "@/components/Cards/ActivityCardsSection";
// import MapPlaceholder from "@/components/Map/MapPlaceholder";

// export default function HomeMainContent({
//   onLikeClick,
//   isContentView,
//   onShowList,
//   onShowMap,
//   isMapView,
//   showFavoritesOnly, // ⭐ CORRECT: Accept the state as a prop
// }) {
//   // Only selectedLocation needs to be local state
//   const [selectedLocation, setSelectedLocation] = useState("Lecce, Italy");
//   // ❌ REMOVED: const [showFavoritesOnly, setShowFavoritesOnly] = useState(false); 

//   return (
//     <div className="mx-auto md:mt-[-32px] grid max-w-full grid-cols-12 gap-5">
//       <ActivityCardsSection
//         onLikeClick={onLikeClick}
//         onLocationSelect={(loc) => setSelectedLocation(loc)}
//         isMapView={isMapView}
//         isContentView={isContentView}
//         onShowList={onShowList}
//         onShowMap={onShowMap}
//         // ⭐ CORRECT: Pass the prop down to the next component
//         showFavoritesOnly={showFavoritesOnly}
//       />

//       <aside className="col-span-12 lg:col-span-6 lg:mt-6">
//         <div className="fixed top-83 right-0 w-full max-w-[50%] hidden md:block">
//           <MapPlaceholder location={selectedLocation} />
//         </div>
//       </aside>
//     </div>
//   );
// }
"use client";
import { useState } from "react";
import ActivityCardsSection from "@/components/Cards/ActivityCardsSection";
import MapPlaceholder from "@/components/Map/MapPlaceholder";
import LoginModal from "@/components/Auth/LoginModal";

export default function HomeMainContent({
  onLikeClick,
  isContentView,
  onShowList,
  onShowMap,
  isMapView,
  showFavoritesOnly,
}) {
  const [selectedLocation, setSelectedLocation] = useState("Lecce, Italy");
  const [showLoginModal, setShowLoginModal] = useState(false); // ✅ state for modal

  // Function to open the login modal
  const openLoginModal = () => setShowLoginModal(true);

  return (
    <div className="mx-auto md:mt-[-32px] grid max-w-full grid-cols-12 gap-5">
      <ActivityCardsSection
        onLikeClick={onLikeClick}
        onLocationSelect={(loc) => setSelectedLocation(loc)}
        isMapView={isMapView}
        isContentView={isContentView}
        onShowList={onShowList}
        onShowMap={onShowMap}
        showFavoritesOnly={showFavoritesOnly}
        openLoginModal={openLoginModal} // ✅ pass down the callback
      />

      <aside className="col-span-12 lg:col-span-6 lg:mt-6">
        <div className="fixed top-83 right-0 w-full max-w-[50%] hidden md:block">
          <MapPlaceholder location={selectedLocation} />
        </div>
      </aside>

      {/* LOGIN MODAL */}
      {showLoginModal && (
        <LoginModal onClose={() => setShowLoginModal(false)} />
      )}
    </div>
  );
}
