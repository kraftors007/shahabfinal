// "use client";

// import { useRef } from "react";
// import { ChevronLeft, ChevronRight } from "lucide-react";

// export default function CategoryChipsSlider() {
//   const chipsRef = useRef(null);

//   // ✅ Real category names
//   const categories = [
//     "Beach (Free Access)",
//     "Beach Club",
//     "Castles",
//     "Museums",
//     "Natural Reserves",
//     "Zoo",
//     "Aquarium",
//     "Caves",
//     "Sea Caves",
//     "Tower",
//     "Harbors",
//     "Churches",
//     "Sanctuaries",
//     "Monuments",
//     "Archaeological Sites",
//     "Festival (Sagre)",
//     "Festival (Patron Saints)",
//     "Festival (Live/Concert)",
//     "Clubbing",
//     "Theatre",
//     "Horse Riding",
//     "Balloon Ride",
//     "Panoramic Flight",
//   ];

//   // Smooth scroll on arrow click
//   function scrollChips(direction) {
//     const el = chipsRef.current;
//     if (!el) return;
//     const amount =
//       Math.round(el.clientWidth * 0.7) * (direction === "left" ? -1 : 1);
//     el.scrollBy({ left: amount, behavior: "smooth" });
//   }

//   return (
//     <div className="mx-auto flex w-full max-w-6xl items-center gap-3 mt-3 px-4 py-3 relative">
//       {/* Left Arrow */}
//       <button
//         onClick={() => scrollChips("left")}
//         className="z-10 flex-shrink-0 rounded-full border border-gray-200 bg-white p-2 text-gray-600 hover:border-blue-300 hover:bg-blue-50 transition shadow-sm"
//       >
//         <ChevronLeft size={18} />
//       </button>

//       {/* Chips Container */}
//       <div
//         ref={chipsRef}
//         className="flex-1 overflow-hidden whitespace-nowrap scroll-smooth"
//         style={{
//           WebkitOverflowScrolling: "touch",
//         }}
//       >
//         <div className="inline-flex items-center gap-2 px-2">
//           {categories.map((chip) => (
//             <button
//               key={chip}
//               className="flex-shrink-0 rounded-full border border-gray-200 bg-white px-3 py-1 text-xs text-gray-700 hover:border-blue-400 hover:bg-blue-50 transition"
//             >
//               {chip}
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* Right Arrow */}
//       <button
//         onClick={() => scrollChips("right")}
//         className="z-10 flex-shrink-0 rounded-full border border-gray-200 bg-white p-2 text-gray-600 hover:border-blue-300 hover:bg-blue-50 transition shadow-sm"
//       >
//         <ChevronRight size={18} />
//       </button>
//     </div>
//   );
// }


"use client";

import { useRef } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Umbrella,
  Palmtree,
  Castle,
  Building,
  Trees,
  Cat,
  Fish,
  Mountain,
  Waves,
  TowerControl,
  Anchor,
  Church,
  Heart,
  Landmark,
  Pickaxe,
  UtensilsCrossed,
  Crown,
  Music2,
  PartyPopper,
  Drama,
  Bike,
  Circle, // Balloon replacement
  Plane,
  Disc3, // ✅ Football icon
  Snowflake, // ✅ Ice Skating icon
  Wine,
  ChefHat,
  Car,
  Droplets,
  Route,
  Ship,
  Wind,
  Zap,
  Target,
  MapPin,
} from "lucide-react";

export default function CategoryChipsSlider() {
  const chipsRef = useRef(null);

  const categories = [
    { label: "Beach (free access)", icon: <Umbrella size={16} /> },
    { label: "Beach Club", icon: <Palmtree size={16} /> },
    { label: "Castles", icon: <Castle size={16} /> },
    { label: "Museums", icon: <Building size={16} /> },
    { label: "Natural Reserves", icon: <Trees size={16} /> },
    { label: "Zoo", icon: <Cat size={16} /> },
    { label: "Aquarium", icon: <Fish size={16} /> },
    { label: "Caves", icon: <Mountain size={16} /> },
    { label: "Sea Caves", icon: <Waves size={16} /> },
    { label: "Tower", icon: <TowerControl size={16} /> },
    { label: "Harbors", icon: <Anchor size={16} /> },
    { label: "Churches", icon: <Church size={16} /> },
    { label: "Sanctuaries", icon: <Heart size={16} /> },
    { label: "Monuments", icon: <Landmark size={16} /> },
    { label: "Archaeological", icon: <Pickaxe size={16} /> },
    { label: "Festival (Sagre)", icon: <UtensilsCrossed size={16} /> },
    { label: "Festival (Patron Saints)", icon: <Crown size={16} /> },
    { label: "Festival (Live Music / Concert)", icon: <Music2 size={16} /> },
    { label: "Clubbing", icon: <PartyPopper size={16} /> },
    { label: "Theatre", icon: <Drama size={16} /> },
    { label: "Wine Tasting", icon: <Wine size={16} /> },
    { label: "Olive Oil Tasting", icon: <Droplets size={16} /> },
    { label: "Cooking Class", icon: <ChefHat size={16} /> },
    { label: "Horse Riding", icon: <Bike size={16} /> },
    { label: "Go-Kart", icon: <Car size={16} /> },
    { label: "Balloon Ride", icon: <Circle size={16} /> },
    { label: "Panoramic Flight", icon: <Plane size={16} /> },
    { label: "Hiking", icon: <Route size={16} /> },
    { label: "Quad Adventure", icon: <Snowflake size={16} /> },
    { label: "Boat Trip", icon: <Ship size={16} /> },
    { label: "Surf Spot", icon: <MapPin size={16} /> },
    { label: "Windsurf", icon: <Wind size={16} /> },
    { label: "Kitesurf", icon: <Wind size={16} /> },
    { label: "Paddle", icon: <Zap size={16} /> },
    { label: "Diving Experience", icon: <Snowflake size={16} /> },
    { label: "Tennis", icon: <Target size={16} /> },
    { label: "Football", icon: <Disc3 size={16} /> }, // ⚽ Added
    { label: "Ice Skating", icon: <Snowflake size={16} /> }, // ⛸️ Added


  ];

  function scrollChips(direction) {
    const el = chipsRef.current;
    if (!el) return;
    const amount =
      Math.round(el.clientWidth * 0.7) * (direction === "left" ? -1 : 1);
    el.scrollBy({ left: amount, behavior: "smooth" });
  }

  return (
    <div className="mx-auto flex w-full max-w-full items-center gap-3 mt-4 mb-5 px-4.5 py-2.5 relative">
      {/* Left Arrow */}
      <button
        onClick={() => scrollChips("left")}
        className="z-10 flex-shrink-0 rounded-full ms-2.5 md:ms-0 bg-white p-2 md:ps-2.5 text-gray-600 hover:bg-gray-100 transition cursor-pointer"
      >
        <ChevronLeft size={18} />
      </button>

      {/* Chips Container */}
      <div
        ref={chipsRef}
        className="flex-1 overflow-hidden whitespace-nowrap scroll-smooth pt-[0px]"
        style={{
          WebkitOverflowScrolling: "touch",
        }}
      >
        <div className="inline-flex items-center gap-2 ">
          {categories.map((chip) => (
            <button
              key={chip.label}
              className="flex items-center gap-2 flex-shrink-0 rounded-full font-medium border border-gray-300 bg-white px-[13px] py-2 text-xs text-black/80 cursor-pointer hover:bg-gray-100 hover:scale-105 hover:shadow-sm transition-transform duration-200" style={{ fontFamily: "inherit" }}
            >
              {chip.icon}
              <span>{chip.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Right Arrow */}
      <button
        onClick={() => scrollChips("right")}
        className="z-10 flex-shrink-0 rounded-full p-2 md:mr-2 mr-2 text-gray-600 transition cursor-pointer hover:bg-gray-100 rounded-full"
      >
        <ChevronRight size={18} />
      </button>
    </div>
  );
}


