# 🏠 TerraNovaMillion Frontend

Frontend desarrollado con **Next.js 14**, **TypeScript** y **Tailwind CSS** para la plataforma de gestión de propiedades inmobiliarias TerraNova.

## 📋 Descripción

TerraNova Frontend es una aplicación web moderna y responsive que permite a los usuarios buscar, filtrar y visualizar propiedades inmobiliarias. La aplicación se comunica con el backend TerraNova para obtener datos en tiempo real.

## ✨ Características

- ✅ Lista de propiedades con diseño responsive
- ✅ Filtros de búsqueda avanzados (nombre, dirección, rango de precios)
- ✅ Vista de detalles de cada propiedad
- ✅ Búsqueda optimizada con debounce
- ✅ Manejo robusto de errores
- ✅ Estados de carga y mensajes informativos
- ✅ Diseño responsive con Tailwind CSS
- ✅ Arquitectura limpia y modular
- ✅ Pruebas unitarias con Jest y React Testing Library
- ✅ TypeScript para type safety
- ✅ Optimizaciones de rendimiento

## 🛠️ Tecnologías

- **Next.js 14** - Framework React con App Router
- **React 19** - Biblioteca de UI
- **TypeScript** - Tipado estático
- **Tailwind CSS 4** - Framework de estilos utility-first
- **Jest** - Framework de testing
- **React Testing Library** - Utilidades para testing de componentes
- **ESLint** - Linter para JavaScript/TypeScript

## 🏗️ Arquitectura

El proyecto sigue una arquitectura limpia y modular:

```
src/
├── app/                    # Next.js App Router (páginas)
│   ├── page.tsx            # Página principal (lista de propiedades)
│   ├── properties/[id]/    # Página de detalles de propiedad
│   └── layout.tsx          # Layout principal
├── components/             # Componentes reutilizables
│   ├── ui/                 # Componentes base (Button, Input, Card, etc.)
│   └── properties/         # Componentes específicos de propiedades
├── hooks/                  # Custom hooks
│   └── useProperties.ts    # Hook para manejar propiedades
├── lib/                    # Utilidades y servicios
│   ├── api/                # Servicios de API
│   └── utils/              # Funciones utilitarias
├── types/                  # Tipos TypeScript
│   └── property.ts         # Tipos de propiedades
└── __tests__/              # Pruebas unitarias
```

## 🚀 Inicio Rápido

### Requisitos Previos

- [Node.js](https://nodejs.org/) 18.17 o superior
- [npm](https://www.npmjs.com/) o [yarn](https://yarnpkg.com/)
- Backend TerraNovaMillion corriendo en `http://localhost:5000`

### Instalación

1. **Clonar o acceder al repositorio:**
```bash
cd C:\Users\guerr\Desktop\PurebaMillion\TerraNova-Frontend
```

2. **Instalar dependencias:**
```bash
npm install
```

3. **Configurar variables de entorno (opcional):**

Crea un archivo `.env.local` en la raíz del proyecto:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Si no defines esta variable, se usará `http://localhost:5000` por defecto.

4. **Ejecutar en modo desarrollo:**
```bash
npm run dev
```

La aplicación estará disponible en: `http://localhost:3000`

## 📝 Scripts Disponibles

```bash
# Desarrollo
npm run dev          # Inicia el servidor de desarrollo

# Producción
npm run build        # Crea una build de producción
npm start            # Inicia el servidor de producción

# Testing
npm test             # Ejecuta las pruebas unitarias
npm run test:watch   # Ejecuta las pruebas en modo watch
npm run test:coverage # Ejecuta las pruebas con cobertura

# Linting
npm run lint         # Ejecuta ESLint
```

## 🔌 Integración con el Backend

El frontend se comunica con el backend TerraNova a través de los siguientes endpoints:

### Endpoints Utilizados

- `GET /api/properties` - Obtener todas las propiedades (con filtros opcionales)
- `GET /api/properties/{id}` - Obtener una propiedad por ID

### Parámetros de Filtro

| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| `name` | string | Búsqueda parcial por nombre (case-insensitive) |
| `addressProperty` | string | Búsqueda parcial por dirección (case-insensitive) |
| `minPrice` | number | Precio mínimo |
| `maxPrice` | number | Precio máximo |

## 📱 Funcionalidades

### Página Principal

- **Lista de propiedades:** Grid responsive que muestra todas las propiedades disponibles
- **Filtros de búsqueda:** 
  - Filtro por nombre (búsqueda en tiempo real con debounce)
  - Filtro por dirección (búsqueda en tiempo real con debounce)
  - Rango de precios (precio mínimo y máximo)
  - Botón para limpiar todos los filtros
- **Estados de carga:** Spinner mientras se cargan los datos
- **Manejo de errores:** Mensajes de error claros con opción de reintentar

### Página de Detalles

- **Información completa:** Muestra todos los detalles de la propiedad
- **Imagen de la propiedad:** Imagen principal con fallback a imagen predeterminada
- **Navegación:** Botón para volver a la lista de propiedades

## 🎨 Estilos y Diseño

El proyecto utiliza **Tailwind CSS 4** para los estilos. Todos los componentes están diseñados para ser completamente responsive:

- **Mobile First:** Diseño optimizado primero para móviles
- **Breakpoints:** 
  - `sm`: 640px
  - `md`: 768px
  - `lg`: 1024px
  - `xl`: 1280px

### Componentes de UI

Todos los componentes base están en `src/components/ui/`:
- `Button` - Botón reutilizable con variantes
- `Input` - Input con label y manejo de errores
- `Card` - Tarjeta contenedora
- `LoadingSpinner` - Spinner de carga
- `ErrorMessage` - Mensaje de error

## 🧪 Testing

El proyecto incluye pruebas unitarias usando **Jest** y **React Testing Library**.

### Estructura de Pruebas

```
src/__tests__/
├── components/      # Pruebas de componentes
├── hooks/           # Pruebas de hooks
└── lib/             # Pruebas de utilidades y servicios
```

### Ejecutar Pruebas

```bash
# Todas las pruebas
npm test

# Modo watch
npm run test:watch

# Con cobertura
npm run test:coverage
```

## 📚 Documentación del Código

Todo el código está documentado con comentarios JSDoc que explican:
- Propósito de cada función/clase/componente
- Parámetros y valores de retorno
- Ejemplos de uso cuando es relevante

## 🔧 Configuración

### TypeScript

El proyecto está completamente tipado con TypeScript. Los tipos principales están en `src/types/property.ts`.

### Path Aliases

El proyecto usa path aliases configurados en `tsconfig.json`:
- `@/*` apunta a `src/*`

Ejemplo:
```typescript
import { Property } from "@/types/property";
import Button from "@/components/ui/Button";
```

## 🌐 Variables de Entorno

| Variable | Descripción | Valor por Defecto |
|----------|-------------|-------------------|
| `NEXT_PUBLIC_API_URL` | URL base del backend | `http://localhost:5000` |

## 📦 Estructura de Archivos

```
TerraNova-Frontend/
├── src/
│   ├── app/                    # Next.js App Router
│   ├── components/             # Componentes React
│   ├── hooks/                  # Custom hooks
│   ├── lib/                    # Utilidades y servicios
│   ├── types/                  # Tipos TypeScript
│   └── __tests__/              # Pruebas unitarias
├── public/                     # Archivos estáticos
├── jest.config.cjs             # Configuración de Jest
├── jest.setup.js               # Setup de Jest
├── next.config.ts              # Configuración de Next.js
├── tailwind.config.ts          # Configuración de Tailwind
├── tsconfig.json               # Configuración de TypeScript
└── package.json                # Dependencias y scripts
```

## 🚀 Despliegue

### Build de Producción

```bash
npm run build
npm start
```

### Variables de Entorno en Producción

Asegúrate de configurar `NEXT_PUBLIC_API_URL` con la URL de tu backend en producción.

## 🤝 Contribuir

1. Crear una rama para tu feature (`git checkout -b feature/AmazingFeature`)
2. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
3. Push a la rama (`git push origin feature/AmazingFeature`)
4. Abrir un Pull Request

## 📝 Convenciones de Código

- **TypeScript:** Todo el código debe estar tipado
- **Componentes:** Usar PascalCase para nombres de componentes
- **Funciones:** Usar camelCase para nombres de funciones
- **Archivos:** Usar PascalCase para componentes, camelCase para utilidades
- **Documentación:** Comentar funciones complejas y componentes públicos

## 🐛 Problemas Conocidos

Ninguno en este momento.

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.

## 👥 Autores

- TerraNova Team

## 🙏 Agradecimientos

- Next.js Team
- React Team
- Tailwind CSS Team
- Comunidad de desarrolladores

---

⭐ Si este proyecto te fue útil, considera darle una estrella!
