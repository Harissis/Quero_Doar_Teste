"use client";

import Image from "next/image";
import { Input } from "@/components/gerenciar/ui/input";

export default function SearchInput() {
  return (
    <div className="relative w-[260px]">
      <Image
        src="/gerenciar/iconelupa.png"
        alt="buscar"
        width={16}
        height={16}
        className="absolute left-3 top-1/2 -translate-y-1/2 opacity-60"
      />

      <Input
        placeholder="Buscar doações..."
        className="w-full pl-9 rounded-md border"
      />
    </div>
  );
}
