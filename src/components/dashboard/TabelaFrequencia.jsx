import { Download } from "lucide-react";

const STATUS_PRESENCA = {
  presente: { label: "PRESENTE", bg: "bg-green-50", texto: "text-green-700" },
  ausente: { label: "AUSENTE", bg: "bg-red-50", texto: "text-red-700" },
};

export default function TabelaFrequencia({ colaboradores = [] }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-800">Registro de Ponto Diário</h3>
        <button className="flex items-center gap-2 bg-[#4c7b4e] hover:bg-[#3f6841] text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
          <Download size={16} />
          Exportar Relatório
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-400 text-xs">
              <th className="font-medium pb-3">COLABORADOR</th>
              <th className="font-medium pb-3">FUNÇÃO</th>
              <th className="font-medium pb-3">LÍDER RESPONSÁVEL</th>
              <th className="font-medium pb-3">STATUS (HOJE)</th>
              <th className="font-medium pb-3">JUSTIFICATIVA</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {colaboradores.map((colaborador) => {
              const status = STATUS_PRESENCA[colaborador.statusHoje];
              return (
                <tr key={colaborador.id}>
                  <td className="py-3">
                    <span className="font-medium text-gray-800">{colaborador.colaborador}</span>{" "}
                    <span className="text-gray-500">({colaborador.matricula})</span>
                  </td>
                  <td className="py-3 text-gray-600">{colaborador.funcao}</td>
                  <td className="py-3 text-gray-600">{colaborador.liderResponsavel}</td>
                  <td className="py-3">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${status.bg} ${status.texto}`}>
                      {status.label}
                    </span>
                  </td>
                  <td className="py-3 text-gray-500">{colaborador.justificativa}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}