"use client";

import { Inter } from "next/font/google";
import "../../styles/index.css";
import { Providers } from "../providers";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

// Metadados da página

const inter = Inter({ subsets: ["latin"] });

export default function GerenciarLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    // ⚠ Se não tiver token ou não for Admin → bloqueia acesso
    if (!token || role !== "Admin") {
      router.replace("/signin"); // página de login admin
      return;
    }

    // Tudo certo, pode carregar a página
    setChecking(false);
  }, []);

  // Enquanto verifica → evitar piscar a página
  if (checking) {
    return (
      <div className="w-full h-screen flex items-center justify-center">
        Verificando acesso...
      </div>
    );
  }

  return (
    <Providers>
      <div
        className={`min-h-screen bg-[#FCFCFC] dark:bg-[#222222] ${inter.className}`}
      >
        {children}
      </div>
    </Providers>
  );
}
