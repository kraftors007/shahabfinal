"use client";
import { X, MapPin, ChevronLeft, ChevronRight, Share, Flag } from "lucide-react";
import { useState, useEffect } from "react";
import Image from "next/image";

export default function DetailsModal({ onClose, title, subtitle, location, images = [] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [closing, setClosing] = useState(true); // For closing animation
  useEffect(() => {
    setTimeout(() => setClosing(false), 10);

    // LOCK BODY SCROLL
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);



  const goNext = () => {
    if (currentIndex < images.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const goPrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const isFirst = currentIndex === 0;
  const isLast = currentIndex === images.length - 1;


  // CLOSE WITH ANIMATION
  const handleClose = () => {
    setClosing(true);
    setTimeout(() => {
      onClose();
    }, 400); // match animation timing
  };

  // CLOSE ON OUTSIDE CLICK
  const handleOverlayClick = (e) => {
    if (e.target.id === "modalOverlay") {
      handleClose();
    }
  };

  return (
    <div className="fixed inset-0 z-[9999] flex justify-end" id="modalOverlay" onClick={handleOverlayClick}>

      {/* ENTIRE PANEL SCROLLS */}
      {/* <div className="h-full w-[300px] bg-white shadow-xl animate-slideLeft overflow-y-auto"> */}
      <div
        className={`h-full w-[300px] bg-white shadow-xl overflow-y-auto transform 
        ${closing ? "translate-x-full" : "translate-x-0"} 
        transition-transform duration-500 ease-in-out`}
      >

        {/* IMAGE SLIDER */}
        <div className="relative h-58 w-full overflow-hidden bg-black">

          {/* SLIDER */}
          <div
            className="flex h-full w-full transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {images.map((img, i) => (
              <Image
                key={i}
                src={img}
                height={100}
                width={100}
                className="h-full w-full flex-shrink-0 object-cover"
                alt={`image-${i}`}
              />
            ))}
          </div>

          {/* Close */}
          <button

            onClick={handleClose}
            className="absolute right-3 top-3 rounded-full bg-white text-black p-2 shadow-md z-20 cursor-pointer "
          >
            <X size={18} />
          </button>

          {/* LEFT ARROW */}
          <button
            onClick={goPrev}
            className="absolute top-1/2 left-3 -translate-y-1/2 p-2 rounded-full shadow z-20 bg-black/35 text-white hover:bg-black/55 cursor-pointer">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3.5 w-3.5"
            >
              <path d="m12 19-7-7 7-7"></path>
              <path d="M19 12H5"></path>
            </svg>
          </button>


          {/* RIGHT ARROW */}
          <button
            onClick={goNext}
            className="absolute top-1/2 right-3 -translate-y-1/2 p-2 rounded-full shadow z-20 bg-black/35 text-white hover:bg-black/55 cursor-pointer">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3.5 w-3.5"
            >
              <path d="M5 12h14"></path>
              <path d="m12 5 7 7-7 7"></path>
            </svg>
          </button>
        </div>

        {/* CONTENT */}
        <div className="p-4">

          <h2 className="text-xl font-semibold text-gray-700">{title}</h2>

          <div className="flex items-start gap-2 mt-2 text-gray-600 text-sm">
            <MapPin size={14} />
            <span>{location}</span>
          </div>

          {/* TAGS */}
          <div className="flex gap-2 mt-4">
            <span className="px-3 rounded-full py-[2px] text-xs bg-gray-100 font-semibold text-black/70">
              Places & Attractions
            </span>
            <span className="px-2 py-[2px] rounded-full text-xs bg-gray-50 text-gray-700 border border-gray-300">
              Beach
            </span>
          </div>

          {/* DESCRIPTION */}
          <h3 className="mt-5 mb-1 font-semibold text-gray-700 text-[16px]">Description</h3>
          <p className="text-sm text-gray-600">
            {subtitle ||
              "Enjoy a perfect day at one of Italy's most beautiful beaches with crystal clear waters."}
          </p>


          <hr className="my-5 border-gray-300" />

          {/* LINKS */}
          <div className="mt-5 space-y-3 text-sm text-gray-700">

            <div className="flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-globe h-4 w-4 text-gray-500" data-lov-id="src/components/ActivityDetails.tsx:131:18" data-lov-name="Globe" data-component-path="src/components/ActivityDetails.tsx" data-component-line="131" data-component-file="ActivityDetails.tsx" data-component-name="Globe" data-component-content="%7B%22className%22%3A%22h-4%20w-4%20text-gray-500%22%7D"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path><path d="M2 12h20"></path></svg>
              www.example.com
            </div>

            <div className="flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-phone h-4 w-4 text-gray-500" data-lov-id="src/components/ActivityDetails.tsx:140:18" data-lov-name="Phone" data-component-path="src/components/ActivityDetails.tsx" data-component-line="140" data-component-file="ActivityDetails.tsx" data-component-name="Phone" data-component-content="%7B%22className%22%3A%22h-4%20w-4%20text-gray-500%22%7D"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
              +123 456 7890
            </div>

            <div className="flex items-center gap-2 text-blue-600 cursor-pointer text-gray-700">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-external-link h-4 w-4 text-gray-500" data-lov-id="src/components/ActivityDetails.tsx:151:18" data-lov-name="ExternalLink" data-component-path="src/components/ActivityDetails.tsx" data-component-line="151" data-component-file="ActivityDetails.tsx" data-component-name="ExternalLink" data-component-content="%7B%22className%22%3A%22h-4%20w-4%20text-gray-500%22%7D"><path d="M15 3h6v6"></path><path d="M10 14 21 3"></path><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path></svg>
              View on Google Maps
            </div>

          </div>

          {/* SUITABLE FOR */}
          <h3 className="mt-6 mb-2 font-semibold flex items-center text-sm text-gray-700">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-users h-4 w-4 mr-1" data-lov-id="src/components/ActivityDetails.tsx:160:20" data-lov-name="Users" data-component-path="src/components/ActivityDetails.tsx" data-component-line="160" data-component-file="ActivityDetails.tsx" data-component-name="Users" data-component-content="%7B%22className%22%3A%22h-4%20w-4%20mr-1%22%7D"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
            Suitable for</h3>

          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 rounded-full text-xs bg-gray-50 text-gray-700 border border-gray-300">
              Family with Kids
            </span>
            <span className="px-3 py-1 rounded-full text-xs bg-gray-50 text-gray-700 border border-gray-300">
              Couple
            </span>
            <span className="px-3 py-1 rounded-full text-xs bg-gray-50 text-gray-700 border border-gray-300">
              Single
            </span>
          </div>

          <hr className="my-5 mt-12 border-gray-300" />

          {/* ACTION BUTTONS */}
          <div className="flex justify-between gap-2">

            <button className="flex-1 py-2 bg-gray-50 text-blue-700 border border-blue-200 rounded-xl text-[13px] flex items-center justify-center gap-1">
              <Share size={14} />
              Share
            </button>

            <button className="flex-1 py-2 bg-purple-50 border border-purple-200 text-purple-700 rounded-xl text-[13px] flex items-center justify-center gap-1">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-triangle-alert h-3 w-3" data-lov-id="src/components/ActivityDetails.tsx:219:18" data-lov-name="AlertTriangle" data-component-path="src/components/ActivityDetails.tsx" data-component-line="219" data-component-file="ActivityDetails.tsx" data-component-name="AlertTriangle" data-component-content="%7B%22className%22%3A%22h-3%20w-3%22%7D"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"></path><path d="M12 9v4"></path><path d="M12 17h.01"></path></svg>
              Like
            </button>

            <button className="flex-1 py-2.5 bg-red-50 border border-red-200 text-red-700 rounded-xl text-[13px] flex items-center justify-center gap-1">
              <Flag size={14} />
              Report
            </button>

          </div>

        </div>

      </div>
    </div>
  );
}
