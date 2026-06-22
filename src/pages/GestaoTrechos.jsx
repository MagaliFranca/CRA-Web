import { useEffect, useState } from "react";
import TabelaTrechos from "../components/dashboard/TabelaTrechos";
import { getCpTrechos } from "../api/dashboardService";

export default function GestaoTrechos() {
  const [trechos, setTrechos] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    getCpTrechos().then((dados) => {
      setTrechos(dados);
      setCarregando(false);
    });
  }, []);

  if (carregando) {
    return <div className="p-6 text-gray-400 text-sm">Carregando trechos...</div>;
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-lg font-semibold text-gray-800">Gestão de Trechos</h1>
      </div>

      <TabelaTrechos trechos={trechos} />
    </div>
  );
}