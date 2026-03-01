"use client";

import { useEffect } from "react";
import { onIdTokenChanged } from "firebase/auth";
import { auth } from "@/lib/firebase";

export default function AuthSessionSync() {
  useEffect(() => {
    const unsubscribe = onIdTokenChanged(auth, async (user) => {
      if (!user) {
        document.cookie = "haldi_session=; Max-Age=0; path=/; SameSite=Strict";
        return;
      }

      const idToken = await user.getIdToken();
      document.cookie = `haldi_session=${idToken}; Max-Age=${60 * 60 * 24 * 7}; path=/; SameSite=Strict`;
    });

    return () => unsubscribe();
  }, []);

  return null;
}
