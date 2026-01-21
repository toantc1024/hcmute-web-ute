"use client";

import { useEffect, useState } from "react";
import { useAuthStore } from "@/stores/auth.store";
import { authApi } from "@/features/auth/api";
import { pkceService } from "@/features/auth/pkce.service";

interface AuthGuardProps {
  children: React.ReactNode;
  requireAuth?: boolean;
  fallback?: React.ReactNode;
}

export function AuthGuard({
  children,
  requireAuth = true,
  fallback,
}: AuthGuardProps) {
  const { isAuthenticated, isLoading, setLoading, setUser, clearAuth } =
    useAuthStore();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem("accessToken");

      if (!token) {
        setLoading(false);
        setIsChecking(false);
        if (requireAuth) {
          pkceService.initiateLogin();
        }
        return;
      }

      // If we're already authenticated from the store (hydrated), don't block
      if (isAuthenticated) {
        setLoading(false);
        setIsChecking(false);
        return;
      }

      try {
        const response = await authApi.getProfile();
        if (response.result && response.data) {
          setUser(response.data);
        } else {
          // Only clear if we explicitly got a failure from backend for this token
          console.error("Auth check failed:", response.message);
          // clearAuth(); // Don't auto-clear here to avoid loop if it's a temporary issue
          // If strictly required, we might let the user see an error page instead
        }
      } catch (error) {
        console.error("Auth check error:", error);
      } finally {
        setLoading(false);
        setIsChecking(false);
      }
    };

    checkAuth();
  }, [requireAuth, setLoading, setUser, isAuthenticated]);

  if (isLoading || isChecking) {
    if (fallback) {
      return <>{fallback}</>;
    }
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="size-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-muted-foreground">Đang tải...</p>
        </div>
      </div>
    );
  }

  if (requireAuth && !isAuthenticated) {
    return null;
  }

  return <>{children}</>;
}
