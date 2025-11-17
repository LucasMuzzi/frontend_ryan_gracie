"use client";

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

export type Client = {
  _id: string;
  full_name: string;
  contact_number: string;
  color_belt: string;
  active: boolean;
  created_at: string;
};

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
      const date = new Date(row.original.created_at);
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

      return (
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
            <DropdownMenuItem className="flex items-center cursor-pointer text-blue-600">
              Editar <Edit className="text-blue-600" />
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="flex items-center cursor-pointer text-red-600 hover:text-red-600 ">
              Deletar <Trash className="text-red-600" />
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];
