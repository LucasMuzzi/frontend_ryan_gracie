"use client";

import { Belt } from "@/components/ui/belt";
import { Button } from "@/components/ui/button";

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  onClick: () => void;
}

export function FeatureCard({
  icon,
  title,
  description,
  onClick,
}: FeatureCardProps) {
  return (
    <div className="w-72 bg-white  border border-neutral-300 shadow-sm hover:shadow-md transition-all overflow-hidden">
      <Belt height="h-6" />

      <div className="p-5 flex flex-col gap-4">
        <div className="w-12 h-12 rounded-xl flex items-center justify-center text-black">
          {icon}
        </div>

        <h3 className="text-xl font-semibold leading-tight">{title}</h3>

        <p className="text-neutral-600 text-sm">{description}</p>

        <Button
          onClick={onClick}
          className="bg-black text-white hover:bg-red-700 transition-colors cursor-pointer"
        >
          Acessar
        </Button>
      </div>
    </div>
  );
}
