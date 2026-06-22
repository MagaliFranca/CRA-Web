import { useEffect, useState } from "react";
import { Route, User, AlertTriangle, Package } from "lucide-react";
import KPICard from "../components/dashboard/KPICard";
import MapaExecucao from "../components/dashboard/MapaExecucao";
import StatusChart from "../components/dashboard/StatusChart";
import TabelaSincronizados from "../components/dashboard/TabelaSincronizados";
import {
  getKpis, getStatusTrechos, getPontosMapa, getUltimosSincronizados,
} from "../api/dashboardService";

export default function DashboardOperacional() {
  const [kpis, setKpis] = useState(null);
  const [statusTrechos, setStatusTrechos] = useState([]);
  const [pontos, setPontos] = useState([]);
  const [registros, setRegistros] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    Promise.all([
      getKpis(),
      getStatusTrechos(),
      getPontosMapa(),
      getUltimosSincronizados(),
    ]).then(([k, s, p, r]) => {
      setKpis(k);
      setStatusTrechos(s);
      setPontos(p);
      setRegistros(r);
      setCarregando(false);
    });
  }, []);

  if (carregando) {
    return <div className="p-6 text-gray-400 text-sm">Carregando dashboard...</div>;
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-lg font-semibold text-gray-800">
          Consolidação Diária de Dados - Visão Operacional
        </h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          icon={Route}
          titulo="Trechos Executados"
          valor={`${kpis.trechosExecutadosKm} KM`}
          legenda={`${kpis.metaDiariaPercentual}% da Meta Diária`}
          variante="verde"
        />
        <KPICard
          icon={User}
          titulo="Pontos Coletados"
          valor={kpis.pontosColetados}
          legenda={kpis.pontosColetadosLabel}
          variante="azul"
        />
        <KPICard
          icon={AlertTriangle}
          titulo="Sinistros Reportados"
          valor={kpis.sinistrosReportados}
          legenda={kpis.sinistrosLabel}
          variante="vermelho"
        />
        <KPICard
          icon={Package}
          titulo="Alertas de Insumos"
          valor={kpis.alertasInsumos}
          legenda={kpis.alertasInsumosLabel}
          variante="laranja"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <MapaExecucao pontos={pontos} />
        </div>
        <StatusChart dados={statusTrechos} />
      </div>

      <TabelaSincronizados registros={registros} />
    </div>
  );
}