export default function ParceirosPage() {
  return (
    <main className="p-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Parceiros</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {["Banco A", "Construtora B", "Imobiliária C"].map(
          (p) => (
            <div
              key={p}
              className="border rounded p-6 flex items-center justify-center"
            >
              <span className="font-semibold">{p}</span>
            </div>
          )
        )}
      </div>
    </main>
  );
}
