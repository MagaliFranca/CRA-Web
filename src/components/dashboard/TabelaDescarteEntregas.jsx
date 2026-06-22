const STATUS_GEOCERCA = {
  valido: { label: "VÁLIDO", bg: "bg-green-50", texto: "text-green-700" },
  invalido: { label: "INVÁLIDO", bg: "bg-red-50", texto: "text-red-700" },
};

export default function TabelaDescarteEntregas({ registros = [] }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <h3 className="font-semibold text-gray-800 mb-4">Histórico de Romaneios e Descargas Finais</h3>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-400 text-xs">
              <th className="font-medium pb-3">TICKET DESCARGA</th>
              <th className="font-medium pb-3">ENDEREÇO DESTINO</th>
              <th className="font-medium pb-3">MOTORISTA</th>
              <th className="font-medium pb-3">HORÁRIO FINALIZADO</th>
              <th className="font-medium pb-3">CONFIRMAÇÃO (GEOCERCA)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {registros.map((registro) => {
              const status = STATUS_GEOCERCA[registro.confirmacaoGeocerca] ?? STATUS_GEOCERCA.invalido;
              return (
                <tr key={registro.id}>
                  <td className="py-3 font-medium text-gray-800">{registro.ticketDescarga}</td>
                  <td className="py-3 text-[#4c7b4e]">{registro.enderecoDestino}</td>
                  <td className="py-3 text-gray-600">
                    {registro.motorista} ({registro.matriculaMotorista})
                  </td>
                  <td className="py-3 text-gray-500 whitespace-nowrap">{registro.horarioFinalizado}</td>
                  <td className="py-3">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${status.bg} ${status.texto}`}>
                      {status.label}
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