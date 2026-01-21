"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { redirect, useRouter, useSearchParams } from "next/navigation";
import { useAuthStore } from "@/stores/auth.store";
import { authApi } from "@/features/auth/api";
import { pkceService } from "@/features/auth/pkce.service";
import { Button } from "@/components/ui/button";
import { AlertCircle, RefreshCw, Home, Bug } from "lucide-react";

function AuthCallbackContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { setAuth, setUser, setLoading } = useAuthStore();
  const [error, setError] = useState<string | null>(null);
  const [errorDetails, setErrorDetails] = useState<string | null>(null);
  const [debugInfo, setDebugInfo] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const hasRun = useRef(false);

  const handleRetry = () => {
    pkceService.clearVerifier();
    pkceService.initiateLogin();
  };

  const handleClearAndGoHome = () => {
    pkceService.clearVerifier();
    router.replace("/");
  };

  useEffect(() => {
    if (hasRun.current) return;
    hasRun.current = true;

    const handleCallback = async () => {
      const code = searchParams.get("code");
      const errorParam = searchParams.get("error");
      const errorDescription = searchParams.get("error_description");
      console.log("=== Auth Callback Started ===");
      console.log("Code:", code?.substring(0, 20) + "...");
      console.log("Error:", errorParam);
      if (errorParam) {
        setError("Xác thực thất bại");
        setErrorDetails(errorDescription || errorParam);
        return;
      }
      if (!code) {
        setError("Không nhận được mã xác thực");
        return;
      }
      const verifier = pkceService.getVerifier();
      console.log("Verifier exists:", !!verifier);
      if (!verifier) {
        setError("Phiên đăng nhập đã hết hạn");
        setErrorDetails(
          "Không tìm thấy PKCE verifier. Vui lòng đăng nhập lại.",
        );
        return;
      }
      setIsProcessing(true);
      setLoading(true);
      try {
        console.log("Calling /api/auth/exchange...");
        const tokenResponse = await authApi.exchange({
          code,
          codeVerifier: verifier,
        });
        console.log("Response:", JSON.stringify(tokenResponse, null, 2));
        if (!tokenResponse.result || !tokenResponse.data) {
          setError("Không thể hoàn tất đăng nhập");
          setErrorDetails(tokenResponse.message || "Token exchange failed");
          setDebugInfo(JSON.stringify(tokenResponse, null, 2));
          return;
        }
        console.log("Token exchange successful!");
        pkceService.clearVerifier();
        setAuth(tokenResponse.data);
        try {
          const profileResponse = await authApi.getProfile();
          if (profileResponse.result && profileResponse.data) {
            setUser(profileResponse.data);
          }
        } catch (e) {
          console.warn("Profile fetch failed:", e);
        }
        router.replace("/admin");
      } catch (err) {
        console.error("Exchange error:", err);
        setError("Đã xảy ra lỗi");
        setErrorDetails(err instanceof Error ? err.message : String(err));
        setDebugInfo(`Error: ${err}`);
      } finally {
        setLoading(false);
        setIsProcessing(false);
      }
    };

    handleCallback();
  }, []);

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-6 p-8 max-w-md text-center">
          <div className="size-16 rounded-full bg-destructive/10 flex items-center justify-center">
            <AlertCircle className="size-8 text-destructive" />
          </div>
          <div>
            <h1 className="text-xl font-semibold mb-2">{error}</h1>
            {errorDetails && (
              <p className="text-muted-foreground text-sm">{errorDetails}</p>
            )}
          </div>
          {debugInfo && (
            <details className="w-full text-left">
              <summary className="cursor-pointer text-sm text-muted-foreground flex items-center gap-2">
                <Bug className="size-4" />
                Debug Info
              </summary>
              <pre className="mt-2 p-3 bg-muted rounded text-xs overflow-auto max-h-48 whitespace-pre-wrap">
                {debugInfo}
              </pre>
            </details>
          )}
          <div className="flex gap-3">
            <Button variant="outline" onClick={handleClearAndGoHome}>
              <Home className="size-4 mr-2" />
              Trang chủ
            </Button>
            <Button onClick={handleRetry}>
              <RefreshCw className="size-4 mr-2" />
              Đăng nhập lại
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-4">
        <div className="size-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        <p className="text-muted-foreground">Đang xác thực...</p>
      </div>
    </div>
  );
}

export default function AuthCallbackPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-background">
          <div className="flex flex-col items-center gap-4">
            <div className="size-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
            <p className="text-muted-foreground">Đang xác thực...</p>
          </div>
        </div>
      }
    >
      <AuthCallbackContent />
    </Suspense>
  );
}
