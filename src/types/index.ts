export type RolUsuario =
  | "administrador"
  | "supervisor"
  | "operador";

export interface Usuario {
  id: number;
  name: string;
  email: string;
  role: RolUsuario;
  created_at?: string;
  updated_at?: string;
}

export interface CredencialesLogin {
  email: string;
  password: string;
  device_name?: string;
}

export interface RespuestaAutenticacion {
  mensaje: string;
  usuario: Usuario;
  access_token: string;
  token_type: "Bearer";
}

export type PrioridadTicket =
  | "baja"
  | "media"
  | "alta"
  | "critica";

export type EstadoTicket =
  | "abierto"
  | "en_proceso"
  | "resuelto"
  | "cerrado";

export interface Ticket {
  id: number;
  user_id: number;
  titulo: string;
  descripcion: string;
  categoria: string;
  prioridad: PrioridadTicket;
  estado: EstadoTicket;
  ubicacion: string | null;
  created_at: string;
  updated_at?: string;
}

export interface CrearTicket {
  titulo: string;
  descripcion: string;
  categoria: string;
  prioridad: PrioridadTicket;
  ubicacion?: string;
}

export interface RespuestaErrorApi {
  message?: string;
  mensaje?: string;
  errors?: Record<string, string[]>;
}