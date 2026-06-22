import { UserCog, User } from "lucide-react";

const STATUS_LOGIN = {
  sucesso: { label: "SUCESSO", bg: "bg-green-50", texto: "text-green-700" },
  senha_bloqueada: { label: "SENHA BLOQUEADA", bg: "bg-red-50", texto: "text-red-700" },
};

const PERFIL_INFO = {
  lider: { label: "Líder", icon: UserCog, cor: "text-orange-500" },
  motorista: { label: "Motorista", icon: User, cor: "text-gray-500" },
};

export default function TabelaHistoricoAutenticacao({ registros = [] }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <h3 className="font-semibold text-gray-800 mb-4">
        Tentativas de Login e Sincronização de Dispositivos
      </h3>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-400 text-xs">
              <th className="font-medium pb-3">DATA/HORA ENTRADA</th>
              <th className="font-medium pb-3">USUÁRIO</th>
              <th className="font-medium pb-3">PERFIL</th>
              <th className="font-medium pb-3">STATUS LOGIN</th>
              <th className="font-medium pb-3">PLATAFORMA E IP</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {registros.map((registro) => {
              const status = STATUS_LOGIN[registro.statusLogin];
              const perfil = PERFIL_INFO[registro.perfil];
              const IconPerfil = perfil.icon;
              return (
                <tr key={registro.id}>
                  <td className="py-3 text-gray-600 whitespace-nowrap">{registro.dataHoraEntrada}</td>
                  <td className="py-3 text-[#4c7b4e]">
                    {registro.usuario} ({registro.matricula})
                  </td>
                  <td className="py-3 flex items-center gap-1.5 text-gray-600">
                    <IconPerfil size={15} className={perfil.cor} />
                    {perfil.label}
                  </td>
                  <td className="py-3">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${status.bg} ${status.texto}`}>
                      {status.label}
                    </span>
                  </td>
                  <td className="py-3 text-gray-600 whitespace-nowrap">
                    {registro.plataforma} ({registro.ip})
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}