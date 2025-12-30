"use client";

import Image from "next/image";
import Link from "next/link";

export default function NavbarPontos() {
  return (
    <header className="w-full fixed top-0 left-0 z-50 bg-white shadow-md">
      <div className="w-full flex justify-center">
        <div className="w-full max-w-[1100px] flex items-center justify-between px-6 lg:px-12 py-4">

          {/* LOGO */}
          <Link href="/">
            <Image
              src="/formulario/logo.png"
              alt="Logo"
              width={130}
              height={36}
              className="cursor-pointer"
            />
          </Link>

          {/* MENU */}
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
