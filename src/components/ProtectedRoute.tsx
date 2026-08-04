import type { ReactNode } from "react";
import { Navigate } from "react-router";
import { useAuth } from "../contexts/AuthContext";
import type { RolUsuario } from "../types";

interface ProtectedRouteProps {
  children: ReactNode;
  rolesPermitidos?: RolUsuario[];
}

export default function ProtectedRoute({
  children,
  rolesPermitidos,
}: ProtectedRouteProps) {
  const { autenticado, usuario } = useAuth();

  if (!autenticado) {
    return <Navigate to="/login" replace />;
  }

  if (
    rolesPermitidos &&
    (
      !usuario ||
      !rolesPermitidos.includes(usuario.role)
    )
  ) {
    return <Navigate to="/" replace />;
  }

  return children;
}