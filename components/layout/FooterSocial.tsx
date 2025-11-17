"use client";

import { Facebook, Instagram } from "lucide-react";

export function FooterSocial() {
  return (
    <div className="fixed bottom-4 right-4 flex gap-4 z-40">
      <a
        href="https://www.instagram.com/ryangraciesantabarbara"
        target="_blank"
        className="p-3 bg-black/90 hover:bg-red-700 text-white rounded-full shadow-md transition-colors cursor-pointer"
      >
        <Instagram size={20} />
      </a>

      <a
        href="https://www.facebook.com/academiaryangraciesantabarbara/?locale=pt_BR"
        target="_blank"
        className="p-3 bg-black/90 hover:bg-red-700 text-white rounded-full shadow-md transition-colors cursor-pointer"
      >
        <Facebook size={20} />
      </a>
    </div>
  );
}
