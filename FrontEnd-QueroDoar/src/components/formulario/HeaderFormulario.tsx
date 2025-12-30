"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function HeaderFormulario() {
  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > 80);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`w-full top-0 left-0 z-50 transition-all ${
        sticky
          ? "fixed bg-white/80 backdrop-blur-md shadow-md"
          : "absolute bg-transparent"
      }`}
    >
      <div className="w-full flex justify-center">
        <div className="w-full max-w-[1100px] flex items-center justify-between px-6 lg:px-12 py-4">
          
          {/* LOGO COLORIDA DO FORMULÁRIO */}
          <Link href="/">
            <Image
              src="/formulario/logo.png"
              alt="Logo"
              width={130}
              height={36}
              className="cursor-pointer"
            />
          </Link>

          {/* MENU — LINKS FIXOS APENAS PARA ESTA NAVBAR */}
          <nav className="hidden md:flex items-center space-x-10">
            <Link href="/" className="text-[#1a1a1a] hover:text-[#fa525b]">
              Início
            </Link>

            <Link href="/about" className="text-[#1a1a1a] hover:text-[#fa525b]">
              Sobre
            </Link>

            <Link href="/blog" className="text-[#1a1a1a] hover:text-[#fa525b]">
              Ações
            </Link>

            <Link href="/contact" className="text-[#1a1a1a] hover:text-[#fa525b]">
              Contato
            </Link>
          </nav>

        </div>
      </div>
    </header>
  );
}
