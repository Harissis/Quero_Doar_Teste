"use client";

import * as React from "react";
import OrderForm from "./order-form";
import type { Donation } from "@/lib/gerenciar/types";
import { X } from "lucide-react";

interface DrawerDialogProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  mode: "create" | "edit";
  donation: Donation | null;
  onSave: (data: Donation) => void;
}

export default function DrawerDialog({
  open,
  setOpen,
  mode,
  donation,
  onSave,
}: DrawerDialogProps) {
  // Detecta mobile/desktop sem lib
  const isDesktop =
    typeof window !== "undefined" ? window.innerWidth >= 768 : true;

  // Travar scroll do body ao abrir
  React.useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev || "";
      };
    }
  }, [open]);

  const close = () => setOpen(false);

  if (!open) return null;

  const Form = (
    <OrderForm
      mode={mode}
      donation={donation}
      onSave={(data) => {
        onSave(data);
        close();
      }}
      onCancel={close}
    />
  );

  // Desktop modal (centralizado)
  if (isDesktop) {
    return (
      <div className="fixed inset-0 z-[1000] flex items-start justify-center px-4">
        <div className="absolute inset-0 bg-black/40"></div>

        <div className="relative z-[1010] mt-20 w-full max-w-[820px] rounded-md shadow-xl bg-white overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b bg-white">
            <h2 className="text-lg font-semibold">
              {mode === "edit" ? "Editar Doação" : "Nova Doação"}
            </h2>

            <button
              onClick={close}
              className="p-2 hover:bg-gray-100 rounded-md transition"
            >
              <X size={18} />
            </button>
          </div>

          <div className="max-h-[78vh] overflow-y-auto px-6 py-6">{Form}</div>
        </div>
      </div>
    );
  }

  // Mobile drawer / bottom sheet
  return (
    <div className="fixed inset-0 z-[1000] flex items-end">
      <div className="absolute inset-0 bg-black/40" onClick={close}></div>

      <div className="relative z-[1010] w-full rounded-t-xl bg-white shadow-xl">
        <div className="flex items-center justify-between px-5 py-4 border-b">
          <h2 className="text-base font-semibold">
            {mode === "edit" ? "Editar Doação" : "Nova Doação"}
          </h2>

          <button
            onClick={close}
            className="p-2 hover:bg-gray-100 rounded-md transition"
          >
            <X size={18} />
          </button>
        </div>

        <div className="max-h-[70vh] overflow-y-auto p-5">{Form}</div>
      </div>
    </div>
  );
}