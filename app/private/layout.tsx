"use client";

import { AsideMenu } from "@/components/layout/AsideMenu";
import { FooterSocial } from "@/components/layout/FooterSocial";
import { useState } from "react";

export default function PrivateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex bg-white min-h-screen">
      <AsideMenu onToggle={setMenuOpen} />

      <main
        className={`flex-1 transition-all duration-300 relative p-8 
        ${menuOpen ? "ml-56" : "ml-24"}`}
      >
        {children}
        <FooterSocial />
      </main>
    </div>
  );
}
