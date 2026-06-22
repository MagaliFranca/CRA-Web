import { useEffect, useState } from "react";
import Sidebar from "./components/layout/Sidebar";
import Topbar from "./components/layout/Topbar";
import Login from "./pages/Login";
import DashboardOperacional from "./pages/DashboardOperacional";
import GestaoTrechos from "./pages/GestaoTrechos";
import RegistroSinistros from "./pages/RegistroSinistros";
import FrequenciaEquipes from "./pages/FrequenciaEquipes";
import InsumosEquipamentos from "./pages/InsumosEquipamentos";
import Motoristas from "./pages/Motoristas";
import Lideres from "./pages/Lideres";
import HistoricoAutenticacao from "./pages/HistoricoAutenticacao";
import { login, salvarSessao, obterSessao, encerrarSessao } from "./api/authService";
import PontosConfinamento from "./pages/PontosConfinamento";
import DescarteEntregas from "./pages/DescarteEntregas";

const PAGINAS_VALIDAS = [
  "dashboard", "trechos", "sinistros", "frequencia",
  "insumos", "motoristas", "lideres", "auth", "confinamento", "descarte",
];

export default function App() {
  const [sessao, setSessao] = useState(null);
  const [verificandoSessao, setVerificandoSessao] = useState(true);
  const [paginaAtiva, setPaginaAtiva] = useState("dashboard");

  // Ao carregar o app, verifica se já existe uma sessão salva (localStorage)
  useEffect(() => {
    const sessaoExistente = obterSessao();
    setSessao(sessaoExistente);
    setVerificandoSessao(false);
  }, []);

  async function handleLogin({ email, senha }) {
    const resposta = await login({ email, senha });
    salvarSessao(resposta);
    setSessao(resposta);
  }

  function handleLogout() {
    encerrarSessao();
    setSessao(null);
    setPaginaAtiva("dashboard");
  }

  // Evita uma "piscada" mostrando login antes de checar se já havia sessão salva
  if (verificandoSessao) {
    return <div className="min-h-screen flex items-center justify-center text-gray-400 text-sm">Carregando...</div>;
  }

  // Sem sessão válida -> mostra só a tela de Login
  if (!sessao) {
    return <Login onLoginSucesso={handleLogin} />;
  }

  // Com sessão válida -> mostra o painel completo
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar paginaAtiva={paginaAtiva} onNavegar={setPaginaAtiva} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Topbar usuario={sessao.usuario} onLogout={handleLogout} />
        <main className="flex-1 overflow-y-auto">
          {paginaAtiva === "dashboard" && <DashboardOperacional />}
          {paginaAtiva === "trechos" && <GestaoTrechos />}
          {paginaAtiva === "sinistros" && <RegistroSinistros />}
          {paginaAtiva === "frequencia" && <FrequenciaEquipes />}
          {paginaAtiva === "insumos" && <InsumosEquipamentos />}
          {paginaAtiva === "motoristas" && <Motoristas />}
          {paginaAtiva === "lideres" && <Lideres />}
          {paginaAtiva === "auth" && <HistoricoAutenticacao />}
          {paginaAtiva === "confinamento" && <PontosConfinamento />}
          {paginaAtiva === "descarte" && <DescarteEntregas />}
          {!PAGINAS_VALIDAS.includes(paginaAtiva) && (
            <div className="p-6 text-gray-400 text-sm">
              Página "{paginaAtiva}" ainda não implementada.
            </div>
          )}
        </main>
      </div>
    </div>
  );
}