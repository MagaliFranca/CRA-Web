import { useState } from "react";
import { Menu, Search, SlidersHorizontal, Bell, LogOut } from "lucide-react";

export default function Topbar({ notificacoes = 9, usuario, onLogout }) {
  const [menuAberto, setMenuAberto] = useState(false);

  const iniciais = usuario?.nome
    ? usuario.nome.split(" ").map((parte) => parte[0]).slice(0, 2).join("").toUpperCase()
    : "AT";

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center gap-4 px-6">
      <button className="text-gray-500 hover:text-gray-700">
        <Menu size={20} />
      </button>

      <div className="flex-1 max-w-md flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-2 border border-gray-200">
        <Search size={16} className="text-gray-400" />
        <input
          type="text"
          placeholder="Pesquisar registros..."
          className="bg-transparent outline-none text-sm flex-1 placeholder:text-gray-400"
        />
      </div>

      <button className="text-gray-500 hover:text-gray-700">
        <SlidersHorizontal size={18} />
      </button>

      <button className="relative text-gray-500 hover:text-gray-700">
        <Bell size={18} />
        {notificacoes > 0 && (
          <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
            {notificacoes}
          </span>
        )}
      </button>

      <div className="relative">
        <button
          onClick={() => setMenuAberto((v) => !v)}
          className="w-8 h-8 rounded-full bg-[#4c7b4e] text-white text-xs font-semibold flex items-center justify-center"
        >
          {iniciais}
        </button>

        {menuAberto && (
          <>
            {/* Área invisível para fechar o menu ao clicar fora */}
            <div className="fixed inset-0 z-10" onClick={() => setMenuAberto(false)} />
            <div className="absolute right-0 top-10 z-20 bg-white border border-gray-200 rounded-lg shadow-lg w-48 py-1">
              <div className="px-3 py-2 border-b border-gray-100">
                <p className="text-sm font-medium text-gray-800 truncate">{usuario?.nome ?? "Usuário"}</p>
                <p className="text-xs text-gray-500 truncate">{usuario?.email ?? ""}</p>
              </div>
              <button
                onClick={onLogout}
                className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50"
              >
                <LogOut size={15} />
                Sair
              </button>
            </div>
          </>
        )}
      </div>
    </header>
  );
}