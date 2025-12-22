"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getToken, logout } from "@/lib/auth";

type Imovel = {
  id: string;
  titulo: string;
  descricao: string;
  preco: number;
  cidade: string;
  endereco: string;
  tipo: string;
  finalidade: string;
};

export default function AdminPage() {
  const router = useRouter();
  const [imoveis, setImoveis] = useState<Imovel[]>([]);
  const [editando, setEditando] = useState<Imovel | null>(null);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const token = getToken();
    if (!token) {
      router.push("/login");
      return;
    }
    carregarImoveis();
  }, [router]);

  async function carregarImoveis() {
    const token = getToken();
    if (!token) return;

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/imoveis`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    const data = await res.json();
    setImoveis(data);
  }

  async function apagarImovel(id: string) {
    if (!confirm("Deseja apagar este imóvel?")) return;

    const token = getToken();
    if (!token) return;

    await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/imoveis/${id}`,
      {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    setImoveis(imoveis.filter((i) => i.id !== id));
  }

  async function salvarEdicao(e: any) {
    e.preventDefault();
    if (!editando) return;

    setLoading(true);
    setMsg("");

    const token = getToken();
    if (!token) return;

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/imoveis/${editando.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            ...editando,
            preco: Number(editando.preco),
          }),
        }
      );

      if (!res.ok) {
        throw new Error("Erro ao atualizar imóvel");
      }

      setMsg("✅ Imóvel atualizado com sucesso");
      setEditando(null);
      carregarImoveis();
    } catch (err: any) {
      setMsg(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="p-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Dashboard Admin</h1>
        <button
          onClick={logout}
          className="px-4 py-2 bg-black text-white rounded"
        >
          Sair
        </button>
      </div>

      {msg && <p className="mb-4">{msg}</p>}

      {/* LISTA */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {imoveis.map((i) => (
          <div
            key={i.id}
            className="border rounded p-4 shadow"
          >
            <h2 className="font-semibold text-lg">{i.titulo}</h2>
            <p className="text-sm text-gray-600">{i.cidade}</p>
            <p className="font-bold text-green-700">
              {i.preco.toLocaleString("pt-AO")} Kz
            </p>

            <div className="flex gap-2 mt-3">
              <button
                onClick={() => setEditando(i)}
                className="px-3 py-1 bg-blue-600 text-white rounded"
              >
                Editar
              </button>
              <button
                onClick={() => apagarImovel(i.id)}
                className="px-3 py-1 bg-red-600 text-white rounded"
              >
                Apagar
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL EDIÇÃO */}
      {editando && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <form
            onSubmit={salvarEdicao}
            className="bg-white p-6 rounded w-full max-w-lg space-y-3"
          >
            <h2 className="text-xl font-bold">Editar Imóvel</h2>

            <input
              value={editando.titulo}
              onChange={(e) =>
                setEditando({ ...editando, titulo: e.target.value })
              }
              className="border p-2 w-full"
            />

            <textarea
              value={editando.descricao}
              onChange={(e) =>
                setEditando({ ...editando, descricao: e.target.value })
              }
              className="border p-2 w-full"
            />

            <input
              value={editando.preco}
              onChange={(e) =>
                setEditando({ ...editando, preco: Number(e.target.value) })
              }
              className="border p-2 w-full"
            />

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditando(null)}
                className="px-4 py-2 border rounded"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-4 py-2 bg-black text-white rounded"
              >
                {loading ? "Salvando..." : "Salvar"}
              </button>
            </div>
          </form>
        </div>
      )}
    </main>
  );
}
