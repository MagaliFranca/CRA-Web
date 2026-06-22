export const CORES_INSTITUCIONAIS = {
  primaria: "#4c7b4e", // verde institucional Consórcio Recife Ambiental
  primariaClara: "#6AB24F", // verde claro da logo
  primariaEscura: "#2A8548", // verde do texto "CONSÓRCIO"
};

// Tipo de via -> cor no mapa (linhas dos CP_TRECHOS)
export const CORES_TIPO_VIA = {
  corredor_especial: "#D32F2F", // vermelho
  corredor: "#FBC02D",          // amarelo
  secundaria: "#388E3C",        // verde
};

export const PERIODO_DIAS_TIPO_VIA = {
  corredor_especial: 28,
  corredor: 35,
  secundaria: 70,
};

// Status do CP_TRECHO (5 valores oficiais)
export const STATUS_TRECHO = {
  nao_executado: { label: "Não Executado", cor: "#D32F2F" },
  executado: { label: "Executado", cor: "#388E3C" },
  fiscalizado: { label: "Fiscalizado", cor: "#1976D2" },
  aprovado: { label: "Aprovado", cor: "#2E7D32" },
  reprovado: { label: "Reprovado", cor: "#B71C1C" },
};

// Tipo de ponto coletado pelo motorista -> cor do marcador
export const CORES_TIPO_PONTO = {
  confinamento: "#388E3C", // verde
  descarga: "#1976D2",     // azul
  entrega: "#F57C00",      // laranja
};

// Origem do registro na tabela de "Últimos Dados Sincronizados"
export const ORIGEM_REGISTRO = {
  lider: "Líder",
  motorista: "Motorista",
};