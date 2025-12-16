"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import {
  Globe,
  Heart,
  Plus,
  Map as MapIcon,
  Minimize2,
  CheckCircle2,
  Circle,
  Menu,
  X,
  ChevronUp,
  ChevronDown,
  User,
  Settings,
  CircleCheckBig,
  LogOut,
} from "lucide-react";

import NavItem from "./NavItem";
const AddActivityModal = dynamic(() => import("./AddActivityModal"), { ssr: false });
// --- OUTSIDE the Header function in Header.js ---

// ----------------------------------------------------

export default function Header({
  isMapView = false,
  onToggleMapView,
  onLoginClick,
  onSignupClick,
  isLoggedIn = false,
  userImage = null,
  onLogoutClick = () => { },

  // ⭐ NEW PROPS FOR FAVORITES FUNCTIONALITY
  onFavoritesViewToggle,
  isFavoritesView = false
}) {
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState(null);

  // ⭐ Initialize state directly from props to avoid hydration mismatch
  const [loggedIn, setLoggedIn] = useState(isLoggedIn);
  const [avatar, setAvatar] = useState(userImage);
  const dropdownRef = useRef(null);

  const languages = [
    { name: "English" },
    { name: "Italian" },
    { name: "French" },
    { name: "German" },
  ];

  const selectLanguage = (lang) => {
    setSelectedLang(lang);
  };

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "auto";
  }, [menuOpen]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setLangOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Initialize auth state from props or localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      // Handle URL token (from Google/Facebook redirect)
      const urlParams = new URLSearchParams(window.location.search);
      const urlToken = urlParams.get("token");

      if (urlToken) {
        localStorage.setItem("token", urlToken);
        // Clean up URL
        const newUrl = window.location.pathname;
        window.history.replaceState({}, document.title, newUrl);
      }

      const token = localStorage.getItem("token");
      // ✅ Set state asynchronously to avoid cascading renders
      requestAnimationFrame(() => {
        setLoggedIn(Boolean(isLoggedIn || token || urlToken));
        setAvatar(userImage);
      });
    }
  }, [isLoggedIn, userImage]);

  useEffect(() => {
    function onAuthLogin(e) {
      setLoggedIn(true);
      if (e?.detail?.user && e.detail.user.avatar) setAvatar(e.detail.user.avatar);
    }

    function onAuthLogout() {
      setLoggedIn(false);
      setAvatar(null);
    }

    window.addEventListener("salentome:login", onAuthLogin);
    window.addEventListener("salentome:logout", onAuthLogout);
    return () => {
      window.removeEventListener("salentome:login", onAuthLogin);
      window.removeEventListener("salentome:logout", onAuthLogout);
    };
  }, []);


  // local handler to perform logout (clear token, notify others)
  function handleLogout() {
    try {
      if (typeof window !== "undefined") {
        localStorage.removeItem("token");
        window.dispatchEvent(new CustomEvent("salentome:logout"));
      }
    } catch (e) {
      // ignore
    }
    setLoggedIn(false);
    setAvatar(null);
    onLogoutClick();
  }


  // --- NEW HANDLERS FOR AUTH REQUIRED ACTIONS ---
  // A helper function to prompt login if not authenticated
  const handleAuthAction = (action) => {
    if (!loggedIn) {
      return onLoginClick();
    }
    action();
  };

  const handleAddActivityClick = () => handleAuthAction(() => setOpen(true));
  const handleMapToggleClick = () => handleAuthAction(onToggleMapView);
  // ---------------------------------------------

  const selectedLangIndex = selectedLang
    ? languages.findIndex((lang) => lang.name === selectedLang) + 1
    : null;

  // --- Utility class for disabled state and appearance ---
  const getDisabledClass = (condition) =>
    condition ? "opacity-50 cursor-not-allowed" : "cursor-pointer";


  return (
    <header className="fixed top-0 left-0 right-0 z-100 bg-white mxwidth pt-4 sm:pt-0 md:pt-0 md:pb-6 md:pb-0">
      <div className="flex abbbbbbbbbbb items-center justify-between px-8 py-3 bg-white pb-5 md:pb-2 sm:px-10 md:px-3.5 md:ps-6 sm:pt-5 md:pt-3 pt-1 2xl:w-[82%] mx-auto minwidth">
        {/* Logo - Clicks should reset to All Activities view */}
        <Link
          href="/"
          className="flex items-center headerLogo"
          onClick={() => onFavoritesViewToggle && onFavoritesViewToggle(false)} // ⭐ Reset view on logo click
        >
          {/* <span
            className="text-2xl  md:ps-6 logo-gradient font-bold"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            SalentoMe
          </span> */}<span
            className="text-2xl md:ps-6 logo-gradient font-black tracking-tight"
            style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 901 }}
          >
            SalentoMe
          </span>

        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-3.5">
          {/* MODIFIED: Add Activity button */}
          <NavItem
            onClick={handleAddActivityClick} // Use the new handler
            icon={<Plus size={16} className="mr-1" />}
            label="Add Activity"
            className={`bg-[#BCE3F5] text-white hover:bg-[#a8d4eb] px-6 py-2.5 md:text-[15px] font-medium rounded-full hover:scale-105 hover:shadow-md transition-all duration-200 ${getDisabledClass(!loggedIn)}`}
          />

          {/* MODIFIED: View Map button */}
          <NavItem
            onClick={handleMapToggleClick} // Use the new handler
            label={isMapView ? "Exit Map" : "View Map"}
            icon={isMapView ? <Minimize2 size={16} /> : <MapIcon size={16} />}
            className={`text-[15px] text-[#373D49] hover:bg-gray-100 px-4 py-2.5 font-medium rounded-full hover:scale-105 hover:shadow-sm transition-all duration-200 ${getDisabledClass(!loggedIn)}`}
          />

          {/* ⭐ HEART ICON - DESKTOP (Already handles login check) */}
          <NavItem
            icon={
              <Heart
                size={16}
                // 🎨 Fill if logged in AND the favorites view is active
                fill={isFavoritesView && loggedIn ? "none" : "transparent"}
                stroke={isFavoritesView && loggedIn ? "currentColor" : "currentColor"}
              />
            }
            onClick={() => {
              if (!loggedIn) return onLoginClick();
              // ⭐ Call the toggle function
              onFavoritesViewToggle(!isFavoritesView);
            }}
          />

          {/* ... Auth Buttons ... */}
          <div className="inline-flex overflow-hidden text-[#373D49] rounded-full border border-gray-200 text-[15px] shadow-sm p-1">
            {loggedIn ? (
              <button
                onClick={handleLogout}
                className="px-3.5 py-0.2 hover:bg-gray-100 rounded-full cursor-pointer hover:scale-105 transition-transform"
              >
                Logout
              </button>
            ) : (
              <>
                <button onClick={onLoginClick} className="px-3.5 py-1.5 hover:bg-gray-100 rounded-full cursor-pointer hover:scale-105 transition-transform">
                  Log in
                </button>
                <button onClick={onSignupClick} className="px-3.5 py-1.5 hover:bg-gray-100 rounded-full cursor-pointer hover:scale-105 transition-transform">
                  Sign up
                </button>
              </>
            )}
          </div>

          {/* ... Desktop Language Dropdown ... */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLangOpen(!langOpen);
              }}
              className="flex items-center gap-1 px-3 py-2 rounded-full hover:bg-gray-100 cursor-pointer"
            >
              <Globe size={16} className="mr-1" />
              {selectedLang && (
                <span className="text-white bg-blue-400 rounded-full h-[15px] w-[15px] text-[12px] flex items-center justify-center">
                  {selectedLangIndex}
                </span>
              )}
              {langOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>

            {langOpen && (
              <div
                className="absolute right-0 mt-2 w-40 rounded-xl bg-white shadow-xl border border-gray-100 p-2 z-50"
                onClick={(e) => e.stopPropagation()}
              >
                <div className=" pb-2 text-gray-500 text-[14px]">Select Language</div>
                {languages.map((lang) => {
                  const isSelected = selectedLang === lang.name;
                  return (
                    <button
                      key={lang.name}
                      onClick={() => selectLanguage(lang.name)}
                      className={`w-full flex items-center justify-between px-1 py-2 rounded-lg text-sm cursor-pointer
                        ${isSelected ? "bg-blue-50 text-blue-600" : "hover:bg-gray-100"}`}
                    >
                      <div className="flex items-center gap-2">
                        {isSelected ? (
                          <CircleCheckBig size={16} className="text-blue-600" />
                        ) : (
                          <Circle size={16} className="text-gray-400" />
                        )}
                        {lang.name}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Mobile Hamburger */}
        <button className="md:hidden flex items-center text-sm mt-[1px] mr-[8px]" onClick={() => setMenuOpen(true)}>
          <Menu className="w-4 h-4" strokeWidth={2} />
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {menuOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setMenuOpen(false)} />

          <div className="fixed right-0 top-0 h-full w-[75%] sm:w-[55%] bg-white shadow-xl z-50 flex flex-col px-4 py-4 overflow-y-auto transition-transform duration-300">
            {/* ... Mobile Header and Language Selection ... */}

            <div className="flex justify-between items-center mb-5 bg-white">
              <div className="flex items-center justify-between">
                <span className="text-xl font-montserrat font-bold">
                  <span className="logo-gradient font-bold">Salento</span>
                  <span className="logo-now uppercase font-bold">ME</span>
                </span>
              </div>
              <button onClick={() => setMenuOpen(false)}>
                <X size={16} className="text-gray-500 mt-[-10px] cursor-pointer" />
              </button>
            </div>

            <hr className="mb-5 border-gray-100" />

            {/* Mobile Language Selection */}
            <span className="font-semibold text-gray-500 mb-2 ps-2 text-[14px]">Languages</span>
            <div className="grid grid-cols-2 gap-2 mb-5 w-[80%] ps-3">
              {languages.map((lang, idx) => {
                const isSelected = selectedLang === lang.name;
                return (
                  <button
                    key={lang.name}
                    onClick={() => selectLanguage(lang.name)}
                    className={`flex items-center gap-2 w-[100%] p-1 ps-2 rounded-[10px] text-[15px] border cursor-pointer
                      ${isSelected ? "bg-blue-50 border-blue-100 text-blue-600" : "bg-gray-100 border-gray-100 text-gray-700"}`}
                  >
                    {isSelected ? <CircleCheckBig size={16} /> : <Circle size={16} />}
                    {lang.name}
                  </button>
                );
              })}
            </div>

            {/* Menu Items */}
            <div className="flex flex-col gap-3 text-[17px] mt-3 px-2 ps-1 text-gray-700">
              <button className="text-left flex items-center gap-3 hover:bg-gray-100 h-9 ps-2.5 rounded-[10px]"><User size={20} /> Profile</button>

              {/* ⭐ SAVED ACTIVITIES - MOBILE (Already handles login check) */}
              <button
                className="text-left flex items-center gap-3 hover:bg-gray-100 h-9 ps-2.5 rounded-[10px]"
                onClick={() => {
                  if (!loggedIn) return onLoginClick();
                  onFavoritesViewToggle(!isFavoritesView); // Toggle view
                  setMenuOpen(false); // Close menu
                }}
              >
                <Heart size={20} fill={isFavoritesView && loggedIn ? "red" : "transparent"} stroke={isFavoritesView && loggedIn ? "red" : "currentColor"} />
                {isFavoritesView ? "All Activities" : "Saved Activities"}
              </button>

              {/* MODIFIED: Fullscreen Map button */}
              <button
                className={`text-left flex items-center gap-3 hover:bg-gray-100 h-9 ps-2.5 rounded-[10px] ${getDisabledClass(!loggedIn)}`}
                onClick={handleMapToggleClick} // Use the new handler
              >
                {isMapView ? (
                  <>
                    <Minimize2 size={20} /> Exit Fullscreen Map
                  </>
                ) : (
                  <>
                    <MapIcon size={20} /> Fullscreen Map
                  </>
                )}
              </button>

              <button className="text-left flex items-center gap-3 hover:bg-gray-200 h-9 ps-2.5 rounded-[10px]"><Settings size={20} /> Settings</button>
            </div>

            {/* MODIFIED: Add Activity button */}
            <button
              onClick={() => {
                // If not logged in, show login modal and do not open AddActivityModal
                if (!loggedIn) return onLoginClick();
                setOpen(true);
              }}
              className={`bg-[#7DC0DD] hover:bg-[#7dc0dd] text-white rounded-[10px] py-2 flex ps-2 gap-3 cursor-pointer mt-3 ${getDisabledClass(!loggedIn)}`}
            >
              <Plus size={24} className="ps-1" /> Add Activity
            </button>

            {/* Auth Buttons */}
            <hr className="absolute bottom-18 right-2 border-gray-300 w-full" />
            <div className="flex gap-2.5 absolute bottom-3 left-5 right-4 mb-1">
              {loggedIn ? (
                <button
                  onClick={() => {
                    handleLogout();
                    setMenuOpen(false);
                  }}
                  className="absolute bottom-3 left-5 right-4 mx-auto w-auto border border-gray-200 text-gray-500 rounded-lg py-0.5 text-sm font-semibold cursor-pointer"
                >
                  Logout
                </button>
              ) : (
                <>
                  <button
                    className="flex-1 border border-gray-200 text-gray-700 rounded-[10px] py-[7px] px-1 cursor-pointer"
                    onClick={() => { onLoginClick(); setMenuOpen(false); }}
                  >
                    Sign In
                  </button>
                  <button
                    className="flex-1 bg-blue-400 text-white rounded-[10px] py-[7px] w-[45] px-1 cursor-pointer"
                    onClick={() => { onSignupClick(); setMenuOpen(false); }}
                  >
                    Sign Up
                  </button>
                </>
              )}
            </div>
          </div>
        </>
      )}

      {/* Add Activity Modal */}
      {open && <AddActivityModal open={open} onClose={() => setOpen(false)} />}
    </header>
  );
}