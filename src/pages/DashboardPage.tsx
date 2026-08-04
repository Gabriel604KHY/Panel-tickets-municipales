import {
  Link,
  useNavigate,
} from "react-router";
import { useAuth } from "../contexts/AuthContext";

export default function DashboardPage() {
  const navigate = useNavigate();
  const { usuario, logout } = useAuth();

  const puedeVerIndicadores =
    usuario?.role === "administrador" ||
    usuario?.role === "supervisor";

  async function cerrarSesion() {
    await logout();

    navigate("/login", {
      replace: true,
    });
  }

  return (
    <main className="dashboard-page">
      <header className="dashboard-header">
        <div>
          <p className="dashboard-eyebrow">
            Municipalidad
          </p>

          <h1>Panel de tickets municipales</h1>
        </div>

        <button
          type="button"
          className="btn btn-outline-danger"
          onClick={cerrarSesion}
        >
          <i className="bi bi-box-arrow-right me-2" />
          Cerrar sesión
        </button>
      </header>

      <section className="welcome-card">
        <div className="welcome-icon">
          <i className="bi bi-person-check-fill" />
        </div>

        <div>
          <p className="text-secondary mb-1">
            Sesión iniciada como
          </p>

          <h2>{usuario?.name}</h2>

          <p className="mb-1">
            {usuario?.email}
          </p>

          <span className="badge text-bg-primary">
            {usuario?.role ?? "Rol municipal"}
          </span>
        </div>
      </section>

      <section className="dashboard-grid">
        <Link
          to="/tickets"
          className="dashboard-card dashboard-link"
        >
          <i className="bi bi-ticket-perforated" />

          <h3>Mis tickets</h3>

          <p>
            Revisa las solicitudes municipales registradas.
          </p>
        </Link>

        <Link
          to="/tickets/nuevo"
          className="dashboard-card dashboard-link"
        >
          <i className="bi bi-plus-circle" />

          <h3>Nuevo ticket</h3>

          <p>
            Registra una nueva solicitud de atención.
          </p>
        </Link>

        {puedeVerIndicadores ? (
          <Link
            to="/indicadores"
            className="dashboard-card dashboard-link"
          >
            <i className="bi bi-graph-up-arrow" />

            <h3>Indicadores</h3>

            <p>
              Consulta información económica actualizada.
            </p>
          </Link>
        ) : (
          <article className="dashboard-card dashboard-disabled">
            <i className="bi bi-lock-fill" />

            <h3>Indicadores</h3>

            <p>
              Disponible para administradores y supervisores.
            </p>
          </article>
        )}
      </section>
    </main>
  );
}