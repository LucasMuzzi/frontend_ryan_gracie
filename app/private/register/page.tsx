"use client";

import { columns } from "./columns";
import { DataTable } from "./data-table";
import { RegisterModal } from "./modal";
import { useClients } from "@/hooks/useClients";
import { Spinner } from "@/components/ui/spinner";
import { Client } from "@/@types/types";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { createClient } from "@/app/api/data/RyanGracieAPI";

export default function RegisterPage() {
  const { data, isLoading, isError } = useClients();
  const [openModal, setOpenModal] = useState(false);

  if (isLoading)
    return (
      <div className="w-full h-[90vh] flex items-center justify-center">
        <Spinner className="h-15 w-15" />
      </div>
    );

  if (isError)
    return (
      <div className="w-full h-[90vh] flex items-center justify-center">
        Erro ao carregar.
      </div>
    );

  const rows = (data ?? []).map((item: Client) => ({
    _id: item._id,
    full_name: item.full_name,
    contact_number: item.contact_number,
    color_belt: item.color_belt,
    active: item.active,
    created_at: item.created_at,
    email: item.email,
    born_date: item.born_date,
    gender: item.gender,
  }));

  return (
    <>
      <div className="container mx-auto">
        <Button
          onClick={() => setOpenModal(true)}
          className="cursor-pointer bg-black text-white hover:bg-red-700 transition "
        >
          Cadastrar
        </Button>
        <RegisterModal
          openModal={openModal}
          onOpenChange={setOpenModal}
          mode={"create"}
          fnMode={createClient}
        />
      </div>
      <div className="container mx-auto py-10">
        <DataTable columns={columns} data={rows} />
      </div>
    </>
  );
}
