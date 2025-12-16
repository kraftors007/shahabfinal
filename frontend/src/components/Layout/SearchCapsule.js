"use client";

import { useEffect, useRef, useState } from "react";
import { MapPin, Search, X, ChevronLeft, ChevronRight, Locate , Check} from "lucide-react";
import CategoryChipsSlider from "./CategoryChipsSlider"; // 👈 import added

export default function SearchCapsule({isMapView, onModalToggle}) {
  const [openMobileModal, setOpenMobileModal] = useState(false);
  const [openPanel, setOpenPanel] = useState(null);
  const [whereValue, setWhereValue] = useState("");
  const [whatValue, setWhatValue] = useState("");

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
const [whenValue, setWhenValue] = useState(formatDate(new Date()));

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

const [selectedGroups, setSelectedGroups] = useState([]);

const toggleGroup = (group) => {
  setSelectedGroups((prev) =>
    prev.includes(group)
      ? prev.filter((item) => item !== group) // remove if already selected
      : [...prev, group] // add if not selected
  );

  setWhatValue(group);
};

  return (
    <div
      ref={wrapperRef}
      className={`mx-auto w-[94%] sm:w-full border border-gray-100 max-w-[98%] md:pb-1 2xl:max-w-[88%] rounded-2xl bg-white md:shadow-lg md:hover:shadow-xl transform transition-all duration-300 md:mt-20 mt-18 md:hover:scale-105 mb-3 ${openMobileModal ? "shadow-lg" : "shadow-none"}`}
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
        className={`flex-1 text-left text-sm ml-2 pr-2 focus:outline-none cursor-pointer ${whereValue ? "text-gray-600": "text-gray-400"}`}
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
    <div className="absolute left-0 top-[120%] md:h-54.5 z-30 w-[400px] rounded-xl border border-gray-200 bg-white p-3 shadow-xl">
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
              className={`w-full text-left text-sm ml-2 pr-2 focus:outline-none cursor-pointer ${whatValue ? "text-gray-600": "text-gray-400"}`}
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
            <div className="absolute left-0 top-[120%] z-30 w-[390px] rounded-xl md:h-84.5 border border-gray-200 bg-white p-4 shadow-xl">
              <div className="text-[15px] font-semibold text-[#4f555f] mb-2">
                Categories
              </div>
              <div className="space-y-2">
             {categoryGroups.map((group) => (
  <label
    key={group}
     onClick={() => toggleGroup(group)}
    className={`flex items-center border font-semibold px-1 py-1 rounded-[10px] gap-2 ps-2.5 text-sm  cursor-pointer hover:bg-gray-50
      ${selectedGroups.includes(group)? 'border-[#308ce8] bg-blue-50 text-[#308ce8]':'border-gray-200 text-black/70'}`}
  >
    <div
      onClick={() => toggleGroup(group)}
      className={`
        h-[16px] w-[16px] rounded-[4px] border-2 cursor-pointer flex items-center justify-center transition-all duration-200
        ${
          selectedGroups.includes(group)
            ? "bg-[#308ce8] border-[#308ce8] bor"
            : "border-gray-300 bg-transparent"
        }
      `}
    >
      {selectedGroups.includes(group) && (
        <Check size={10} className="text-white" />
      )}
    </div>

    {group}
  </label>
))}
              </div>

              <div className="my-3 border-t border-gray-100"></div>

              <div className="text-sm font-semibold text-black/70 mb-2">
                Popular Searches
              </div>
              <div className="grid grid-cols-2 gap-2">
                {popularSearches.map((item) => (
                  <button
                    key={item}
                    className="rounded-lg px-3 py-2 text-sm text-gray-700 hover:border-blue-300 hover:bg-gray-100 text-left cursor-pointer"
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
            <div className="absolute left-0 top-[120%] z-30 w-[260px] h-77 cursor-pointer rounded-xl border border-gray-200 bg-white p-4 shadow-xl">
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

              <div className="grid grid-cols-7 gap-3 text-center">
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
          <button style={{background: "linear-gradient(90deg, rgb(255, 163, 102) 0%, rgb(248, 99, 146) 100%)"}}  onClick={() => {
  setOpenMobileModal(true);
  onModalToggle(true);
}}
            className="h-10 rounded-[18px] sm:w-[98%] w-[94%] flex items-center justify-center gap-2"
          >
            <Search size={16} className="text-white mr-1" />
            <span className="text-[17px] text-white font-medium">Start your search</span>
          </button>
          
        </div>
      )}

      {/* ===== MOBILE MODAL ===== */}
      {openMobileModal && (
        <div className="flex items-center justify-center md:hidden px-3 sm:px-0 mt-7.5">
          <div className="bg-white border shadow-md border-gray-400 w-[90%] h-64.5 rounded-[16px] p-4 px-5 relative animate-[fadeIn_0.25s_ease]">

            {/* Close Button */}
            <button
              className="absolute right-4 top-4"
             onClick={() => {
  setOpenMobileModal(false);
  onModalToggle(false);
}}
            >
              <X size={15} className="text-gray-700 absolute top-[-8px] right-[-8px]" />
            </button>

            <div className="space-y-4 mt-2">
              {/* WHERE */}
            <div className="flex-1 border-gray-200 border-b rounded-sm pb-1">
            <div className="text-xs font-semibold text-gray-900 ml-2">Where</div>
           <div className="flex items-center">
      <button
        type="button"
        onClick={() => setOpenPanel(openPanel === "where" ? null : "where")}
        className={`flex-1 text-left text-sm ml-2 pr-2 py-1 focus:outline-none cursor-pointer ${whereValue ? "text-gray-600": "text-gray-400"}`}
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
            <div className="absolute left-[-1px] top-[30%] z-30 w-full rounded-xl border border-gray-200 bg-white p-3 shadow-xl">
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
              className={`w-full text-left text-sm ml-2 pr-2 py-1 focus:outline-none cursor-pointer ${whatValue ? "text-gray-600": "text-gray-400"}`}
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
            <div className="absolute left-[-1px] top-[52%] z-30 w-[100%] rounded-[12px] border border-gray-200 bg-white p-4 shadow-xl">
              <div className="text-md font-semibold text-gray-700 mb-2">
                Categories
              </div>
              <div className="space-y-2">
                {categoryGroups.map((group) => (
                 <label
    key={group}
     onClick={() => toggleGroup(group)}
     className={`flex items-center border font-semibold px-1 py-1 rounded-[10px] gap-2 ps-2.5 text-sm  cursor-pointer hover:bg-gray-50
      ${selectedGroups.includes(group)? 'border-[#308ce8] bg-blue-50 text-[#308ce8]':'border-gray-200 text-black/70'}`}
  >
    <div
      onClick={() => toggleGroup(group)}
      className={`
        h-[16px] w-[16px] rounded-[4px] border-2 cursor-pointer flex items-center justify-center transition-all duration-200
        ${
          selectedGroups.includes(group)
            ? "bg-[#308ce8] border-[#308ce8]"
            : "border-gray-300 bg-transparent"
        }
      `}
    >
      {selectedGroups.includes(group) && (
        <Check size={10} className="text-white" />
      )}
    </div>

    {group}
  </label>
                ))}
              </div>

              <div className="my-3 border-t border-gray-100"></div>

              <div className="text-sm font-semibold text-black/70 mb-2">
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

              <p className="text-xs font-semibold text-gray-900 mb-0 ps-2">When</p>
              {/* WHEN */}
               <div className="flex items-center m-0">
                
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
                  className="mr-2 text-gray-400 hover:text-gray-700 cursor-pointer cursor-pointer"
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
              <button className="w-full mt-1 h-10 flex items-center justify-center rounded-full shadow-md" style={{background: "linear-gradient(90deg, rgb(255, 203, 168), rgb(248, 99, 146))"}}>
                <Search size={20} className="text-black"  />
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
