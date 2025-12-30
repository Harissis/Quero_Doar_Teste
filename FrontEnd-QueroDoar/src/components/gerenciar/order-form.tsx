"use client";

import { useEffect, useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/gerenciar/ui/form";

import { Input } from "@/components/gerenciar/ui/input";
import { Button } from "@/components/gerenciar/ui/button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/gerenciar/ui/select";

import {
  ChevronDown,
  ChevronUp,
  PlusCircle,
  Trash2,
  Pencil,
} from "lucide-react";

import type { Donation, DonationItem } from "@/lib/gerenciar/types";

/**
 * SCHEMA ZOD: valida tudo que é obrigatório.
 * Observação: protocolo será validado no submit apenas quando mode === "edit"
 */
const itemSchema = z.object({
  itemName: z.string().min(1, "Nome do item obrigatório"),
  condition: z.string().min(1, "Condição obrigatória"),
  size: z.string().optional(),
  quantity: z.coerce.number().min(1, "Quantidade mínima é 1"),
  notes: z.string().optional(),
});

const donationSchema = z.object({
  protocolo: z.string().optional(), // validação específica abaixo (apenas em edit)
  name: z.string().min(1, "Nome obrigatório"),
  email: z.string().email("E-mail inválido"),
  phone: z.string().min(1, "Telefone obrigatório"),
  category: z.string().min(1, "Categoria obrigatória"),
  status: z.string().min(1, "Status obrigatório"),
  date: z.string().min(1, "Data obrigatória"),
  items: z.array(itemSchema).min(1, "Adicione pelo menos 1 item"),
});

export type DonationFormType = z.infer<typeof donationSchema>;

interface Props {
  mode: "create" | "edit";
  donation: Donation | null;
  onSave: (data: Donation) => void;
  onCancel: () => void;
}

export default function OrderForm({ mode, donation, onSave, onCancel }: Props) {
  const form = useForm<DonationFormType>({
    resolver: zodResolver(donationSchema),
    defaultValues: {
      protocolo: "",
      name: "",
      email: "",
      phone: "",
      category: "roupas",
      status: "pendente",
      date: "",
      items: [],
    },
    mode: "onTouched",
  });

  const { control, reset, setError, clearErrors, getValues } = form;
  const { fields, append, remove } = useFieldArray({ control, name: "items" });
  const [expanded, setExpanded] = useState<number[]>([]);
  const [locked, setLocked] = useState<boolean>(mode === "edit");

  // Carrega doação em modo edit
  useEffect(() => {
    if (donation) {
      reset({
        protocolo: `PROTO-${donation.id}`,
        name: donation.name,
        email: donation.email,
        phone: donation.phone,
        category: donation.category,
        status: donation.status,
        date: donation.date,
        items: donation.items ?? [],
      });
      // expandir todos os items já existentes
      setExpanded(donation.items.map((_, i) => i));
    } else {
      // create: reset bloqueio
      setLocked(false);
    }
  }, [donation, reset]);

  const toggleItem = (index: number) => {
    setExpanded((prev) => (prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]));
  };

  // Função de submit com validações extras (protocolo obrigatório em edit)
  const onSubmit = (data: DonationFormType) => {
    // valida protocolo apenas quando estiver em edit
    if (mode === "edit") {
      if (!data.protocolo || !data.protocolo.trim()) {
        setError("protocolo" as any, { message: "Protocolo obrigatório" });
        // rolar um pouco para mostrar
        return;
      } else {
        clearErrors("protocolo" as any);
      }
    }

    // Validar itens (o zod já faz, mas vamos garantir mensagem por item)
    const items = data.items ?? [];
    if (items.length === 0) {
      setError("items" as any, { message: "Adicione pelo menos 1 item" });
      return;
    }

    // Se chegou aqui, salvar
    const payload: Donation = {
      id: donation?.id ?? Date.now(),
      name: data.name,
      email: data.email,
      phone: data.phone,
      category: data.category as any,
      status: data.status as any,
      date: data.date,
      items: data.items.map((it) => ({
        itemName: it.itemName,
        condition: it.condition,
        size: it.size,
        quantity: it.quantity,
        notes: it.notes,
        photo: null,
      })),
    };

    // inclui protocolo quando em edit (garantido existente)
    if (mode === "edit") {
      (payload as any).protocolo = data.protocolo;
    }

    onSave(payload);
  };

  const fieldBox = "grid gap-1 mb-2";
  const labelStyle = "font-medium text-sm text-gray-700";
  const inputFocus = "focus:border-[#2b7cd3] focus:ring-2 focus:ring-[#2b7cd3]/20";

  return (
    <div className="p-5">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">

          {/* protocolo (só em edit) */}
          {mode === "edit" && (
            <FormField
              control={control}
              name="protocolo"
              render={({ field, fieldState }) => (
                <FormItem className={fieldBox}>
                  <FormLabel className={labelStyle}>
                    Protocolo <span className="text-red-500">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      className={inputFocus}
                      placeholder="Protocolo"
                      onChange={(e) => {
                        field.onChange(e);
                        if (e.target.value.trim()) clearErrors("protocolo" as any);
                      }}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}

          {/* DADOS DO DOADOR */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <FormField
              control={control}
              name="name"
              render={({ field }) => (
                <FormItem className={fieldBox}>
                  <FormLabel className={labelStyle}>Nome Completo <span className="text-red-500">*</span></FormLabel>
                  <div className="relative">
                    <FormControl>
                      <Input
                        {...field}
                        className={`${inputFocus} ${locked ? "bg-gray-100" : ""}`}
                        disabled={locked}
                        placeholder="Nome do doador"
                      />
                    </FormControl>

                    {/* lápis para desbloquear (aparece apenas no modo edit) */}
                    {mode === "edit" && locked && (
                      <button type="button" className="absolute right-3 top-3" onClick={() => setLocked(false)}>
                        <Pencil className="text-gray-600" size={16} />
                      </button>
                    )}
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={control}
              name="email"
              render={({ field }) => (
                <FormItem className={fieldBox}>
                  <FormLabel className={labelStyle}>E-mail <span className="text-red-500">*</span></FormLabel>
                  <div className="relative">
                    <FormControl>
                      <Input
                        {...field}
                        className={`${inputFocus} ${locked ? "bg-gray-100" : ""}`}
                        disabled={locked}
                        placeholder="email@exemplo.com"
                      />
                    </FormControl>
                    {mode === "edit" && locked && (
                      <button type="button" className="absolute right-3 top-3" onClick={() => setLocked(false)}>
                        <Pencil className="text-gray-600" size={16} />
                      </button>
                    )}
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={control}
              name="phone"
              render={({ field }) => (
                <FormItem className={fieldBox}>
                  <FormLabel className={labelStyle}>Telefone <span className="text-red-500">*</span></FormLabel>
                  <div className="relative">
                    <FormControl>
                      <Input
                        {...field}
                        className={`${inputFocus} ${locked ? "bg-gray-100" : ""}`}
                        disabled={locked}
                        placeholder="(11) 99999-9999"
                      />
                    </FormControl>
                    {mode === "edit" && locked && (
                      <button type="button" className="absolute right-3 top-3" onClick={() => setLocked(false)}>
                        <Pencil className="text-gray-600" size={16} />
                      </button>
                    )}
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

          </div>

          {/* CATEGORIA • STATUS • DATA */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

            <FormField
              control={control}
              name="category"
              render={({ field }) => (
                <FormItem className={fieldBox}>
                  <FormLabel className={labelStyle}>Categoria <span className="text-red-500">*</span></FormLabel>
                  <FormControl>
                    <Select value={field.value} onValueChange={(v) => field.onChange(v)}>
                      <SelectTrigger className={inputFocus}><SelectValue placeholder="Selecione" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="roupas">Roupas</SelectItem>
                        <SelectItem value="brinquedos">Brinquedos</SelectItem>
                        <SelectItem value="calcados">Calçados</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={control}
              name="status"
              render={({ field }) => (
                <FormItem className={fieldBox}>
                  <FormLabel className={labelStyle}>Status <span className="text-red-500">*</span></FormLabel>
                  <FormControl>
                    <Select value={field.value} onValueChange={(v) => field.onChange(v)}>
                      <SelectTrigger className={inputFocus}><SelectValue placeholder="Selecione" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pendente">Pendente</SelectItem>
                        <SelectItem value="concluida">Aprovada</SelectItem>
                        <SelectItem value="recusada">Recusada</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={control}
              name="date"
              render={({ field }) => (
                <FormItem className={fieldBox}>
                  <FormLabel className={labelStyle}>Data da Doação <span className="text-red-500">*</span></FormLabel>
                  <FormControl>
                    <Input {...field} type="date" className={inputFocus} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

          </div>

          {/* ITENS DA DOAÇÃO */}
          <div className="border rounded-lg p-4 bg-gray-50">
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-semibold text-sm">Itens da Doação</h3>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => {
                  append({ itemName: "", condition: "", size: "", quantity: 1, notes: "" });
                  setExpanded((prev) => [...prev, fields.length]);
                }}
              >
                <PlusCircle className="w-4 h-4 mr-1" /> Adicionar Item
              </Button>
            </div>

            {fields.length === 0 && <p className="text-sm text-gray-500">Nenhum item cadastrado.</p>}

            {fields.map((item, index) => (
              <div key={item.id} className="border rounded-md p-3 bg-white mb-3">
                <div className="flex justify-between items-center">
                  <div className="cursor-pointer" onClick={() => toggleItem(index)}>
                    <span className="font-medium">Item {index + 1} — {getValues(`items.${index}.itemName`) || "Sem nome"}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    {expanded.includes(index) ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </div>
                </div>

                {expanded.includes(index) && (
                  <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">

                    <FormField
                      control={control}
                      name={`items.${index}.itemName`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className={labelStyle}>Nome do Item <span className="text-red-500">*</span></FormLabel>
                          <FormControl><Input {...field} className={inputFocus} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={control}
                      name={`items.${index}.condition`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className={labelStyle}>Condição <span className="text-red-500">*</span></FormLabel>
                          <FormControl>
                            <Select value={field.value} onValueChange={(v) => field.onChange(v)}>
                              <SelectTrigger className={inputFocus}><SelectValue placeholder="Selecione" /></SelectTrigger>
                              <SelectContent>
                                <SelectItem value="novo">Novo</SelectItem>
                                <SelectItem value="usado">Usado</SelectItem>
                                <SelectItem value="pouco-usado">Pouco usado</SelectItem>
                              </SelectContent>
                            </Select>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={control}
                      name={`items.${index}.size`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className={labelStyle}>Tamanho <span className="text-red-500">*</span></FormLabel>
                          <FormControl><Input {...field} className={inputFocus} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={control}
                      name={`items.${index}.quantity`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className={labelStyle}>Quantidade <span className="text-red-500">*</span></FormLabel>
                          <FormControl><Input {...field} type="number" min={1} className={inputFocus} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={control}
                      name={`items.${index}.notes`}
                      render={({ field }) => (
                        <FormItem className="col-span-2">
                          <FormLabel className={labelStyle}>Observações</FormLabel>
                          <FormControl><Input {...field} /></FormControl>
                        </FormItem>
                      )}
                    />

                    <div className="col-span-2 flex justify-end">
                      <Button type="button" variant="destructive" size="sm" onClick={() => remove(index)}>
                        <Trash2 className="w-4 h-4" /> Remover Item
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* BOTÕES */}
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="outline" type="button" onClick={onCancel}>Cancelar</Button>
            <Button type="submit">{mode === "create" ? "Salvar Doação" : "Atualizar"}</Button>
          </div>
        </form>
      </Form>
    </div>
  );
}