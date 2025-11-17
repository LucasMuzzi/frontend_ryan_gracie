"use client";
import Image from "next/image";
import logo from "@/public/images/ryan-gracie-logo.png";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Belt } from "@/components/ui/belt";
import { login } from "@/app/api/data/RyanGracieAPI";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

type LoginFormData = {
  email: string;
  password: string;
};

export default function Login() {
  const form = useForm<LoginFormData>();
  const router = useRouter();

  const onSubmit = async (data: LoginFormData) => {
    try {
      const res = await login(data.email, data.password);

      if (res.status_code === 200) {
        toast.success("Usuário logado, redirecionando..");

        await fetch("api/auth/save-token", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            token: res.details.token,
            id: res.details.id,
          }),
        });

        setTimeout(() => {
          router.push("/private/home");
        }, 1200);
      } else {
        toast.warning("Ocorreu um erro ao logar.");
      }
    } catch (error) {
      toast.error(`Erro inesperado: ${error}`);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="bg-white border border-black shadow-md w-[420px] overflow-hidden">
        <div className="w-full">
          <Belt />
        </div>
        <div className="flex flex-col items-center p-8">
          <Image src={logo} height={250} width={250} alt="ryan gracie logo" />

          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-4 w-full mt-4"
            >
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email:</FormLabel>
                    <FormControl>
                      <Input
                        className="border-2 border-black"
                        type="email"
                        placeholder="exemplo@exemplo.com"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Senha:</FormLabel>
                    <FormControl>
                      <Input
                        className="border-2 border-black"
                        type="password"
                        placeholder="••••••"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button
                type="submit"
                className="w-full bg-black text-white hover:bg-red-700 cursor-pointer transition-colors duration-300 ease-in-out"
              >
                Entrar
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
}
