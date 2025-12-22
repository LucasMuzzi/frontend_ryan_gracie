/* eslint-disable react-hooks/rules-of-hooks */
"use client";

import { Client, DeleteClient } from "@/@types/types";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ColumnDef } from "@tanstack/react-table";
import { Calendar, Edit, MoreHorizontal, Trash } from "lucide-react";
import { RegisterModal } from "./modal";
import { useState } from "react";
import { deleteClient } from "@/app/api/data/RyanGracieAPI";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export const columns: ColumnDef<Client>[] = [
  {
    accessorKey: "full_name",
    header: "Nome",
  },
  {
    accessorKey: "contact_number",
    header: "Contato",
  },
  {
    accessorKey: "color_belt",
    header: "Cor da Faixa",
  },
  {
    accessorKey: "active",
    header: "Status",
    cell: ({ row }) => {
      const active = row.original.active;
      return (
        <span className={active ? "text-green-600" : "text-red-600"}>
          {active ? "Ativo" : "Inativo"}
        </span>
      );
    },
  },
  {
    accessorKey: "created_at",
    header: "Criado em",
    cell: ({ row }) => {
      const createdAt = row.original.created_at;

      if (!createdAt) {
        return "-";
      }

      const date = new Date(createdAt);
      return date.toLocaleString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      });
    },
  },
  {
    header: "Ações",
    id: "actions",
    cell: ({ row }) => {
      const data = row.original;
      const [openModal, setOpenModal] = useState(false);
      const queryClient = useQueryClient();

      const deleteMutation = useMutation({
        mutationFn: deleteClient,
        onSuccess: () => {
          toast.success("Aluno deletado com sucesso");
          queryClient.invalidateQueries({ queryKey: ["clients"] });
        },
        onError: () => {
          toast.error("Erro ao deletar aluno");
        },
      });

      return (
        <>
          <RegisterModal
            openModal={openModal}
            onOpenChange={setOpenModal}
            mode={"edit"}
            clientData={data}
            fnMode={async () => console.log("teste")}
          />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Ações</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="flex items-center cursor-pointer">
                Frequencia <Calendar />
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() => setOpenModal(true)}
                className="flex items-center cursor-pointer text-blue-600"
              >
                Editar <Edit className="text-blue-600" />
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="flex items-center cursor-pointer text-red-600 hover:text-red-600 "
                onClick={() => deleteMutation.mutate({ email: data.email })}
              >
                Deletar <Trash className="text-red-600" />
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </>
      );
    },
  },
];
