"use client";

import { JSX, useEffect, useState } from "react";
import Image from "next/image";
import {
  Home,
  User,
  ChevronRight,
  ChevronLeft,
  CheckCircle,
} from "lucide-react";
import { useRouter } from "next/navigation";
import logo from "@/public/images/ryan-gracie-logo.png";

interface MenuData {
  icon: JSX.Element;
  label: string;
  route: string;
}

export function AsideMenu({
  initialOpen = false,
  onToggle,
}: {
  initialOpen?: boolean;
  onToggle?: (state: boolean) => void;
}) {
  const [isOpen, setIsOpen] = useState(initialOpen);
  const router = useRouter();

  useEffect(() => {
    setIsOpen(initialOpen);
  }, [initialOpen]);

  const toggleMenu = () => {
    const next = !isOpen;
    setIsOpen(next);
    onToggle?.(next);
  };

  const menuData: MenuData[] = [
    {
      icon: <Home size={22} />,
      label: "Início",
      route: "/private/home",
    },
    {
      icon: <User size={22} />,
      label: "Cadastro",
      route: "/private/register",
    },
    {
      icon: <CheckCircle size={22} />,
      label: "Check-in",
      route: "/private/checkin",
    },
  ];

  return (
    <aside
      className={`fixed top-0 left-0 h-full transition-all duration-300
      bg-linear-to-b from-neutral-900 to-black text-white shadow-inner z-40
      border-r border-neutral-800 flex flex-col items-center
      ${isOpen ? "w-56" : "w-24"}`}
    >
      <div className="mt-4 mb-8 flex justify-center">
        <Image
          src={logo}
          alt="Ryan Gracie logo"
          width={80}
          height={80}
          className="rounded-full border-2 border-white shadow-md"
        />
      </div>

      <button
        onClick={toggleMenu}
        className="absolute -right-3 top-28 bg-black border border-white rounded-full p-1 cursor-pointer"
      >
        {isOpen ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
      </button>

      <nav className="flex flex-col gap-6 w-full mt-5">
        {menuData.map((menu) => (
          <MenuItem
            key={menu.route}
            icon={menu.icon}
            label={menu.label}
            open={isOpen}
            onClick={() => router.push(menu.route)}
          />
        ))}
      </nav>
    </aside>
  );
}

function MenuItem({
  icon,
  label,
  open,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  open: boolean;
  onClick: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className={`flex items-center gap-3 cursor-pointer transition-all hover:text-red-600 ${
        open ? "px-6" : "justify-center"
      }`}
    >
      {icon}
      {open && <span className="whitespace-nowrap text-sm">{label}</span>}
    </div>
  );
}
