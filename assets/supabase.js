// Cliente Supabase compartilhado + helpers de sessão.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { SUPABASE_URL, SUPABASE_ANON_KEY } from "./config.js";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Registra o service worker (PWA) — instalável no celular.
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
}

// Protege uma página: redireciona pro login se não houver sessão.
export async function requireAuth() {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) {
    window.location.replace("index.html");
    return null;
  }
  return session;
}

// Retorna o perfil (nome/papel) do usuário logado.
export async function getPerfil() {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  const { data } = await supabase
    .from("perfis")
    .select("nome, papel")
    .eq("id", user.id)
    .maybeSingle();
  return data || { nome: user.email, papel: "operador" };
}

export async function logout() {
  await supabase.auth.signOut();
  window.location.replace("index.html");
}

// Chama uma Edge Function autenticada e devolve o JSON.
export async function chamarFuncao(nome, payload) {
  const { data, error } = await supabase.functions.invoke(nome, { body: payload });
  if (error) throw error;
  return data;
}
