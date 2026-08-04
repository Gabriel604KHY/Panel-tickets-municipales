import {
  useCallback,
  useEffect,
  useState,
  type FormEvent,
} from "react";
import type { AxiosError } from "axios";
import { Link } from "react-router";
import api from "../services/api";
import type {
  EstadoTicket,
  PrioridadTicket,
  RespuestaErrorApi,
  Ticket,
} from "../types";

interface RespuestaTickets {
  mensaje: string;
  tickets: Ticket[];
  meta: {
    pagina_actual: number;
    ultima_pagina: number;
    por_pagina: number;
    total: number;
  };
}

interface FiltrosTickets {
  buscar: string;
  estado: "" | EstadoTicket;
  prioridad: "" | PrioridadTicket;
  categoria: string;
}

const filtrosIniciales: FiltrosTickets = {
  buscar: "",
  estado: "",
  prioridad: "",
  categoria: "",
};

function formatearTexto(valor: string): string {
  return valor
    .replaceAll("_", " ")
    .replaceAll("-", " ")
    .replace(/\b\w/g, (letra) => letra.toUpperCase());
}

function formatearFecha(fecha: string): string {
  return new Intl.DateTimeFormat("es-CL", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(fecha));
}

function clasePrioridad(
  prioridad: PrioridadTicket,
): string {
  const clases: Record<PrioridadTicket, string> = {
    baja: "text-bg-secondary",
    media: "text-bg-primary",
    alta: "text-bg-warning",
    critica: "text-bg-danger",
  };

  return clases[prioridad];
}

function claseEstado(estado: EstadoTicket): string {
  const clases: Record<EstadoTicket, string> = {
    abierto: "text-bg-info",
    en_proceso: "text-bg-warning",
    resuelto: "text-bg-success",
    cerrado: "text-bg-secondary",
  };

  return clases[estado];
}

export default function TicketsPage() {
  const [tickets, setTickets] = useState<Ticket[]>([]);

  const [filtros, setFiltros] =
    useState<FiltrosTickets>(filtrosIniciales);

  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [total, setTotal] = useState(0);

  const cargarTickets = useCallback(
    async (
      filtrosAplicados: FiltrosTickets =
        filtrosIniciales,
    ): Promise<void> => {
      setCargando(true);
      setError("");

      try {
        const parametros = Object.fromEntries(
          Object.entries(filtrosAplicados).filter(
            ([, valor]) => valor !== "",
          ),
        );

        const respuesta =
          await api.get<RespuestaTickets>(
            "/tickets",
            {
              params: parametros,
            },
          );

        setTickets(respuesta.data.tickets);
        setTotal(respuesta.data.meta.total);
      } catch (errorDesconocido) {
        const errorAxios =
          errorDesconocido as AxiosError<RespuestaErrorApi>;

        setError(
          errorAxios.response?.data.mensaje ??
            errorAxios.response?.data.message ??
            "No fue posible cargar los tickets.",
        );
      } finally {
        setCargando(false);
      }
    },
    [],
  );

  useEffect(() => {
    void cargarTickets();
  }, [cargarTickets]);

  function aplicarFiltros(
    event: FormEvent<HTMLFormElement>,
  ): void {
    event.preventDefault();
    void cargarTickets(filtros);
  }

  function limpiarFiltros(): void {
    setFiltros(filtrosIniciales);
    void cargarTickets(filtrosIniciales);
  }

  return (
    <main className="tickets-page">
      <header className="tickets-page-header">
        <div>
          <p className="dashboard-eyebrow">
            Gestión municipal
          </p>

          <h1>Mis tickets</h1>

          <p className="text-secondary mb-0">
            Consulta y filtra tus solicitudes registradas.
          </p>
        </div>

        <div className="d-flex gap-2">
          <Link
            to="/tickets/nuevo"
            className="btn btn-primary"
          >
            <i className="bi bi-plus-circle me-2" />
            Nuevo ticket
          </Link>

          <Link
            to="/"
            className="btn btn-outline-secondary"
          >
            <i className="bi bi-arrow-left me-2" />
            Volver
          </Link>
        </div>
      </header>

      <section className="tickets-summary">
        <div>
          <span>Tickets encontrados</span>
          <strong>{total}</strong>
        </div>
      </section>

      <form
        className="tickets-filters"
        onSubmit={aplicarFiltros}
      >
        <div className="row g-3">
          <div className="col-lg-4">
            <label
              htmlFor="buscar"
              className="form-label"
            >
              Buscar
            </label>

            <input
              id="buscar"
              type="text"
              className="form-control"
              placeholder="Título, descripción o ubicación"
              value={filtros.buscar}
              onChange={(event) =>
                setFiltros({
                  ...filtros,
                  buscar: event.target.value,
                })
              }
            />
          </div>

          <div className="col-md-4 col-lg-2">
            <label
              htmlFor="estado"
              className="form-label"
            >
              Estado
            </label>

            <select
              id="estado"
              className="form-select"
              value={filtros.estado}
              onChange={(event) =>
                setFiltros({
                  ...filtros,
                  estado:
                    event.target
                      .value as FiltrosTickets["estado"],
                })
              }
            >
              <option value="">Todos</option>
              <option value="abierto">Abierto</option>
              <option value="en_proceso">
                En proceso
              </option>
              <option value="resuelto">
                Resuelto
              </option>
              <option value="cerrado">Cerrado</option>
            </select>
          </div>

          <div className="col-md-4 col-lg-2">
            <label
              htmlFor="prioridad"
              className="form-label"
            >
              Prioridad
            </label>

            <select
              id="prioridad"
              className="form-select"
              value={filtros.prioridad}
              onChange={(event) =>
                setFiltros({
                  ...filtros,
                  prioridad:
                    event.target
                      .value as FiltrosTickets["prioridad"],
                })
              }
            >
              <option value="">Todas</option>
              <option value="baja">Baja</option>
              <option value="media">Media</option>
              <option value="alta">Alta</option>
              <option value="critica">Crítica</option>
            </select>
          </div>

          <div className="col-md-4 col-lg-2">
            <label
              htmlFor="categoria"
              className="form-label"
            >
              Categoría
            </label>

            <select
              id="categoria"
              className="form-select"
              value={filtros.categoria}
              onChange={(event) =>
                setFiltros({
                  ...filtros,
                  categoria: event.target.value,
                })
              }
            >
              <option value="">Todas</option>
              <option value="general">General</option>
              <option value="alumbrado">
                Alumbrado
              </option>
              <option value="aseo">
                Aseo y ornato
              </option>
              <option value="seguridad">
                Seguridad
              </option>
              <option value="vialidad">
                Vialidad
              </option>
              <option value="areas-verdes">
                Áreas verdes
              </option>
            </select>
          </div>

          <div className="col-lg-2 d-flex align-items-end gap-2">
            <button
              type="submit"
              className="btn btn-primary flex-grow-1"
            >
              Filtrar
            </button>

            <button
              type="button"
              className="btn btn-light"
              onClick={limpiarFiltros}
              title="Limpiar filtros"
            >
              <i className="bi bi-arrow-counterclockwise" />
            </button>
          </div>
        </div>
      </form>

      {error && (
        <div
          className="alert alert-danger"
          role="alert"
        >
          <i className="bi bi-exclamation-circle me-2" />
          {error}
        </div>
      )}

      {cargando ? (
        <div className="tickets-loading">
          <div
            className="spinner-border text-primary"
            role="status"
          />

          <p>Cargando tickets...</p>
        </div>
      ) : tickets.length === 0 ? (
        <section className="tickets-empty">
          <i className="bi bi-inbox" />

          <h2>No se encontraron tickets</h2>

          <p>
            Registra una solicitud o modifica los filtros.
          </p>

          <Link
            to="/tickets/nuevo"
            className="btn btn-primary"
          >
            Crear ticket
          </Link>
        </section>
      ) : (
        <section className="tickets-list">
          {tickets.map((ticket) => (
            <article
              className="ticket-item"
              key={ticket.id}
            >
              <div className="ticket-item-header">
                <div>
                  <span className="ticket-number">
                    Ticket #{ticket.id}
                  </span>

                  <h2>{ticket.titulo}</h2>
                </div>

                <div className="ticket-badges">
                  <span
                    className={`badge ${claseEstado(
                      ticket.estado,
                    )}`}
                  >
                    {formatearTexto(ticket.estado)}
                  </span>

                  <span
                    className={`badge ${clasePrioridad(
                      ticket.prioridad,
                    )}`}
                  >
                    {formatearTexto(ticket.prioridad)}
                  </span>
                </div>
              </div>

              <p className="ticket-description">
                {ticket.descripcion}
              </p>

              <div className="ticket-details">
                <span>
                  <i className="bi bi-tag me-2" />
                  {formatearTexto(ticket.categoria)}
                </span>

                <span>
                  <i className="bi bi-geo-alt me-2" />
                  {ticket.ubicacion ??
                    "Sin ubicación registrada"}
                </span>

                <span>
                  <i className="bi bi-calendar3 me-2" />
                  {formatearFecha(ticket.created_at)}
                </span>
              </div>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}