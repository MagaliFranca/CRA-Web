import { Pencil } from "lucide-react";

export default function TabelaMotoristas({ motoristas = [] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-gray-400 text-xs">
            <th className="font-medium pb-3">MATRÍCULA</th>
            <th className="font-medium pb-3">NOME COMPLETO</th>
            <th className="font-medium pb-3">ÚLTIMO LOGIN</th>
            <th className="font-medium pb-3">SENHA (ÚLT. 4 DÍGITOS)</th>
            <th className="font-medium pb-3">STATUS</th>
            <th className="font-medium pb-3">AÇÕES</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {motoristas.map((motorista) => (
            <tr key={motorista.id}>
              <td className="py-3 font-medium text-gray-800">{motorista.matricula}</td>
              <td className="py-3 text-gray-700">{motorista.nomeCompleto}</td>
              <td className="py-3 text-gray-500">{motorista.ultimoLogin}</td>
              <td className="py-3 text-gray-500">{motorista.matricula}</td>
              <td className="py-3">
                <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700">
                  {motorista.status === "ativo" ? "ATIVO" : "INATIVO"}
                </span>
              </td>
              <td className="py-3">
                <button className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-lg text-gray-500 hover:bg-gray-50">
                  <Pencil size={14} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}