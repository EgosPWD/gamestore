<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

---

## Arquitectura General del Proyecto

GameStore es una aplicación web fullstack desarrollada como proyecto académico para la gestión de un negocio de videojuegos.

### Stack Tecnológico

- **Framework**: Next.js 16 con App Router
- **React**: React 19 con Server Components y Server Actions
- **Lenguaje**: TypeScript (estricto)
- **ORM**: Prisma 6.14 con SQLite
- **Estilos**: Tailwind CSS 4 con tema oscuro permanente (Dark UI)
- **Runtime / Package Manager**: Bun

### Enfoque Arquitectónico

- **Monolito fullstack**: Frontend y backend en un único proyecto Next.js
- **Server Components**: Todas las páginas son Server Components que consultan directamente la base de datos mediante Prisma
- **Server Actions / Functions**: Las mutaciones (crear, actualizar, eliminar) se implementan con Server Functions marcadas con `'use server'`
- **Sin APIs REST**: No se utilizan Route Handlers ni endpoints REST externos
- **Sin autenticación**: Proyecto académico sin sistema de autenticación
- **Sin librerías externas pesadas**: No se utiliza Zod ni otras librerías de validación; las validaciones se implementan manualmente en las Server Functions

### Base de Datos

- **Motor**: SQLite (archivo local `prisma/dev.db`)
- **Configuración**: `prisma/schema.prisma` con `DATABASE_URL="file:./dev.db"`
- **Singleton**: Instancia de PrismaClient en `lib/prisma.ts` para evitar múltiples conexiones durante hot reload

---

## Módulos y Reglas de Negocio Implementadas

### 1. Videojuegos (ABM Completo)

**Campos**: `titulo`, `genero`, `plataforma`, `anio` (1970-2030), `precio` (>= 0), `stock` (>= 0)

**Rutas**:
- `/videojuegos` — Listado ordenado por título
- `/videojuegos/nuevo` — Crear videojuego
- `/videojuegos/[id]` — Detalle
- `/videojuegos/[id]/editar` — Editar videojuego

**Reglas de negocio**:
- Validación de campos obligatorios y rangos numéricos
- **Eliminación física bloqueada**: No se permite eliminar un videojuego si tiene alquileres asociados (captura de error `P2003` de Prisma)
- Validación de `precio` con `Number.isFinite()` para rechazar `Infinity`

### 2. Clientes (ABM Completo)

**Campos**: `nombre`, `apellido`, `email` (único), `telefono` (opcional, nullable)

**Rutas**:
- `/clientes` — Listado ordenado por apellido
- `/clientes/nuevo` — Crear cliente
- `/clientes/[id]` — Detalle (muestra alquileres del cliente)
- `/clientes/[id]/editar` — Editar cliente

**Reglas de negocio**:
- Validación de formato de email con regex `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`
- **Email único**: Captura de error `P2002` de Prisma para unicidad
- **Eliminación bloqueada**: No se permite eliminar un cliente si tiene alquileres asociados (captura de `P2003`)

### 3. Alquileres

**Campos**: `clienteId`, `videojuegoId`, `fechaAlquiler`, `fechaDevolucion` (nullable), `estado` (ACTIVO | DEVUELTO)

**Rutas**:
- `/alquileres` — Listado ordenado por fecha descendente
- `/alquileres/nuevo` — Crear alquiler (solo muestra videojuegos con stock > 0)
- `/alquileres/[id]` — Detalle con botón "Devolver" (solo visible si estado = ACTIVO)

**Reglas de negocio**:
- **Creación atómica**: `prisma.$transaction` con `updateMany` condicional (`where: { stock: { gt: 0 } }`) para decrementar stock y crear alquiler en una sola transacción
- **Devolución atómica**: `prisma.$transaction` con `updateMany` condicional (`where: { estado: 'ACTIVO' }`) para actualizar estado a DEVUELTO, setear `fechaDevolucion` e incrementar stock
- **Guardas de estado**: Si el alquiler ya está DEVUELTO, se rechaza la operación
- **Revalidación múltiple**: Después de crear/devolver alquileres se revalidan las rutas `/alquileres`, `/videojuegos` y `/` (Dashboard)

### 4. Dashboard

**Ruta**: `/`

**Métricas** (consultadas en paralelo con `Promise.all`):
- Total de videojuegos
- Total de clientes
- Alquileres activos (`estado: 'ACTIVO'`)
- Videojuegos sin stock (`stock: 0`)

**Presentación**: Grid responsivo de 4 cards con enlaces a las secciones correspondientes

---

## Estándares de Código y Directrices de Robustez

### Validación Estricta de IDs

Todas las Server Functions y rutas dinámicas validan los IDs numéricos con el siguiente patrón:

```typescript
const INT4_MAX = 2147483647

function validateId(idRaw: string | null): number | null {
  if (!idRaw || !/^\d+$/.test(idRaw)) return null
  const id = Number(idRaw)
  if (!Number.isSafeInteger(id) || id <= 0 || id > INT4_MAX) return null
  return id
}
```

**Verificaciones**:
- `/^\d+$/` — Solo dígitos (rechaza negativos, decimales, exponenciales)
- `Number.isSafeInteger(id)` — Entero seguro de JavaScript
- `id > 0` — Positivo
- `id <= 2147483647` — Rango Int4 de SQLite/PostgreSQL

### Manejo de Excepciones Prisma

Todas las mutaciones están envueltas en `try/catch` con manejo específico de códigos de error:

- **P2002**: Violación de restricción única (ej: email duplicado)
- **P2003**: Violación de foreign key (ej: intentar eliminar un registro con relaciones)
- **P2025**: Registro no encontrado

**Patrón**:
```typescript
try {
  await prisma.alquiler.create({ ... })
} catch (error) {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === 'P2003') {
      return { error: 'El cliente o videojuego no existe.' }
    }
    if (error.code === 'P2025') {
      return { error: 'Registro no encontrado.' }
    }
  }
  return { error: 'Ocurrió un error inesperado.' }
}
```

### Tipado con ActionState

Todas las Server Functions retornan `Promise<ActionState>`:

```typescript
type ActionState = {
  errors?: Record<string, string>  // Errores de validación por campo
  error?: string                    // Error general de la operación
}
```

Los formularios usan `useActionState` de React para capturar el estado y mostrar errores:

```typescript
const [state, formAction, isPending] = useActionState(action, {} as ActionState)
```

### Revalidación Granular

Cada Server Action llama a `revalidatePath()` para las rutas afectadas:

```typescript
revalidatePath('/videojuegos')
revalidatePath('/clientes')
revalidatePath('/alquileres')
revalidatePath('/')  // Dashboard
```

### Accesibilidad HTML

**Regla estricta**: No anidar `<button>` dentro de `<a>` (Link).

**Patrón correcto**: Usar `<Link>` con clases de Tailwind para estilos de botón:

```tsx
<Link
  href="/videojuegos/nuevo"
  className="inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium bg-blue-600 text-white hover:bg-blue-500 transition-colors"
>
  Nuevo Videojuego
</Link>
```

**Patrón incorrecto** (prohibido):
```tsx
<Link href="/videojuegos/nuevo">
  <Button>Nuevo Videojuego</Button>
</Link>
```

### Transacciones Atómicas

Las operaciones que involucran múltiples entidades usan `prisma.$transaction` para garantizar atomicidad:

```typescript
await prisma.$transaction(async (tx) => {
  const result = await tx.videojuego.updateMany({
    where: { id: videojuegoId, stock: { gt: 0 } },
    data: { stock: { decrement: 1 } },
  })

  if (result.count === 0) {
    throw new Error('NO_STOCK')
  }

  await tx.alquiler.create({ ... })
})
```

---

## Estructura de Directorios Clave

```
gamestore/
├── app/                          # App Router — Rutas y páginas
│   ├── layout.tsx                # Root layout con navbar dark mode
│   ├── page.tsx                  # Dashboard con métricas globales
│   ├── globals.css               # Estilos globales (tema oscuro)
│   │
│   ├── videojuegos/
│   │   ├── page.tsx              # Listado de videojuegos
│   │   ├── nuevo/
│   │   │   └── page.tsx          # Formulario de creación
│   │   └── [id]/
│   │       ├── page.tsx          # Detalle
│   │       └── editar/
│   │           └── page.tsx      # Formulario de edición
│   │
│   ├── clientes/
│   │   ├── page.tsx              # Listado de clientes
│   │   ├── nuevo/
│   │   │   └── page.tsx          # Formulario de creación
│   │   └── [id]/
│   │       ├── page.tsx          # Detalle (con alquileres)
│   │       └── editar/
│   │           └── page.tsx      # Formulario de edición
│   │
│   └── alquileres/
│       ├── page.tsx              # Listado de alquileres
│       ├── nuevo/
│       │   └── page.tsx          # Formulario de creación
│       └── [id]/
│           └── page.tsx          # Detalle + botón "Devolver"
│
├── components/                   # Componentes React
│   ├── ui/                       # Componentes UI reutilizables
│   │   ├── Button.tsx            # Botón con variantes (primary, secondary, danger)
│   │   ├── Input.tsx             # Campo de texto con label y mensajes de error
│   │   ├── Card.tsx              # Contenedor con borde y padding
│   │   └── Badge.tsx             # Etiqueta para estados (ACTIVO/DEVUELTO)
│   │
│   ├── videojuegos/
│   │   ├── VideojuegoForm.tsx    # Formulario crear/editar (Client Component)
│   │   └── DeleteButton.tsx      # Botón eliminar con confirmación
│   │
│   ├── clientes/
│   │   ├── ClienteForm.tsx       # Formulario crear/editar (Client Component)
│   │   └── DeleteButton.tsx      # Botón eliminar con confirmación
│   │
│   └── alquileres/
│       ├── AlquilerForm.tsx      # Formulario crear (Client Component)
│       └── DevolverButton.tsx    # Botón devolver con confirmación
│
├── lib/                          # Lógica de servidor
│   ├── prisma.ts                 # Singleton de PrismaClient
│   └── actions/                  # Server Functions (mutaciones)
│       ├── videojuegos.ts        # CRUD de videojuegos
│       ├── clientes.ts           # CRUD de clientes
│       └── alquileres.ts         # Crear y devolver alquileres
│
├── prisma/
│   ├── schema.prisma             # Modelo de datos (Videojuego, Cliente, Alquiler)
│   ├── dev.db                    # Base de datos SQLite (no se commitea)
│   └── migrations/               # Migraciones generadas por Prisma
│
├── .env                          # Variables de entorno (DATABASE_URL)
├── .env.example                  # Ejemplo de variables de entorno
├── package.json                  # Dependencias y scripts
├── tsconfig.json                 # Configuración de TypeScript
├── next.config.ts                # Configuración de Next.js
└── postcss.config.mjs            # Configuración de PostCSS para Tailwind
```

### Convenciones de Nomenclatura

- **Páginas**: `page.tsx` (Next.js App Router)
- **Componentes**: PascalCase (`VideojuegoForm.tsx`, `DeleteButton.tsx`)
- **Server Functions**: camelCase (`createVideojuego`, `updateCliente`, `devolverAlquiler`)
- **Rutas dinámicas**: `[id]` para parámetros de URL
- **Componentes privados**: No se usan carpetas `_` privadas; los componentes se organizan por dominio

### Flujo de Datos

1. **Lectura**: Server Component → `prisma.findMany/findUnique` → HTML renderizado en servidor
2. **Escritura**: Client Component (formulario) → `<form action={serverAction}>` → Server Function → `prisma.create/update/delete` → `revalidatePath` → `redirect`
3. **Estado**: Los formularios usan `useActionState` para capturar errores y estado de carga (`isPending`)

---

## Comandos Útiles

```bash
# Instalar dependencias
bun install

# Ejecutar migraciones
bunx prisma migrate dev

# Generar cliente Prisma
bunx prisma generate

# Servidor de desarrollo
bun run dev

# Build de producción
bun run build

# Abrir Prisma Studio (GUI de base de datos)
bunx prisma studio
```

---

## Estado Actual del Proyecto

**Rama principal**: `develop`

**Módulos implementados**:
- ✅ Videojuegos (ABM completo)
- ✅ Clientes (ABM completo)
- ✅ Alquileres (crear, devolver, listar, detalle)
- ✅ Dashboard con métricas globales
- ✅ Rediseño visual completo (Dark UI con Tailwind CSS)

**Próximas mejoras potenciales**:
- Sistema de autenticación y roles
- Reportes y gráficos de alquileres
- Historial de alquileres por cliente
- Búsqueda y filtrado avanzado
- Paginación en listados grandes
- Exportación de datos (PDF, Excel)

---

## Decisiones Técnicas Documentadas

1. **Eliminación física vs lógica**: Se optó por eliminación física con restricciones de integridad referencial (no permitir eliminar si hay alquileres asociados)

2. **Validación sin Zod**: Las validaciones se implementan manualmente en las Server Functions para mantener el proyecto sencillo y sin dependencias externas

3. **Transacciones atómicas**: Las operaciones de alquiler usan `prisma.$transaction` con `updateMany` condicional para prevenir condiciones de carrera (race conditions)

4. **IDs estrictos**: Validación de IDs con `/^\d+$/`, `Number.isSafeInteger` y rango Int4 para prevenir inyecciones y errores de tipo

5. **Dark UI permanente**: El tema oscuro es el único tema disponible; no hay toggle para cambiar entre claro/oscuro

6. **Sin APIs REST**: Todas las mutaciones se realizan mediante Server Actions, aprovechando el modelo fullstack de Next.js

---

**Última actualización**: 2026-08-26  
**Versión de Next.js**: 16.3.3  
**Versión de Prisma**: 6.14.0  
**Versión de React**: 19.2.8
