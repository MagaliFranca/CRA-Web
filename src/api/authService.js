import { httpClient } from "./httpClient";

// Enquanto a API do Django não está pronta, usamos um login simulado.
// Quando o backend estiver disponível, troque USAR_LOGIN_SIMULADO para false
// — o resto do código já está pronto para funcionar com a API real.
const USAR_LOGIN_SIMULADO = true;

// Credencial válida apenas no modo simulado, para testes durante o desenvolvimento.
const CREDENCIAL_SIMULADA = {
  email: "gestor@craambiental.com.br",
  senha: "123456",
};

export async function login({ email, senha }) {
  if (USAR_LOGIN_SIMULADO) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email === CREDENCIAL_SIMULADA.email && senha === CREDENCIAL_SIMULADA.senha) {
          resolve({
            token: "token-simulado-desenvolvimento",
            usuario: { nome: "Ana Torres", email, cargo: "Gestor de Operações" },
          });
        } else {
          reject(new Error("Email ou senha incorretos."));
        }
      }, 600);
    });
  }

  // Quando USAR_LOGIN_SIMULADO virar false, esta chamada real entra em ação:
  const resposta = await httpClient.post("/auth/login/", { email, senha });
  return resposta.data;
}

export function salvarSessao({ token, usuario }) {
  localStorage.setItem("cra_web_token", token);
  localStorage.setItem("cra_web_usuario", JSON.stringify(usuario));
}

export function obterSessao() {
  const token = localStorage.getItem("cra_web_token");
  const usuarioBruto = localStorage.getItem("cra_web_usuario");
  if (!token || !usuarioBruto) return null;
  return { token, usuario: JSON.parse(usuarioBruto) };
}

export function encerrarSessao() {
  localStorage.removeItem("cra_web_token");
  localStorage.removeItem("cra_web_usuario");
}