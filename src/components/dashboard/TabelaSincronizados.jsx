import { User, UserCog, Paperclip, Pencil } from "lucide-react";

export default function TabelaSincronizados({ registros = [] }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <h3 className="font-semibold text-gray-800 mb-4">Últimos Dados Sincronizados (App)</h3>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-400 text-xs">
              <th className="font-medium pb-3">ORIGEM</th>
              <th className="font-medium pb-3">COLABORADOR (MATRÍCULA)</th>
              <th className="font-medium pb-3">DESCRIÇÃO / DADO GERADO</th>
              <th className="font-medium pb-3">ANEXOS</th>
              <th className="font-medium pb-3">DATA/HORA</th>
              <th className="font-medium pb-3">STATUS</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {registros.map((registro) => {
              const IconOrigem = registro.origem === "Líder" ? UserCog : User;
              return (
                <tr key={registro.id}>
                  <td className="py-3 flex items-center gap-1.5 text-gray-600">
                    <IconOrigem size={15} className={registro.origem === "Líder" ? "text-orange-500" : "text-gray-500"} />
                    {registro.origem}
                  </td>
                  <td className="py-3 text-gray-700">
                    {registro.colaborador} ({registro.matricula})
                  </td>
                  <td className="py-3 text-gray-600">
                    <span className="font-medium text-gray-800">{registro.descricaoTitulo}</span>{" "}
                    {registro.descricao}
                  </td>
                  <td className="py-3">
                    {registro.temAnexoImagem ? (
                      <Paperclip size={15} className="text-indigo-500" />
                    ) : (
                      <Pencil size={15} className="text-indigo-500" />
                    )}
                  </td>
                  <td className="py-3 text-gray-500">{registro.dataHora}</td>
                  <td className="py-3">
                    <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700">
                      {registro.status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}