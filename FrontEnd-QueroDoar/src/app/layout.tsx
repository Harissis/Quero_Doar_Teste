"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ScrollToTop from "@/components/ScrollToTop";
import { Inter } from "next/font/google";
import "../styles/index.css";

import { Providers } from "./providers";
import { usePathname } from "next/navigation";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const isFormulario = pathname.startsWith("/formulario");
  const isGerenciar = pathname.startsWith("/gerenciar");

  return (
    <html suppressHydrationWarning lang="pt-BR">
      <head>
        <link rel="icon" type="image/png" href="/icon.png" />
      </head>

      <body className={`bg-[#FCFCFC] dark:bg-[#222222] ${inter.className}`}>
        <Providers>
          {!isFormulario && !isGerenciar && <Header />}
          {children}
          {!isFormulario && !isGerenciar && <Footer />}
          {!isFormulario && !isGerenciar && <ScrollToTop />}
        </Providers>
      </body>
    </html>
  );
}
