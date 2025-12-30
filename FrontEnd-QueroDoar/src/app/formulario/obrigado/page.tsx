"use client";

import Image from "next/image";
import Link from "next/link";
import { QRCodeCanvas } from "qrcode.react";

// ícone vindo da pasta public/formulario
const thankYouIcon = "/formulario/icon-thank-you.svg";

export default function ObrigadoPage() {
  return (
    <section className="w-full flex justify-center items-center px-4 py-6 min-h-[520px]">
      <div
        className="
          bg-white rounded-lg 
          w-full max-w-3xl 
          flex flex-col items-center text-center
          shadow-[0_2px_10px_rgba(0,0,0,0.15)]
        "
        style={{ padding: "36px 28px" }}
      >
        {/* ÍCONE */}
        <Image
          src={thankYouIcon}
          alt="Obrigado"
          width={64}
          height={64}
          className="mb-5"
        />

        <h1 className="text-2xl font-bold text-[#222]">
          Obrigado pela sua doação!
        </h1>

        <p className="text-gray-600 text-base mt-3 max-w-lg leading-snug">
          Sua doação foi registrada com sucesso. <br />
          <strong>Apresente o PDF gerado ao entregar sua doação.</strong>
        </p>

        {/* QR CODE */}
        <div className="bg-white rounded-xl mt-6 shadow-lg p-3">
          <QRCodeCanvas value="DOACAO-000329" size={132} />
        </div>

        {/* BOTÃO */}
        <div className="mt-10">
          <Link
            href="/"
           className="
  bg-[#fa525b] text-white 
  px-8 py-3 rounded-lg 
  text-base 
  hover:opacity-90 
  transition
"
          >
            Fazer nova doação
          </Link>
        </div>
      </div>
    </section>
  );
}
