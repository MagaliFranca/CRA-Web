import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import TabelaLideres from "../components/dashboard/TabelaLideres";
import Modal from "../components/Modal";
import FormularioLider from "../components/dashboard/FormularioLider";
import { getLideres, criarLider } from "../api/dashboardService";

export default function Lideres() {
  const [lideres, setLideres] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [modalAberto, setModalAberto] = useState(false);

  useEffect(() => {
    getLideres().then((dados) => {
      setLideres(dados);
      setCarregando(false);
    });
  }, []);

  async function handleSalvarLider(dadosFormulario) {
    const novoLider = await criarLider(dadosFormulario);
    setLideres((listaAtual) => [...listaAtual, novoLider]);
    setModalAberto(false);
  }

  if (carregando) {
    return <div className="p-6 text-gray-400 text-sm">Carregando líderes...</div>;
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-lg font-semibold text-gray-800">Gestão de Perfil: Líderes</h1>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-800">Cadastro de Lideranças em Campo</h3>
          <button
            onClick={() => setModalAberto(true)}
            className="flex items-center gap-2 bg-[#4c7b4e] hover:bg-[#3f6841] text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
          >
            <Plus size={16} />
            Novo Líder
          </button>
        </div>

        <TabelaLideres lideres={lideres} />
      </div>

      <Modal
        aberto={modalAberto}
        titulo="Cadastrar Novo Líder"
        onFechar={() => setModalAberto(false)}
      >
        <FormularioLider
          onSalvar={handleSalvarLider}
          onCancelar={() => setModalAberto(false)}
        />
      </Modal>
    </div>
  );
}