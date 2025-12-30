"use client";

import { useState, useRef, useEffect } from "react";
import clsx from "clsx";
import { useRouter } from "next/navigation";

import useAppFormContext from "@/lib/formulario/hooks/useAppFormContext";

import FormWrapper from "@/components/formulario/FormWrapper";
import FormActions from "@/components/formulario/FormActions";

import Image from "next/image";

const BoxIcon = "/formulario/icon-box.png";
const EditIcon = "/formulario/icon-edit.png";
const TrashIcon = "/formulario/icon-trash.png";
const UploadIcon = "/formulario/icon-upload.png";
const UnknowImage = "/formulario/unknow.png";

export default function DetalhesPage() {
  const router = useRouter();

  const { register, watch, setValue, trigger, formState, clearErrors } =
    useAppFormContext();

  const errors = formState.errors;
  const items = watch("items") || [];
  const photoFile = watch("photo");

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [flash, setFlash] = useState(false);

  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const boxButtonRef = useRef<HTMLButtonElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // FECHA DROPDOWN AO CLICAR FORA
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node) &&
        boxButtonRef.current &&
        !boxButtonRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }

    if (dropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [dropdownOpen]);

  // ADICIONAR ITEM
  const addOrSaveItem = async () => {
    const valid = await trigger(["itemName", "condition", "quantity"]);
    if (!valid) return;

    const current = watch();

    const formatted = {
      itemName: current.itemName,
      condition: current.condition,
      size: current.size,
      quantity: current.quantity,
      photo: current.photo?.[0] || null,
    };

    if (editingIndex !== null) {
      const updated = [...items];
      updated[editingIndex] = formatted;
      setValue("items", updated);
      setEditingIndex(null);
    } else {
      setValue("items", [...items, formatted]);
    }

    setFlash(true);
    setTimeout(() => setFlash(false), 500);

    setValue("itemName", "");
    setValue("condition", "");
    setValue("size", "");
    setValue("quantity", 1);
    setValue("photo", null);

    clearErrors(["itemName", "condition", "quantity"]);
  };

  const editItem = (index: number) => {
    const item = items[index];

    setValue("itemName", item.itemName);
    setValue("condition", item.condition);
    setValue("size", item.size || "");
    setValue("quantity", item.quantity);
    setValue("photo", null);

    setEditingIndex(index);
    setDropdownOpen(false);
  };

  const removeItem = (index: number) => {
    const updated = items.filter((_, i) => i !== index);
    setValue("items", updated);
  };

  const goNext = () => {
    if (items.length === 0) return;
    router.push("/formulario/resumo");
  };

  // ÍCONE DE ITENS (CANTO SUPERIOR DIREITO)
  const topRightNode = (
    <div className="relative inline-block">
      <button
        ref={boxButtonRef}
        type="button"
        onClick={() => setDropdownOpen(!dropdownOpen)}
        className={`relative transition cursor-pointer ${
          flash ? "scale-110" : "scale-100"
        }`}
      >
        <Image src={BoxIcon} alt="" width={36} height={36} />

        {items.length > 0 && (
          <span className="absolute -top-2 -right-2 bg-[#fa525b] text-white text-xs rounded-md px-1">
            {items.length}
          </span>
        )}
      </button>

      {dropdownOpen && (
        <div
          ref={dropdownRef}
          className="absolute right-0 top-[110%] bg-white border shadow-lg rounded-lg w-64 p-3 max-h-56 overflow-y-auto z-[10000]"
        >
          <h3 className="font-semibold text-black mb-2 text-sm">
            Itens adicionados
          </h3>

          <div className="flex flex-col gap-3">
            {items.map((item, i) => (
              <div key={i} className="flex items-center justify-between border-b pb-2">
                <div className="flex items-center gap-2">
                  {item.photo ? (
                    <Image
                      src={URL.createObjectURL(item.photo)}
                      alt=""
                      width={40}
                      height={40}
                      className="rounded-sm object-cover"
                    />
                  ) : (
                    <Image
                      src={UnknowImage}
                      alt="Sem foto"
                      width={40}
                      height={40}
                      className="rounded-sm object-cover"
                    />
                  )}

                  <div>
                    <p className="font-medium text-sm">{item.itemName}</p>
                    <p className="text-xs text-gray-500">{item.quantity} un.</p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button onClick={() => editItem(i)} className="cursor-pointer">
                    <Image src={EditIcon} alt="" width={16} height={16} />
                  </button>

                  <button onClick={() => removeItem(i)} className="cursor-pointer">
                    <Image src={TrashIcon} alt="" width={16} height={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <FormWrapper heading="Detalhes da doação" topRight={topRightNode}>
      <div className="flex flex-col w-full gap-6 mt-8">

        {/* GRID 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Nome */}
          <label className="flex flex-col relative">
            <span className="text-[#2f2f2f] text-sm font-light flex items-center">
              <span className="required-star">*</span> Nome do Item
            </span>

            <input
              {...register("itemName", { required: true })}
              placeholder="Ex.: Camiseta"
              className={clsx("input-base", "cursor-text", errors.itemName && "input-error")}
            />

            {errors.itemName && <span className="error-text">Campo obrigatório</span>}
          </label>

          {/* Condição */}
          <label className="flex flex-col relative">
            <span className="text-[#2f2f2f] text-sm font-light flex items-center">
              <span className="required-star">*</span> Condição
            </span>

            <select
              {...register("condition", { required: true })}
              className={clsx("input-base", "cursor-pointer", errors.condition && "input-error")}
            >
              <option value="">Selecione</option>
              <option value="novo">Novo</option>
              <option value="pouco usado">Pouco usado</option>
              <option value="usado">Usado</option>
            </select>

            {errors.condition && <span className="error-text">Campo obrigatório</span>}
          </label>
        </div>

        {/* GRID 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <label className="flex flex-col">
            <span className="text-[#2f2f2f] text-sm font-light">Tamanho</span>

            <input
              {...register("size")}
              placeholder="Ex.: M, 40"
              className="input-base cursor-text"
            />
          </label>

          <label className="flex flex-col relative">
            <span className="text-[#2f2f2f] text-sm font-light flex items-center">
              <span className="required-star">*</span> Quantidade
            </span>

            <input
              {...register("quantity", { required: true, valueAsNumber: true })}
              type="number"
              min="1"
              placeholder="Ex.: 3"
              className={clsx("input-base", "cursor-text", errors.quantity && "input-error")}
            />

            {errors.quantity && <span className="error-text">Campo obrigatório</span>}
          </label>
        </div>

        {/* FOTO */}
        <label className="flex flex-col">
          <span className="text-[#2f2f2f] text-sm font-light">Foto (opcional)</span>

          <div
            className="border border-black rounded-[3px] mt-1 flex flex-col items-center justify-center cursor-pointer bg-white h-16 px-2 py-1 hover:border-[#016ad1]"
            onClick={() => fileInputRef.current?.click()}
          >
            {photoFile && photoFile.length > 0 ? (
              <>
                <p className="text-black text-xs font-medium truncate">
                  {photoFile[0].name}
                </p>
                <p className="text-gray-500 text-[10px]">
                  {(photoFile[0].size / 1024).toFixed(1)} KB
                </p>
              </>
            ) : (
              <Image src={UploadIcon} alt="Upload" width={28} height={28} className="opacity-70" />
            )}
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            {...register("photo")}
          />
        </label>

        {/* BOTÃO ADICIONAR */}
        <button
          type="button"
          onClick={addOrSaveItem}
          className="bg-[#fa525b] cursor-pointer text-white rounded-md py-2 px-5 hover:opacity-80 transition mt-6 mb-2"
        >
          {editingIndex !== null ? "Salvar alterações" : "Adicionar item"}
        </button>
      </div>

      {/* BOTÕES FOOTER — AGORA LEVANTADOS E NO ESTILO DA PÁGINA CATEGORIA */}
      <FormActions className="mt-4 flex justify-between">

  {/* VOLTAR — estilo padrão cinza igual ao da página Categoria */}
  <button
    type="button"
    onClick={() => router.push("/formulario/categoria")}
    className="text-gray-500 text-sm font-medium hover:text-black transition cursor-pointer"
  >
    Voltar
  </button>

  {/* PRÓXIMO — AGORA 100% IDÊNTICO AO BOTÃO VOLTAR */}
  {items.length > 0 && (
    <button
      type="button"
      onClick={goNext}
      className="text-gray-500 text-sm font-medium hover:text-black transition cursor-pointer"
    >
      Próximo
    </button>
  )}

</FormActions>

    </FormWrapper>
  );
}
