"use client";
import { useEffect } from "react";

// Kök layout tek (lang="tr"); EN/RU sayfalarında <html lang> burada düzeltilir
export default function HtmlLang({ lang }) {
  useEffect(() => {
    document.documentElement.lang = lang;
    return () => { document.documentElement.lang = "tr"; };
  }, [lang]);
  return null;
}
