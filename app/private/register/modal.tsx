"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createClient } from "@/app/api/data/RyanGracieAPI";
import { toast } from "sonner";
import { RegisterForm, RegisterModalProps } from "@/@types/types";

export function RegisterModal({ openModal, onOpenChange }: RegisterModalProps) {
  const form = useForm<RegisterForm>();
  const queryClient = useQueryClient();
  const { mutate } = useMutation({
    mutationFn: createClient,
    onSuccess: () => {
      toast.success("Aluno criado com sucesso!");
      queryClient.invalidateQueries({ queryKey: ["clients"] });
      onOpenChange?.(false);
    },
    onError: () => {
      toast.error("Erro ao criar aluno");
    },
  });

  const onSubmit = (data: RegisterForm) => {
    mutate(data);
  };

  const fieldsToRender = [
    { key: "full_name", label: "Nome completo" },
    { key: "email", label: "E-mail" },
    { key: "born_date", label: "Data de nascimento" },
    { key: "color_belt", label: "Cor da faixa" },
    { key: "contact_number", label: "Contato" },
  ];

  const fieldsSelectToRender = [
    { key: "gender", label: "Gênero", opt: ["Masculino", "Feminino"] },
    { key: "active", label: "Ativo", opt: ["Ativo", "Inativo"] },
  ];

  return (
    <Dialog open={openModal} onOpenChange={onOpenChange}>
      <DialogContent className="p-0 max-w-md border border-black shadow-xl rounded-none z-800 ">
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

              {fieldsSelectToRender.map((f) => (
                <FormField
                  key={f.key}
                  control={form.control}
                  name={f.key as keyof RegisterForm}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{f.label}</FormLabel>
                      <FormControl>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                        >
                          <SelectTrigger className="w-full border-2 border-black z-1000">
                            <SelectValue placeholder="Selecione..." />
                          </SelectTrigger>

                          <SelectContent>
                            {f.opt.map((option) => (
                              <SelectItem key={option} value={option}>
                                {option}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              ))}

              <DialogFooter>
                <Button
                  type="submit"
                  className="cursor-pointer w-full bg-black text-white hover:bg-red-700"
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
