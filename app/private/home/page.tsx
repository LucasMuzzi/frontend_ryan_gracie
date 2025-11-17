"use client";

import { FeatureCard } from "@/components/layout/FeatureCard";
import { CheckCircle, User } from "lucide-react";
import { useRouter } from "next/navigation";
import { JSX } from "react";

interface CardData {
  icon: JSX.Element;
  title: string;
  description: string;
  route: string;
}

export default function Home() {
  const router = useRouter();

  const cardData: CardData[] = [
    {
      icon: <User size={28} />,
      title: "Cadastro de Alunos",
      description: "Gerencie os alunos na equipe.",
      route: "/private/register",
    },
    {
      icon: <CheckCircle size={28} />,
      title: "Check-in",
      description: "Controle a presença no treino.",
      route: "/private/checkin",
    },
  ];

  return (
    <div className="relative bg-white">
      <main className="flex-1 p-10 ml-20">
        <h2 className="text-center font-semibold text-xl mb-10">
          PORTAL - RYAN GRACIE JIU-JITSU
        </h2>

        <div className="flex gap-10 justify-center flex-wrap mb-12">
          {cardData.map((card, index) => (
            <FeatureCard
              key={index}
              icon={card.icon}
              title={card.title}
              description={card.description}
              onClick={() => router.push(card.route)}
            />
          ))}
        </div>
      </main>
    </div>
  );
}
