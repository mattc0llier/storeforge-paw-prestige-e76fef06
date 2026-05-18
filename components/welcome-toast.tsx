"use client";

import { storeConfig } from "lib/storefront";
import { useEffect } from "react";
import { toast } from "sonner";

export function WelcomeToast() {
  useEffect(() => {
    // ignore if screen height is too small
    if (window.innerHeight < 650) return;
    if (!document.cookie.includes("welcome-toast=2")) {
      toast(`Welcome to ${storeConfig.name}`, {
        id: "welcome-toast",
        duration: 7000,
        onDismiss: () => {
          document.cookie = "welcome-toast=2; max-age=31536000; path=/";
        },
        description: storeConfig.homepageSubheading,
      });
    }
  }, []);

  return null;
}
