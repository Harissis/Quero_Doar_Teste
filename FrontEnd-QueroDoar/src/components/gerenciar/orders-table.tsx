"use client";

import Image from "next/image";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/gerenciar/ui/table";

import type { Donation } from "@/lib/gerenciar/types";

interface Props {
  donations: Donation[];
  onEdit: (donation: Donation) => void;
  onDelete: (id: number) => void;
}

export default function DonationsTable({ donations, onEdit, onDelete }: Props) {
  return (
    <div className="overflow-hidden rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Doadores</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Data</TableHead>
            <TableHead>Categoria</TableHead>
            <TableHead>Itens</TableHead>
            <TableHead className="text-right">Ações</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {donations.map((d) => (
            <TableRow key={d.id}>
              {/* DOADOR */}
              <TableCell>
                <div className="flex flex-col leading-tight">
                  <span className="font-semibold">{d.name}</span>
                  <span className="text-xs text-gray-500">{d.email}</span>
                </div>
              </TableCell>

              {/* STATUS */}
              <TableCell>
  <span
    className={`px-3 py-1 rounded-full text-xs font-medium ${
      d.status === "pendente"
        ? "bg-yellow-200 text-yellow-800"
        : d.status === "recusada"
        ? "bg-red-200 text-red-800"
        : "bg-green-200 text-green-800"
    }`}
  >
    {d.status === "pendente"
      ? "Pendente"
      : d.status === "recusada"
      ? "Recusada"
      : "Concluída"}
  </span>
</TableCell>

              {/* DATA */}
              <TableCell>{d.date}</TableCell>

              {/* CATEGORIA */}
              <TableCell className="capitalize">{d.category}</TableCell>

              {/* QUANTIDADE DE ITENS */}
              <TableCell>
                {d.items?.length ?? 0} {d.items?.length === 1 ? "item" : "itens"}
              </TableCell>

              {/* AÇÕES (alinhadas com o título) */}
              <TableCell className="flex gap-3 justify-end items-center">
                <button
                  onClick={() => onEdit(d)}
                  className="p-2 rounded-md hover:bg-gray-100 transition"
                  aria-label="Editar"
                >
                  <Image
                    src="/gerenciar/iconelapis.png"
                    alt="Editar"
                    width={18}
                    height={18}
                  />
                </button>

                <button
                  onClick={() => onDelete(d.id)}
                  className="p-2 rounded-md hover:bg-gray-100 transition"
                  aria-label="Excluir"
                >
                  <Image
                    src="/gerenciar/iconeexcluir.png"
                    alt="Excluir"
                    width={20}
                    height={20}
                  />
                </button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}