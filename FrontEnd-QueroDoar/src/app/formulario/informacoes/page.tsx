"use client";

import clsx from "clsx";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

import useAppFormContext from "@/lib/formulario/hooks/useAppFormContext";
import FormWrapper from "@/components/formulario/FormWrapper";
import FormActions from "@/components/formulario/FormActions";

export default function InformacoesPage() {
  const router = useRouter();
  const { register, trigger, formState } = useAppFormContext();
  const { errors } = formState;

  const validateStep = async () => {
    const ok = await trigger();
    if (ok) {
      router.push("/formulario/categoria");
      return;
    }

    const firstKey = Object.keys(errors)[0];
    if (firstKey) {
      const el = document.querySelector<HTMLInputElement>(
        `[name="${firstKey}"]`
      );
      el?.focus();
    }
  };

  const Label = ({
    children,
    error,
  }: {
    children: React.ReactNode;
    error?: string;
  }) => (
    <div className="flex justify-between items-center mb-1">
      {/* ← TEXTO FINO (font-light) */}
      <span className="text-sm font-light text-[#2f2f2f] flex items-center">
        <span className="mr-2 text-[#ff3b30]">*</span>
        {children}
      </span>

      {error && (
        <span className="text-xs font-normal text-[#ff3b30]">{error}</span>
      )}
    </div>
  );

  return (
    <FormWrapper heading="Identificação">
      <div className="flex flex-col gap-5">
        
        {/* Nome */}
        <label className="flex flex-col">
          <Label error={errors.name?.message}>Nome completo</Label>

          <input
            {...register("name", { required: "Campo obrigatório" })}
            name="name"
            placeholder="Seu nome completo"
            className={clsx(
              "border px-4 py-3 rounded-[3px] cursor-text",
              "border-gray-300 text-[#2f2f2f] placeholder:text-[#2f2f2f]/60",
              // CORREÇÃO DA BORDA AO FOCAR
              "focus:outline-none focus:border-[#016ad1] focus:border-[2px]",
              errors.name && "border-red-400 animate-shake"
            )}
          />
        </label>

        {/* Email */}
        <label className="flex flex-col">
          <Label error={errors.email?.message}>Email</Label>

          <input
            {...register("email", {
              required: "Campo obrigatório",
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: "Email inválido",
              },
            })}
            name="email"
            placeholder="exemplo@email.com"
            className={clsx(
              "border px-4 py-3 rounded-[3px] cursor-text",
              "border-gray-300 text-[#2f2f2f] placeholder:text-[#2f2f2f]/60",
              "focus:outline-none focus:border-[#016ad1] focus:border-[2px]",
              errors.email && "border-red-400 animate-shake"
            )}
          />
        </label>

        {/* Telefone */}
        <label className="flex flex-col">
          <Label error={errors.phone?.message}>Telefone</Label>

          <input
            {...register("phone", {
              required: "Campo obrigatório",
              pattern: { value: /^[0-9]+$/, message: "Apenas números" },
            })}
            name="phone"
            placeholder="(11) 98765-4321"
            className={clsx(
              "border px-4 py-3 rounded-[3px] cursor-text",
              "border-gray-300 text-[#2f2f2f] placeholder:text-[#2f2f2f]/60",
              "focus:outline-none focus:border-[#016ad1] focus:border-[2px]",
              errors.phone && "border-red-400 animate-shake"
            )}
          />
        </label>

      </div>

      {/* BOTÃO */}
      <FormActions>
        <button
          type="button"
          onClick={validateStep}
          className="mt-8 bg-[#fa525b] text-white py-3 w-full rounded-md 
                     font-normal hover:opacity-90 transition cursor-pointer"
        >
          Próximo
        </button>
      </FormActions>
    </FormWrapper>
  );
}
