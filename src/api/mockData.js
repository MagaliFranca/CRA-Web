import { ORIGEM_REGISTRO } from "./constants";

export const kpis = {
  trechosExecutadosKm: 124,
  metaDiariaPercentual: 82,
  pontosColetados: 340,
  pontosColetadosLabel: "Confinamentos e Entregas",
  sinistrosReportados: 2,
  sinistrosLabel: "Manutenção pendente",
  alertasInsumos: 5,
  alertasInsumosLabel: "Falta de Combustível/EPIs",
};

// ---------------------------------------------------------------
// Status dos trechos (donut chart)
// ---------------------------------------------------------------
export const statusTrechos = [
  { name: "Executados", value: 75, color: "#388E3C" },
  { name: "Pendentes", value: 18, color: "#6366F1" },
  { name: "Mal Executados", value: 7, color: "#D32F2F" },
];


// CP_TRECHOS — entidade central
// Inclui dados de auditoria (líder, checklist, avaliação) usados
// na tela de Gestão de Trechos.
// ---------------------------------------------------------------
export const cpTrechos = [
  {
    cpTrecho: 1001,
    codigo: "TRC-091A",
    rpa: "RPA 1",
    cpTipo: "secundaria",
    cpSetor: "Setor 07",
    bairro: "Santo Antônio",
    logradouro: "Av. Caxangá",
    metragemCapinaKm: 1.2,
    dataPrev: "2026-06-25",
    status: "executado",
    liderResponsavel: "José Almeida",
    temFotoChecklist: true,
    avaliacaoFinal: "100% Finalizado",
    coordsInicio: { lat: -8.0631, lng: -34.8711 },
    coordsFim: { lat: -8.0655, lng: -34.8740 },
  },
  {
    cpTrecho: 1002,
    codigo: "TRC-092B",
    rpa: "RPA 1",
    cpTipo: "corredor",
    cpSetor: "Setor 07",
    bairro: "Boa Vista",
    logradouro: "Rua Imperial",
    metragemCapinaKm: 1.3,
    dataPrev: "2026-06-22",
    status: "nao_executado",
    liderResponsavel: "José Almeida",
    temFotoChecklist: true,
    avaliacaoFinal: "Chuva excessiva, serviço pausado",
    coordsInicio: { lat: -8.0710, lng: -34.8790 },
    coordsFim: { lat: -8.0735, lng: -34.8810 },
  },
  {
    cpTrecho: 1003,
    codigo: "TRC-093C",
    rpa: "RPA 1",
    cpTipo: "corredor_especial",
    cpSetor: "Setor 03",
    bairro: "Recife",
    logradouro: "Av. Agamenon Magalhães",
    metragemCapinaKm: 1.8,
    dataPrev: "2026-06-23",
    status: "reprovado",
    liderResponsavel: "Edivaldo Santos",
    temFotoChecklist: true,
    avaliacaoFinal: "Trecho com retrabalho necessário",
    coordsInicio: { lat: -8.0590, lng: -34.8820 },
    coordsFim: { lat: -8.0560, lng: -34.8855 },
  },
  {
    cpTrecho: 1004,
    codigo: "TRC-094D",
    rpa: "RPA 1",
    cpTipo: "secundaria",
    cpSetor: "Setor 07",
    bairro: "Madalena",
    logradouro: "Rua Real da Torre",
    metragemCapinaKm: 1.5,
    dataPrev: "2026-06-21",
    status: "fiscalizado",
    liderResponsavel: "Paulo Roberto Souza",
    temFotoChecklist: false,
    avaliacaoFinal: "Aguardando aprovação da fiscalização",
    coordsInicio: { lat: -8.0660, lng: -34.9020 },
    coordsFim: { lat: -8.0685, lng: -34.9050 },
  },
];

// ---------------------------------------------------------------
// Pontos coletados pelo motorista (marcadores no mapa)
// ---------------------------------------------------------------
export const pontosMapa = [
  { id: 1, tipo: "confinamento", lat: -8.0631, lng: -34.8711, label: "Resíduos volumosos encontrados" },
  { id: 2, tipo: "descarga", lat: -8.0710, lng: -34.8790, label: "Descarga concluída" },
  { id: 3, tipo: "entrega", lat: -8.0840, lng: -34.8810, label: "Entrega confirmada" },
];

// ---------------------------------------------------------------
// Tabela "Últimos Dados Sincronizados" — consolida Líder + Motorista
// ---------------------------------------------------------------
export const ultimosSincronizados = [
  {
    id: 1,
    origem: ORIGEM_REGISTRO.lider,
    colaborador: "José Almeida",
    matricula: "4012",
    descricaoTitulo: "Sinistro Registrado:",
    descricao: "Veículo danificado no trecho Norte.",
    temAnexoImagem: true,
    dataHora: "Hoje, 12:45",
    status: "SINCRONIZADO",
  },
  {
    id: 2,
    origem: ORIGEM_REGISTRO.motorista,
    colaborador: "Carlos Silva",
    matricula: "8192",
    descricaoTitulo: "Ponto Confinamento:",
    descricao: "Resíduos volumosos encontrados.",
    temAnexoImagem: true,
    dataHora: "Hoje, 12:40",
    status: "SINCRONIZADO",
  },
  {
    id: 3,
    origem: ORIGEM_REGISTRO.motorista,
    colaborador: "Antônio Costa",
    matricula: "7011",
    descricaoTitulo: "Descarga Executado:",
    descricao: "Entrega concluída.",
    temAnexoImagem: false,
    dataHora: "Hoje, 12:15",
    status: "SINCRONIZADO",
  },
];

// ---------------------------------------------------------------
// Métricas de produtividade
// ---------------------------------------------------------------
export const metricasProdutividade = {
  homemHoraKm: 0.42,
  kmHora: 4.1,
  horaPorTrecho: 1.3,
  combustivelKmRocadeiras: 0.85,
};

// ---------------------------------------------------------------
// Sinistros — conforme Tela 06 da documentação do Líder
// (foto, tipo, descrição, CP_TRECHO afetado)
// ---------------------------------------------------------------
export const sinistros = [
  {
    id: 1,
    dataHora: "Hoje, 09:15",
    tipoOcorrencia: "Dano a Veículo",
    descricao: "Vidro lateral apedrejado durante passagem. Sem feridos.",
    lider: "Marta Souza",
    quantidadeFotos: 2,
    trechoCodigo: "TRC-011X",
  },
  {
    id: 2,
    dataHora: "Ontem, 16:40",
    tipoOcorrencia: "Acidente de Trabalho",
    descricao: "Corte superficial durante roçagem. Feito curativo.",
    lider: "José Almeida",
    quantidadeFotos: 1,
    trechoCodigo: "TRC-082A",
  },
];


// Frequência das Equipes —

export const frequenciaEquipes = [
  {
    id: 1,
    colaborador: "Manoel Gomes",
    matricula: "4421",
    funcao: "Auxiliar",
    liderResponsavel: "Marta Souza",
    statusHoje: "presente",
    justificativa: "-",
  },
  {
    id: 2,
    colaborador: "Paulo Ribeiro",
    matricula: "2244",
    funcao: "Roçador",
    liderResponsavel: "Marta Souza",
    statusHoje: "ausente",
    justificativa: "Atestado Médico Entregue",
  },
  {
    id: 3,
    colaborador: "Iago Oliveira",
    matricula: "3012",
    funcao: "Auxiliar",
    liderResponsavel: "José Almeida",
    statusHoje: "presente",
    justificativa: "-",
  },
];

// ---------------------------------------------------------------
// Insumos e Equipamentos — conforme Tela 03 da documentação do Líder
// ---------------------------------------------------------------
export const pedidosInsumos = [
  {
    id: 1,
    dataPedido: "Hoje, 07:30",
    item: "Combustível / Gasolina Aditivada",
    quantidade: "20 L",
    liderRequisitante: "Fernando Alves",
    statusBase: "em_separacao",
  },
  {
    id: 2,
    dataPedido: "Hoje, 07:30",
    item: "Luvas de Raspa",
    quantidade: "5 pares",
    liderRequisitante: "Fernando Alves",
    statusBase: "entregue",
  },
];

// ---------------------------------------------------------------
// Motoristas — Gestão de Acessos (login mobile: 4 últimos dígitos da matrícula)
// ---------------------------------------------------------------
export const motoristas = [
  {
    id: 1,
    matricula: "8192",
    nomeCompleto: "Carlos Silva",
    ultimoLogin: "Hoje, 07:12",
    status: "ativo",
  },
  {
    id: 2,
    matricula: "7011",
    nomeCompleto: "Antônio Costa",
    ultimoLogin: "Hoje, 06:45",
    status: "ativo",
  },
];

// ---------------------------------------------------------------
// Líderes — Gestão de Acessos
// ---------------------------------------------------------------
export const lideres = [
  {
    id: 1,
    matricula: "4012",
    nomeCompleto: "José Almeida",
    regiaoResponsavel: "Norte",
    ultimaSincronizacao: "Hoje, 12:45",
    status: "ativo",
  },
  {
    id: 2,
    matricula: "3105",
    nomeCompleto: "Marta Souza",
    regiaoResponsavel: "Sul",
    ultimaSincronizacao: "Hoje, 12:30",
    status: "ferias",
  },
];

// ---------------------------------------------------------------
// Histórico de Autenticação — logs de login e sincronização
// ---------------------------------------------------------------
export const historicoAutenticacao = [
  {
    id: 1,
    dataHoraEntrada: "30 Abr 2026, 12:30",
    usuario: "José Almeida",
    matricula: "4012",
    perfil: "lider",
    statusLogin: "sucesso",
    plataforma: "App Android",
    ip: "172.16.0.4",
  },
  {
    id: 2,
    dataHoraEntrada: "30 Abr 2026, 12:15",
    usuario: "Marcos Antonio",
    matricula: "8892",
    perfil: "motorista",
    statusLogin: "senha_bloqueada",
    plataforma: "App iOS",
    ip: "10.0.1.34",
  },
  {
    id: 3,
    dataHoraEntrada: "30 Abr 2026, 11:42",
    usuario: "Carlos Silva",
    matricula: "8192",
    perfil: "motorista",
    statusLogin: "sucesso",
    plataforma: "App Android",
    ip: "172.16.1.11",
  },
];

// ---------------------------------------------------------------
// Pontos de Confinamento — conforme Tela 03/04 da documentação do Motorista
// ---------------------------------------------------------------
export const pontosConfinamento = [
  {
    id: 1,
    idPonto: "PCF-8919",
    latitude: -8.05428,
    longitude: -34.8813,
    motorista: "Carlos Silva",
    matriculaMotorista: "8192",
    dataColeta: "Hoje, 10:20",
    temFoto: true,
  },
  {
    id: 2,
    idPonto: "PCF-8920",
    latitude: -8.05611,
    longitude: -34.8791,
    motorista: "Carlos Silva",
    matriculaMotorista: "8192",
    dataColeta: "Hoje, 11:05",
    temFoto: true,
  },
];

// ---------------------------------------------------------------
// Descarte / Entregas — conforme Tela 03 da documentação do Motorista
// (tipos "Descarga" e "Entrega", confirmados por geocerca/GPS)
// ---------------------------------------------------------------
export const descarteEntregas = [
  {
    id: 1,
    ticketDescarga: "TK-999318",
    enderecoDestino: "CTR Principal",
    motorista: "Antônio Costa",
    matriculaMotorista: "7011",
    horarioFinalizado: "Hoje, 12:15",
    confirmacaoGeocerca: "valido",
  },
  {
    id: 2,
    ticketDescarga: "TK-999319",
    enderecoDestino: "Ponto de Relocalização 1",
    motorista: "Antônio Costa",
    matriculaMotorista: "7011",
    horarioFinalizado: "Hoje, 09:30",
    confirmacaoGeocerca: "valido",
  },
];