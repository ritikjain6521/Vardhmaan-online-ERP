"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuthStore } from "@/store/authStore";

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (isClient && !isAuthenticated && pathname !== "/login" && pathname !== "/") {
      router.push("/login");
    }
  }, [isClient, isAuthenticated, pathname, router]);

  if (!isClient) {
    return null; // Avoid hydration mismatch
  }

  // If not authenticated and not on login page, don't render children (avoid flash of content)
  if (!isAuthenticated && pathname !== "/login" && pathname !== "/") {
    return null;
  }

  return <>{children}</>;
}
