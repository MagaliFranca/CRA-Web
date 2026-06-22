import { useEffect, useState } from "react";
import TabelaInsumos from "../components/dashboard/TabelaInsumos";
import { getPedidosInsumos } from "../api/dashboardService";

export default function InsumosEquipamentos() {
  const [pedidos, setPedidos] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    getPedidosInsumos().then((dados) => {
      setPedidos(dados);
      setCarregando(false);
    });
  }, []);

  if (carregando) {
    return <div className="p-6 text-gray-400 text-sm">Carregando insumos...</div>;
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-lg font-semibold text-gray-800">Solicitação de Insumos e Equipamentos</h1>
      </div>

      <TabelaInsumos pedidos={pedidos} />
    </div>
  );
}