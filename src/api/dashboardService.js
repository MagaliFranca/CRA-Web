import {
  kpis,
  statusTrechos,
  cpTrechos,
  pontosMapa,
  ultimosSincronizados,
  metricasProdutividade,
  sinistros,
  frequenciaEquipes,
  pedidosInsumos,
  motoristas,
  lideres,
  historicoAutenticacao,
  pontosConfinamento,
  descarteEntregas,
} from "./mockData";

// Simula latência de rede (300ms). Quando a API real estiver pronta,
// troque o corpo de cada função por uma chamada axios — os componentes
// que consomem essas funções não precisam mudar.
const simulateRequest = (data) =>
  new Promise((resolve) => setTimeout(() => resolve(data), 300));

export const getKpis = () => simulateRequest(kpis);
export const getStatusTrechos = () => simulateRequest(statusTrechos);
export const getCpTrechos = () => simulateRequest(cpTrechos);
export const getPontosMapa = () => simulateRequest(pontosMapa);
export const getUltimosSincronizados = () => simulateRequest(ultimosSincronizados);
export const getMetricasProdutividade = () => simulateRequest(metricasProdutividade);
export const getSinistros = () => simulateRequest(sinistros);
export const getFrequenciaEquipes = () => simulateRequest(frequenciaEquipes);
export const getPedidosInsumos = () => simulateRequest(pedidosInsumos);
export const getMotoristas = () => simulateRequest(motoristas);

export const criarMotorista = (dadosNovoMotorista) => {
  const novoMotorista = {
    id: crypto.randomUUID(),
    matricula: dadosNovoMotorista.matricula,
    nomeCompleto: dadosNovoMotorista.nomeCompleto,
    ultimoLogin: "Nunca acessou",
    status: "ativo",
  };
  return simulateRequest(novoMotorista);
};

export const getLideres = () => simulateRequest(lideres);

export const criarLider = (dadosNovoLider) => {
  const novoLider = {
    id: crypto.randomUUID(),
    matricula: dadosNovoLider.matricula,
    nomeCompleto: dadosNovoLider.nomeCompleto,
    regiaoResponsavel: dadosNovoLider.regiaoResponsavel,
    ultimaSincronizacao: "Nunca sincronizou",
    status: "ativo",
  };
  return simulateRequest(novoLider);
};

export const getHistoricoAutenticacao = () => simulateRequest(historicoAutenticacao);
export const getPontosConfinamento = () => simulateRequest(pontosConfinamento);
export const getDescarteEntregas = () => simulateRequest(descarteEntregas);