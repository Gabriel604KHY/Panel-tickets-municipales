import {
  useCallback,
  useEffect,
  useState,
} from "react";
import type { AxiosError } from "axios";
import { Link } from "react-router";
import api from "../services/api";

interface Indicadores {
  uf: number | string;
  utm: number | string;
  dolar: number | string;
  euro: number | string;
}

interface RespuestaIndicadores {
  mensaje: string;
  origen: string;
  indicadores: Indicadores;
}

interface ErrorIndicadores {
  error?: string;
  mensaje?: string;
  message?: string;
}

interface TarjetaIndicador {
  clave: keyof Indicadores;
  nombre: string;
  descripcion: string;
  icono: string;
}

const tarjetas: TarjetaIndicador[] = [
  {
    clave: "uf",
    nombre: "Unidad de Fomento",
    descripcion: "Valor actual de la UF.",
    icono: "bi-bank",
  },
  {
    clave: "utm",
    nombre: "Unidad Tributaria Mensual",
    descripcion: "Valor actual de la UTM.",
    icono: "bi-receipt",
  },
  {
    clave: "dolar",
    nombre: "Dólar observado",
    descripcion: "Valor del dólar en pesos chilenos.",
    icono: "bi-currency-dollar",
  },
  {
    clave: "euro",
    nombre: "Euro",
    descripcion: "Valor del euro en pesos chilenos.",
    icono: "bi-currency-euro",
  },
];

function formatearValor(valor: number | string): string {
  const valorNumerico =
    typeof valor === "number"
      ? valor
      : Number(valor);

  if (
    Number.isNaN(valorNumerico) ||
    valor === "No disponible"
  ) {
    return String(valor);
  }

  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 2,
  }).format(valorNumerico);
}

function formatearFecha(fecha: Date): string {
  return new Intl.DateTimeFormat("es-CL", {
    dateStyle: "long",
    timeStyle: "short",
  }).format(fecha);
}

export default function IndicatorsPage() {
  const [indicadores, setIndicadores] =
    useState<Indicadores | null>(null);

  const [origen, setOrigen] = useState("");
  const [consultadoEn, setConsultadoEn] =
    useState<Date | null>(null);

  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const cargarIndicadores =
    useCallback(async (): Promise<void> => {
      setCargando(true);
      setError("");

      try {
        const respuesta =
          await api.get<RespuestaIndicadores>(
            "/indicadores",
          );

        setIndicadores(
          respuesta.data.indicadores,
        );

        setOrigen(respuesta.data.origen);
        setConsultadoEn(new Date());
      } catch (errorDesconocido) {
        const errorAxios =
          errorDesconocido as AxiosError<ErrorIndicadores>;

        setError(
          errorAxios.response?.data.error ??
            errorAxios.response?.data.mensaje ??
            errorAxios.response?.data.message ??
            "No fue posible obtener los indicadores.",
        );
      } finally {
        setCargando(false);
      }
    }, []);

  useEffect(() => {
    void cargarIndicadores();
  }, [cargarIndicadores]);

  return (
    <main className="indicators-page">
      <header className="indicators-header">
        <div>
          <p className="dashboard-eyebrow">
            Información económica
          </p>

          <h1>Indicadores económicos</h1>

          <p className="text-secondary mb-0">
            Valores obtenidos desde un servicio externo.
          </p>
        </div>

        <div className="d-flex gap-2">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() =>
              void cargarIndicadores()
            }
            disabled={cargando}
          >
            <i className="bi bi-arrow-clockwise me-2" />
            Actualizar
          </button>

          <Link
            to="/"
            className="btn btn-outline-secondary"
          >
            <i className="bi bi-arrow-left me-2" />
            Volver
          </Link>
        </div>
      </header>

      {error && (
        <div
          className="alert alert-danger"
          role="alert"
        >
          <i className="bi bi-exclamation-circle me-2" />
          {error}

          <button
            type="button"
            className="btn btn-sm btn-outline-danger ms-3"
            onClick={() =>
              void cargarIndicadores()
            }
          >
            Reintentar
          </button>
        </div>
      )}

      {cargando ? (
        <section className="indicators-loading">
          <div
            className="spinner-border text-primary"
            role="status"
          />

          <p>Consultando indicadores...</p>
        </section>
      ) : indicadores ? (
        <>
          <section className="indicators-grid">
            {tarjetas.map((tarjeta) => (
              <article
                className="indicator-card"
                key={tarjeta.clave}
              >
                <div className="indicator-icon">
                  <i
                    className={`bi ${tarjeta.icono}`}
                  />
                </div>

                <div>
                  <span className="indicator-code">
                    {tarjeta.clave.toUpperCase()}
                  </span>

                  <h2>{tarjeta.nombre}</h2>

                  <strong>
                    {formatearValor(
                      indicadores[tarjeta.clave],
                    )}
                  </strong>

                  <p>{tarjeta.descripcion}</p>
                </div>
              </article>
            ))}
          </section>

          <section className="indicators-source">
            <div>
              <i className="bi bi-cloud-check me-2" />
              Fuente: <strong>{origen}</strong>
            </div>

            {consultadoEn && (
              <div>
                <i className="bi bi-clock me-2" />
                Consulta realizada:
                {" "}
                {formatearFecha(consultadoEn)}
              </div>
            )}
          </section>
        </>
      ) : null}
    </main>
  );
}