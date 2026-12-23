"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/provider";
import { Button } from "./ui";

const KEY = "rf_cookie_pref";

export function CookieBanner() {
  const { dict } = useI18n();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!window.localStorage.getItem(KEY)) setVisible(true);
  }, []);

  if (!visible) return null;

  const save = (value: "all" | "essential") => {
    window.localStorage.setItem(KEY, value);
    document.cookie = `${KEY}=${value}; path=/; max-age=31536000; samesite=lax`;
    setVisible(false);
  };

  return (
    <div className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-xl rounded-2xl glass p-4 shadow-[var(--shadow)] rise">
      <p className="text-sm font-medium">{dict.cookies.title}</p>
      <p className="mt-1 text-sm leading-6 text-muted">{dict.cookies.body}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <Button onClick={() => save("all")}>{dict.cookies.accept}</Button>
        <Button variant="secondary" onClick={() => save("essential")}>
          {dict.cookies.essential}
        </Button>
      </div>
    </div>
  );
}
