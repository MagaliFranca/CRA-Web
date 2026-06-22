import { ImageIcon, FileX } from "lucide-react";
import { STATUS_TRECHO } from "../../api/constants";

function BadgeStatus({ status }) {
  const info = STATUS_TRECHO[status] ?? { label: status, cor: "#6B7280" };
  return (
    <span
      className="px-2.5 py-1 rounded-full text-xs font-medium"
      style={{ backgroundColor: `${info.cor}1A`, color: info.cor }}
    >
      {info.label.toUpperCase()}
    </span>
  );
}

export default function TabelaTrechos({ trechos = [] }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <h3 className="font-semibold text-gray-800 mb-4">Auditoria Diária por Trecho</h3>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-400 text-xs">
              <th className="font-medium pb-3">CÓDIGO TRECHO</th>
              <th className="font-medium pb-3">LÍDER RESPONSÁVEL</th>
              <th className="font-medium pb-3">STATUS</th>
              <th className="font-medium pb-3">FOTO CHECKLIST</th>
              <th className="font-medium pb-3">AVALIAÇÃO FINAL</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {trechos.map((trecho) => (
              <tr key={trecho.cpTrecho}>
                <td className="py-3 font-medium text-gray-800">{trecho.codigo}</td>
                <td className="py-3 text-[#4c7b4e]">{trecho.liderResponsavel}</td>
                <td className="py-3">
                  <BadgeStatus status={trecho.status} />
                </td>
                <td className="py-3">
                  {trecho.temFotoChecklist ? (
                    <button className="flex items-center gap-1.5 text-[#4c7b4e] hover:underline">
                      <ImageIcon size={15} />
                      Ver Anexo
                    </button>
                  ) : (
                    <span className="flex items-center gap-1.5 text-gray-400">
                      <FileX size={15} />
                      Sem anexo
                    </span>
                  )}
                </td>
                <td className="py-3 text-gray-600">{trecho.avaliacaoFinal}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}