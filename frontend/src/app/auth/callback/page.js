"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AuthCallbackPage() {
  const router = useRouter();

  useEffect(() => {
    console.log("🔥 AUTH CALLBACK PAGE LOADED");

    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");

    if (!token) {
      console.error("❌ No token in callback URL");
      router.replace("/");
      return;
    }

    // ✅ Save token
    localStorage.setItem("token", token);

    // ✅ Notify app globally
    window.dispatchEvent(
      new CustomEvent("salentome:login", {
        detail: { token }
      })
    );

    // ✅ Clean redirect
    router.replace("/");
  }, [router]);

  return (
    <div className="h-screen flex items-center justify-center text-gray-600">
      Signing you in…
    </div>
  );
}
