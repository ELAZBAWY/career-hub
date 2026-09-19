"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { auth, onAuthStateChanged } from "@/lib/firebase/auth";

export default function AuthGuard({ children }) {
  const router = useRouter();
  const [checking, setChecking] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        router.replace("/login");
        return;
      }
      setAuthenticated(true);
      setChecking(false);
    });
    return unsubscribe;
  }, [router]);

  if (checking || !authenticated) return <main className="min-h-screen bg-[#f7f8fb]" />;
  return children;
}
