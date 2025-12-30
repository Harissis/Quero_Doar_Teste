"use client";

import { FormProvider, SubmitHandler } from "react-hook-form";
import useAppForm from "@/lib/formulario/hooks/useAppForm";
import { FormValues } from "@/types/formulario/form";
import { useRouter } from "next/navigation";

interface ProviderProps {
  children: React.ReactNode;
}

export default function Provider({ children }: ProviderProps) {
  const router = useRouter();

  // valores iniciais do formulário (iguais aos do seu formulário original)
  const methods = useAppForm({
    name: "",
    email: "",
    phone: "",
    category: "",
    items: [],
    itemName: "",
    condition: "",
    size: "",
    quantity: 1,
    notes: "",
    photo: null,
  });

  // SUBMIT GLOBAL
  const onSubmit: SubmitHandler<FormValues> = (data) => {
    const isValid = !!data.name && !!data.email && !!data.phone;

    if (isValid) {
      router.push("/formulario/obrigado");
    } else {
      router.replace("/formulario/informacoes");
    }
  };

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(onSubmit)}
        className="w-full flex flex-col"
      >
        {children}
      </form>
    </FormProvider>
  );
}
