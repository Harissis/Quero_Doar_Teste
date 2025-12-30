"use client";

import "@/app/formulario/styles/globals.css";
import "@/app/formulario/styles/fonts.css";

import HeaderFormulario from "@/components/formulario/HeaderFormulario";
import FooterFormulario from "@/components/formulario/FooterFormulario";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Provider from "@/components/formulario/Provider";

export default function FormularioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const hideSubtitle = pathname.includes("/obrigado");

  // ============================================================
  // 🔐 PROTEÇÃO – bloqueia todas as rotas /formulario/*
  // ============================================================
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.replace("/signin"); // Redireciona SE NÃO houver token
      return;
    }

    setChecking(false); // libera a página
  }, [router]);

  // Enquanto verifica o token → evita flash da tela
  if (checking) {
    return (
      <div className="w-full h-screen flex items-center justify-center">
        <p>Carregando...</p>
      </div>
    );
  }

  // ============================================================

  return (
    <div
      id="formulario-root"
      className="formulario-scope w-full min-h-screen flex flex-col bg-[#FCFCFC]"
    >
      {/* NAVBAR EXCLUSIVA DO FORMULÁRIO */}
      <HeaderFormulario />

      {/* container central */}
      <div className="w-full flex justify-center mt-4">
        <div className="w-full max-w-[1100px] px-6 lg:px-12">
          {/* LOGO */}
          <header className="w-full flex flex-col items-center pt-12">
            {!hideSubtitle && (
              <p className="text-center text-[#363636] text-sm font-light tracking-wide mt-4">
                Preencha os dados abaixo para continuar
              </p>
            )}
          </header>

          <main className="w-full flex justify-center mt-4 pb-12">
            <Provider>{children}</Provider>
          </main>
        </div>
      </div>

      {/* RODAPÉ EXCLUSIVO */}
      <FooterFormulario />
    </div>
  );
}
