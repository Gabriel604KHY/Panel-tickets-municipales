import {
  useState,
  type FormEvent,
} from "react";
import type { AxiosError } from "axios";
import {
  Link,
  useNavigate,
} from "react-router";
import api from "../services/api";
import type {
  CrearTicket,
  RespuestaErrorApi,
  Ticket,
} from "../types";

interface RespuestaCrearTicket {
  mensaje: string;
  ticket: Ticket;
}

const formularioInicial: CrearTicket = {
  titulo: "",
  descripcion: "",
  categoria: "general",
  prioridad: "media",
  ubicacion: "",
};

export default function NewTicketPage() {
  const navigate = useNavigate();

  const [formulario, setFormulario] =
    useState<CrearTicket>(formularioInicial);

  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");
  const [mensajeExito, setMensajeExito] = useState("");

  async function manejarEnvio(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    setCargando(true);
    setError("");
    setMensajeExito("");

    try {
      const respuesta =
        await api.post<RespuestaCrearTicket>(
          "/tickets",
          formulario,
        );

      setMensajeExito(
        `Ticket #${respuesta.data.ticket.id} creado correctamente.`,
      );

      setFormulario(formularioInicial);
    } catch (errorDesconocido) {
      const errorAxios =
        errorDesconocido as AxiosError<RespuestaErrorApi>;

      const errores =
        errorAxios.response?.data.errors;

      const primerError = errores
        ? Object.values(errores).flat()[0]
        : undefined;

      setError(
        primerError ??
          errorAxios.response?.data.mensaje ??
          errorAxios.response?.data.message ??
          "No fue posible crear el ticket.",
      );
    } finally {
      setCargando(false);
    }
  }

  return (
    <main className="form-page">
      <header className="form-page-header">
        <div>
          <p className="dashboard-eyebrow">
            Gestión municipal
          </p>

          <h1>Crear nuevo ticket</h1>

          <p className="text-secondary mb-0">
            Registra una solicitud para su atención.
          </p>
        </div>

        <Link
          to="/"
          className="btn btn-outline-secondary"
        >
          <i className="bi bi-arrow-left me-2" />
          Volver al panel
        </Link>
      </header>

      <section className="ticket-form-card">
        {error && (
          <div
            className="alert alert-danger"
            role="alert"
          >
            <i className="bi bi-exclamation-circle me-2" />
            {error}
          </div>
        )}

        {mensajeExito && (
          <div
            className="alert alert-success"
            role="alert"
          >
            <i className="bi bi-check-circle me-2" />
            {mensajeExito}

            <button
              type="button"
              className="btn btn-sm btn-success ms-3"
              onClick={() => navigate("/")}
            >
              Ir al panel
            </button>
          </div>
        )}

        <form onSubmit={manejarEnvio}>
          <div className="mb-3">
            <label
              htmlFor="titulo"
              className="form-label"
            >
              Título
            </label>

            <input
              id="titulo"
              type="text"
              className="form-control"
              maxLength={150}
              value={formulario.titulo}
              onChange={(event) =>
                setFormulario({
                  ...formulario,
                  titulo: event.target.value,
                })
              }
              placeholder="Ej.: Luminaria pública apagada"
              required
            />
          </div>

          <div className="mb-3">
            <label
              htmlFor="descripcion"
              className="form-label"
            >
              Descripción
            </label>

            <textarea
              id="descripcion"
              className="form-control"
              rows={5}
              maxLength={5000}
              value={formulario.descripcion}
              onChange={(event) =>
                setFormulario({
                  ...formulario,
                  descripcion: event.target.value,
                })
              }
              placeholder="Describe detalladamente la solicitud..."
              required
            />
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label
                htmlFor="categoria"
                className="form-label"
              >
                Categoría
              </label>

              <select
                id="categoria"
                className="form-select"
                value={formulario.categoria}
                onChange={(event) =>
                  setFormulario({
                    ...formulario,
                    categoria: event.target.value,
                  })
                }
              >
                <option value="general">
                  General
                </option>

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

            <div className="col-md-6 mb-3">
              <label
                htmlFor="prioridad"
                className="form-label"
              >
                Prioridad
              </label>

              <select
                id="prioridad"
                className="form-select"
                value={formulario.prioridad}
                onChange={(event) =>
                  setFormulario({
                    ...formulario,
                    prioridad:
                      event.target
                        .value as CrearTicket["prioridad"],
                  })
                }
              >
                <option value="baja">Baja</option>
                <option value="media">Media</option>
                <option value="alta">Alta</option>
                <option value="critica">Crítica</option>
              </select>
            </div>
          </div>

          <div className="mb-4">
            <label
              htmlFor="ubicacion"
              className="form-label"
            >
              Ubicación
            </label>

            <input
              id="ubicacion"
              type="text"
              className="form-control"
              maxLength={255}
              value={formulario.ubicacion}
              onChange={(event) =>
                setFormulario({
                  ...formulario,
                  ubicacion: event.target.value,
                })
              }
              placeholder="Ej.: Plaza principal, sector norte"
            />
          </div>

          <div className="d-flex justify-content-end gap-2">
            <Link
              to="/"
              className="btn btn-light"
            >
              Cancelar
            </Link>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={cargando}
            >
              {cargando ? (
                <>
                  <span
                    className="spinner-border spinner-border-sm me-2"
                    aria-hidden="true"
                  />
                  Guardando...
                </>
              ) : (
                <>
                  <i className="bi bi-floppy me-2" />
                  Crear ticket
                </>
              )}
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}