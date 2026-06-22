import { useState } from "react";

const REGIOES = ["Norte", "Sul", "Leste", "Oeste", "Centro"];

export default function FormularioLider({ onSalvar, onCancelar }) {
  const [nomeCompleto, setNomeCompleto] = useState("");
  const [matricula, setMatricula] = useState("");
  const [regiaoResponsavel, setRegiaoResponsavel] = useState("");
  const [erro, setErro] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!nomeCompleto.trim()) {
      setErro("Informe o nome completo.");
      return;
    }
    if (!/^\d{4}$/.test(matricula)) {
      setErro("A matrícula deve ter exatamente 4 dígitos numéricos.");
      return;
    }
    if (!regiaoResponsavel) {
      setErro("Selecione a região responsável.");
      return;
    }

    setErro("");
    onSalvar({ nomeCompleto: nomeCompleto.trim(), matricula, regiaoResponsavel });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Nome Completo
        </label>
        <input
          type="text"
          value={nomeCompleto}
          onChange={(e) => setNomeCompleto(e.target.value)}
          placeholder="Ex: José Almeida"
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#4c7b4e]"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Matrícula (4 dígitos)
        </label>
        <input
          type="text"
          inputMode="numeric"
          maxLength={4}
          value={matricula}
          onChange={(e) => setMatricula(e.target.value.replace(/\D/g, ""))}
          placeholder="Ex: 4012"
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#4c7b4e]"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Região Responsável
        </label>
        <select
          value={regiaoResponsavel}
          onChange={(e) => setRegiaoResponsavel(e.target.value)}
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#4c7b4e] bg-white"
        >
          <option value="">Selecione uma região</option>
          {REGIOES.map((regiao) => (
            <option key={regiao} value={regiao}>{regiao}</option>
          ))}
        </select>
      </div>

      {erro && <p className="text-sm text-red-600">{erro}</p>}

      <div className="flex justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={onCancelar}
          className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-lg"
        >
          Cancelar
        </button>
        <button
          type="submit"
          className="px-4 py-2 text-sm font-medium text-white bg-[#4c7b4e] hover:bg-[#3f6841] rounded-lg"
        >
          Salvar Líder
        </button>
      </div>
    </form>
  );
}