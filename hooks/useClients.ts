"use client";

import { useQuery } from "@tanstack/react-query";
import { getClients } from "@/app/api/data/RyanGracieAPI";
import { Client } from "@/@types/types";

export function useClients() {
  return useQuery<Client[]>({
    queryKey: ["clients"],
    queryFn: getClients,
    initialData: [],
  });
}