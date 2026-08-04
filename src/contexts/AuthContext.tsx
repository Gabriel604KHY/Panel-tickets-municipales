import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import api from "../services/api";
import type {
  CredencialesLogin,
  RespuestaAutenticacion,
  Usuario,
} from "../types";

interface AuthContextValue {
  usuario: Usuario | null;
  autenticado: boolean;
  login: (credenciales: CredencialesLogin) => Promise<void>;
  logout: () => Promise<void>;
}

interface AuthProviderProps {
  children: ReactNode;
}

const TOKEN_KEY = "municipal_access_token";
const USER_KEY = "municipal_usuario";

const AuthContext = createContext<AuthContextValue | undefined>(
  undefined,
);

function obtenerUsuarioGuardado(): Usuario | null {
  const usuarioGuardado = localStorage.getItem(USER_KEY);

  if (!usuarioGuardado) {
    return null;
  }

  try {
    return JSON.parse(usuarioGuardado) as Usuario;
  } catch {
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem(TOKEN_KEY);

    return null;
  }
}

export function AuthProvider({
  children,
}: AuthProviderProps) {
  const [usuario, setUsuario] = useState<Usuario | null>(
    obtenerUsuarioGuardado,
  );

  async function login(
    credenciales: CredencialesLogin,
  ): Promise<void> {
    const respuesta =
      await api.post<RespuestaAutenticacion>(
        "/login",
        credenciales,
      );

    const datos = respuesta.data;

    localStorage.setItem(
      TOKEN_KEY,
      datos.access_token,
    );

    localStorage.setItem(
      USER_KEY,
      JSON.stringify(datos.usuario),
    );

    setUsuario(datos.usuario);
  }

  async function logout(): Promise<void> {
    try {
      await api.post("/logout");
    } catch {
      // Aunque falle la API, se elimina la sesión local.
    } finally {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
      setUsuario(null);
    }
  }

  const valor = useMemo<AuthContextValue>(
    () => ({
      usuario,
      autenticado:
        Boolean(usuario) &&
        Boolean(localStorage.getItem(TOKEN_KEY)),
      login,
      logout,
    }),
    [usuario],
  );

  return (
    <AuthContext.Provider value={valor}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const contexto = useContext(AuthContext);

  if (!contexto) {
    throw new Error(
      "useAuth debe utilizarse dentro de AuthProvider.",
    );
  }

  return contexto;
}