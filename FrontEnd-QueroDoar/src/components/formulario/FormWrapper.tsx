"use client";

import clsx from "clsx";
import ProgressHeader from "@/components/formulario/ProgressHeader";

interface FormWrapperProps {
  children: React.ReactNode;
  heading: string;
  topRight?: React.ReactNode;
}

export default function FormWrapper({ children, heading, topRight }: FormWrapperProps) {
  return (
    <section className="w-full flex justify-center">
      <div
        className={clsx(
          "w-full max-w-[600px]",
          // 🔥 CORREÇÃO AQUI → card branco, sem transparência
          "bg-white",
          "rounded-none",
          "shadow-[0_2px_10px_rgba(0,0,0,0.20)]",
          "px-10 py-14 flex flex-col relative"
        )}
      >
        {/* topo com o progresso */}
        <div className="mb-6 relative flex justify-center">
          <ProgressHeader />
        </div>

        {/* botão opcional no canto */}
        {topRight && (
          <div className="absolute z-20" style={{ right: 48, top: 117 }}>
            {topRight}
          </div>
        )}

        {/* título */}
        <h1 className="text-[18px] font-medium text-gray-900 text-center mb-2">
          {heading}
        </h1>

        {/* conteúdo */}
        <div className="w-full">{children}</div>
      </div>
    </section>
  );
}
