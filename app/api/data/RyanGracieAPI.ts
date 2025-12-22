"use server";

import { DeleteClient, RegisterForm } from "@/@types/types";
import { api } from "@/lib/api";
import { cookies } from "next/headers";

export async function login(email: string, password: string) {
  const response = await api.post("/auth/login", { email, password });

  return response.data;
}

export async function getClients() {
  const token = (await cookies()).get("auth_token")?.value;
  const personal_id = (await cookies()).get("auth_id")?.value;

  if (!token) {
    throw new Error("Token de autenticação ausente. Faça login novamente.");
  }

  const url = `/personal/list-client?personal_id=${personal_id}`;

  try {
    const response = await api.get(url, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data.details;
  } catch {
    return [];
  }
}

export async function createClient(data: RegisterForm) {
  const token = (await cookies()).get("auth_token")?.value;
  const personal_id = (await cookies()).get("auth_id")?.value;

  if (!token) {
    throw new Error("Token de autenticação ausente. Faça login novamente.");
  }

  const url = "/personal/create-client";

  const postData = {
    ...data,
    personal_id,
  };

  const response = await api.post(url, postData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data.details;
}

export async function deleteClient(data: DeleteClient) {
  const token = (await cookies()).get("auth_token")?.value;
  const personal_id = (await cookies()).get("auth_id")?.value;

  if (!token) {
    throw new Error("Token de autenticação ausente. Faça login novamente.");
  }

  const url = "/personal/delete-client";

  const deleteData = {
    ...data,
    personal_id,
  };

  const response = await api.delete(url, {
    data: deleteData,
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data.details;
}
