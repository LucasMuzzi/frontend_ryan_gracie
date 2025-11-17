'use server'

import { api } from "@/lib/api";
import { cookies } from "next/headers";

const token = (await cookies()).get("auth_token")?.value;
const personal_id = (await cookies()).get("auth_id")?.value;

export async function login(email: string, password: string) {
    const response = await api.post("/auth/login", { email, password });
    return response.data;
}

export async function getClients() {
    if (!token) {
        throw new Error("Token ausente no cookie.");
    }

    const url = `/personal/list-client?personal_id=${personal_id}`

    const response = await api.get(url, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })
   
    return response.data.details;
}