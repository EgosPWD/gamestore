# GameStore

Sistema de gestión fullstack para negocio de videojuegos desarrollado como proyecto académico.

GameStore permite administrar el catálogo de videojuegos, el registro de clientes y el control de alquileres mediante una interfaz web moderna con tema oscuro. El sistema implementa operaciones ABM (Alta, Baja, Modificación) con validaciones robustas, transacciones atómicas y reglas de negocio para garantizar la integridad de los datos.

## Stack Tecnológico

- **Framework**: [Next.js 16](https://nextjs.org/) con App Router
  - React Server Components para renderizado en servidor
  - Server Actions / Functions para mutaciones
  - React 19 con `useActionState` para manejo de estado en formularios
- **Lenguaje**: [TypeScript](https://www.typescriptlang.org/) (configuración estricta)
- **Base de Datos**: SQLite (archivo local)
- **ORM**: [Prisma](https://www.prisma.io/) 6.14.0
  - Migraciones versionadas
  - Cliente tipado generado automáticamente
  - Transacciones interactivas para operaciones atómicas
- **Estilos**: [Tailwind CSS](https://tailwindcss.com/) 4
  - Tema oscuro permanente (Dark UI)
  - Paleta de colores personalizada con `slate` y acentos en `blue`
- **Runtime / Package Manager**: [Bun](https://bun.sh/)

## Módulos y Funcionalidades

### Videojuegos (ABM Completo)

Gestión del catálogo de videojuegos con control de inventario.

**Campos**: título, género, plataforma, año (1970-2030), precio (≥ 0), stock (≥ 0)

**Funcionalidades**:
- Listado ordenado alfabéticamente con tabla interactiva
- Creación con validación de campos y rangos numéricos
- Edición con precarga de datos
- Eliminación física protegida: no se permite eliminar videojuegos con alquileres asociados
- Detalle con toda la información del registro

**Rutas**:
- `/videojuegos` — Listado
- `/videojuegos/nuevo` — Crear
- `/videojuegos/[id]` — Detalle
- `/videojuegos/[id]/editar` — Editar

### Clientes (ABM Completo)

Registro y gestión de clientes del negocio.

**Campos**: nombre, apellido, email (único), teléfono (opcional)

**Funcionalidades**:
- Listado ordenado por apellido
- Creación con validación de formato de email y verificación de unicidad
- Edición con precarga de datos
- Eliminación protegida: no se permite eliminar clientes con alquileres asociados
- **Detalle con historial de alquileres**: tabla que muestra todos los alquileres del cliente con videojuego, fechas y estado

**Rutas**:
- `/clientes` — Listado
- `/clientes/nuevo` — Crear
- `/clientes/[id]` — Detalle (con historial de alquileres)
- `/clientes/[id]/editar` — Editar

### Alquileres

Control de alquileres de videojuegos con gestión de stock y estados.

**Campos**: cliente, videojuego, fecha de alquiler, fecha de devolución, estado (ACTIVO | DEVUELTO)

**Funcionalidades**:
- **Creación atómica**: transacción que decrementa el stock del videojuego y crea el registro en estado ACTIVO
- **Devolución atómica**: transacción que actualiza el estado a DEVUELTO, registra la fecha de devolución e incrementa el stock
- **Validación de stock**: solo se permiten alquileres si el videojuego tiene stock disponible (> 0)
- **Control de estados**: un alquiler DEVUELTO no puede volver a devolverse
- Listado ordenado por fecha descendente con badges de estado (ámbar para ACTIVO, verde esmeralda para DEVUELTO)
- Filtrado automático de videojuegos disponibles en el formulario de creación

**Rutas**:
- `/alquileres` — Listado
- `/alquileres/nuevo` — Crear (solo muestra videojuegos con stock > 0)
- `/alquileres/[id]` — Detalle con botón "Devolver" (visible solo si estado = ACTIVO)

### Dashboard

Panel principal con métricas globales del sistema consultadas en paralelo.

**Métricas**:
- Total de videojuegos registrados
- Total de clientes registrados
- Alquileres activos (estado = ACTIVO)
- Videojuegos sin stock (stock = 0)

**Ruta**: `/`

Las métricas se obtienen mediante `Promise.all` para consultas concurrentes y se presentan en cards con enlaces a las secciones correspondientes.

## Instalación y Ejecución Local

### Requisitos Previos

- [Bun](https://bun.sh/) instalado en el sistema
- Git

### Pasos de Instalación

1. **Clonar el repositorio**:
   ```bash
   git clone https://github.com/tu-usuario/gamestore.git
   cd gamestore
   ```

2. **Instalar dependencias**:
   ```bash
   bun install
   ```
   El script `postinstall` ejecuta automáticamente `prisma generate` para generar el cliente tipado.

3. **Configurar variables de entorno**:
   ```bash
   cp .env.example .env
   ```
   El archivo `.env` debe contener:
   ```
   DATABASE_URL="file:./dev.db"
   ```

4. **Inicializar la base de datos**:
   
   Opción A — Aplicar migraciones versionadas (recomendado):
   ```bash
   bun run db:migrate
   ```
   
   Opción B — Sincronizar esquema sin migraciones:
   ```bash
   bun run db:push
   ```

5. **Iniciar servidor de desarrollo**:
   ```bash
   bun run dev
   ```
   
   Abrir [http://localhost:3000](http://localhost:3000) en el navegador.

### Comandos Disponibles

| Comando | Descripción |
|---------|-------------|
| `bun run dev` | Inicia el servidor de desarrollo con hot reload |
| `bun run build` | Genera el build de producción |
| `bun run start` | Inicia el servidor con el build de producción |
| `bun run db:migrate` | Aplica migraciones pendientes (`prisma migrate deploy`) |
| `bun run db:push` | Sincroniza el esquema con la base de datos (`prisma db push`) |
| `bunx prisma studio` | Abre la interfaz gráfica de Prisma para explorar la base de datos |

### Estructura del Proyecto

```
gamestore/
├── app/                          # App Router (rutas y páginas)
│   ├── layout.tsx                # Root layout con navbar
│   ├── page.tsx                  # Dashboard
│   ├── videojuegos/              # Módulo de videojuegos
│   ├── clientes/                 # Módulo de clientes
│   └── alquileres/               # Módulo de alquileres
├── components/                   # Componentes React
│   ├── ui/                       # Componentes UI reutilizables
│   ├── videojuegos/              # Componentes específicos de videojuegos
│   ├── clientes/                 # Componentes específicos de clientes
│   └── alquileres/               # Componentes específicos de alquileres
├── lib/                          # Lógica de servidor
│   ├── prisma.ts                 # Singleton de PrismaClient
│   ├── utils.ts                  # Utilidades (parseSafeIntId)
│   └── actions/                  # Server Functions (mutaciones)
├── prisma/
│   ├── schema.prisma             # Modelo de datos
│   └── migrations/               # Migraciones versionadas
└── .env                          # Variables de entorno (no commitear)
```

## Flujo de Ramas y Metodología Git

El proyecto sigue el flujo de trabajo **Gitflow** para garantizar la calidad del código y la trazabilidad de los cambios.

### Ramas Principales

- **`main`**: Rama de producción. Contiene el código estable y versionado.
- **`develop`**: Rama de integración. Contiene las funcionalidades aprobadas y listas para la próxima versión.

### Ramas de Funcionalidades

- **`feature/*`**: Ramas creadas desde `develop` para implementar nuevas funcionalidades.
  - Ejemplos: `feature/1-videojuegos`, `feature/2-clientes`, `feature/3-alquileres`
  - Cada rama `feature/` se desarrolla de forma aislada y se integra a `develop` mediante Pull Requests.

### Proceso de Desarrollo

1. **Creación de rama**: Se crea una rama `feature/X-nombre` desde `develop`.
2. **Desarrollo**: Se implementa la funcionalidad con commits atómicos y descriptivos.
3. **Pull Request**: Se crea un PR hacia `develop` para revisión.
4. **Revisión automatizada**: Los bots de **Qodo** y **Copilot** analizan el código y reportan observaciones sobre:
   - Bugs y errores de lógica
   - Violaciones de buenas prácticas
   - Problemas de accesibilidad
   - Problemas de rendimiento
5. **Correcciones**: Se aplican las correcciones solicitadas en la misma rama `feature/`.
6. **Aprobación y merge**: Una vez aprobadas las revisiones, se realiza el merge a `develop`.
7. **Release**: Cuando se alcanza un hito estable, se mergea `develop` a `main` y se crea un tag de versión.

### Revisión de Código

Todas las Pull Requests pasan por revisión automatizada con:
- **Qodo**: Análisis estático de código, detección de bugs, validación de patrones
- **Copilot**: Revisión de contexto, sugerencias de mejora, validación de convenciones

Este proceso garantiza que el código integrado cumpla con los estándares de calidad y las decisiones técnicas documentadas.

## Decisiones Técnicas

### Eliminación Física con Restricciones

Se optó por eliminación física de registros (no soft delete) con restricciones de integridad referencial:
- No se permite eliminar videojuegos ni clientes si tienen alquileres asociados
- Se captura el error `P2003` de Prisma para devolver mensajes claros al usuario

### Validación sin Librerías Externas

Las validaciones se implementan manualmente en las Server Functions sin utilizar librerías como Zod:
- Validación de campos obligatorios y formatos
- Validación de rangos numéricos
- Validación estricta de IDs con `/^\d+$/`, `Number.isSafeInteger` y rango Int4

### Transacciones Atómicas

Las operaciones de alquiler utilizan `prisma.$transaction` con `updateMany` condicional para prevenir condiciones de carrera:
- **Creación de alquiler**: `updateMany` con `where: { stock: { gt: 0 } }` para decrementar stock atómicamente
- **Devolución de alquiler**: `updateMany` con `where: { estado: 'ACTIVO' }` para actualizar estado atómicamente

### Manejo de Errores Prisma

Todas las mutaciones capturan códigos de error específicos de Prisma:
- `P2002`: Violación de restricción única (email duplicado)
- `P2003`: Violación de foreign key (intentar eliminar registros con relaciones)
- `P2025`: Registro no encontrado

### Accesibilidad HTML

Se respeta la accesibilidad semántica del HTML:
- No se anidan elementos `<button>` dentro de `<a>` (Link)
- Los enlaces con estilo de botón usan `<Link>` con clases de Tailwind directamente

## Licencia

Proyecto desarrollado con fines académicos.

## Autor

Desarrollado como proyecto académico para la defensa de la carrera.

---

**Estado del Proyecto**: ✅ Completado  
**Última Actualización**: 2026-08-26  
**Versión de Next.js**: 16.3.3  
**Versión de Prisma**: 6.14.0  
**Versión de React**: 19.2.8
