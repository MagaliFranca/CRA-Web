import { Camera } from "lucide-react";

export default function TabelaSinistros({ sinistros = [] }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <h3 className="font-semibold text-gray-800 mb-4">Ocorrências Graves Requerendo Atenção</h3>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-400 text-xs">
              <th className="font-medium pb-3">DATA/HORA</th>
              <th className="font-medium pb-3">TIPO OCORRÊNCIA</th>
              <th className="font-medium pb-3">DESCRIÇÃO DO FATO</th>
              <th className="font-medium pb-3">LÍDER</th>
              <th className="font-medium pb-3">EVIDÊNCIAS (FOTOS)</th>
              <th className="font-medium pb-3">TRECHO</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {sinistros.map((sinistro) => (
              <tr key={sinistro.id}>
                <td className="py-3 text-gray-600 whitespace-nowrap">{sinistro.dataHora}</td>
                <td className="py-3 font-medium text-gray-800">{sinistro.tipoOcorrencia}</td>
                <td className="py-3 text-gray-600 max-w-xs">{sinistro.descricao}</td>
                <td className="py-3 text-[#4c7b4e]">{sinistro.lider}</td>
                <td className="py-3">
                  <button className="flex items-center gap-1.5 text-xs px-3 py-1.5 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50">
                    <Camera size={14} />
                    {sinistro.quantidadeFotos} {sinistro.quantidadeFotos === 1 ? "Foto" : "Fotos"}
                  </button>
                </td>
                <td className="py-3 font-medium text-gray-700 whitespace-nowrap">
                  {sinistro.trechoCodigo}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}