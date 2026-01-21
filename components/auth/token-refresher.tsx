"use client";

import { useEffect, useRef } from "react";
import { useAuthStore } from "@/stores/auth.store";
import { authApi } from "@/features/auth/api";

const REFRESH_INTERVAL = 45000; // 45 seconds

export function TokenRefresher() {
  const { refreshToken, setAuth, isAuthenticated } = useAuthStore();
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!isAuthenticated || !refreshToken) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    const refresh = async () => {
      try {
        console.log("TokenRefresher: Refreshing token...");
        const response = await authApi.refreshToken({ refreshToken });
        if (response.result && response.data) {
          console.log("TokenRefresher: Token refreshed successfully");
          setAuth(response.data);
        } else {
          console.error("TokenRefresher: Failed to refresh token", response.message);
        }
      } catch (error) {
        console.error("TokenRefresher: Error refreshing token", error);
      }
    };

    // Initial refresh logic could be added here if we want to refresh immediately on mount/re-connect
    // But for now, just schedule.
    
    intervalRef.current = setInterval(refresh, REFRESH_INTERVAL);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isAuthenticated, refreshToken, setAuth]);

  return null;
}
