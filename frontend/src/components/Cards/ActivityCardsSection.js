"use client";
import { useEffect, useState, useMemo } from "react";
import ActivityCard from "@/components/Cards/ActivityCard";
import MapPlaceholder from "../Map/MapPlaceholder";
import { useActivity } from "@/context/ActivityContext";

export default function ActivityCardsSection({
  onLikeClick,
  onLocationSelect,
  isContentView,
  onShowList,
  onShowMap,
  showFavoritesOnly,
  openLoginModal, // ✅ accept the prop
}) {
  const [activeIndex, setActiveIndex] = useState(null);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [savedActivitiesIds, setSavedActivitiesIds] = useState([]);
  const { refreshKey } = useActivity();
  /* ----------------------------------------------------
     FETCH ALL ACTIVITIES
  ---------------------------------------------------- */
  useEffect(() => {
    const fetchActivities = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}activity/`);
        const data = await res.json();
        console.log("Fetched activities:", data);
        if (data.success) {
          setActivities(data.activities);
          // console.log("Fetched activities:", data.activities);
        }
      } catch (err) {
        console.error("Failed to fetch activities:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchActivities();
  }, [refreshKey]);

  /* ----------------------------------------------------
     FETCH FAVORITE IDS (ONLY WHEN FAVORITES VIEW IS ON)
  ---------------------------------------------------- */
  useEffect(() => {
    if (!showFavoritesOnly) {
      setSavedActivitiesIds([]);
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      setSavedActivitiesIds([]);
      return;
    }

    const fetchSaved = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}favorites/`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const data = await res.json();

        if (data.success && Array.isArray(data.data)) {

          setSavedActivitiesIds(data.data.map((fav) => String(fav.activityId)));
        }
      } catch (err) {
        console.error("Failed to fetch saved activities:", err);
      }
    };

    fetchSaved();
  }, [showFavoritesOnly]);

  /* ----------------------------------------------------
     FILTER ACTIVITIES
  ---------------------------------------------------- */
  const displayedActivities = useMemo(() => {
    if (!showFavoritesOnly) return activities;
    console.log("Saved activities IDs:", savedActivitiesIds);

    return activities.filter((a) => savedActivitiesIds.includes(String(a._id)));
  }, [activities, savedActivitiesIds, showFavoritesOnly]);

  return (
    <div className="md:h-screen md:overflow-y-auto md:pr-7 col-span-12 lg:col-span-6 thin-scrollbar">
      <h2 className="mx-auto mt-[-22px] mb-8 md:mb-0 md:mt-2 md:text-[23px] text-[21px] sm:text-[22px] max-w-full font-bold text-gray-700">
        <div className="flex justify-around md:hidden mx-auto w-[98%] bg-gray-100 p-1 mb-7.5 rounded-full">
          <button
            className={`text-gray-500 text-sm p-2 w-[50%] rounded-full ${isContentView
              ? "bg-white font-semibold shadow-sm text-gray-700"
              : ""
              }`}
            onClick={onShowList}
          >
            List
          </button>

          <button
            className={`text-gray-500 text-sm p-2 w-[50%] rounded-full ${!isContentView
              ? "bg-white font-semibold shadow-sm text-gray-700"
              : ""
              }`}
            onClick={onShowMap}
          >
            Map
          </button>
        </div>

        {showFavoritesOnly
          ? "Saved Activities"
          : "Discover Activities in Lecce Area"}
      </h2>

      {isContentView ? (
        <section className="grid grid-cols-2 sm:grid-cols-2 xl:grid-cols-3 gap-3 mt-[-15px] lg:mt-4">
          {loading ? (
            <div className="col-span-2 text-center text-gray-700 text-lg">
              Loading activities...
            </div>
          ) : displayedActivities.length > 0 ? (
            displayedActivities.map((activity, i) => (
              <ActivityCard
                key={activity._id}
                index={i}
                activity={activity}
                onLikeClick={onLikeClick}
                setActiveIndex={setActiveIndex}
                activeIndex={activeIndex}
                onLocationSelect={onLocationSelect}
                openLoginModal={openLoginModal} // ✅ pass it down to each card
              />
            ))
          ) : (
            <div className="col-span-2 text-center text-gray-700 text-lg">
              No activities found.
            </div>
          )}

          {!loading && displayedActivities.length > 0 && (
            <div className="col-span-2 xl:col-span-3 text-center text-gray-600 text-[16px] mt-9.5 mb-3.5">
              You&#39;ve reached the end of the activities
            </div>
          )}
        </section>
      ) : (
        <div
          className="fixed left-0 right-0 bottom-0 z-40"
          style={{ top: "220px" }}
        >
          <MapPlaceholder fullScreen />
        </div>
      )}
    </div>
  );
}
