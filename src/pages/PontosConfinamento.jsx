import { useEffect, useState } from "react";
import TabelaPontosConfinamento from "../components/dashboard/TabelaPontosConfinamento";
import { getPontosConfinamento } from "../api/dashboardService";

export default function PontosConfinamento() {
  const [pontos, setPontos] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    getPontosConfinamento().then((dados) => {
      setPontos(dados);
      setCarregando(false);
    });
  }, []);

  if (carregando) {
    return <div className="p-6 text-gray-400 text-sm">Carregando pontos de confinamento...</div>;
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-lg font-semibold text-gray-800">Pontos de Confinamento</h1>
      </div>

      <TabelaPontosConfinamento pontos={pontos} />
    </div>
  );
}