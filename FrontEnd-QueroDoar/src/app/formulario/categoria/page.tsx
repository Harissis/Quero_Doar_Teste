"use client";

import clsx from "clsx";
import { useRouter } from "next/navigation";

import useAppFormContext from "@/lib/formulario/hooks/useAppFormContext";
import FormWrapper from "@/components/formulario/FormWrapper";
import FormActions from "@/components/formulario/FormActions";

import Image from "next/image";

export default function CategoriaPage() {
  const router = useRouter();
  const { register, trigger, formState, watch, setValue } = useAppFormContext();
  const { errors } = formState;

  const selectedCategory = watch("category");

  const categories = [
    { id: "roupas", label: "Roupas", icon: "/formulario/roupas.png" },
    { id: "calcados", label: "Calçados", icon: "/formulario/sapatos.png" },
    {
      id: "brinquedos",
      label: "Brinquedos",
      icon: "/formulario/brinquedo.png",
    },
  ];

  const validateStep = async () => {
    const ok = await trigger("category");
    if (ok) router.push("/formulario/detalhes");
  };

  return (
    <FormWrapper heading="Qual tipo de doação?">
      <p className="text-center text-[#2f2f2f] text-sm font-light mb-8">
        Escolha uma categoria para continuar
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {categories.map((c) => (
          <label
            key={c.id}
            className={clsx(
              "cursor-pointer select-none flex flex-col items-center justify-center",
              "rounded-xl border bg-white",
              "py-10 px-6",
              "transition-all duration-300",
              "shadow-[0_2px_6px_rgba(0,0,0,0.10)]",
              selectedCategory === c.id
                ? "border-[#016ad1] scale-[1.08]"
                : "border-[#d1d1d1] hover:border-[#016ad1] hover:scale-[1.02]"
            )}
          >
            {/* Ícone */}
            <div className="flex items-center justify-center mb-4">
              <Image
                src={c.icon}
                alt={c.label}
                width={48}
                height={48}
                className="opacity-100"
               
              />
            </div>

            {/* Texto */}
            <span className="text-[#2f2f2f] text-[15px] font-light">
              {c.label}
            </span>

            {/* Input oculto */}
            <input
              {...register("category", { required: "Selecione uma categoria" })}
              type="radio"
              value={c.id}
              className="hidden"
              onChange={() => setValue("category", c.id)}
            />
          </label>
        ))}
      </div>

      {/* Mensagem de erro */}
      {errors.category && (
        <p className="text-center text-[#ff3b30] text-sm mb-4 animate-shake">
          {errors.category.message}
        </p>
      )}

      {/* Ações */}
      <FormActions className="mt-4">
        {/* Botão voltar */}
        <button
          type="button"
          onClick={() => router.push("/formulario/informacoes")}
          className="text-[#2f2f2f] text-sm hover:opacity-100 opacity-70 transition cursor-pointer"
        >
          Voltar
        </button>

        <button
          type="button"
          onClick={validateStep}
          className="bg-[#fa525b] text-white py-3 px-10 rounded-md font-medium 
                     hover:opacity-90 transition cursor-pointer"
        >
          Próximo
        </button>
      </FormActions>
    </FormWrapper>
  );
}
