import axios from "axios";

// Cliente HTTP central. Toda chamada real à API do Django passa por aqui.
// A URL vem do .env (VITE_API_URL) — assim, quando a equipe do Django
// te passar o endereço definitivo, só troca o .env, sem mexer em código.
export const httpClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor de request: anexa o token de autenticação (quando existir)
// em toda chamada automaticamente.
httpClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("cra_web_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Interceptor de resposta: centraliza tratamento de erro comum (ex: token
// expirado). Por enquanto só registra no console; depois podemos evoluir
// para redirecionar ao login automaticamente em caso de 401.
httpClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.warn("Sessão expirada ou token inválido.");
    }
    return Promise.reject(error);
  }
);