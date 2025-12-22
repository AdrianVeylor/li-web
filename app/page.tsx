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
};

export default function ImoveisPage() {
  const router = useRouter();
  const [imoveis, setImoveis] = useState<Imovel[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = getToken();

    if (!token) {
      router.push("/login");
      return;
    }

    async function fetchImoveis() {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/imoveis`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!res.ok) {
          throw new Error("Erro ao carregar imóveis");
        }

        const data = await res.json();
        setImoveis(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchImoveis();
  }, [router]);

  if (loading) {
    return <p className="p-8">Carregando imóveis...</p>;
  }

  return (
    <main className="p-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Imóveis</h1>
        <button
          onClick={logout}
          className="px-4 py-2 bg-black text-white rounded"
        >
          Sair
        </button>
      </div>

      {error && <p className="text-red-600">{error}</p>}

      {imoveis.length === 0 && (
        <p>Nenhum imóvel disponível.</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {imoveis.map((imovel) => (
          <div
            key={imovel.id}
            className="border rounded-xl p-5 shadow hover:shadow-lg transition"
          >
            <h2 className="text-xl font-semibold mb-2">
              {imovel.titulo}
            </h2>

            <p className="text-gray-600 mb-3">
              {imovel.descricao}
            </p>

            <p className="font-bold text-lg text-green-700">
              {imovel.preco.toLocaleString("pt-AO")} Kz
            </p>

            <p className="text-sm text-gray-500 mt-2">
              {imovel.cidade} — {imovel.endereco}
            </p>
          </div>
        ))}
      </div>
    </main>
  );
}
