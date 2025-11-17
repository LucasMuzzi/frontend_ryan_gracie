"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";

type RegisterForm = {
  full_name: string;
  email: string;
  born_date: string;
  gender: string;
  color_belt: string;
  contact_number: string;
  active: string;
};

export function RegisterModal() {
  const form = useForm<RegisterForm>();

  const onSubmit = (data: RegisterForm) => {
    console.log("Salvar:", data);
  };

  const fieldsToRender = [
    { key: "full_name", label: "Nome completo" },
    { key: "email", label: "E-mail" },
    { key: "born_date", label: "Data de nascimento" },
    { key: "gender", label: "Gênero" },
    { key: "color_belt", label: "Cor da faixa" },
    { key: "contact_number", label: "Contato" },
    { key: "active", label: "Ativo" },
  ];

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="bg-black text-white hover:bg-red-700 transition">
          Cadastrar
        </Button>
      </DialogTrigger>

      <DialogContent className="p-0 max-w-md border border-black shadow-xl rounded-none z-1000">
        <DialogHeader className="px-6 pt-6">
          <DialogTitle className="text-xl font-bold">
            Cadastro de Aluno
          </DialogTitle>
        </DialogHeader>

        <div className="px-6 pb-6">
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-4 mt-4"
            >
              {fieldsToRender.map((f) => (
                <FormField
                  key={f.key}
                  control={form.control}
                  name={f.key as keyof RegisterForm}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{f.label}</FormLabel>
                      <FormControl>
                        <Input className="border-2 border-black" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              ))}

              <DialogFooter>
                <Button
                  type="submit"
                  className="w-full bg-black text-white hover:bg-red-700"
                >
                  Salvar
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
