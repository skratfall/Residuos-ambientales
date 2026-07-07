# Residuos Ambientales

Proyecto web educativo sobre el manejo responsable de residuos electrónicos, también conocidos como e-waste. La aplicación explica qué son, por qué representan un problema ambiental, cómo disponerlos correctamente y dónde encontrar puntos de reciclaje. También incluye un quiz interactivo para reforzar el aprendizaje.

Este proyecto fue diseñado por **Skratfall** para uso educativo y abierto a todo público.

<div align="center">
  <img src="https://user-images.githubusercontent.com/74038190/212284115-f47cd8ff-2ffb-4b04-b5bf-4d1c14c0247f.gif" alt="Bottom Line" width="100%" />
</div>

## Objetivo

El objetivo principal es crear una herramienta clara, accesible y fácil de usar para informar a estudiantes, docentes, familias y comunidad en general sobre la importancia de reducir, reutilizar y reciclar dispositivos electrónicos.

La aplicación busca ayudar a que más personas comprendan:

- Qué son los residuos electrónicos.
- Cuál es su impacto ambiental y social.
- Cómo separar, reparar, reutilizar o reciclar dispositivos.
- Qué acciones cotidianas pueden reducir la contaminación tecnológica.
- Cómo evaluar sus conocimientos mediante un quiz educativo.

<div align="center">
  <img src="https://user-images.githubusercontent.com/74038190/212284115-f47cd8ff-2ffb-4b04-b5bf-4d1c14c0247f.gif" alt="Bottom Line" width="100%" />
</div>

## ¿Para qué sirve?

Sirve como recurso educativo para clases, talleres, campañas ambientales o consultas personales. Puede usarse para introducir el tema de la basura electrónica, acompañar actividades escolares o sensibilizar a la comunidad sobre prácticas responsables con celulares, baterías, cargadores, computadores y otros aparatos electrónicos.

<div align="center">
  <img src="https://user-images.githubusercontent.com/74038190/212284115-f47cd8ff-2ffb-4b04-b5bf-4d1c14c0247f.gif" alt="Bottom Line" width="100%" />
</div>

## Tecnologías Utilizadas

- **React**: construcción de la interfaz de usuario.
- **TypeScript**: tipado del código para mayor claridad y mantenimiento.
- **Vite**: entorno de desarrollo y compilación rápida.
- **React Router DOM**: navegación entre páginas.
- **Tailwind CSS**: estilos y diseño visual.
- **Lucide React**: iconos de la interfaz.
- **ESLint**: revisión de calidad del código.

<div align="center">
  <img src="https://user-images.githubusercontent.com/74038190/212284115-f47cd8ff-2ffb-4b04-b5bf-4d1c14c0247f.gif" alt="Bottom Line" width="100%" />
</div>

## Estructura del Proyecto

```text
.
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
├── vite.config.ts
└── src
    ├── App.tsx
    ├── main.tsx
    ├── index.css
    ├── vite-env.d.ts
    ├── components
    │   ├── Header.tsx
    │   ├── Footer.tsx
    │   └── Layout.tsx
    ├── data
    │   ├── quizData.ts
    │   └── recyclingPoints.ts
    ├── pages
    │   ├── Home.tsx
    │   ├── EWasteInfo.tsx
    │   ├── EnvironmentalImpact.tsx
    │   ├── HowToDispose.tsx
    │   ├── RecyclingPoints.tsx
    │   ├── Quiz.tsx
    │   └── Contact.tsx
    └── types
        └── index.ts
```

<div align="center">
  <img src="https://user-images.githubusercontent.com/74038190/212284115-f47cd8ff-2ffb-4b04-b5bf-4d1c14c0247f.gif" alt="Bottom Line" width="100%" />
</div>

## Descripción de Carpetas

- `src/App.tsx`: define las rutas principales de la aplicación.
- `src/main.tsx`: punto de entrada donde React monta la aplicación.
- `src/index.css`: estilos globales y carga de Tailwind CSS.
- `src/components`: componentes reutilizables como encabezado, pie de página y layout general.
- `src/pages`: páginas principales del sitio educativo.
- `src/data`: datos usados por la aplicación, como preguntas del quiz y puntos de reciclaje.
- `src/types`: definiciones de tipos TypeScript compartidas.

<div align="center">
  <img src="https://user-images.githubusercontent.com/74038190/212284115-f47cd8ff-2ffb-4b04-b5bf-4d1c14c0247f.gif" alt="Bottom Line" width="100%" />
</div>

## Rutas Principales

- `/`: página de inicio.
- `/que-es-ewaste`: explicación sobre qué son los residuos electrónicos.
- `/impacto`: información sobre el impacto ambiental.
- `/como-reciclar`: guía para reciclar o disponer correctamente dispositivos.
- `/puntos-reciclaje`: listado de puntos de reciclaje.
- `/quiz`: quiz educativo interactivo.
- `/contacto`: sección de contacto.

<div align="center">
  <img src="https://user-images.githubusercontent.com/74038190/212284115-f47cd8ff-2ffb-4b04-b5bf-4d1c14c0247f.gif" alt="Bottom Line" width="100%" />
</div>

## Requisitos

Antes de ejecutar el proyecto necesitas tener instalado:

- Node.js
- npm

Se recomienda usar una versión reciente de Node.js compatible con Vite.

<div align="center">
  <img src="https://user-images.githubusercontent.com/74038190/212284115-f47cd8ff-2ffb-4b04-b5bf-4d1c14c0247f.gif" alt="Bottom Line" width="100%" />
</div>

## Instalación

Instala las dependencias del proyecto:

```bash
npm install
```

## Ejecutar en Desarrollo

Inicia el servidor local de desarrollo:

```bash
npm run dev
```

Después abre en el navegador la URL que indique la terminal. Normalmente será:

```text
http://localhost:5173
```

## Compilar para Producción

Genera una versión optimizada del proyecto:

```bash
npm run build
```

Los archivos generados quedarán en la carpeta `dist`.

## Previsualizar la Versión Compilada

Después de compilar, puedes revisar la versión de producción con:

```bash
npm run preview
```

## Revisar el Código

Ejecuta ESLint para revisar posibles problemas de calidad:

```bash
npm run lint
```

<div align="center">
  <img src="https://user-images.githubusercontent.com/74038190/212284115-f47cd8ff-2ffb-4b04-b5bf-4d1c14c0247f.gif" alt="Bottom Line" width="100%" />
</div>

## Uso Educativo y Abierto

Este proyecto está pensado como material educativo abierto para todo público. Puede ser utilizado, estudiado, adaptado y compartido con fines de aprendizaje, sensibilización ambiental y promoción del reciclaje responsable de residuos electrónicos.

Diseñado por **Skratfall**. "Brandon"
<div align="center">
  <img src="https://user-images.githubusercontent.com/74038190/212284115-f47cd8ff-2ffb-4b04-b5bf-4d1c14c0247f.gif" alt="Bottom Line" width="100%" />
</div>