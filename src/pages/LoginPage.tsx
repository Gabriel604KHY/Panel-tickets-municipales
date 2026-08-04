import {
  useState,
  type FormEvent,
} from "react";
import type { AxiosError } from "axios";
import {
  Navigate,
  useNavigate,
} from "react-router";
import { useAuth } from "../contexts/AuthContext";
import type { RespuestaErrorApi } from "../types";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, autenticado } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

  if (autenticado) {
    return <Navigate to="/" replace />;
  }

  async function manejarEnvio(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    setCargando(true);
    setError("");

    try {
      await login({
        email,
        password,
        device_name: "panel-tickets-municipales",
      });

      navigate("/", {
        replace: true,
      });
    } catch (errorDesconocido) {
      const errorAxios =
        errorDesconocido as AxiosError<RespuestaErrorApi>;

      const erroresValidacion =
        errorAxios.response?.data.errors;

      const primerError = erroresValidacion
        ? Object.values(erroresValidacion).flat()[0]
        : undefined;

      setError(
        primerError ??
          errorAxios.response?.data.mensaje ??
          errorAxios.response?.data.message ??
          "No fue posible iniciar sesión.",
      );
    } finally {
      setCargando(false);
    }
  }

  return (
    <main className="login-page">
      <section className="login-card">
        <div className="login-logo">
          <i className="bi bi-buildings-fill" />
        </div>

        <div className="text-center mb-4">
          <p className="login-eyebrow">
            Gestión municipal
          </p>

          <h1>Panel de tickets</h1>

          <p className="text-secondary mb-0">
            Ingresa con tu cuenta municipal para continuar.
          </p>
        </div>

        {error && (
          <div
            className="alert alert-danger"
            role="alert"
          >
            <i className="bi bi-exclamation-circle me-2" />
            {error}
          </div>
        )}

        <form onSubmit={manejarEnvio}>
          <div className="mb-3">
            <label
              htmlFor="email"
              className="form-label"
            >
              Correo electrónico
            </label>

            <div className="input-group">
              <span className="input-group-text">
                <i className="bi bi-envelope" />
              </span>

              <input
                id="email"
                type="email"
                className="form-control"
                placeholder="usuario@municipal.cl"
                value={email}
                onChange={(event) =>
                  setEmail(event.target.value)
                }
                autoComplete="email"
                required
              />
            </div>
          </div>

          <div className="mb-4">
            <label
              htmlFor="password"
              className="form-label"
            >
              Contraseña
            </label>

            <div className="input-group">
              <span className="input-group-text">
                <i className="bi bi-lock" />
              </span>

              <input
                id="password"
                type="password"
                className="form-control"
                placeholder="Ingresa tu contraseña"
                value={password}
                onChange={(event) =>
                  setPassword(event.target.value)
                }
                autoComplete="current-password"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100"
            disabled={cargando}
          >
            {cargando ? (
              <>
                <span
                  className="spinner-border spinner-border-sm me-2"
                  aria-hidden="true"
                />
                Ingresando...
              </>
            ) : (
              <>
                <i className="bi bi-box-arrow-in-right me-2" />
                Iniciar sesión
              </>
            )}
          </button>
        </form>
      </section>
    </main>
  );
}