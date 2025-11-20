# 🏠 TerraNovaMillion Frontend

Frontend desarrollado con **Next.js 16**, **TypeScript** y **Tailwind CSS 4** para la plataforma de gestión de propiedades inmobiliarias TerraNovaMillion.

## 📋 Descripción

TerraNovaMillion Frontend es una aplicación web moderna y responsive que permite a los usuarios buscar, filtrar y visualizar propiedades inmobiliarias. La aplicación se comunica con el backend TerraNova para obtener datos en tiempo real, con optimizaciones avanzadas de rendimiento y una experiencia de usuario excepcional.

## ✨ Características

### Funcionalidades Principales
- ✅ **Hero Section con Carrusel** - Carrusel automático de propiedades destacadas
- ✅ **Búsqueda Hero** - Búsqueda rápida desde el hero section
- ✅ **Lista de propiedades** con diseño responsive y paginación
- ✅ **Filtros avanzados** con botón de búsqueda manual:
  - Filtro por nombre (mínimo 4 caracteres, sin acentos)
  - Filtro por dirección (mínimo 4 caracteres, sin acentos)
  - Rango de precios (mínimo y máximo, validación de 8+ dígitos)
  - Formato automático de precios con separadores de miles
- ✅ **Vista de detalles completa** de cada propiedad
- ✅ **Sincronización URL** - Filtros y paginación sincronizados con la URL
- ✅ **Lazy Loading** - Carga diferida de componentes no críticos
- ✅ **Optimización de imágenes** - Formatos modernos (AVIF, WebP) y lazy loading
- ✅ **Manejo robusto de errores** con mensajes informativos
- ✅ **Estados de carga** con skeletons y spinners
- ✅ **Diseño responsive** con Tailwind CSS 4
- ✅ **Arquitectura limpia y modular**
- ✅ **241 pruebas unitarias** con Jest y React Testing Library
- ✅ **TypeScript** para type safety completo
- ✅ **Optimizaciones de rendimiento** (LCP, TBT, FCP)

## 🛠️ Tecnologías

- **Next.js 16** - Framework React con App Router
- **React 19** - Biblioteca de UI
- **TypeScript 5** - Tipado estático
- **Tailwind CSS 4** - Framework de estilos utility-first
- **Jest 30** - Framework de testing
- **React Testing Library** - Utilidades para testing de componentes
- **ESLint** - Linter para JavaScript/TypeScript
- **Lucide React** - Iconos modernos

## 🏗️ Arquitectura

El proyecto sigue una arquitectura limpia y modular con separación clara de responsabilidades:

```
src/
├── app/                          # Next.js App Router (páginas)
│   ├── page.tsx                  # Página principal (lista de propiedades)
│   ├── properties/[id]/          # Página de detalles de propiedad
│   │   └── page.tsx
│   ├── layout.tsx                # Layout principal con fuentes
│   └── globals.css               # Estilos globales
│
├── components/                   # Componentes reutilizables
│   ├── ui/                       # Componentes base
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Card.tsx
│   │   ├── LoadingSpinner.tsx
│   │   ├── ErrorMessage.tsx
│   │   └── Pagination.tsx
│   │
│   ├── hero/                     # Componentes del hero section
│   │   ├── HeroSection.tsx       # Hero principal con carrusel
│   │   ├── HeroSearchCard.tsx    # Card de búsqueda en hero
│   │   └── HeroHighlight.tsx     # Highlight de propiedad actual
│   │
│   ├── properties/               # Componentes de propiedades
│   │   ├── PropertySearchContent.tsx  # Contenedor principal de búsqueda
│   │   ├── filters/
│   │   │   └── PropertyFilters.tsx    # Filtros avanzados
│   │   ├── list/
│   │   │   ├── PropertyList.tsx       # Lista de propiedades
│   │   │   ├── PropertyCard.tsx       # Card individual
│   │   │   └── PropertySkeleton.tsx   # Skeleton loader
│   │   ├── detail/                    # Componentes de detalle
│   │   │   ├── PropertyDetailContent.tsx
│   │   │   ├── PropertyDetailHeader.tsx
│   │   │   ├── PropertyDetailImages.tsx
│   │   │   ├── PropertyDetailAddress.tsx
│   │   │   ├── PropertyDetailFeatures.tsx
│   │   │   ├── PropertyDetailInfo.tsx
│   │   │   ├── PropertyDetailOwner.tsx
│   │   │   ├── PropertyDetailTraces.tsx
│   │   │   └── PropertyDetailSkeleton.tsx
│   │   └── shared/
│   │       └── SectionHeader.tsx
│   │
│   ├── sections/                 # Secciones de marketing
│   │   ├── WhyTerraNovaSection.tsx
│   │   └── GrowBusinessSection.tsx
│   │
│   └── layout/                   # Componentes de layout
│       └── SiteFooter.tsx
│
├── hooks/                        # Custom hooks
│   ├── useProperties.ts          # Hook para obtener propiedades
│   ├── useSearchParamsSync.ts    # Sincronización URL ↔ Estado
│   └── useHeroCarousel.ts       # Lógica del carrusel hero
│
├── lib/                          # Utilidades y servicios
│   ├── api/
│   │   ├── config.ts            # Configuración de API
│   │   └── propertyService.ts   # Servicio de propiedades
│   ├── utils/
│   │   ├── cache.ts             # Utilidades de caché
│   │   ├── debounce.ts          # Función debounce
│   │   ├── formatters.ts        # Formateo de datos
│   │   ├── imageUtils.ts        # Utilidades de imágenes
│   │   └── validation.ts        # Validación y sanitización
│   └── constants.ts             # Constantes de la aplicación
│
├── types/                        # Tipos TypeScript
│   └── property.ts              # Tipos de propiedades y DTOs
│
└── __tests__/                    # Pruebas unitarias (241 tests)
    ├── components/               # Tests de componentes
    ├── hooks/                    # Tests de hooks
    └── lib/                      # Tests de utilidades
```

## 🚀 Inicio Rápido

### Requisitos Previos

- [Node.js](https://nodejs.org/) 18.17 o superior
- [npm](https://www.npmjs.com/) o [yarn](https://yarnpkg.com/)
- Backend TerraNovaMillion corriendo en `http://localhost:5000`

### Instalación

1. **Clonar el repositorio:**
```bash
git clone git remote add origin https://github.com/gatho29/TerraNovaMillion-Frontend.git
cd TerraNova-Frontend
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
npm run dev          # Inicia el servidor de desarrollo (puerto 3000)

# Producción
npm run build        # Crea una build de producción optimizada
npm start            # Inicia el servidor de producción

# Testing
npm test             # Ejecuta todas las pruebas unitarias (241 tests)
npm run test:watch   # Ejecuta las pruebas en modo watch
npm run test:coverage # Ejecuta las pruebas con cobertura de código

# Linting
npm run lint         # Ejecuta ESLint para verificar código
```

## 🔌 Integración con el Backend

El frontend se comunica con el backend TerraNova a través de los siguientes endpoints:

### Endpoints Utilizados

- `GET /api/properties` - Obtener todas las propiedades (con filtros opcionales)
- `GET /api/properties/{id}` - Obtener una propiedad por ID

### Parámetros de Filtro

| Parámetro | Tipo | Descripción | Validación |
|-----------|------|-------------|------------|
| `name` | string | Búsqueda por nombre (normalizado, sin acentos) | Mínimo 4 caracteres |
| `addressProperty` o `address` | string | Búsqueda por dirección (normalizado, sin acentos) | Mínimo 4 caracteres |
| `minPrice` | number | Precio mínimo en COP | Mínimo 8 dígitos |
| `maxPrice` | number | Precio máximo en COP | Mínimo 8 dígitos |

### Características de Búsqueda

- **Normalización de texto:** Las búsquedas ignoran acentos (ej: "medellin" encuentra "medellín")
- **Búsqueda case-insensitive:** No distingue entre mayúsculas y minúsculas
- **Formato de precios:** Los precios se formatean automáticamente con separadores de miles
- **Validación:** Los precios deben tener al menos 8 dígitos

## 📱 Funcionalidades Detalladas

### Página Principal

#### Hero Section
- **Carrusel automático:** Muestra hasta 6 propiedades destacadas
- **Navegación manual:** Botones para navegar entre propiedades
- **Búsqueda hero:** Búsqueda rápida desde el hero (visible en pantallas XL+)
- **Búsqueda móvil:** Card de búsqueda separada para pantallas pequeñas
- **Transiciones suaves:** Animaciones fade entre propiedades

#### Filtros Avanzados
- **Filtro por nombre:** Búsqueda con normalización (sin acentos)
- **Filtro por dirección:** Búsqueda con normalización (sin acentos)
- **Rango de precios:**
  - Precio mínimo y máximo independientes
  - Validación de rango (máximo >= mínimo)
  - Formato automático con separadores de miles
  - Validación de mínimo 8 dígitos
- **Botón de búsqueda:** Búsqueda manual (no automática al escribir)
- **Botón limpiar:** Limpia todos los filtros y resetea la página

#### Lista de Propiedades
- **Grid responsive:** 1 columna (móvil), 2 (tablet), 3 (desktop)
- **Paginación:** Navegación entre páginas con sincronización URL
- **Estados de carga:** Skeletons mientras se cargan los datos
- **Manejo de errores:** Mensajes claros con opción de reintentar
- **Sin resultados:** Mensaje amigable cuando no hay propiedades

### Página de Detalles

- **Header:** Título, precio y botón de volver
- **Imágenes:**
  - Imagen principal con prioridad de carga
  - Galería de imágenes adicionales (hasta 6)
  - Fallback automático si la imagen no carga
- **Información completa:**
  - Dirección
  - Características (código interno, año)
  - Información general
  - Propietario (con foto)
  - Historial de transacciones (traces)
- **Navegación:** Botón para volver a la lista

## ⚡ Optimizaciones de Rendimiento

### Métricas Objetivo

| Métrica | Objetivo | Estado |
|---------|----------|--------|
| **Performance Score** | 85+ | ✅ Optimizado |
| **LCP (Largest Contentful Paint)** | < 2.5s | ✅ Optimizado |
| **TBT (Total Blocking Time)** | < 200ms | ✅ Optimizado |
| **FCP (First Contentful Paint)** | < 1.8s | ✅ Optimizado |
| **SI (Speed Index)** | < 3.4s | ✅ Optimizado |
| **CLS (Cumulative Layout Shift)** | < 0.1 | ✅ Optimizado |

### Optimizaciones Implementadas

#### Imágenes
- **Formatos modernos:** AVIF y WebP automáticos
- **Calidad adaptativa:**
  - LCP (Hero primera imagen): `quality={85}`, `fetchPriority="high"`
  - Imágenes críticas: `quality={80}`, `fetchPriority="high"`
  - Imágenes visibles: `quality={60}`, `fetchPriority="low"`
  - Imágenes no críticas: `quality={50}`, `fetchPriority="low"`
- **Lazy loading:** Imágenes fuera del viewport se cargan bajo demanda
- **Priority loading:** Primera imagen del hero con `priority` y `loading="eager"`
- **Unoptimized para externas:** URLs externas no optimizadas por Next.js

#### Code Splitting
- **Lazy loading de componentes:**
  - `PropertyFilters` - Carga diferida
  - `PropertyList` - Carga diferida
  - `SectionHeader` - Carga diferida
  - `Pagination` - Carga diferida
  - `WhyTerraNovaSection` - Carga diferida
  - `GrowBusinessSection` - Carga diferida
  - `SiteFooter` - Carga diferida
- **Suspense boundaries:** Fallbacks optimizados para mejor UX

#### Next.js Configuration
- **Image optimization:**
  - Calidades: `[50, 60, 75, 85, 90]`
  - Formatos: `["image/avif", "image/webp"]`
  - Cache TTL: 1 año
  - Device sizes optimizados
- **Package imports:** Optimización de `lucide-react`
- **Compresión:** Habilitada

#### Fuentes
- **Preload:** Fuente principal con preload
- **Display swap:** Evita FOIT (Flash of Invisible Text)
- **Subsets:** Solo latin para reducir tamaño

## 🎨 Estilos y Diseño

El proyecto utiliza **Tailwind CSS 4** para los estilos. Todos los componentes están diseñados para ser completamente responsive:

### Breakpoints

- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

### Componentes de UI

Todos los componentes base están en `src/components/ui/`:

- **Button** - Botón reutilizable con variantes (primary, outline)
- **Input** - Input con label, validación y mensajes de error
- **Card** - Tarjeta contenedora con hover effects
- **LoadingSpinner** - Spinner de carga con diferentes tamaños
- **ErrorMessage** - Mensaje de error con opción de reintentar
- **Pagination** - Componente de paginación con navegación

### Paleta de Colores

- **Primario:** Rosa (`pink-500`, `pink-600`)
- **Secundario:** Púrpura (`purple-500`)
- **Acento:** Azul (`blue-500`)
- **Texto:** Gris oscuro (`gray-900`)
- **Fondo:** Gris claro (`gray-50`, `gray-100`)

## 🧪 Testing

El proyecto incluye **241 pruebas unitarias** usando **Jest 30** y **React Testing Library**.

### Cobertura de Tests

```
src/__tests__/
├── components/
│   ├── hero/              # 3 tests (HeroSection, HeroSearchCard, HeroHighlight)
│   ├── layout/            # 1 test (SiteFooter)
│   ├── properties/        # 15 tests (List, Card, Filters, SearchContent, Detail, Shared)
│   ├── sections/          # 2 tests (WhyTerraNova, GrowBusiness)
│   └── ui/                # 6 tests (Button, Card, Input, LoadingSpinner, Pagination, ErrorMessage)
├── hooks/                 # 2 tests (useProperties, useHeroCarousel)
└── lib/                   # 3 tests (propertyService, debounce, formatters)
```

### Ejecutar Pruebas

```bash
# Todas las pruebas
npm test

# Modo watch (desarrollo)
npm run test:watch

# Con cobertura de código
npm run test:coverage
```

### Estructura de Pruebas

Cada componente tiene su archivo de prueba correspondiente:
- `ComponentName.test.tsx` - Pruebas del componente
- Mocks de dependencias externas (Next.js Image, Router, etc.)
- Tests de renderizado, interacción y casos edge

## 🔧 Configuración

### TypeScript

El proyecto está completamente tipado con TypeScript 5. Los tipos principales están en:
- `src/types/property.ts` - Tipos de propiedades, owners, images, traces

### Path Aliases

El proyecto usa path aliases configurados en `tsconfig.json`:
- `@/*` apunta a `src/*`

Ejemplo:
```typescript
import { Property } from "@/types/property";
import Button from "@/components/ui/Button";
import { useProperties } from "@/hooks/useProperties";
```

### Next.js Configuration

Archivo: `next.config.ts`

```typescript
{
  images: {
    remotePatterns: [...],      // URLs permitidas para imágenes
    qualities: [50, 60, 75, 85, 90],
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31536000,  // 1 año
  },
  compress: true,
  reactStrictMode: true,
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
}
```

### Git Configuration

El proyecto incluye `.gitattributes` para normalizar line endings:
- Archivos de código: `LF` (Unix)
- Archivos binarios: Sin conversión
- Automático para todos los archivos de texto

## 🌐 Variables de Entorno

| Variable | Descripción | Valor por Defecto |
|----------|-------------|-------------------|
| `NEXT_PUBLIC_API_URL` | URL base del backend | `http://localhost:5000` |

## 📦 Estructura de Archivos Completa

```
TerraNova-Frontend/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── page.tsx
│   │   ├── layout.tsx
│   │   ├── globals.css
│   │   └── properties/[id]/
│   │       └── page.tsx
│   │
│   ├── components/             # Componentes React
│   │   ├── ui/                 # Componentes base
│   │   ├── hero/               # Hero section
│   │   ├── properties/       # Componentes de propiedades
│   │   ├── sections/           # Secciones de marketing
│   │   └── layout/              # Componentes de layout
│   │
│   ├── hooks/                  # Custom hooks
│   │   ├── useProperties.ts
│   │   ├── useSearchParamsSync.ts
│   │   └── useHeroCarousel.ts
│   │
│   ├── lib/                    # Utilidades y servicios
│   │   ├── api/
│   │   ├── utils/
│   │   └── constants.ts
│   │
│   ├── types/                  # Tipos TypeScript
│   │   └── property.ts
│   │
│   ├── __tests__/              # Pruebas unitarias (241 tests)
│   │   ├── components/
│   │   ├── hooks/
│   │   └── lib/
│   │
│   └── jest.d.ts               # Declaraciones de tipos para Jest
│
├── public/                     # Archivos estáticos
│   └── image/                  # Imágenes públicas
│
├── .gitattributes              # Configuración de Git (line endings)
├── .gitignore                  # Archivos ignorados por Git
├── jest.config.cjs             # Configuración de Jest
├── jest.setup.js               # Setup de Jest
├── next.config.ts              # Configuración de Next.js
├── tailwind.config.ts          # Configuración de Tailwind
├── tsconfig.json               # Configuración de TypeScript
├── package.json                # Dependencias y scripts
└── README.md                   # Este archivo
```

## 🚀 Despliegue

### Build de Producción

```bash
# Crear build optimizado
npm run build

# Iniciar servidor de producción
npm start
```

### Variables de Entorno en Producción

Asegúrate de configurar `NEXT_PUBLIC_API_URL` con la URL de tu backend en producción:

```env
NEXT_PUBLIC_API_URL=https://api.terranovamillion.com
```

### Optimizaciones de Build

- **Code splitting automático:** Next.js divide el código en chunks optimizados
- **Tree shaking:** Elimina código no utilizado
- **Minificación:** JavaScript y CSS minificados
- **Compresión:** Gzip/Brotli habilitado
- **Image optimization:** Imágenes optimizadas automáticamente

## 🤝 Contribuir

1. Crear una rama para tu feature (`git checkout -b feature/AmazingFeature`)
2. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
3. Push a la rama (`git push origin feature/AmazingFeature`)
4. Abrir un Pull Request

### Convenciones de Código

- **TypeScript:** Todo el código debe estar tipado
- **Componentes:** Usar PascalCase para nombres de componentes
- **Funciones:** Usar camelCase para nombres de funciones
- **Archivos:** Usar PascalCase para componentes, camelCase para utilidades
- **Tests:** Cada componente debe tener su archivo de prueba
- **Documentación:** Comentar funciones complejas y componentes públicos

### Line Endings

El proyecto usa **LF (Unix)** para todos los archivos de código. Git automáticamente normaliza los line endings gracias a `.gitattributes`.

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
- Jest y React Testing Library Teams
- Comunidad de desarrolladores

---

⭐ Si este proyecto te fue útil, considera darle una estrella!
