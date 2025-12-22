"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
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
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { RegisterForm, RegisterModalProps } from "@/@types/types";
import { useEffect } from "react";

export function RegisterModal({
  openModal,
  onOpenChange,
  mode,
  clientData,
  fnMode,
}: RegisterModalProps) {
  const form = useForm<RegisterForm>();
  const queryClient = useQueryClient();
  const { mutate } = useMutation({
    mutationFn: fnMode,
    onSuccess: () => {
      if (mode == "create") {
        toast.success("Aluno criado com sucesso!");
      }

      if (mode == "edit") {
        toast.success("Aluno atualizado com sucesso");
      }
      queryClient.invalidateQueries({ queryKey: ["clients"] });
      onOpenChange?.(false);
    },
    onError: () => {
      toast.error("Erro ao salvar");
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
    {
      key: "gender",
      label: "Gênero",
      opt: [
        { label: "Masculino", value: "Masculino" },
        { label: "Feminino", value: "Feminino" },
      ],
    },
    {
      key: "active",
      label: "Ativo",
      opt: [
        { label: "Ativo", value: true },
        { label: "Inativo", value: false },
      ],
    },
  ];

  useEffect(() => {
    if (mode === "edit" && clientData) {
      form.reset({
        full_name: clientData.full_name,
        email: clientData.email,
        born_date: clientData.born_date,
        gender: clientData.gender,
        color_belt: clientData.color_belt,
        contact_number: clientData.contact_number,
        active: clientData.active,
      });
    }
  }, [mode, clientData, form]);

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
                        <Input
                          {...field}
                          value={(field.value as string) ?? ""}
                          className="w-full border-2 border-black px-3 py-2"
                        />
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
                  render={({ field }) => {
                    const isBoolean = typeof f.opt[0]?.value === "boolean";

                    return (
                      <FormItem>
                        <FormLabel>{f.label}</FormLabel>
                        <FormControl>
                          <Select
                            onValueChange={(v) =>
                              field.onChange(isBoolean ? v === "true" : v)
                            }
                            value={
                              isBoolean
                                ? field.value === undefined
                                  ? ""
                                  : String(field.value)
                                : (field.value as string) ?? ""
                            }
                          >
                            <SelectTrigger className="w-full border-2 border-black">
                              <SelectValue placeholder="Selecione..." />
                            </SelectTrigger>
                            <SelectContent>
                              {f.opt.map((option) => (
                                <SelectItem
                                  key={String(option.value)}
                                  value={String(option.value)}
                                >
                                  {option.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    );
                  }}
                />
              ))}

              <DialogFooter>
                {mode == "create" ? (
                  <Button
                    type="submit"
                    className="cursor-pointer w-full bg-black text-white hover:bg-red-700"
                  >
                    Salvar
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    className="cursor-pointer w-full bg-black text-white hover:bg-red-700"
                  >
                    Editar
                  </Button>
                )}
              </DialogFooter>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
