"use client";

import { useCallback, useEffect } from "react";
import useAppFormContext from "@/lib/formulario/hooks/useAppFormContext";
import Link from "next/link";
import FormWrapper from "@/components/formulario/FormWrapper";
import FormActions from "@/components/formulario/FormActions";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import QRCode from "qrcode";
import { useRouter } from "next/navigation";
import Image from "next/image";

const UnknowImage = "/formulario/unknow.png";
const LOGO_PATH = "/formulario/logo2.png";

export default function SummaryPage() {
  const router = useRouter();

  // ============================================================
  // 🔐 PROTEÇÃO — só acessa se existir TOKEN
  // ============================================================
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/signin"); // redireciona para login
    }
  }, [router]);

  const { watch } = useAppFormContext();

  const name = watch("name") || "-";
  const email = watch("email") || "-";
  const phone = watch("phone") || "-";
  const category = watch("category") || "-";
  const items = watch("items") || [];

  const PROTOCOLO = "DOACAO-000329";

  // ============================================================
  // GERAÇÃO DO PDF
  // ============================================================
  const generatePDF = useCallback(async () => {
    try {
      const qrDataUrl = await QRCode.toDataURL(PROTOCOLO, {
        margin: 1,
        width: 300,
      });

      const qrBase64 = qrDataUrl.split(",")[1];
      const qrArray = Uint8Array.from(atob(qrBase64), (c) => c.charCodeAt(0));
      const qrBuffer = qrArray.buffer;

      const pdfDoc = await PDFDocument.create();
      const page = pdfDoc.addPage([595, 842]);
      const { width } = page.getSize();
      const margin = 36;

      const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
      const bold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

      const bandHeight = 125;
      page.drawRectangle({
        x: 0,
        y: 842 - bandHeight,
        width,
        height: bandHeight,
        color: rgb(250 / 255, 82 / 255, 91 / 255),
      });

      const logoBytes = await fetch(LOGO_PATH).then((r) => r.arrayBuffer());
      const logoImg = await pdfDoc.embedPng(logoBytes);

      const logoW = 150;
      const scale = logoW / logoImg.width;
      const logoH = logoImg.height * scale;

      page.drawImage(logoImg, {
        x: width - margin - logoW,
        y: 842 - bandHeight / 2 - logoH / 2,
        width: logoW,
        height: logoH,
      });

      page.drawText("COMPROVANTE", {
        x: margin,
        y: 842 - 50,
        size: 26,
        font: bold,
        color: rgb(1, 1, 1),
      });

      page.drawText("DE DOAÇÃO", {
        x: margin,
        y: 842 - 80,
        size: 26,
        font: bold,
        color: rgb(1, 1, 1),
      });

      const lineY = 842 - bandHeight - 8;
      page.drawLine({
        start: { x: margin, y: lineY },
        end: { x: width - margin, y: lineY },
        thickness: 1,
        color: rgb(0.85, 0.85, 0.85),
      });

      let cursorY = lineY - 30;

      const drawField = (label: string, value: string) => {
        page.drawText(label, {
          x: margin,
          y: cursorY,
          size: 11,
          font: bold,
          color: rgb(0.2, 0.2, 0.2),
        });
        cursorY -= 14;

        page.drawText(value, {
          x: margin,
          y: cursorY,
          size: 12,
          font,
        });
        cursorY -= 20;
      };

      drawField("Nome:", name);
      drawField("Email:", email);
      drawField("Telefone:", phone);

      const colX = width - margin - 200;
      let colY = lineY - 30;

      page.drawText("Protocolo:", {
        x: colX,
        y: colY,
        size: 11,
        font: bold,
      });
      colY -= 16;

      page.drawText(PROTOCOLO, {
        x: colX,
        y: colY,
        size: 14,
        font: bold,
        color: rgb(250 / 255, 82 / 255, 91 / 255),
      });

      colY -= 22;

      page.drawText("Categoria:", {
        x: colX,
        y: colY,
        size: 11,
        font: bold,
      });

      colY -= 16;

      page.drawText(String(category), {
        x: colX,
        y: colY,
        size: 12,
        font,
      });

      let tableY = cursorY - 5;

      page.drawRectangle({
        x: margin,
        y: tableY - 24,
        width: width - margin * 2,
        height: 24,
        color: rgb(0.95, 0.95, 0.95),
      });

      const col = { q: 40, item: 260, size: 70, cond: 120 };

      page.drawText("QTD", {
        x: margin + 6,
        y: tableY - 8,
        size: 11,
        font: bold,
      });

      page.drawText("ITEM", {
        x: margin + col.q + 6,
        y: tableY - 8,
        size: 11,
        font: bold,
      });

      page.drawText("TAM.", {
        x: margin + col.q + col.item + 6,
        y: tableY - 8,
        size: 11,
        font: bold,
      });

      page.drawText("COND.", {
        x: margin + col.q + col.item + col.size + 6,
        y: tableY - 8,
        size: 11,
        font: bold,
      });

      items.forEach((it, index) => {
        const rowY = tableY - 42 - index * 18;

        page.drawText(String(it.quantity), { x: margin + 6, y: rowY, size: 10, font });
        page.drawText(it.itemName, { x: margin + col.q + 6, y: rowY, size: 10, font });
        page.drawText(it.size || "-", { x: margin + col.q + col.item + 6, y: rowY, size: 10, font });
        page.drawText(it.condition, { x: margin + col.q + col.item + col.size + 6, y: rowY, size: 10, font });
      });

      const qrBoxY = 140;
      const qrSize = 140;

      page.drawRectangle({
        x: margin,
        y: qrBoxY,
        width: qrSize,
        height: qrSize,
        borderColor: rgb(0.85, 0.2, 0.2),
        borderWidth: 2,
      });

      const qrPng = await pdfDoc.embedPng(qrBuffer);

      page.drawImage(qrPng, {
        x: margin + 12,
        y: qrBoxY + 12,
        width: qrSize - 24,
        height: qrSize - 24,
      });

      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([new Uint8Array(pdfBytes)], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = "comprovante-doacao.pdf";
      a.click();

      URL.revokeObjectURL(url);
    } catch (err) {
      console.error(err);
      alert("Erro ao gerar PDF.");
    }
  }, [name, email, phone, category, items]);

  // ============================================================
  // ENVIO DA DOAÇÃO AO BACKEND (com token)
  // ============================================================
  const handleConfirmar = async () => {
    console.log("CLICOU NO CONFIRMAR!");
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Você precisa estar logado para registrar doações!");
      router.push("/signin");
      return;
    }

    const item = items[0];

    const body = {
      nomeCompleto: name,
      email: email,
      telefone: phone,
      item: item.itemName,
      quantidade: item.quantity,
      descricao: `${item.condition} - Tamanho: ${item.size || "N/A"}`,
      categoria: category,
      status: "pendente",
      dataDoacao: new Date().toISOString().split("T")[0],
      usuarioId: 1,
    };

    try {
      const response = await fetch("http://localhost:8080/doacoes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        alert("Erro ao registrar a doação.");
        return;
      }

      await generatePDF();

      router.push("/formulario/obrigado");
    } catch (error) {
      console.error(error);
      alert("Erro inesperado ao enviar a doação.");
    }
  };

  // ============================================================
  // RENDER
  // ============================================================
  return (
    <FormWrapper
      heading="Resumo da doação"
      description="Confira os itens antes de confirmar."
    >
      <div
        className="w-full mt-6 bg-white border border-[#e5e5e5] rounded-xl p-4 lg:p-6 shadow-[0_2px_6px_rgba(0,0,0,0.08)] flex flex-col gap-4"
        style={{ maxHeight: "360px", overflowY: "auto" }}
      >
        {items.map((item, i) => (
          <div
            key={i}
            className="border border-[#e5e5e5] rounded-lg p-4 flex flex-col gap-3 bg-[#fafafa]"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-md border border-[#dcdcdc] flex items-center justify-center overflow-hidden">
                  {item.photo ? (
                    <Image
                      src={URL.createObjectURL(item.photo)}
                      alt="Foto"
                      width={40}
                      height={40}
                      className="object-cover w-full h-full"
                    />
                  ) : (
                    <Image
                      src={UnknowImage}
                      alt="Sem foto"
                      width={28}
                      height={28}
                      className="opacity-70"
                    />
                  )}
                </div>

                <span className="text-[15px] font-semibold text-[#2f2f2f]">
                  {item.itemName}
                </span>
              </div>

              <span className="text-white bg-[#fa525b] text-xs px-3 py-1 rounded-full font-medium shadow-sm">
                {item.quantity} un.
              </span>
            </div>

            <div className="w-full h-[1px] bg-[#e6e6e6]" />

            <div className="grid grid-cols-3 gap-4 text-[14px]">
              <div className="flex flex-col">
                <span className="text-[#777] text-xs">Condição</span>
                <span className="font-medium text-[#333]">{item.condition}</span>
              </div>

              <div className="flex flex-col">
                <span className="text-[#777] text-xs">Tamanho</span>
                <span className="font-medium text-[#333]">
                  {item.size || "-"}
                </span>
              </div>

              <div className="flex flex-col">
                <span className="text-[#777] text-xs">Foto</span>

                {item.photo ? (
                  <Image
                    src={URL.createObjectURL(item.photo)}
                    alt=""
                    width={40}
                    height={40}
                    className="rounded-md object-cover border"
                  />
                ) : (
                  <Image
                    src={UnknowImage}
                    alt="Sem imagem"
                    width={40}
                    height={40}
                    className="rounded-md border object-cover"
                  />
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <FormActions>
        <Link
          href="/formulario/detalhes"
          className="text-gray-500 text-sm hover:text-black transition cursor-pointer"
        >
          Voltar
        </Link>

        <button
          type="button"
          onClick={handleConfirmar}
          className="bg-[#fa525b] text-white px-8 py-3 rounded-lg hover:opacity-90 transition cursor-pointer"
        >
          Confirmar
        </button>
      </FormActions>
    </FormWrapper>
  );
}
