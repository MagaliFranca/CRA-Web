import { useEffect, useState } from "react";
import TabelaHistoricoAutenticacao from "../components/dashboard/TabelaHistoricoAutenticacao";
import { getHistoricoAutenticacao } from "../api/dashboardService";

export default function HistoricoAutenticacao() {
  const [registros, setRegistros] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    getHistoricoAutenticacao().then((dados) => {
      setRegistros(dados);
      setCarregando(false);
    });
  }, []);

  if (carregando) {
    return <div className="p-6 text-gray-400 text-sm">Carregando histórico...</div>;
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-lg font-semibold text-gray-800">Histórico de Autenticação (Logs)</h1>
      </div>

      <TabelaHistoricoAutenticacao registros={registros} />
    </div>
  );
}