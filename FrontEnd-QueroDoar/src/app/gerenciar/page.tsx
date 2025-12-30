"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import DrawerDialog from "@/components/gerenciar/drawer-dialog";
import DonationsTable from "@/components/gerenciar/orders-table";
import type { Donation } from "@/lib/gerenciar/types";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/gerenciar/ui/card";
import { Button } from "@/components/gerenciar/ui/button";

/**
 * Página Admin - Gerenciar Doações
 *
 * - Detecta resposta paginada vs array simples
 * - Busca (search), filtro (status)
 * - Paginação (server-side se backend responder paginado, client-side caso contrário)
 * - Integrações com DrawerDialog e DonationsTable já existentes
 */

// configurações: endpoint e pageSize padrão
const API_base = "http://localhost:8080/doacoes";
const DEFAULT_PAGE_SIZE = 10;

export default function AdminDoacoesPage() {
  // estados principais
  const [donations, setDonations] = useState<Donation[]>([]);
  const [allDonations, setAllDonations] = useState<Donation[] | null>(null); // usado se backend não fornecer paginação
  const [loading, setLoading] = useState<boolean>(false);
  const [successMessage, setSuccessMessage] = useState<string>("");
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"create" | "edit">("create");
  const [selectedDonation, setSelectedDonation] = useState<Donation | null>(null);

  // busca & filtro
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedFilter, setSelectedFilter] = useState<string>("Todos");

  // paginação
  const [currentPage, setCurrentPage] = useState<number>(0); // zero-index
  const [pageSize, setPageSize] = useState<number>(DEFAULT_PAGE_SIZE);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [totalElements, setTotalElements] = useState<number>(0);

  // flag: o backend retornou objeto paginado (true) ou array simples (false)?
  const [isServerPaginated, setIsServerPaginated] = useState<boolean | null>(null);

  // mensagens temporárias
  useEffect(() => {
    if (!successMessage) return;
    const t = setTimeout(() => setSuccessMessage(""), 2500);
    return () => clearTimeout(t);
  }, [successMessage]);

  // ---------------------------
  // Helper: converte objeto do backend (Doacao) para a interface Donation usada no frontend
  // ---------------------------
  function mapBackendToDonation(d: any): Donation {
    return {
      id: d.id,
      name: d.nomeCompleto || d.name || "",
      email: d.email || "",
      phone: d.telefone || d.phone || "",
      category: d.categoria || d.category || "",
      status: (d.status || "pendente").toLowerCase(),
      date: d.dataDoacao || d.date || "",
      items: [
        {
          itemName: d.item || (d.items && d.items[0]?.itemName) || "",
          condition: d.descricao || d.descricao || (d.items && d.items[0]?.condition) || "",
          size: d.tamanho || (d.items && d.items[0]?.size) || "",
          quantity: d.quantidade || (d.items && d.items[0]?.quantity) || 1,
          notes: "",
          photo: null,
        },
      ],
      protocolo: `PROTO-${d.id}`,
    };
  }

  // ---------------------------
  // Função que carrega doações (detecta formato da resposta)
  // Params:
  //  - search?: string
  //  - status?: string (Todos | Pendentes | Concluídos | Recusadas)
  //  - page?: number (zero-index)
  //  - size?: number
  // ---------------------------
  async function loadDonations(
    search?: string,
    status?: string,
    page?: number,
    size?: number
  ) {
    setLoading(true);

    try {
      const params = new URLSearchParams();

      if (search && search.trim()) params.append("search", search.trim());

      // traduz selecao visual para valores esperados no backend
      if (status && status !== "Todos") {
        const map: Record<string, string> = {
          "Pendentes": "pendente",
          "Pendentes": "pendente",
          "Pendentes": "pendente",
          "Pendente": "pendente",
          "Concluídos": "concluida",
          "Concluida": "concluida",
          "Concluídos": "concluida",
          "Aprovada": "aprovada",
          "Aprovadas": "aprovada",
          "Recusadas": "recusada",
          "Recusada": "recusada",
        };
        const sval = (map[status] || status).toLowerCase();
        params.append("status", sval);
      }

      // paginação: sempre anexa, backend pode ignorar se não implementou
      const p = typeof page === "number" ? page : currentPage;
      const s = typeof size === "number" ? size : pageSize;
      params.append("page", String(p));
      params.append("size", String(s));

      const url = `${API_base}${params.toString() ? "?" + params.toString() : ""}`;

      const res = await fetch(url, {
        headers: { "Content-Type": "application/json" },
      });

      if (!res.ok) {
        throw new Error(`Erro ao carregar do backend: ${res.status}`);
      }

      const data = await res.json();

      // Caso 1: backend retornou um objeto paginado (contém 'content')
      if (data && typeof data === "object" && Array.isArray(data.content)) {
        const content = data.content;
        const mapped = content.map(mapBackendToDonation);
        setDonations(mapped);
        setIsServerPaginated(true);
        setTotalPages(Number.isFinite(data.totalPages) ? data.totalPages : 1);
        setTotalElements(Number.isFinite(data.totalElements) ? data.totalElements : mapped.length);
        setCurrentPage(Number.isFinite(data.number) ? data.number : p);
        // store allDonations as null in server paginated mode
        setAllDonations(null);
      } else if (Array.isArray(data)) {
        // Caso 2: backend retornou array simples -> guardamos tudo e fazemos paginação client-side
        const mappedAll = data.map(mapBackendToDonation);
        setAllDonations(mappedAll);
        setIsServerPaginated(false);
        setTotalElements(mappedAll.length);
        const ts = Math.max(1, Math.ceil(mappedAll.length / s));
        setTotalPages(ts);
        // slice page
        const start = p * s;
        const pageSlice = mappedAll.slice(start, start + s);
        setDonations(pageSlice);
        setCurrentPage(p);
      } else {
        // resposta inesperada: tentar interpretar como único objeto -> transformar em array
        const single = Array.isArray(data) ? data : [data];
        const mapped = single.map(mapBackendToDonation);
        setAllDonations(mapped);
        setIsServerPaginated(false);
        setTotalElements(mapped.length);
        setTotalPages(Math.max(1, Math.ceil(mapped.length / s)));
        setDonations(mapped.slice(0, s));
        setCurrentPage(0);
      }
    } catch (err) {
      console.error("Erro ao carregar doações:", err);
      // limpar estados para evitar UI travada
      setDonations([]);
      setAllDonations(null);
      setTotalPages(1);
      setTotalElements(0);
    } finally {
      setLoading(false);
    }
  }

  // ---------------------------
  // Efeitos: carregamento inicial e quando filtro/search mudar
  // ---------------------------
  useEffect(() => {
    // reset page ao mudar filtro ou busca
    setCurrentPage(0);
    loadDonations(searchTerm, selectedFilter, 0, pageSize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedFilter]);

  // busca submit
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPage(0);
    loadDonations(searchTerm, selectedFilter, 0, pageSize);
  };

  // ---------------------------
  // Interações usuais: editar, excluir, salvar
  // ---------------------------
  const handleEdit = (donation: Donation) => {
    setSelectedDonation(donation);
    setMode("edit");
    setOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Tem certeza que deseja excluir esta doação?")) return;
    try {
      const res = await fetch(`${API_base}/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Erro ao excluir");
      setSuccessMessage("Doação excluída com sucesso!");
      // recarrega a página atual
      if (isServerPaginated) {
        loadDonations(searchTerm, selectedFilter, currentPage, pageSize);
      } else {
        // recarrega tudo e aplica slice
        loadDonations(searchTerm, selectedFilter, currentPage, pageSize);
      }
    } catch (err) {
      console.error("Erro ao excluir:", err);
      alert("Erro ao excluir doação.");
    }
  };

  const handleSave = async (data: Donation) => {
    // backend só armazena 1 item — usamos o primeiro
    const item = data.items && data.items.length ? data.items[0] : { itemName: "", condition: "", quantity: 1 };

    const payload: any = {
      nomeCompleto: data.name,
      email: data.email,
      telefone: data.phone,
      categoria: data.category,
      status: data.status,
      dataDoacao: data.date,
      item: item.itemName,
      descricao: item.condition,
      quantidade: item.quantity,
    };

    try {
      if (mode === "edit") {
        await fetch(`${API_base}/${data.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        setSuccessMessage("Doação atualizada com sucesso!");
      } else {
        await fetch(API_base, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        setSuccessMessage("Doação criada com sucesso!");
      }
      setOpen(false);
      setMode("create");
      setSelectedDonation(null);

      // recarregar: se server-paginated, pede mesma página; se não, recarrega tudo e recalcula
      if (isServerPaginated) {
        loadDonations(searchTerm, selectedFilter, currentPage, pageSize);
      } else {
        loadDonations(searchTerm, selectedFilter, 0, pageSize);
      }
    } catch (err) {
      console.error("Erro ao salvar doação:", err);
      alert("Erro ao salvar doação.");
    }
  };

  // ---------------------------
  // Paginação: próxima / anterior / goto
  // ---------------------------
  const handleChangePage = (newPage: number) => {
    if (newPage < 0) return;
    if (newPage >= totalPages) return;
    setCurrentPage(newPage);

    if (isServerPaginated) {
      loadDonations(searchTerm, selectedFilter, newPage, pageSize);
    } else if (allDonations) {
      // client-side paging: apenas fatiar
      const start = newPage * pageSize;
      setDonations(allDonations.slice(start, start + pageSize));
    } else {
      // fallback: pedir sem page (backend pode responder array)
      loadDonations(searchTerm, selectedFilter, newPage, pageSize);
    }
  };

  // quick compute: pages array para render
  const pages = useMemo(() => {
    return Array.from({ length: Math.max(1, totalPages) }, (_, i) => i);
  }, [totalPages]);

  // carregamento inicial
  useEffect(() => {
    loadDonations(undefined, selectedFilter, currentPage, pageSize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---------------------------
  // RENDER
  // ---------------------------
  return (
    <main className="container px-1 py-10 md:p-10">
      <Card>
        <CardHeader className="px-7 relative">
          {successMessage && (
            <div className="p-2 mb-4 text-green-800 bg-green-100 border border-green-300 rounded-md text-sm font-medium">
              {successMessage}
            </div>
          )}

          {/* LOGO CENTRAL */}
          <div
            className="absolute left-1/2 transform -translate-x-1/2"
            style={{ top: "70px" }}
          >
            <Link href="/">
              <Image
                src="/images/logo.png"
                alt="logo"
                width={140}
                height={140}
                className="cursor-pointer"
              />
            </Link>
          </div>

          {/* TÍTULO */}
          <div className="flex w-full justify-between items-start">
            <div>
              <CardTitle className="text-lg">Gerenciamento de Doações</CardTitle>
              <CardDescription className="text-sm text-gray-800 font-light">
                Painel de Gestão de Doações, exclusivo para uso de colaboradores.
              </CardDescription>
            </div>

            {/* MOCK DO USUÁRIO */}
            <div className="flex items-center gap-3 p-2">
              <div className="w-10 h-10 rounded-full overflow-hidden">
                <Image
                  src="/gerenciar/iconeperfil.png"
                  alt="Foto do usuário"
                  width={40}
                  height={40}
                  className="object-cover w-full h-full"
                />
              </div>

              <div className="flex flex-col leading-tight">
                <span className="font-medium text-sm text-[#2f2f2f]">Rafael Harissis</span>
                <span className="text-xs text-gray-500">Colaborador</span>
              </div>
            </div>
          </div>

          <div className="flex pt-10 w-full justify-between flex-wrap">
            <div className="flex gap-4 pt-2 items-center">
              {/* search input - mantive layout minimal */}
              <form onSubmit={handleSearchSubmit} className="flex items-center gap-3">
                <input
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Buscar doações (nome, email, item)..."
                  className="px-4 py-2 rounded-md border focus:outline-none focus:ring-2 focus:ring-[#2b7cd3]/25"
                />
                <button type="submit" className="px-3 py-2 rounded-md border">Buscar</button>

                {/* FILTER (inline, sem tocar no componente atual) */}
                <select
                  value={selectedFilter}
                  onChange={(e) => {
                    setSelectedFilter(e.target.value);
                    // loadDonations será disparado pelo effect que observa selectedFilter
                  }}
                  className="px-3 py-2 rounded-md border bg-white"
                >
                  <option>Todos</option>
                  <option>Pendentes</option>
                  <option>Aprovadas</option>
                  <option>Recusadas</option>
                </select>

              </form>
            </div>

            <div className="pt-2">
              <Button
                onClick={() => {
                  setMode("create");
                  setSelectedDonation(null);
                  setOpen(true);
                }}
              >
                <span className="inline-flex items-center">
                  <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 5v14M5 12h14" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Nova Doação
                </span>
              </Button>

              <DrawerDialog
                open={open}
                setOpen={setOpen}
                mode={mode}
                donation={selectedDonation}
                onSave={handleSave}
              />
            </div>
          </div>
        </CardHeader>

        <CardContent>
          {/* tabela */}
          <div className="mb-4">
            {loading ? (
              <div className="py-8 text-center text-gray-600">Carregando...</div>
            ) : (
              <DonationsTable
                donations={donations}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            )}
          </div>

          {/* PAGINAÇÃO SIMPLES */}
          <div className="mt-6 flex items-center justify-between">
            <div className="text-sm text-gray-600">
              {totalElements} resultado{totalElements !== 1 ? "s" : ""} • Página {currentPage + 1} de {totalPages}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => handleChangePage(Math.max(0, currentPage - 1))}
                disabled={currentPage <= 0}
                className="px-3 py-1 border rounded disabled:opacity-50"
              >
                Anterior
              </button>

              {/* páginas rápidas: mostra até 7 botões centrados */}
              <div className="flex gap-1">
                {pages.slice(Math.max(0, currentPage - 3), Math.min(totalPages, currentPage + 4)).map((p) => (
                  <button
                    key={p}
                    onClick={() => handleChangePage(p)}
                    className={`px-3 py-1 border rounded ${p === currentPage ? "bg-gray-800 text-white" : ""}`}
                  >
                    {p + 1}
                  </button>
                ))}
              </div>

              <button
                onClick={() => handleChangePage(Math.min(totalPages - 1, currentPage + 1))}
                disabled={currentPage >= totalPages - 1}
                className="px-3 py-1 border rounded disabled:opacity-50"
              >
                Próxima
              </button>
            </div>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
