# 🏥 SAMG — Sistema de Atención Médica Guatemalteca

> **MVP de healthtech** desarrollado con HTML, CSS y JavaScript puro, con apoyo de IA mediante prompt engineering en múltiples fases. Plataforma de atención médica digital para el contexto de Guatemala.

---

## Tabla de contenidos

1. [Introducción del proyecto](#1--introducción-del-proyecto)
2. [Arquitectura del sistema](#2--arquitectura-del-sistema)
3. [Uso de IA (Prompt Engineering)](#3--uso-de-ia-prompt-engineering)
4. [Tecnologías utilizadas](#4--tecnologías-utilizadas)
5. [Estructura del proyecto](#5--estructura-del-proyecto)
6. [Dataset de pacientes](#6--dataset-de-pacientes)
7. [Funcionalidades del sistema](#7--funcionalidades-del-sistema)
8. [Flujo de desarrollo](#8--flujo-de-desarrollo)
9. [Aprendizajes del proyecto](#9--aprendizajes-del-proyecto)
10. [Conclusión](#10--conclusión)

---

## 1. 🧠 Introducción del proyecto

### Qué es SAMG

**SAMG** (Sistema de Atención Médica Guatemalteca) es una plataforma web que digitaliza la gestión de pacientes, citas médicas y historial clínico en Guatemala. El sistema permite a los pacientes registrarse desde una landing page, acceder a un panel de control (dashboard) donde pueden visualizar su información, y al personal administrativo gestionar el CRUD completo de pacientes.

### Problema que resuelve

En Guatemala, gran parte de la gestión médica se realiza de forma manual o con sistemas fragmentados. Los pacientes deben desplazarse físicamente para agendar citas, no existe un historial digital unificado y la información se pierde entre consultas. SAMG aborda esto con:

- **Telemedicina accesible** desde cualquier dispositivo
- **Historial digital centralizado** por paciente
- **Gestión administrativa simplificada** mediante un dashboard intuitivo
- **Cobertura nacional** con datos contextualizados a Guatemala

### Objetivo del sistema

Construir un MVP funcional que demuestre el flujo completo de un sistema de healthtech: captación de pacientes (landing), autenticación (login), gestión de datos (dashboard con CRUD), y visualización de métricas (KPIs y gráficos), todo sin backend — usando `localStorage` como capa de persistencia.

### Público objetivo

- **Pacientes guatemaltecos** que buscan atención médica digital
- **Personal administrativo** de clínicas y centros de salud
- **Profesionales médicos** que necesitan gestionar pacientes por especialidad

---

## 2. 🏗️ Arquitectura del sistema

SAMG sigue una arquitectura **modular frontend** sin dependencias de backend. Cada módulo es independiente pero se comunica mediante `localStorage` como capa compartida de datos.

### Módulos del sistema

| Módulo | Descripción | Archivos principales |
|---|---|---|
| **Landing page** | Página de captación con hero, beneficios, especialidades, testimonios y formulario de registro | `index.html`, `main.js`, `style.css` |
| **Autenticación** | Login básico con `sessionStorage` y protección de rutas | `login.html`, `auth.js`, `login.css` |
| **Dashboard** | Panel de gestión con KPIs, gráficos, toolbar y CRUD de pacientes | `dashboard.html`, `app.js`, `dashboard.css` |
| **Sidebar** | Navegación lateral colapsable con toggle y backdrop | `sidebar.js`, `sidebar.css` |
| **Dataset** | Dataset sintético de 30 pacientes generados con IA | `data/pacientes.json` |
| **Validación** | Módulo de validación de datos de pacientes | `validacion.js` |
| **Citas médicas** | Tabla de historial de citas con estados y badges | `appointments-table.html`, `appointments-table.css` |
| **Design System** | Tokens centralizados (colores, tipografía, espaciado, glassmorphism) | `variables.css` |

### Flujo del sistema

```
Landing Page (index.html)
    │
    ├── Registro de paciente → localStorage['samg_pacientes']
    │
    └── Panel de Pacientes (login.html)
            │
            ├── Validación de credenciales (admin / 1234)
            │
            └── Dashboard (dashboard.html)
                    │
                    ├── Cargar datos desde localStorage
                    ├── KPIs en tiempo real
                    ├── Gráficos (Chart.js)
                    ├── CRUD de pacientes
                    ├── Búsqueda y filtros
                    └── Exportar CSV
```

---

## 3. 🤖 Uso de IA (Prompt Engineering)

El desarrollo de SAMG se realizó con apoyo de IA en **todas las fases**, utilizando técnicas de prompt engineering para generar código, datos, validaciones y documentación.

### Técnicas utilizadas

#### Role Prompting

Se asignó un rol específico a la IA en cada fase para obtener respuestas más precisas:

```
Actúa como un Senior Frontend Developer especializado en healthtech.
Diseña una landing page para un sistema de atención médica en Guatemala
usando HTML5, CSS3 y JavaScript vanilla. El diseño debe ser futurista
pero sobrio, con glassmorphism y sin neón.
```

#### Chain Prompting (Prompts encadenados)

El proyecto se construyó incrementalmente: cada prompt partía del resultado del anterior, refinando y extendiendo funcionalidades:

```
Prompt 1 → "Crea la estructura base de la landing SAMG"
Prompt 2 → "Ahora agrega un formulario de registro con validación"
Prompt 3 → "Genera un dataset JSON de 30 pacientes para Guatemala"
Prompt 4 → "Crea un módulo de validación para ese dataset"
Prompt 5 → "Implementa un CRUD con localStorage que use el dataset"
Prompt 6 → "Agrega gráficos con Chart.js al dashboard"
```

#### Few-Shot Prompting

Para el dataset sintético, se proporcionaron ejemplos de la estructura esperada:

```
Genera 30 pacientes en JSON con esta estructura exacta:
{
  "id": 1,
  "nombre": "Nombre completo guatemalteco",
  "email": "nombre@email.com",
  "edad": 25-80,
  "ciudad": "Ciudad de Guatemala | Mixco | Villa Nueva | Quetzaltenango | Escuintla",
  "especialidad": "Medicina general | Pediatría | Cardiología...",
  "costo": 25 | 35 | 45 (según especialidad),
  "fecha_registro": "2023-01-01 a 2024-12-31",
  "activo": true | false
}
```

#### Negative Prompting

Se usaron instrucciones negativas para evitar resultados no deseados:

```
NO uses frameworks CSS como Bootstrap o Tailwind.
NO agregues librerías externas además de Chart.js.
NO uses fuentes de Google Fonts CDN — usa fuentes locales.
NO incluyas neón ni colores brillantes excesivos.
```

### Ejemplos reales de prompts usados

<details>
<summary><strong>📌 Prompt: Landing page</strong></summary>

```
Actúa como un Senior Frontend Developer. Crea una landing page
para SAMG (Sistema de Atención Médica Guatemalteca) con:

- Hero section con headline y CTA
- Sección de beneficios (telemedicina, historial digital, especialistas)
- Grid de especialidades médicas con imágenes
- Sección de estadísticas
- Testimonios de pacientes
- Formulario de registro con campos: nombre, email, edad,
  especialidad, teléfono, departamento

Usa HTML semántico, CSS con variables personalizadas y un
design system futurista sobrio (glassmorphism, sin neón).
El formulario debe guardar en localStorage con la clave
'samg_pacientes' para que se refleje en el dashboard.
```

</details>

<details>
<summary><strong>📌 Prompt: Dashboard UX/UI</strong></summary>

```
Diseña un dashboard de gestión de pacientes con:

- Sidebar colapsable con navegación (Panel, Citas, Landing, Logout)
- Header con título y toggle de tema claro/oscuro
- KPI cards: Pacientes Activos, Total, Costo Promedio
- Gráfico Chart.js: bar chart de especialidades
- Toolbar con búsqueda, filtros (ciudad, especialidad)
- Grid de tarjetas de pacientes con avatar, datos, y acciones
- Modal de creación/edición con formulario completo

Todo debe usar el design system de variables.css y ser responsive.
```

</details>

<details>
<summary><strong>📌 Prompt: Dataset sintético</strong></summary>

```
Genera un dataset JSON de 30 pacientes para el sistema SAMG
con nombres guatemaltecos realistas. Reglas:

- Edades entre 18 y 90 años
- Ciudades: Ciudad de Guatemala, Mixco, Villa Nueva,
  Quetzaltenango, Escuintla
- 10 especialidades médicas
- Costos en GTQ: Q25 (medicina general), Q35 (básicas),
  Q45 (avanzadas)
- Fechas entre 2023-01-01 y 2024-12-31
- Campo 'activo' con mezcla de true/false (~70% activos)
- Emails con formato nombre.apellido@email.com
```

</details>

<details>
<summary><strong>📌 Prompt: Validación de datos</strong></summary>

```
Crea un módulo de validación en JavaScript vanilla que:

- Valide que las edades estén entre 18 y 90 años
- Verifique que las ciudades pertenezcan a la lista válida
- Confirme que las especialidades estén en el catálogo
- Valide que los costos coincidan con la especialidad
- Verifique el formato de email
- Valide el rango de fechas de registro
- Genere un reporte de errores y datos inválidos
- Use una estructura de módulo objeto (SAMGValidation)

No uses librerías externas. Solo JavaScript vanilla.
```

</details>

<details>
<summary><strong>📌 Prompt: CRUD + localStorage</strong></summary>

```
Implementa un CRUD completo de pacientes en app.js que:

- Cargue datos desde localStorage (clave 'samg_pacientes')
- Si no hay datos, use el dataset inicial embebido
- Operaciones: crear, editar, eliminar, toggle activo
- Persistencia automática en localStorage
- Búsqueda en tiempo real por nombre o email
- Filtros por ciudad y especialidad
- Actualización automática de KPIs y gráficos
- Notificaciones toast en cada operación
- Exportar lista a CSV con BOM UTF-8

El módulo debe ser un objeto SAMGApp con métodos independientes.
```

</details>

---

## 4. ⚙️ Tecnologías utilizadas

| Tecnología | Uso en el proyecto |
|---|---|
| **HTML5** | Estructura semántica de todas las páginas |
| **CSS3** | Estilos con Flexbox, Grid, glassmorphism, variables personalizadas |
| **JavaScript (Vanilla)** | Lógica de CRUD, autenticación, validación, gráficos, interactividad |
| **localStorage** | Persistencia de pacientes (clave `samg_pacientes`) |
| **sessionStorage** | Gestión de sesión de autenticación (clave `samg_auth`) |
| **Chart.js 4.4.0** | Gráfico de barras de especialidades |
| **Git** | Control de versiones con ramas y commits descriptivos |
| **SVG** | Logo institucional vectorial con gradientes y efecto glow |

> ⚠️ **No se utilizaron** frameworks CSS (Bootstrap, Tailwind), ni librerías JS externas (jQuery, React, Vue), ni backend. Solo HTML, CSS, JS vanilla y Chart.js vía CDN.

---

## 5. 📦 Estructura del proyecto

```
samg/
├── .git/
├── public/
│   ├── index.html                  # Landing page
│   ├── login.html                  # Página de inicio de sesión
│   ├── dashboard.html              # Panel de gestión de pacientes
│   ├── appointments-table.html     # Tabla de historial de citas
│   ├── dashboard-sidebar.html      # Componente standalone del sidebar
│   ├── dashboard-kpi-cards.html    # Componente standalone de KPIs
│   │
│   ├── js/
│   │   ├── main.js                 # Lógica de landing page (registro, smooth scroll)
│   │   ├── auth.js                 # Autenticación con sessionStorage
│   │   ├── sidebar.js              # Navegación lateral colapsable
│   │   ├── app.js                  # CRUD, gráficos, KPIs, toasts, tema, export CSV
│   │   └── validacion.js           # Validación de datos de pacientes
│   │
│   ├── styles/
│   │   ├── variables.css           # Design system: tokens, colores, espaciado
│   │   ├── style.css               # Estilos de la landing page
│   │   ├── login.css               # Estilos de la página de login
│   │   ├── dashboard.css           # Estilos del dashboard (layout, charts, toolbar, modal)
│   │   ├── sidebar.css             # Estilos del sidebar colapsable
│   │   ├── kpi-cards.css           # Estilos de las tarjetas KPI
│   │   └── appointments-table.css  # Estilos de la tabla de citas
│   │
│   ├── assets/
│   │   ├── fonts/
│   │   │   ├── ElmsSans-VariableFont_wght.ttf       # Fuente principal (normal)
│   │   │   └── ElmsSans-Italic-VariableFont_wght.ttf # Fuente principal (italic)
│   │   └── images/
│   │       ├── logo.svg            # Logo institucional
│   │       ├── ini.jpg             # Imagen hero de telemedicina
│   │       ├── medgen.jpg          # Medicina general
│   │       ├── pediatria.jpg       # Pediatría
│   │       ├── cardiologia.jpg     # Cardiología
│   │       ├── dermatologia.jpg    # Dermatología
│   │       ├── ginecologia.jpg     # Ginecología
│   │       └── psicologia.jpg      # Psicología
│   │
│   └── data/
│       └── pacientes.json          # Dataset sintético de 30 pacientes
│
└── README.md                       # Este archivo
```

---

## 6. 🧪 Dataset de pacientes

### Generación del dataset

El dataset se generó utilizando IA con prompts estructurados que definían reglas estrictas para asegurar datos realistas y contextualizados a Guatemala.

### Estructura de cada registro

```json
{
  "id": 6,
  "nombre": "María Isabel García López",
  "email": "maria.garcia@email.com",
  "edad": 28,
  "ciudad": "Ciudad de Guatemala",
  "especialidad": "Ginecología",
  "costo": 45,
  "fecha_registro": "2023-03-15",
  "activo": true
}
```

### Reglas del dataset

| Campo | Regla | Validación |
|---|---|---|
| `id` | Numérico, único, secuencial | `typeof id === 'number'` |
| `nombre` | Nombre completo guatemalteco (mín. 3 caracteres) | `nombre.length >= 3` |
| `email` | Formato válido `nombre.apellido@email.com` | Regex `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` |
| `edad` | Entero entre 18 y 90 años | `edad >= 18 && edad <= 90` |
| `ciudad` | Una de 5 ciudades válidas de Guatemala | Lista blanca |
| `especialidad` | Una de 10 especialidades médicas | Lista blanca |
| `costo` | GTQ según especialidad: Q25, Q35 o Q45 | Mapeo especialidad → costo |
| `fecha_registro` | Entre `2023-01-01` y `2025-05-01` | Rango de fechas |
| `activo` | Booleano (~70% activos) | `typeof activo === 'boolean'` |

### Ciudades válidas

- Ciudad de Guatemala
- Mixco
- Villa Nueva
- Quetzaltenango
- Escuintla

### Especialidades y costos

| Especialidad | Costo (GTQ) | Categoría |
|---|---|---|
| Medicina general | Q25 | Básica |
| Pediatría | Q35 | Estándar |
| Psicología | Q35 | Estándar |
| Dermatología | Q35 | Estándar |
| Nutrición | Q35 | Estándar |
| Fisioterapia | Q35 | Estándar |
| Ginecología | Q45 | Avanzada |
| Cardiología | Q45 | Avanzada |
| Psiquiatría | Q45 | Avanzada |
| Endocrinología | Q45 | Avanzada |

### Validación programática

El módulo `validacion.js` (`SAMGValidation`) valida el dataset completo y genera un reporte con:

- Total de registros válidos e inválidos
- Errores específicos por campo
- Estadísticas de distribución (edades, ciudades, especialidades)
- Detección de IDs duplicados
- Verificación de consistencia costo-especialidad

---

## 7. ⚙️ Funcionalidades del sistema

### Landing page (`index.html`)

- **Hero section** con headline, subheadline y CTAs
- **Sección de beneficios** con 6 tarjetas (telemedicina, historial digital, especialistas, etc.)
- **Grid de especialidades** con imágenes reales de cada especialidad
- **Sección de estadísticas** (50,000+ pacientes, 200+ médicos, 98% satisfacción, 24/7)
- **Testimonios** de pacientes guatemaltecos
- **Formulario de registro** que guarda directamente en `localStorage['samg_pacientes']` — el paciente aparece automáticamente en el dashboard
- **Navegación smooth scroll** entre secciones
- **Header sticky** con efecto de sombra al hacer scroll

### Autenticación (`login.html`)

- Login básico con credenciales `admin` / `1234`
- Persistencia de sesión con `sessionStorage`
- Protección de rutas: `dashboard.html` y `appointments-table.html` redirigen a `login.html` si no hay sesión
- Logout que limpia la sesión y redirige al login

### Dashboard (`dashboard.html`)

#### KPIs en tiempo real

| KPI | Descripción |
|---|---|
| Pacientes Activos | Conteo de pacientes con `activo: true` |
| Total Pacientes | Conteo total en el sistema |
| Costo Promedio | Promedio de costo de consulta (GTQ) |

#### Gráficos (Chart.js)

- **Bar chart** — Distribución de pacientes por especialidad
- Se actualiza automáticamente al cambiar datos o filtros

#### CRUD de pacientes

- **Crear** — Modal con formulario completo (nombre, email, edad, ciudad, especialidad, costo, fecha, activo)
- **Editar** — Misma modal precargada con datos del paciente
- **Eliminar** — Con confirmación

#### Búsqueda y filtros

- **Búsqueda en tiempo real** por nombre o email
- **Filtro por ciudad** (dropdown)
- **Filtro por especialidad** (dropdown)

### Tabla de citas médicas (`appointments-table.html`)

- Tabla con historial de citas médicas
- Badges de estado (confirmada, pendiente, cancelada)
- Indicadores visuales por estado
- Protegida por autenticación
- Sidebar de navegación integrado

---

## 8. 🔁 Flujo de desarrollo

El proyecto se desarrolló en **6 fases incrementales**, cada una construyendo sobre la anterior:

### Fase 1: Landing page

```
Prompt → "Crea la estructura base de la landing SAMG"
```

- Estructura HTML semántica (header, hero, beneficios, especialidades, testimonios, registro, footer)
- CSS institucional con variables personalizadas
- Logo SVG institucional
- Formulario de registro con validación básica

### Fase 2: Dashboard UI

```
Prompt → "Diseña un dashboard médico con sidebar, KPIs y tabla de pacientes"
```

- Estructura HTML del dashboard
- Componentes standalone: sidebar, KPI cards, tabla de citas
- Sidebar colapsable con toggle y backdrop
- Estilos glassmorphism del dashboard

### Fase 3: Dataset IA

```
Prompt → "Genera 30 pacientes sintéticos para Guatemala en JSON"
```

- Dataset de 30 pacientes con nombres guatemaltecos
- Ciudades, especialidades y costos contextualizados
- Archivo `data/pacientes.json`
- Dataset embebido en `app.js` como fallback

### Fase 4: Validación

```
Prompt → "Crea un módulo de validación para el dataset"
```

- Módulo `SAMGValidation` con reglas de negocio
- Validación de campos (edad, ciudad, especialidad, costo, email, fechas)
- Reporte de errores y estadísticas

### Fase 5: CRUD + persistencia

```
Prompt → "Implementa un CRUD completo con localStorage"
```

- Objeto `SAMGApp` con estado, configuración y métodos
- Carga/guardado en `localStorage`
- Operaciones CRUD completas
- Búsqueda en tiempo real y filtros
- Actualización automática de UI

### Fase 6: Visualización

```
Prompt → "Agrega gráficos con Chart.js y KPIs al dashboard"
```

- Bar chart de especialidades con Chart.js
- KPI cards con cálculos en tiempo real
- Integración con el design system (colores, fuentes)

### Fases posteriores (refinamiento)

- Rediseño futurista con glassmorphism y design tokens
- Sistema de autenticación con protección de rutas
- Responsive completo
- Features avanzadas: toasts, export CSV, tema claro/oscuro

---

## 9. 🚀 Aprendizajes del proyecto

### Sobre el uso de IA

- **Chain prompting** es la técnica más efectiva para proyectos completos: cada fase construye sobre la anterior, permitiendo refinar incrementalmente
- **Role prompting** mejora la calidad de las respuestas: pedir "actúa como Senior Frontend Developer" genera código más estructurado que un prompt genérico
- **Negative prompting** es esencial para evitar dependencias no deseadas: especificar "NO uses Bootstrap" previene resultados que mezclan frameworks
- **Few-shot prompting** funciona muy bien para generación de datos: dar 2-3 ejemplos del formato esperado produce datasets consistentes
- Los prompts deben ser **específicos y detallados**: cuanto más contexto se da (nombres guatemaltecos, ciudades reales, rangos de edad), mejor el resultado

### Sobre la arquitectura

- Un **design system centralizado** (`variables.css`) facilita el rediseño completo del proyecto sin tocar componentes individuales
- **localStorage** es suficiente para un MVP funcional y permite validar el flujo completo sin infraestructura
- La **separación de módulos** (auth, sidebar, app, validación) hace el código mantenible y testeable
- **Chart.js** se integra limpiamente con CSS variables cuando se pasan los colores dinámicamente

### Sobre el desarrollo por fases

- Dividir el proyecto en 6 fases permitió **validar cada módulo** antes de avanzar
- El desarrollo incremental reduce el riesgo de errores acumulados
- Cada fase produce un **commit significativo** que documenta el progreso
- El refinamiento post-MVP (rediseño, responsive, features avanzadas) se facilitó porque la base era sólida

---

## 10. 📌 Conclusión

### Valor del sistema SAMG

SAMG demuestra que es posible construir un MVP funcional de healthtech con tecnologías web básicas (HTML, CSS, JS vanilla) y IA como herramienta de desarrollo. El sistema cubre el flujo completo: captación de pacientes, autenticación, gestión de datos, visualización de métricas y exportación de información.

### Escalabilidad futura

| Componente actual | Escalabilidad propuesta |
|---|---|
| `localStorage` | Migrar a API REST con base de datos (PostgreSQL/MongoDB) |
| Autenticación con `sessionStorage` | JWT con backend (Node.js/Express) |
| Dataset embebido en JS | API con paginación y búsqueda server-side |
| Chart.js client-side | Dashboard con datos en tiempo real (WebSockets) |
| Formulario de registro → localStorage | Integración con API de agenda médica |
| Sin roles de usuario | RBAC (admin, médico, paciente) |
| Sin subida de archivos | Historial clínico con upload de documentos |

---

<div align="center">

**🏥 SAMG — Sistema de Atención Médica Guatemalteca**

Desarrollado como MVP de healthtech con HTML, CSS, JavaScript vanilla y IA (prompt engineering).

Guatemala 🇬🇹

</div>
