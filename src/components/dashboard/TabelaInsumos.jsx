const STATUS_BASE = {
  em_separacao: { label: "EM SEPARAÇÃO", bg: "bg-orange-50", texto: "text-orange-700" },
  entregue: { label: "ENTREGUE", bg: "bg-green-50", texto: "text-green-700" },
  pendente: { label: "PENDENTE", bg: "bg-gray-100", texto: "text-gray-600" },
};

export default function TabelaInsumos({ pedidos = [] }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <h3 className="font-semibold text-gray-800 mb-4">Pedidos da Área (Roçadeiras, Combustível, EPIs)</h3>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-400 text-xs">
              <th className="font-medium pb-3">DATA PEDIDO</th>
              <th className="font-medium pb-3">ITEM SOLICITADO</th>
              <th className="font-medium pb-3">QTD</th>
              <th className="font-medium pb-3">LÍDER REQUISITANTE</th>
              <th className="font-medium pb-3">STATUS BASE</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {pedidos.map((pedido) => {
              const status = STATUS_BASE[pedido.statusBase] ?? STATUS_BASE.pendente;
              return (
                <tr key={pedido.id}>
                  <td className="py-3 text-gray-600 whitespace-nowrap">{pedido.dataPedido}</td>
                  <td className="py-3 font-medium text-gray-800">{pedido.item}</td>
                  <td className="py-3 text-gray-600">{pedido.quantidade}</td>
                  <td className="py-3 text-gray-600">{pedido.liderRequisitante}</td>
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