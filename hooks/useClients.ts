"use client";

import { useQuery } from "@tanstack/react-query";
import { getClients } from "@/app/api/data/RyanGracieAPI";

export function useClients() {
  return useQuery({
    queryKey: ["clients"],
    queryFn: () =>  getClients(),
  });
}


