import { useEffect, useState } from "react";
import TabelaSinistros from "../components/dashboard/TabelaSinistros";
import { getSinistros } from "../api/dashboardService";

export default function RegistroSinistros() {
  const [sinistros, setSinistros] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    getSinistros().then((dados) => {
      setSinistros(dados);
      setCarregando(false);
    });
  }, []);

  if (carregando) {
    return <div className="p-6 text-gray-400 text-sm">Carregando sinistros...</div>;
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-lg font-semibold text-gray-800">Registro de Sinistros</h1>
      </div>

      <TabelaSinistros sinistros={sinistros} />
    </div>
  );
}