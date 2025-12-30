import { useFormContext } from "react-hook-form";
import { FormValues } from "@/types/formulario/form";

/**
 * Acesso rápido ao contexto do react-hook-form.
 * Evita erros de digitação e mantém tipagem forte.
 */
export default function useAppFormContext() {
  return useFormContext<FormValues>();
}
