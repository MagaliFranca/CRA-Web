import { Pencil } from "lucide-react";

const STATUS_LIDER = {
  ativo: { label: "ATIVO", bg: "bg-green-50", texto: "text-green-700" },
  ferias: { label: "FÉRIAS", bg: "bg-orange-50", texto: "text-orange-700" },
  inativo: { label: "INATIVO", bg: "bg-gray-100", texto: "text-gray-600" },
};

export default function TabelaLideres({ lideres = [] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-gray-400 text-xs">
            <th className="font-medium pb-3">MATRÍCULA</th>
            <th className="font-medium pb-3">NOME COMPLETO</th>
            <th className="font-medium pb-3">REGIÃO RESPONSÁVEL</th>
            <th className="font-medium pb-3">ÚLTIMA SINCRONIZAÇÃO</th>
            <th className="font-medium pb-3">STATUS</th>
            <th className="font-medium pb-3">AÇÕES</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {lideres.map((lider) => {
            const status = STATUS_LIDER[lider.status] ?? STATUS_LIDER.inativo;
            return (
              <tr key={lider.id}>
                <td className="py-3 font-medium text-gray-800">{lider.matricula}</td>
                <td className="py-3 text-gray-700">{lider.nomeCompleto}</td>
                <td className="py-3 text-gray-600">{lider.regiaoResponsavel}</td>
                <td className="py-3 text-gray-500">{lider.ultimaSincronizacao}</td>
                <td className="py-3">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${status.bg} ${status.texto}`}>
                    {status.label}
                  </span>
                </td>
                <td className="py-3">
                  <button className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-lg text-gray-500 hover:bg-gray-50">
                    <Pencil size={14} />
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}