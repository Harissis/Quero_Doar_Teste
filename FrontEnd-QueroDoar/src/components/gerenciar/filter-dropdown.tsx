"use client";

import { useState } from "react";
import Image from "next/image";

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/gerenciar/ui/dropdown-menu";

export default function FilterDropdown() {
  const [selected, setSelected] = useState("Todos");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="border px-3 py-2 rounded-md bg-white flex items-center gap-2">

        <Image
          src="/gerenciar/iconefiltro.png"
          width={16}
          height={16}
          alt="filtro"
          className="opacity-70"
        />

        <span>{selected}</span>
      </DropdownMenuTrigger>

      <DropdownMenuContent>
        {["Todos", "Pendentes", "Concluídos"].map((opt) => (
          <DropdownMenuItem key={opt} onClick={() => setSelected(opt)}>
            {opt}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
