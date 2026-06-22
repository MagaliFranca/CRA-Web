import { useEffect, useState } from "react";
import TabelaFrequencia from "../components/dashboard/TabelaFrequencia";
import { getFrequenciaEquipes } from "../api/dashboardService";

export default function FrequenciaEquipes() {
  const [colaboradores, setColaboradores] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    getFrequenciaEquipes().then((dados) => {
      setColaboradores(dados);
      setCarregando(false);
    });
  }, []);

  if (carregando) {
    return <div className="p-6 text-gray-400 text-sm">Carregando frequência...</div>;
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-lg font-semibold text-gray-800">Frequência das Equipes (Líderes)</h1>
      </div>

      <TabelaFrequencia colaboradores={colaboradores} />
    </div>
  );
}