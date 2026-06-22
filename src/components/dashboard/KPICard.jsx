const VARIANTES = {
  verde: { bg: "bg-green-50", icon: "text-green-600", trend: "text-green-600" },
  azul: { bg: "bg-indigo-50", icon: "text-indigo-600", trend: "text-indigo-600" },
  vermelho: { bg: "bg-red-50", icon: "text-red-600", trend: "text-red-600" },
  laranja: { bg: "bg-orange-50", icon: "text-orange-600", trend: "text-orange-600" },
};

export default function KPICard({ icon: Icon, titulo, valor, legenda, variante = "verde" }) {
  const cores = VARIANTES[variante];
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 flex gap-4">
      <div className={`w-11 h-11 rounded-lg ${cores.bg} flex items-center justify-center shrink-0`}>
        <Icon size={20} className={cores.icon} />
      </div>
      <div className="min-w-0">
        <p className="text-sm text-gray-500">{titulo}</p>
        <p className="text-2xl font-semibold text-gray-800 mt-0.5">{valor}</p>
        <p className={`text-xs mt-1 ${cores.trend}`}>{legenda}</p>
      </div>
    </div>
  );
}