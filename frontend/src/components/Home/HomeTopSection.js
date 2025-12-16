"use client";
import { useState } from "react";

import SearchCapsule from "@/components/Layout/SearchCapsule";

export default function HomeTopSection({isMapView,
  isContentView,
  onShowList,
  onShowMap}) {

     const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <>
      
      <div className="mt-[1px] flex justify-center fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-50 search-wrapper">
        <SearchCapsule  isMapView={isMapView} onModalToggle={(value) => setIsModalOpen(value)}/>
      </div>

     
      <h2 className={`mx-auto md:text-[23px] ${ isModalOpen ? "mt-121": "mt-38"} text-[22px] sm:mt-40 md:mt-80 max-w-full text-2xl font-bold text-gray-700`}></h2>
    
    </>
  );
}


