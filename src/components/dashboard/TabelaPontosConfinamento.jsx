import { ImageIcon } from "lucide-react";

export default function TabelaPontosConfinamento({ pontos = [] }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <h3 className="font-semibold text-gray-800 mb-4">Resíduos Volumosos Recolhidos e Catalogados</h3>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-400 text-xs">
              <th className="font-medium pb-3">ID PONTO</th>
              <th className="font-medium pb-3">COORDENADAS GPS</th>
              <th className="font-medium pb-3">MOTORISTA</th>
              <th className="font-medium pb-3">DATA COLETA</th>
              <th className="font-medium pb-3">FOTO DO MONTANTE</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {pontos.map((ponto) => (
              <tr key={ponto.id}>
                <td className="py-3 font-medium text-gray-800">#{ponto.idPonto}</td>
                <td className="py-3 text-gray-600">
                  {ponto.latitude}, {ponto.longitude}
                </td>
                <td className="py-3 text-[#4c7b4e]">
                  {ponto.motorista} ({ponto.matriculaMotorista})
                </td>
                <td className="py-3 text-gray-500 whitespace-nowrap">{ponto.dataColeta}</td>
                <td className="py-3">
                  {ponto.temFoto ? (
                    <button className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-lg text-indigo-500 hover:bg-gray-50">
                      <ImageIcon size={15} />
                    </button>
                  ) : (
                    <span className="text-gray-300">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}