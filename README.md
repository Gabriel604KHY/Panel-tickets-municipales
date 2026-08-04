# Panel de Tickets Municipales

Aplicación web desarrollada con **React y TypeScript** para gestionar solicitudes municipales. El panel consume una API REST construida con Laravel, permitiendo autenticar usuarios, crear y consultar tickets y visualizar indicadores económicos chilenos.

## Funcionalidades

- Inicio y cierre de sesión.
- Autenticación mediante tokens Bearer de Laravel Sanctum.
- Protección de rutas privadas.
- Control de acceso según roles.
- Visualización del usuario autenticado.
- Creación de tickets municipales.
- Asociación automática del ticket con el usuario autenticado.
- Listado de tickets almacenados en la base de datos.
- Búsqueda de tickets por título, descripción o ubicación.
- Filtros por estado, prioridad y categoría.
- Consulta de UF, UTM, dólar y euro.
- Manejo de errores y estados de carga.
- Diseño responsivo para computadores y dispositivos móviles.

## Roles

El sistema contempla los siguientes roles:

| Rol | Permisos |
|---|---|
| `administrador` | Tickets e indicadores económicos |
| `supervisor` | Tickets e indicadores económicos |
| `operador` | Creación y consulta de tickets |

La protección de rutas se realiza tanto en el frontend como en la API Laravel.

## Tecnologías utilizadas

- React
- TypeScript
- Vite
- React Router
- Axios
- Bootstrap
- Bootstrap Icons
- ESLint
- HTML5
- CSS3
- Git y GitHub

## API utilizada

Este frontend se conecta con el siguiente backend:

```text
https://github.com/Gabriel604KHY/api-seguridad-municipal
```

La API está desarrollada con:

- PHP.
- Laravel.
- Laravel Sanctum.
- Eloquent ORM.
- Base de datos relacional.
- Middleware de autenticación y roles.
- Consumo de servicios externos.

## Arquitectura

El proyecto separa las responsabilidades principales en carpetas:

```text
src/
├── components/
│   └── ProtectedRoute.tsx
├── contexts/
│   └── AuthContext.tsx
├── pages/
│   ├── DashboardPage.tsx
│   ├── IndicatorsPage.tsx
│   ├── LoginPage.tsx
│   ├── NewTicketPage.tsx
│   └── TicketsPage.tsx
├── services/
│   └── api.ts
├── types/
│   └── index.ts
├── App.tsx
├── index.css
└── main.tsx
```

## Conceptos técnicos demostrados

### React y TypeScript

La aplicación utiliza componentes funcionales, interfaces, tipos personalizados, propiedades tipadas y estados controlados.

Entre los tipos definidos se encuentran:

- Usuario.
- Rol de usuario.
- Ticket.
- Estado de ticket.
- Prioridad.
- Credenciales de autenticación.
- Respuestas de la API.

### Programación declarativa

Las rutas y la interfaz se describen mediante componentes React:

```tsx
<Route
  path="/tickets"
  element={
    <ProtectedRoute>
      <TicketsPage />
    </ProtectedRoute>
  }
/>
```

### Programación funcional

Se utilizan operaciones como `map`, `filter`, `Object.entries` y transformación de datos sin modificar directamente las colecciones originales.

Ejemplo:

```tsx
const parametros = Object.fromEntries(
  Object.entries(filtros).filter(
    ([, valor]) => valor !== "",
  ),
);
```

### Consumo de API REST

Axios se utiliza para comunicarse con el backend Laravel:

```tsx
const respuesta = await api.get("/tickets");
```

La URL base se configura mediante variables de entorno.

### Autenticación

El token Bearer recibido desde Laravel Sanctum se guarda localmente y se agrega automáticamente a las solicitudes protegidas:

```http
Authorization: Bearer TOKEN
```

Un interceptor de Axios incorpora el token en cada petición autenticada.

### Control de acceso

El componente `ProtectedRoute` verifica que exista una sesión válida y, cuando corresponde, comprueba el rol del usuario.

Los indicadores solo están disponibles para:

```text
administrador
supervisor
```

## Rutas del frontend

| Ruta | Descripción |
|---|---|
| `/login` | Inicio de sesión |
| `/` | Panel principal |
| `/tickets` | Listado y filtros de tickets |
| `/tickets/nuevo` | Formulario para crear tickets |
| `/indicadores` | Indicadores económicos |

## Endpoints consumidos

URL base local:

```text
http://127.0.0.1:8000/api/v1/municipal
```

| Método | Endpoint | Descripción |
|---|---|---|
| `POST` | `/login` | Inicia sesión |
| `POST` | `/logout` | Cierra la sesión |
| `GET` | `/usuario` | Obtiene el usuario autenticado |
| `GET` | `/tickets` | Lista los tickets del usuario |
| `POST` | `/tickets` | Crea un ticket |
| `GET` | `/indicadores` | Consulta indicadores económicos |

## Instalación

### Requisitos

- Node.js.
- npm.
- API Laravel ejecutándose localmente.

### Clonar el repositorio

```bash
git clone https://github.com/Gabriel604KHY/Panel-tickets-municipales.git
cd Panel-tickets-municipales
```

### Instalar dependencias

```bash
npm install
```

### Configurar variables de entorno

Crea un archivo `.env` a partir del archivo de ejemplo:

```bash
copy .env.example .env
```

En Linux o macOS:

```bash
cp .env.example .env
```

Contenido:

```env
VITE_API_URL=http://127.0.0.1:8000/api/v1/municipal
```

### Ejecutar el frontend

```bash
npm run dev
```

Vite mostrará una dirección similar a:

```text
http://localhost:5173
```

### Ejecutar el backend

Desde el proyecto `api-seguridad-municipal`:

```bash
php artisan serve
```

La API estará disponible en:

```text
http://127.0.0.1:8000
```

## Comandos disponibles

Ejecutar el servidor de desarrollo:

```bash
npm run dev
```

Generar una compilación de producción:

```bash
npm run build
```

Comprobar reglas de código:

```bash
npm run lint
```

Revisar dependencias:

```bash
npm audit
```

## Seguridad

- El archivo `.env` está excluido mediante `.gitignore`.
- Las rutas privadas requieren autenticación.
- El frontend no envía manualmente el `user_id` al crear un ticket.
- La propiedad del ticket se obtiene desde el usuario autenticado en la API.
- Las contraseñas no se almacenan en el frontend.
- Los permisos sensibles también se validan en el backend.
- Los errores de autenticación eliminan la sesión local cuando corresponde.

## Indicadores económicos

La pantalla de indicadores muestra:

- Unidad de Fomento.
- Unidad Tributaria Mensual.
- Dólar observado.
- Euro.

Los datos son obtenidos por la API Laravel desde un servicio externo chileno y entregados al frontend en formato JSON.

## Estado del proyecto

Actualmente se encuentran implementados:

- Autenticación.
- Rutas protegidas.
- Roles.
- Creación de tickets.
- Persistencia mediante la API.
- Listado y filtros de tickets.
- Indicadores económicos.
- Diseño responsivo.

## Mejoras futuras

- Consulta individual de tickets.
- Actualización del estado.
- Asignación de tickets a operadores.
- Paginación visual.
- Panel estadístico.
- Registro y recuperación de contraseña.
- Pruebas automatizadas.
- Notificaciones.
- Despliegue del frontend y backend.

## Autor

**Gabriel Saldías**

GitHub:

```text
Gabriel604KHY
```