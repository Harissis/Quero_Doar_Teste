"use client";

import Image from "next/image";
import * as React from "react";

export default function DeleteButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      aria-label="Excluir"
      className="p-1 rounded-md hover:bg-red-50 transition"
    >
      <Image src="/gerenciar/iconeexcluir.png" alt="Excluir" width={23} height={23} />
    </button>
  );
}
