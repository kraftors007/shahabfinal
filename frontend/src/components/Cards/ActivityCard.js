// "use client";
// import { useMemo, useState } from "react";
// import { Heart, MapPin, Info } from "lucide-react";
// import DetailsModal from "./DetailsModal";
// import Image from "next/image";

// export default function ActivityCard({
//   activity,
//   index,
//   onLikeClick,
//   onLocationSelect,
//     activeIndex,
//   setActiveIndex
// }) {
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [showModal, setShowModal] = useState(false);

//   const location = `${activity?.city || ""}, ${activity?.region || ""}`;

//     const [isHovered, setIsHovered] = useState(false);
//     const handleClick = () => {
//     setActiveIndex(index);       // Set this as the active card
//     onLocationSelect?.(location);
//   };

//   const isActive = activeIndex === index;   // Only 1 active at a time


//   // ⭐ INDEX 1 & 9 — YELLOW BORDER
//   const highlightIndexes = [1, 8];
//   const borderClass = highlightIndexes.includes(index)
//     ? "border-yellow-400 border-t-4"
//     : "border-gray-300";

//   const images = useMemo(() => {
//      if (!activity) return [
//       "/assets/CardsImages/img2.jpg",
//       "/assets/CardsImages/img3.jpg",
//       "/assets/CardsImages/img4.jpg",
//     ];
//     const fallbacks = [
//       "/assets/CardsImages/img2.jpg",
//       "/assets/CardsImages/img3.jpg",
//       "/assets/CardsImages/img4.jpg",
//     ];
//     const imgs = activity.images && activity.images.length > 0 ? activity.images : fallbacks;
//     return imgs.slice(0, 4);
//   }, [activity]);

//   const prev = (e) => {
//     e.stopPropagation();
//     if (currentIndex === 0) return;
//     setCurrentIndex((i) => i - 1);
//   };

//   const next = (e) => {
//     e.stopPropagation();
//     if (currentIndex === images.length - 1) return;
//     setCurrentIndex((i) => i + 1);
//   };

//   const colorClasses = [
//     "text-blue-800 bg-blue-100",
//     "text-amber-950 bg-amber-400",
//     "text-green-800 bg-green-100",
//     "text-green-800 bg-green-100",
//   ];
//   const colorClass = colorClasses[index % colorClasses.length];

//   return (
//     <div
//       className={`
//         group overflow-hidden rounded-xl border border-gray-300
//         bg-white transition-shadow hover:shadow-md cursor-pointer
//       `} onClick={() => {
//     onLocationSelect(`${activity.city}, ${activity.region}`);
//     handleClick();
//   }}
//   onMouseEnter={() => setIsHovered(true)}
//   onMouseLeave={() => setIsHovered(false)}
//     >
//       <div className="relative h-35 sm:h-50 md:h-35 2xl:h-56 w-full overflow-hidden bg-gray-200">

//         {/* SLIDES */}
//         <div className="relative h-full w-full overflow-hidden">
//           {images.map((img, i) => {
//             let position = "translate-x-full";
//             if (i === currentIndex) position = "translate-x-0";
//             else if (i < currentIndex) position = "-translate-x-full";

//             return (
//               <Image
//                 key={i}
//                 src={img}
//                 alt=""
//                 height={200}
//                 width={200}
//                 className={`
//                   absolute top-0 left-0 h-full w-full object-cover
//                   transition-transform duration-500 ease-out
//                   ${position}
//                   ${i === currentIndex ? "group-hover:scale-105" : ""}
//                 `}
//               />
//             );
//           })}
//         </div>

//         {/* ❌ NO ARROWS — SHOW CENTER ICON */}

//     {(isHovered || isActive) && (
//           <div className="absolute inset-0 flex items-center justify-center z-40 pointer-events-none">
//             <div className="flex items-center gap-4 bg-black/40 p-2 rounded-[10px] pointer-events-auto">
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 width="24"
//                 height="24"
//                 viewBox="0 0 24 24"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth="2"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 className="lucide lucide-image h-6 w-6 text-white"
//               >
//                 <rect width="18" height="18" x="3" y="3" rx="2" ry="2"></rect>
//                 <circle cx="9" cy="9" r="2"></circle>
//                 <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"></path>
//               </svg>
//             </div>
//           </div>

//     )}

//         {/* LEFT ARROW */}

//           <button
//             onClick={prev}
//             className="absolute left-2 top-1/2 -translate-y-1/2 z-40 h-8 w-8 rounded-full flex items-center justify-center bg-black/35 text-white hover:bg-black/55 cursor-pointer"
//           >
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               width="18"
//               height="18"
//               viewBox="0 0 24 24"
//               fill="none"
//               stroke="currentColor"
//               strokeWidth="2"
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               className="h-3.5 w-3.5"
//             >
//               <path d="m12 19-7-7 7-7"></path>
//               <path d="M19 12H5"></path>
//             </svg>
//           </button>


//         {/* RIGHT ARROW */}

//           <button
//             onClick={next}
//             className="absolute right-2 top-1/2 -translate-y-1/2 z-40 h-8 w-8 rounded-full flex items-center justify-center bg-black/35 text-white hover:bg-black/55 cursor-pointer"
//           >
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               width="18"
//               height="18"
//               viewBox="0 0 24 24"
//               fill="none"
//               stroke="currentColor"
//               strokeWidth="2"
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               className="h-3.5 w-3.5"
//             >
//               <path d="M5 12h14"></path>
//               <path d="m12 5 7 7-7 7"></path>
//             </svg>
//           </button>


//         {/* TAG BADGE */}
//         {activity?.category && (
//           <button
//             type="button"
//             className={`absolute left-3 top-3 z-30 rounded-full px-2 py-0.5 font-semibold md:text-[12px] 2xl:text-[15px] text-[11px] ${colorClass} hover:bg-blue-400 cursor-pointer shadow-sm`}
//           >
//             {activity.category}
//           </button>
//         )}

//         {/* HEART */}
//        <button
//   type="button"
//   aria-label="Like"
//   onClick={onLikeClick}

//   className="absolute right-2 hidden md:block top-2 z-30 rounded-full p-2 text-white shadow-sm bg-black/40 hover:bg-black/60 cursor-pointer transition-transform duration-500 ease-ou"
// >

//           <Heart size={20} />
//         </button>

//         {/* LOCATION */}
//         <button className="absolute left-3 bottom-2 z-30 text-white">
//           <div className="mt-2.5 flex items-center gap-1 text-[15px] font-[700] text-white">

// <MapPin size={14} strokeWidth={3} className="text-white" />

//           <span className="truncate">{`${activity?.city || ""}, ${activity?.region || ""}`}</span>
//           </div>
//         </button>
//       </div>

//       {/* CARD DETAILS */}
//       <div className="p-4">
//         {/* <div className="mb-1 text-[10px] font-semibold text-emerald-700">
//           Experiences & Activities
//         </div> */}

//         <h3 className="line-clamp-1 text-[16px] font-semibold text-gray-800">
//            {activity?.title || "Loading..."}
//         </h3>

//           {activity?.description && (
//           <p className="mt-2 line-clamp-2 text-[14px] text-gray-500">{activity.description}</p>
//         )}

//         {/* <div className="mt-2.5 flex items-center gap-1 text-[11px] text-gray-600">
//           <MapPin size={14} />
//           <span className="truncate">{location}</span>
//         </div> */}

//         <div className="mt-2.5 flex justify-between items-center">
//           <button
//             onClick={() => setShowModal(true)}
//             className="rounded-[8px] border border-gray-200 px-2.5 py-2 text-[11px] text-gray-700 hover:bg-gray-100 flex items-center gap-1 cursor-pointer"
//           >
//            <Info size={16} />
//             Details
//           </button>
//            <button
//   type="button"
//   aria-label="Like"
//   onClick={onLikeClick}
//   className="right-2 md:hidden top-2 rounded-full items-center flex p-[8px] h-[30px] w-[30px] text-white shadow-sm bg-black/40 hover:bg-black/60 cursor-pointer transition-transform duration-500 ease-ou"
// >
//             <Heart size={18} />
//           </button>
//         </div>
//       </div>

//       {/* MODAL */}
//       {showModal && (
//         <DetailsModal
//           onClose={() => setShowModal(false)}
//          title={activity?.title}
//           subtitle={activity?.description}
//           location={`${activity?.city || ""}, ${activity?.region || ""}`}
//           images={images}
//         />
//       )}
//     </div>
//   );
// }
// "use client";
// import { useMemo, useState, useEffect } from "react";
// import { Heart, MapPin, Info } from "lucide-react";
// import DetailsModal from "./DetailsModal";
// import Image from "next/image";

// export default function ActivityCard({
//   activity,
//   index,
//   onLocationSelect,
//   activeIndex,
//   setActiveIndex
// }) {
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [showModal, setShowModal] = useState(false);
//   const [isFavorite, setIsFavorite] = useState(false);
//   const [isHovered, setIsHovered] = useState(false);

//   const location = `${activity?.city || ""}, ${activity?.region || ""}`;
//   const isActive = activeIndex === index;

//   // ⭐ Load initial favorite state
//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (!token || !activity?._id) return;

//     fetch(`${process.env.NEXT_PUBLIC_API_URL}favorites`, {
//       headers: { Authorization: `Bearer ${token}` },
//     })
//       .then((res) => res.json())
//       .then((data) => {
//         if (data.success && data.data?.some(fav => fav.activityId === activity._id)) {
//           setIsFavorite(true);
//         }
//       })
//       .catch((err) => console.error(err));
//   }, [activity]);

//   // ⭐ Toggle favorite
//   const handleFavoriteClick = async (e) => {
//     e.stopPropagation();

//     const token = localStorage.getItem("token");
//     if (!token) {
//       // alert("You need to login first!");
//       return;
//     }

//     try {
//       const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}favorites/toggle`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify({ activityId: activity._id }),
//       });

//       const data = await res.json();

//       if (data.success) {
//         setIsFavorite(data.favorite); // update heart icon instantly
//       } else {
//         alert("Something went wrong");
//       }
//     } catch (err) {
//       console.error("Favorite error", err);
//     }
//   };

//   const images = useMemo(() => {
//     if (!activity) return ["/assets/CardsImages/img2.jpg","/assets/CardsImages/img3.jpg","/assets/CardsImages/img4.jpg"];
//     const fallbacks = ["/assets/CardsImages/img2.jpg","/assets/CardsImages/img3.jpg","/assets/CardsImages/img4.jpg"];
//     const imgs = activity.images?.length > 0 ? activity.images : fallbacks;
//     return imgs.slice(0, 4);
//   }, [activity]);

//   const prev = (e) => { e.stopPropagation(); if(currentIndex>0) setCurrentIndex(i=>i-1); };
//   const next = (e) => { e.stopPropagation(); if(currentIndex<images.length-1) setCurrentIndex(i=>i+1); };

//   return (
//     <div
//       className="group overflow-hidden rounded-xl border border-gray-300 bg-white transition-shadow hover:shadow-md cursor-pointer"
//       onClick={() => { onLocationSelect(location); setActiveIndex(index); }}
//       onMouseEnter={() => setIsHovered(true)}
//       onMouseLeave={() => setIsHovered(false)}
//     >
//       {/* IMAGE SLIDER */}
//       <div className="relative h-35 sm:h-50 md:h-35 2xl:h-56 w-full overflow-hidden bg-gray-200">
//         {images.map((img, i) => {
//           let position = "translate-x-full";
//           if (i === currentIndex) position = "translate-x-0";
//           else if (i < currentIndex) position = "-translate-x-full";
//           return (
//             <Image key={i} src={img} alt="" height={200} width={200}
//               className={`absolute top-0 left-0 h-full w-full object-cover transition-transform duration-500 ease-out ${position}`} />
//           );
//         })}

//         {/* LEFT / RIGHT ARROWS */}
//         <button onClick={prev} className="absolute left-2 top-1/2 -translate-y-1/2 z-40 h-8 w-8 rounded-full flex items-center justify-center bg-black/35 text-white hover:bg-black/55">
//           <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5"><path d="m12 19-7-7 7-7"></path><path d="M19 12H5"></path></svg>
//         </button>
//         <button onClick={next} className="absolute right-2 top-1/2 -translate-y-1/2 z-40 h-8 w-8 rounded-full flex items-center justify-center bg-black/35 text-white hover:bg-black/55">
//           <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
//         </button>

//         {/* HEART ICON */}
//         <button onClick={handleFavoriteClick} className="absolute right-2 top-2 z-30 rounded-full p-2 text-white shadow-sm bg-black/40 hover:bg-black/60">
//           <Heart size={20} fill={isFavorite ? "none" : "transparent"} stroke="white"/>
//         </button>

//         {/* LOCATION */}
//         <button className="absolute left-3 bottom-2 z-30 text-white">
//           <div className="flex items-center gap-1 text-[15px] font-[700]">
//             <MapPin size={14} strokeWidth={3} className="text-white"/>
//             <span className="truncate">{location}</span>
//           </div>
//         </button>
//       </div>

//       {/* DETAILS */}
//       <div className="p-4">
//         <h3 className="line-clamp-1 text-[16px] font-semibold text-gray-800">{activity?.title}</h3>
//         {activity?.description && <p className="mt-2 line-clamp-2 text-[14px] text-gray-500">{activity.description}</p>}
//         <button onClick={() => setShowModal(true)} className="mt-2.5 rounded-[8px] border border-gray-200 px-2.5 py-2 text-[11px] text-gray-700 hover:bg-gray-100 flex items-center gap-1">
//           <Info size={16}/> Details
//         </button>
//       </div>

//       {/* MODAL */}
//       {showModal && (
//         <DetailsModal onClose={() => setShowModal(false)} title={activity?.title} subtitle={activity?.description} location={location} images={images}/>
//       )}
//     </div>
//   );
// }
"use client";
import { useMemo, useState, useEffect } from "react";
import { Heart, MapPin, Info } from "lucide-react";
import DetailsModal from "./DetailsModal";
import Image from "next/image";


export default function ActivityCard({
  activity,
  index,
  onLocationSelect,
  activeIndex,
  setActiveIndex,
  openLoginModal,

}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const location = `${activity?.city || ""}, ${activity?.region || ""}`;
  const isActive = activeIndex === index;

  /* ----------------------------------------------------
     ⭐ LOAD FAVORITE STATE (BACKEND = SOURCE OF TRUTH)
  ---------------------------------------------------- */
  // useEffect(() => {
  //   const token = localStorage.getItem("token");

  //   if (!token || !activity?._id) {
  //     setIsFavorite(false);
  //     return;
  //   }

  //   fetch(`${process.env.NEXT_PUBLIC_API_URL}favorites`, {
  //     headers: {
  //       Authorization: `Bearer ${token}`,
  //     },
  //   })
  //     .then((res) => res.json())
  //     .then((data) => {
  //       const fav = data?.success
  //         ? data.data?.some((f) => f.activityId === activity._id)
  //         : false;

  //       setIsFavorite(fav); // ✅ always sync
  //     })
  //     .catch(() => setIsFavorite(false));
  // }, [activity?._id]);
  useEffect(() => {
    let cancelled = false;

    const loadFavorites = async () => {
      const token = localStorage.getItem("token");

      if (!token || !activity?._id) {
        if (!cancelled) setIsFavorite(false);
        return;
      }

      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}favorites`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await res.json();

        if (!cancelled) {
          const fav = data?.success
            ? data.data?.some((f) => f.activityId === activity._id)
            : false;

          setIsFavorite(fav);
        }
      } catch {
        if (!cancelled) setIsFavorite(false);
      }
    };

    loadFavorites();

    return () => {
      cancelled = true;
    };
  }, [activity?._id]);

  /* ----------------------------------------------------
     ⭐ TOGGLE FAVORITE
  ---------------------------------------------------- */
  // const handleFavoriteClick = async (e) => {
  //   e.stopPropagation();

  //   const token = localStorage.getItem("token");
  //   if (!token) return;

  //   try {
  //     const res = await fetch(
  //       `${process.env.NEXT_PUBLIC_API_URL}favorites/toggle`,
  //       {
  //         method: "POST",
  //         headers: {
  //           "Content-Type": "application/json",
  //           Authorization: `Bearer ${token}`,
  //         },
  //         body: JSON.stringify({ activityId: activity._id }),
  //       }
  //     );

  //     const data = await res.json();

  //     if (data.success) {
  //       setIsFavorite(data.favorite); // ✅ instant UI update
  //     }
  //   } catch (err) {
  //     console.error("Favorite error", err);
  //   }
  // };
  const handleFavoriteClick = async (e) => {
    e.stopPropagation();

    const token = localStorage.getItem("token");
    if (!token) {
      // Open login modal if user is not logged in
      if (openLoginModal) openLoginModal();
      return;
    }

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}favorites/toggle`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ activityId: activity._id }),
        }
      );

      const data = await res.json();

      if (data.success) {
        setIsFavorite(data.favorite); // ✅ instant UI update
      }
    } catch (err) {
      console.error("Favorite error", err);
    }
  };

  /* ----------------------------------------------------
     IMAGES
  ---------------------------------------------------- */
  const images = useMemo(() => {
    if (!activity)
      return [
        "/assets/CardsImages/img2.jpg",
        "/assets/CardsImages/img3.jpg",
        "/assets/CardsImages/img4.jpg",
      ];

    const fallbacks = [
      "/assets/CardsImages/img2.jpg",
      "/assets/CardsImages/img3.jpg",
      "/assets/CardsImages/img4.jpg",
    ];

    const imgs = activity.images?.length ? activity.images : fallbacks;
    return imgs.slice(0, 4);
  }, [activity]);

  const prev = (e) => {
    e.stopPropagation();
    if (currentIndex > 0) setCurrentIndex((i) => i - 1);
  };

  const next = (e) => {
    e.stopPropagation();
    if (currentIndex < images.length - 1) setCurrentIndex((i) => i + 1);
  };

  /* ----------------------------------------------------
     CATEGORY COLORS
  ---------------------------------------------------- */
  const categoryColors = {
    "Places & Attractions": "bg-blue-100 text-blue-800",
    "Events & Entertainment": "bg-orange-100 text-orange-800",
    "Experiences & Activities": "bg-green-100 text-green-800",
    default: "bg-gray-100 text-gray-800",
  };

  const badgeColor = categoryColors[activity?.category] || categoryColors.default;

  return (
    <div
      className="group overflow-hidden rounded-xl border border-gray-300 bg-white transition-shadow hover:shadow-md cursor-pointer"
      onClick={() => {
        onLocationSelect(location);
        setActiveIndex(index);
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* IMAGE SLIDER */}
      <div className="relative h-35 sm:h-50 md:h-35 2xl:h-56 w-full overflow-hidden bg-gray-200">
        {images.map((img, i) => {
          let position = "translate-x-full";
          if (i === currentIndex) position = "translate-x-0";
          else if (i < currentIndex) position = "-translate-x-full";

          return (
            <Image
              key={i}
              src={img}
              unoptimized
              alt=""
              height={200}
              width={200}
              className={`absolute top-0 left-0 h-full w-full object-cover transition-transform duration-500 ease-out ${position} group-hover:scale-105`}
            />
          );
        })}

        {/* CATEGORY BADGE */}
        {activity?.category && (
          <span
            className={`absolute left-3 top-3 z-30 rounded-full px-2.5 py-1 text-[11px] font-semibold shadow-sm ${badgeColor}`}
          >
            {activity.category}
          </span>
        )}

        {/* ARROWS */}
        <button
          onClick={prev}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-40 h-8 w-8 rounded-full flex items-center justify-center bg-black/35 text-white hover:bg-black/55"
        >
          ‹
        </button>

        <button
          onClick={next}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-40 h-8 w-8 rounded-full flex items-center justify-center bg-black/35 text-white hover:bg-black/55"
        >
          ›
        </button>

        {/* ❤️ FAVORITE */}
        <button
          onClick={handleFavoriteClick}
          className={`absolute right-2 top-2 z-30 rounded-full p-2 shadow-sm transition-colors
            ${isFavorite ? "bg-blue-400 hover:bg-blue-500" : "bg-black/40 hover:bg-black/60"}`}
        >
          <Heart
            size={20}
            className="text-white"
            fill={isFavorite ? "currentColor" : "none"}
            stroke="currentColor"
          />
        </button>

        {/* LOCATION */}
        <div className="absolute left-3 bottom-2 z-30 text-white flex items-center gap-1 text-[15px] font-[700]">
          <MapPin size={14} strokeWidth={3} />
          <span className="truncate">{location}</span>
        </div>
      </div>

      {/* DETAILS */}
      <div className="p-4">
        <h3 className="line-clamp-1 text-[16px] font-semibold text-gray-800">
          {activity?.title}
        </h3>

        {activity?.description && (
          <p className="mt-2 line-clamp-2 text-[14px] text-gray-500">
            {activity.description}
          </p>
        )}

        <button
          onClick={(e) => {
            e.stopPropagation();
            setShowModal(true);
          }}
          className="mt-2.5 rounded-[8px] border border-gray-200 px-2.5 py-2 text-[11px] text-gray-700 hover:bg-gray-100 flex items-center gap-1"
        >
          <Info size={16} /> Details
        </button>
      </div>

      {/* MODAL */}
      {showModal && (
        <DetailsModal
          onClose={() => setShowModal(false)}
          title={activity?.title}
          subtitle={activity?.description}
          location={location}
          images={images}
        />
      )}
    </div>
  );
}
