import { useForm, DefaultValues } from "react-hook-form";
import { FormValues } from "@/types/formulario/form";

/**
 * Hook principal do formulário.
 * Cria a instância do react-hook-form com os valores iniciais.
 */
export default function useAppForm(defaultValues?: DefaultValues<FormValues>) {
  return useForm<FormValues>({
    defaultValues,
    mode: "onChange", // garante validação em tempo real
  });
}
