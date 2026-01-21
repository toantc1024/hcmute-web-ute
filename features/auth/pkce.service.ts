import pkceChallenge from "pkce-challenge";

const KEYCLOAK_URL =
  process.env.NEXT_PUBLIC_KEYCLOAK_URL || "http://localhost:8082";
const KEYCLOAK_REALM =
  process.env.NEXT_PUBLIC_KEYCLOAK_REALM || "hcmute-website";
const CLIENT_ID =
  process.env.NEXT_PUBLIC_KEYCLOAK_CLIENT_ID || "hcmute-website-frontend";
const REDIRECT_URI =
  process.env.NEXT_PUBLIC_REDIRECT_URI || "http://localhost:3000/auth/callback";

const VERIFIER_KEY = "pkce_code_verifier";

export const pkceService = {
  async initiateLogin(): Promise<void> {
    if (typeof window === "undefined") {
      console.error("PKCE: Cannot run on server side");
      return;
    }

    const { code_verifier: verifier, code_challenge: challenge } =
      await pkceChallenge(128);

    // Store verifier in localStorage ONLY (persists across tabs/sessions)
    try {
      localStorage.setItem(VERIFIER_KEY, verifier);
      console.log("PKCE: Verifier saved to localStorage");
    } catch (e) {
      console.error("PKCE: Failed to save verifier", e);
      return;
    }

    const authUrl = new URL(
      `${KEYCLOAK_URL}/realms/${KEYCLOAK_REALM}/protocol/openid-connect/auth`,
    );
    authUrl.searchParams.set("client_id", CLIENT_ID);
    authUrl.searchParams.set("response_type", "code");
    authUrl.searchParams.set("scope", "openid email profile");
    authUrl.searchParams.set("redirect_uri", REDIRECT_URI);
    authUrl.searchParams.set("code_challenge", challenge);
    authUrl.searchParams.set("code_challenge_method", "S256");

    console.log("PKCE: Redirecting to Keycloak " + authUrl.toString());
    console.log("PKCE: Verifier is " + verifier);
    console.log("PKCE: Challenge is " + challenge);
    window.location.href = authUrl.toString();
  },

  getVerifier(): string | null {
    if (typeof window === "undefined") {
      return null;
    }

    const verifier = localStorage.getItem(VERIFIER_KEY);

    if (verifier) {
      console.log("PKCE: Verifier retrieved from localStorage");
    } else {
      console.error("PKCE: No verifier found in localStorage");
    }

    return verifier;
  },

  clearVerifier(): void {
    if (typeof window === "undefined") return;

    localStorage.removeItem(VERIFIER_KEY);
    // Also clear any old keys
    localStorage.removeItem("pkce_verifier");
    sessionStorage.removeItem("pkce_verifier");
    sessionStorage.removeItem("pkce_code_verifier");
    console.log("PKCE: Verifier cleared");
  },

  buildLogoutUrl(): string {
    const logoutUrl = new URL(
      `${KEYCLOAK_URL}/realms/${KEYCLOAK_REALM}/protocol/openid-connect/logout`,
    );
    logoutUrl.searchParams.set("client_id", CLIENT_ID);
    logoutUrl.searchParams.set(
      "post_logout_redirect_uri",
      window.location.origin,
    );
    return logoutUrl.toString();
  },
};
