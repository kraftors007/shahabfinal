"use client";

import { createContext, useContext, useState, useCallback } from "react";

const ActivityContext = createContext();

export function ActivityProvider({ children }) {
    const [refreshKey, setRefreshKey] = useState(0);

    const refreshActivities = useCallback(() => {
        setRefreshKey((prev) => prev + 1);
    }, []);

    return (
        <ActivityContext.Provider value={{ refreshKey, refreshActivities }}>
            {children}
        </ActivityContext.Provider>
    );
}

export function useActivity() {
    return useContext(ActivityContext);
}
