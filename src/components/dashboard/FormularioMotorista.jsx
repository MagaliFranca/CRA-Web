import { useState } from "react";

export default function FormularioMotorista({ onSalvar, onCancelar }) {
  const [nomeCompleto, setNomeCompleto] = useState("");
  const [matricula, setMatricula] = useState("");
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

    setErro("");
    onSalvar({ nomeCompleto: nomeCompleto.trim(), matricula });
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
          placeholder="Ex: Carlos Silva"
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
          placeholder="Ex: 8192"
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#4c7b4e]"
        />
        <p className="text-xs text-gray-400 mt-1.5">
          Esses 4 dígitos também serão a senha de acesso do motorista no app mobile.
        </p>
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
          Salvar Motorista
        </button>
      </div>
    </form>
  );
}