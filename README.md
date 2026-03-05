# Zertiban Frontend Challenge — "Películas"

> Para ver la descripción del desafío, consulte [CHALLENGE.md](./CHALLENGE.md). Este README se centra en la solución implementada.

Aplicación frontend SPA desarrollada con **Angular 21**, **Angular Material 3** y **Reactive Forms** centrada en la visualización y gestión de un catálogo de películas. Para ello, la app consume un servicio simulado de películas y permite visualizarlas en una tabla interactiva, añadir nuevas películas mediante un formulario con validaciones y consultar el detalle de cada una. Los datos añadidos por el usuario persisten entre recargas gracias a `localStorage`.

## Funcionalidades

### Tabla de películas

- Tabla con Angular Material que muestra todas las columnas del modelo: título, director/a, año, géneros, país y duración.
- Todas las columnas son **ordenables** mediante `MatSort`.
- Los géneros se muestran como chips (`MatChips`).
- Barra de progreso visible durante la carga de datos sin que produzca layout shift.
- Al hacer click en una fila navega a la pantalla de detalle.

### Añadir película

- Botón "Añadir película" que abre un diálogo modal (`MatDialog`).
- Formulario reactivo con validaciones de campos como obligatorios, valor mínimo y máximo.
- **Autocompletado de país** con nombres localizados en español (generados con `Intl.DisplayNames`).
- Los géneros se introducen separados por comas y se almacenan como array.
- Actualización optimista de la UI y feedback de confirmación con `MatSnackBar`.

### Detalle de película

- Pantalla dedicada con la información completa de la película seleccionada.
- Botón para volver a la vista principal.
- Gestión de estados de carga y error.

### Persistencia de datos

- Se añade otra fuente de datos que usa `localStorage`. El servicio `MoviesService` se encarga de fusionar los datos de las 2 fuentes (API+Local).
- Servicio `LocalDbService` con interfaz async preparada para migrar a IndexedDB u otro.

## Requisitos previos

- [Node.js](https://nodejs.org/) >= 24.x
- [Angular CLI](https://angular.dev/tools/cli) v21

## Instalación

```bash
git clone https://github.com/davidglezz/zertiban-frontend-challenge-movies.git
cd zertiban-frontend-challenge-movies
npm install
```

## Scripts disponibles

| Comando                | Descripción                           |
| ---------------------- | ------------------------------------- |
| `npm start`            | Servidor de desarrollo (`ng serve`)   |
| `npm run build`        | Build de producción                   |
| `npm run watch`        | Build en modo watch (desarrollo)      |
| `npm test`             | Ejecutar tests unitarios.             |
| `npm run lint`         | Análisis estático con autocorrección  |
| `npm run lint:check`   | Comprobación de código con ESLint     |
| `npm run format`       | Formateo de código con Prettier       |
| `npm run format:check` | Comprobación de formateo con Prettier |

---

## Estructura del proyecto

y resumen de lo que hace cada archivo:

```
src/
├── app/
│   ├── api/                  # ApiService — consumo del JSON simulado
│   ├── components/
│   │   ├── add-movie/        # Diálogo modal para añadir película
│   │   └── table/            # Tabla reutilizable con ordenación
│   ├── models/               # Interfaz Movie
│   ├── pages/
│   │   ├── home/             # Vista principal con tabla y toolbar
│   │   └── movie-detail/     # Vista de detalle de película
│   ├── services/
│   │   ├── movies.service.ts # Orquestador: fusiona API + LocalDb
│   │   └── local-db.service.ts # Persistencia local usando localStorage
│   ├── utils/
│   │   └── intl.ts           # Funciones de utilidad como listado de países vía Intl.DisplayNames
│   ├── app.component.ts      # Componente raíz (RouterOutlet)
│   ├── app.config.ts         # Configuración de la aplicación
│   └── app.routes.ts         # Rutas: home, movie/:id
├── styles.scss               # Estilos globales
└── index.html
public/
└── data.json                 # Datos simulados del backend
```

---

## Arquitectura y decisiones técnicas

- **Standalone components** — todos los componentes son standalone, sin `NgModule`.
- **Signals + RxJS** — los observables del servicio se convierten a signals con `toSignal()` en los componentes.
- **OnPush** — todos los componentes usan `ChangeDetectionStrategy.OnPush` para mejor rendimiento.
- **Optimistic updates** — al añadir una película, la UI se actualiza inmediatamente antes de persistir.
- **ID determinista** — los IDs se generan a partir del título (slugificado) para evitar duplicados.
- **Servicios async** — `LocalDbService` expone métodos `async` para facilitar la migración futura a IndexedDB o un backend real.

---

## Testing

Test unitarios basicos segun el estándar de Angular. Para ejecutarlos, utiliza el siguiente comando:

```bash
npm test
```

## CI

El proyecto incluye varios workflow de Github Actions para ejecutar los tests, lint y comprobacion de formateo para asegurar la calidad del código en cada pull request.
