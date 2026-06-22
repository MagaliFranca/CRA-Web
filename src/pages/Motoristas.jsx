import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import TabelaMotoristas from "../components/dashboard/TabelaMotoristas";
import Modal from "../components/Modal";
import FormularioMotorista from "../components/dashboard/FormularioMotorista";
import { getMotoristas, criarMotorista } from "../api/dashboardService";

export default function Motoristas() {
  const [motoristas, setMotoristas] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [modalAberto, setModalAberto] = useState(false);

  useEffect(() => {
    getMotoristas().then((dados) => {
      setMotoristas(dados);
      setCarregando(false);
    });
  }, []);

  async function handleSalvarMotorista(dadosFormulario) {
    const novoMotorista = await criarMotorista(dadosFormulario);
    setMotoristas((listaAtual) => [...listaAtual, novoMotorista]);
    setModalAberto(false);
  }

  if (carregando) {
    return <div className="p-6 text-gray-400 text-sm">Carregando motoristas...</div>;
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-lg font-semibold text-gray-800">Gestão de Perfil: Motoristas</h1>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-800">Cadastro de Motoristas do Aplicativo</h3>
          <button
            onClick={() => setModalAberto(true)}
            className="flex items-center gap-2 bg-[#4c7b4e] hover:bg-[#3f6841] text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
          >
            <Plus size={16} />
            Novo Motorista
          </button>
        </div>

        <TabelaMotoristas motoristas={motoristas} />
      </div>

      <Modal
        aberto={modalAberto}
        titulo="Cadastrar Novo Motorista"
        onFechar={() => setModalAberto(false)}
      >
        <FormularioMotorista
          onSalvar={handleSalvarMotorista}
          onCancelar={() => setModalAberto(false)}
        />
      </Modal>
    </div>
  );
}