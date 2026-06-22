import { useEffect, useState } from "react";
import TabelaDescarteEntregas from "../components/dashboard/TabelaDescarteEntregas";
import { getDescarteEntregas } from "../api/dashboardService";

export default function DescarteEntregas() {
  const [registros, setRegistros] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    getDescarteEntregas().then((dados) => {
      setRegistros(dados);
      setCarregando(false);
    });
  }, []);

  if (carregando) {
    return <div className="p-6 text-gray-400 text-sm">Carregando descarte e entregas...</div>;
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-lg font-semibold text-gray-800">Descarte e Entregas (Motoristas)</h1>
      </div>

      <TabelaDescarteEntregas registros={registros} />
    </div>
  );
}