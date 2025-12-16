"use client";

import { useEffect, useRef, useState } from "react";
import { MapPin, Search, X, ChevronLeft, ChevronRight, Locate } from "lucide-react";
import CategoryChipsSlider from "./CategoryChipsSlider"; // 👈 import added

export default function SearchCapsule({isMapView}) {
  const [openMobileModal, setOpenMobileModal] = useState(false);
  const [openPanel, setOpenPanel] = useState(null);
  const [whereValue, setWhereValue] = useState("");
  const [whatValue, setWhatValue] = useState("");
  const [whenValue, setWhenValue] = useState("");

  const wrapperRef = useRef(null);
  // const dateInputRef = useRef(null);
    const [calendarMonth, setCalendarMonth] = useState(new Date());

  useEffect(() => {
    function handleClickOutside(e) {
      if (!wrapperRef.current) return;
      if (!wrapperRef.current.contains(e.target)) {
        setOpenPanel(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

    const formatDate = (date) =>
    date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

    const getCalendarDays = () => {
    const year = calendarMonth.getFullYear();
    const month = calendarMonth.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();

    const days = [];
    for (let i = 0; i < firstDay; i++) days.push(null);
    for (let d = 1; d <= totalDays; d++) days.push(d);
    return days;
  };

  const days = getCalendarDays();

  const popularLocations = [
    "Bari",
    "Lecce",
    "Brindisi",
    "Taranto",
    "Foggia",
    "Andria",
  ];

  const categories = [
    "Beach (free-access)",
    "Beach Club",
    "Castles",
    "Museums",
    "Natural Reserves",
    "Zoo",
    "Aquarium",
    "Caves",
    "Sea Caves",
    "Towers",
    "Harbors",
  ];

  const categoryGroups = [
    "Places & Attractions",
    "Events & Entertainment",
    "Experiences & Activities",
  ];

  const popularSearches = [
    "Wine Tasting",
    "Beach",
    "Museum",
    "Castle",
    "Boat Trip",
    "Cooking Class",
  ];

  return (
    <div
      ref={wrapperRef}
      className={`mx-auto w-full max-w-[98%] md:pb-1 2xl:max-w-[88%] rounded-2xl bg-white md:shadow-lg md:hover:shadow-xl transform transition-all duration-300 md:mt-3.5 hover:scale-105 mb-5 ${openMobileModal ? "shadow-lg" : "shadow-none"}`}
    >
      {/* === Top Search Capsule === */}
      <div className="flex mt-4 items-stretch hidden md:flex shadow-lg py-1 rounded-full border border-gray-300 mx-auto max-w-4xl overflow-visible relative">
       {/* === Where === */}
<div className="flex-1 flex items-center gap-2 border-r border-gray-200 px-4 py-2.5 relative min-w-[200px]">
  <div className="flex-1">
    <div className="text-xs font-semibold text-gray-900 ml-2">Where</div>

    <div className="flex items-center">
      <button
        type="button"
        onClick={() => setOpenPanel(openPanel === "where" ? null : "where")}
        className="flex-1 text-left text-sm text-gray-600 ml-2 pr-2 focus:outline-none cursor-pointer"
      >
        {whereValue || "Search location"}
      </button>

      {whereValue && (
        <button
          className="ml-1"
          onClick={() => setWhereValue("")}
        >
          <X size={16} className="text-gray-400 hover:text-gray-600 cursor-pointer" />
        </button>
      )}
    </div>
  </div>

  {openPanel === "where" && (
    <div className="absolute left-0 top-[110%] z-30 w-[400px] rounded-xl border border-gray-200 bg-white p-3 shadow-xl">
      <button
        className="flex w-full items-center gap-2 rounded-xl border-2 border-dotted border-gray-200 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
        onClick={() => {
          setWhereValue("Use my Current Location");
          setOpenPanel(null);
        }}
      >
        <Locate size={16} className="text-gray-500" />
        Use my Current Location
      </button>

      {/* <div className="my-2 border-t border-gray-100"></div> */}

      <div className="text-sm font-semibold mt-2.5 text-[#4f555f] mb-2">
        Popular Locations
      </div>

      <div className="grid grid-cols-2 gap-2">
        {popularLocations.map((loc) => (
          <span
            key={loc}
            className="rounded-lg px-2 py-1 text-sm text-gray-700 hover:border-blue-300 hover:bg-blue-50 cursor-pointer"
            onClick={() => {
              setWhereValue(loc);
              setOpenPanel(null);
            }}
          >
            {loc}
          </span>
        ))}
      </div>
    </div>
  )}
</div>


        {/* === What === */}
        <div className="flex-1 flex items-center gap-2 border-r border-gray-200 px-4 py-1 relative min-w-[200px]">
          <div className="flex-1">
            <div className="text-xs font-semibold text-gray-900 ml-2">What</div>
           <div className="flex items-center">
         <button
              type="button"
              onClick={() =>
                setOpenPanel(openPanel === "what" ? null : "what")
              }
              className="w-full text-left text-sm text-gray-600 ml-2 pr-2 focus:outline-none cursor-pointer"
            >
              {whatValue || "Search destinations & categories"}
            </button>
         {whatValue && (
        <button
          className="ml-1"
          onClick={() => setWhatValue("")}
        >
          <X size={16} className="text-gray-400 hover:text-gray-600 cursor-pointer" />
        </button>
      )}
    </div>
          </div>

          {openPanel === "what" && (
            <div className="absolute left-0 top-[110%] z-30 w-[390px] rounded-xl border border-gray-200 bg-white p-4 shadow-xl">
              <div className="text-[15px] font-semibold text-[#4f555f] mb-2">
                Categories
              </div>
              <div className="space-y-2">
                {categoryGroups.map((group) => (
                  <label
                    key={group}
                    className="flex items-center border px-1 py-1 border-gray-200 rounded-md gap-2 text-sm text-gray-700"
                  >
                    <input
                      type="checkbox"
                      className="h-4 w-4 rounded border-gray-300 text-blue-500 focus:ring-0"
                      onChange={() => setWhatValue(group)}
                    />
                    {group}
                  </label>
                ))}
              </div>

              <div className="my-3 border-t border-gray-100"></div>

              <div className="text-xs font-semibold text-gray-500 mb-2">
                Popular Searches
              </div>
              <div className="grid grid-cols-2 gap-2">
                {popularSearches.map((item) => (
                  <button
                    key={item}
                    className="rounded-lg px-3 py-2 text-sm text-gray-700 hover:border-blue-300 hover:bg-blue-50 text-left"
                    onClick={() => {
                      setWhatValue(item);
                      setOpenPanel(null);
                    }}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

       {/* ========= WHEN (CUSTOM CALENDAR) ========= */}
        <div className="flex-1 flex items-center gap-2 px-4 py-1 relative min-w-[200px]">
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <div className="text-xs font-semibold text-gray-900 ml-2">
                When
              </div>
            </div>

           <div className="flex items-center">
             <button
              type="button"
              onClick={() => setOpenPanel(openPanel === "when" ? null : "when")}
              className="w-full text-left text-sm text-[#373D49] ml-2 pr-2 cursor-pointer"
            >
              {whenValue ? formatDate(new Date(whenValue)) : "Add dates"}
            </button>
             {whenValue && (
                <button
                  onClick={() => setWhenValue("")}
                  className="mr-10 text-gray-400 hover:text-gray-700 cursor-pointer"
                >
                  <X size={16} />
                </button>
              )}
           </div>
          </div>

          {/* Search Button */}
          <button  style={{background: "linear-gradient(90deg, #ffcba8, #f86392)"}} className="absolute cursor-pointer right-2 inline-flex h-10 w-10 items-center justify-center rounded-full text-white shadow-sm hover:opacity-90">
            <Search size={16} className="text-black"/>
          </button>

          {/* ===== POPUP CALENDAR ===== */}
          {openPanel === "when" && (
            <div className="absolute left-0 top-[110%] z-30 w-[260px] cursor-pointer rounded-xl border border-gray-200 bg-white p-4 shadow-xl">
              {/* Calendar Header */}
              <div className="flex justify-between items-center mb-3">
                <button className="cursor-pointer border border-gray-100 z-10 rounded-[8px] p-1 text-black/20 hover:text-black/50 hover:bg-gray-100 hover:border-gray-100"
                  onClick={() =>
                    setCalendarMonth(
                      new Date(
                        calendarMonth.getFullYear(),
                        calendarMonth.getMonth() - 1
                      )
                    )
                  }
                >
                  <ChevronLeft size={18} />
                </button>

                <div className="text-[15px] font-[700] text-[#4f555f]">
                  {calendarMonth.toLocaleString("en-US", {
                    month: "long",
                    year: "numeric",
                  })}
                </div>

                <button className="cursor-pointer border border-gray-100 z-10 rounded-[8px] p-1 text-black/20 hover:text-black/50 hover:bg-gray-100 hover:border-gray-100"
                  onClick={() =>
                    setCalendarMonth(
                      new Date(
                        calendarMonth.getFullYear(),
                        calendarMonth.getMonth() + 1
                      )
                    )
                  }
                >
                  <ChevronRight size={18} />
                </button>
              </div>

              {/* Calendar Grid */}
              <div className="grid grid-cols-7 text-center text-xs text-gray-500 mb-2">
                {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
                  <div key={d}>{d}</div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1 text-center">
                {days.map((day, i) => (
                  <div key={i}>
                    {day ? (
                      <button
                        className="w-8 h-8 rounded-full hover:bg-gray-200 text-sm cursor-pointer"
                        onClick={() => {
                          const selected = new Date(
                            calendarMonth.getFullYear(),
                            calendarMonth.getMonth(),
                            day
                          );
                          setWhenValue(selected.toISOString());
                          setOpenPanel(null);
                        }}
                      >
                        {day}
                      </button>
                    ) : (
                      <div className="w-8 h-8"></div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

       {/* ===== MOBILE Search Button ===== */}
      {!openMobileModal && (
        <div className="md:hidden flex justify-center mt-[5px]">
          <button style={{background: "linear-gradient(90deg, rgb(255, 163, 102) 0%, rgb(248, 99, 146) 100%)"}} onClick={() => setOpenMobileModal(true)}  
            className="h-10 rounded-full sm:w-[98%] w-[94%] flex items-center justify-center gap-2"
          >
            <Search size={16} className="text-white mr-1" />
            <span className="text-[17px] text-white font-medium">Start your search</span>
          </button>
          
        </div>
      )}

      {/* ===== MOBILE MODAL ===== */}
      {openMobileModal && (
        <div className="flex items-center justify-center md:hidden px-3 sm:px-0 mt-6">
          <div className="bg-white border border-gray-300 w-[87%] rounded-3xl p-4 relative animate-[fadeIn_0.25s_ease]">

            {/* Close Button */}
            <button
              className="absolute right-4 top-4"
              onClick={() => setOpenMobileModal(false)}
            >
              <X size={15} className="text-gray-700 absolute top-[-8px] right-[-8px]" />
            </button>

            <div className="space-y-4 mt-4">
              {/* WHERE */}
            <div className="flex-1 border-gray-200 border-b rounded-sm pb-1">
            <div className="text-xs font-semibold text-gray-900 ml-2">Where</div>
           <div className="flex items-center">
      <button
        type="button"
        onClick={() => setOpenPanel(openPanel === "where" ? null : "where")}
        className="flex-1 text-left text-sm text-gray-500 ml-2 pr-2 py-1 focus:outline-none cursor-pointer"
      >
        {whereValue || "Search location"}
      </button>

      {whereValue && (
        <button
          className="ml-1"
          onClick={() => setWhereValue("")}
        >
          <X size={16} className="text-gray-400 hover:text-gray-600 cursor-pointer" />
        </button>
      )}
    </div>
          </div>

          {openPanel === "where" && (
            <div className="absolute left-[-1px] top-[30%] z-30 w-[290px] rounded-xl border border-gray-200 bg-white p-3 shadow-xl">
              <button
                className="flex w-full items-center gap-2 rounded-xl border-2 border-dotted border-gray-200 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
                onClick={() => {
                  setWhereValue("Use my Current Location");
                  setOpenPanel(null);
                }}
              >
                <MapPin size={16} className="text-gray-500" />
                Use my Current Location
              </button>

              <div className="my-2 border-t border-gray-100"></div>

              <div className="text-sm font-semibold text-gray-700 mb-2">
                Popular Locations
              </div>
              <div className="grid grid-cols-2 gap-2">
                {popularLocations.map((loc) => (
                  <span
                    key={loc}
                    className="rounded-lg px-2 py-1 text-sm text-gray-700 hover:border-blue-300 hover:bg-blue-50 cursor-pointer"
                    onClick={() => {
                      setWhereValue(loc);
                      setOpenPanel(null);
                    }}
                  >
                    {loc}
                  </span>
                ))}
              </div>
            </div>
          )}

              {/* WHAT */}
             <div className="flex-1 border-gray-200 border-b rounded-sm pb-1">
            <div className="text-xs font-semibold text-gray-900 ml-2">What</div>
         
            <div className="flex items-center">
         <button
              type="button"
              onClick={() =>
                setOpenPanel(openPanel === "what" ? null : "what")
              }
              className="w-full text-left text-sm text-gray-500 ml-2 pr-2 py-1 focus:outline-none cursor-pointer"
            >
              {whatValue || "Search destinations & categories"}
            </button>
         {whatValue && (
        <button
          className="ml-1"
          onClick={() => setWhatValue("")}
        >
          <X size={16} className="text-gray-400 hover:text-gray-600 cursor-pointer" />
        </button>
      )}
    </div>
          </div>

          {openPanel === "what" && (
            <div className="absolute left-[-1px] top-[52%] z-30 w-[290px] rounded-xl border border-gray-200 bg-white p-4 shadow-xl">
              <div className="text-md font-semibold text-gray-700 mb-2">
                Categories
              </div>
              <div className="space-y-2">
                {categoryGroups.map((group) => (
                  <label
                    key={group}
                    className="flex items-center border px-1 py-1 border-gray-200 rounded-md gap-2 text-sm text-gray-700"
                  >
                    <input
                      type="checkbox"
                      className="h-4 w-4 rounded border-gray-300 text-blue-500 focus:ring-0"
                      onChange={() => setWhatValue(group)}
                    />
                    {group}
                  </label>
                ))}
              </div>

              <div className="my-3 border-t border-gray-100"></div>

              <div className="text-xs font-semibold text-gray-500 mb-2">
                Popular Searches
              </div>
              <div className="grid grid-cols-2 gap-2">
                {popularSearches.map((item) => (
                  <button
                    key={item}
                    className="rounded-lg px-3 py-2 text-sm text-gray-700 hover:border-blue-300 hover:bg-blue-50 text-left"
                    onClick={() => {
                      setWhatValue(item);
                      setOpenPanel(null);
                    }}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}

              <p className="text-xs font-semibold text-gray-900 mb-1">When</p>
              {/* WHEN */}
               <div className="flex items-center">
                
             <button
              type="button"
              onClick={() => setOpenPanel(openPanel === "when" ? null : "when")}
              className="w-full text-left text-sm text-[#373D49] ml-2 pr-2 py-1 cursor-pointer"
            >
              {whenValue ? formatDate(new Date(whenValue)) : "Add dates"}
            </button>
             {whenValue && (
                <button
                  onClick={() => setWhenValue("")}
                  className="mr-10 text-gray-400 hover:text-gray-700 cursor-pointer cursor-pointer"
                >
                  <X size={16} />
                </button>
              )}
           </div>

                {/* ===== POPUP CALENDAR ===== */}
          {openPanel === "when" && (
            <div className="absolute left-0 top-[82%] z-30 w-[285px] cursor-pointer rounded-xl border border-gray-200 bg-white p-4 shadow-xl">
              {/* Calendar Header */}
              <div className="flex justify-between items-center mb-3">
                <button className="cursor-pointer border border-gray-100 z-10 rounded-[8px] p-1 text-black/20 hover:text-black/50 hover:bg-gray-100 hover:border-gray-100"
                  onClick={() =>
                    setCalendarMonth(
                      new Date(
                        calendarMonth.getFullYear(),
                        calendarMonth.getMonth() - 1
                      )
                    )
                  }
                >
                  <ChevronLeft size={20} />
                </button>

                <div className="font-semibold text-gray-500">
                  {calendarMonth.toLocaleString("en-US", {
                    month: "long",
                    year: "numeric",
                  })}
                </div>

                <button className="cursor-pointer border border-gray-100 z-10 rounded-[8px] p-1 text-black/20 hover:text-black/50 hover:bg-gray-100 hover:border-gray-100"
                  onClick={() =>
                    setCalendarMonth(
                      new Date(
                        calendarMonth.getFullYear(),
                        calendarMonth.getMonth() + 1
                      )
                    )
                  }
                >
                  <ChevronRight size={20} />
                </button>
              </div>

              {/* Calendar Grid */}
              <div className="grid grid-cols-7 text-center text-xs text-gray-500 mb-2">
                {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
                  <div key={d}>{d}</div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1 text-center">
                {days.map((day, i) => (
                  <div key={i}>
                    {day ? (
                      <button
                        className="w-8 h-8 rounded-full hover:bg-gray-200 text-sm cursor-pointer"
                        onClick={() => {
                          const selected = new Date(
                            calendarMonth.getFullYear(),
                            calendarMonth.getMonth(),
                            day
                          );
                          setWhenValue(selected.toISOString());
                          setOpenPanel(null);
                        }}
                      >
                        {day}
                      </button>
                    ) : (
                      <div className="w-8 h-8"></div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

              {/* SEARCH BUTTON */}
              <button className="w-full h-11 flex items-center justify-center rounded-full bg-gradient-to-r from-yellow-200 to-pink-400 shadow-md">
                <Search size={20} className="text-black" />
              </button>
            </div>
          </div>
        </div>
      )}

<div>
  {!isMapView && openMobileModal && (
    <CategoryChipsSlider categories={categories} />
  )}
</div>


    {/* === Bottom Chips Section === */}
{!isMapView && (
  <div className="hidden md:block md:ps-2"> 
    <CategoryChipsSlider categories={categories} />
  </div>
)}

{isMapView && (
  <CategoryChipsSlider categories={categories} />
)}

    
    </div>
  );
}
