import {
  LayoutDashboard, Map, Users, UserCog, History,
  CalendarCheck, GitBranch, Package, AlertTriangle, Truck, Settings,
} from "lucide-react";
import logo from "../../assets/logo.png";

const MENU_SECOES = [
  {
    titulo: "CONSOLIDAÇÃO",
    itens: [
      { id: "dashboard", label: "Dashboard Operacional", icon: LayoutDashboard },
      { id: "mapa", label: "Mapa de Pontos & Trechos", icon: Map },
    ],
  },
  {
    titulo: "GESTÃO DE ACESSOS",
    itens: [
      { id: "motoristas", label: "Motoristas", icon: Users },
      { id: "lideres", label: "Líderes", icon: UserCog },
      { id: "auth", label: "Histórico de Autenticação", icon: History },
    ],
  },
  {
    titulo: "DADOS DOS LÍDERES",
    itens: [
      { id: "frequencia", label: "Frequência das Equipes", icon: CalendarCheck },
      { id: "trechos", label: "Gestão de Trechos", icon: GitBranch },
      { id: "insumos", label: "Insumos e Equipamentos", icon: Package },
      { id: "sinistros", label: "Registro de Sinistros", icon: AlertTriangle },
    ],
  },
  {
    titulo: "DADOS DOS MOTORISTAS",
    itens: [
      { id: "confinamento", label: "Pontos de Confinamento", icon: Map },
      { id: "descarte", label: "Descarte / Entregas", icon: Truck },
    ],
  },
  {
    titulo: "ADMINISTRATIVO",
    itens: [{ id: "config", label: "Configurações", icon: Settings }],
  },
];

export default function Sidebar({ paginaAtiva, onNavegar }) {
  return (
    <aside className="w-64 h-screen bg-white border-r border-gray-200 flex flex-col overflow-y-auto">
      <div className="px-5 py-5 flex items-center border-b border-gray-100">
        <img src={logo} alt="Consórcio Recife Ambiental" className="h-10 w-auto" />
      </div>

      <nav className="flex-1 px-3 py-4 space-y-6">
        {MENU_SECOES.map((secao) => (
          <div key={secao.titulo}>
            <p className="px-2 mb-2 text-[11px] font-semibold tracking-wider text-gray-400">
              {secao.titulo}
            </p>
            <div className="space-y-1">
              {secao.itens.map((item) => {
                const Icon = item.icon;
                const ativo = paginaAtiva === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => onNavegar(item.id)}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors text-left
                      ${ativo
                        ? "bg-green-50 text-[#4c7b4e] font-medium"
                        : "text-gray-600 hover:bg-gray-50"}`}
                  >
                    <Icon size={17} />
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
    </aside>
  );
}