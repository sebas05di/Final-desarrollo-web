# 🥩 Asados el Ángel

**Plataforma de reseñas para restaurante especializado en cortes de carne premium**

![Angular](https://img.shields.io/badge/Angular-21-red?style=for-the-badge&logo=angular)
![Node.js](https://img.shields.io/badge/Node.js-20-green?style=for-the-badge&logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-7-darkgreen?style=for-the-badge&logo=mongodb)
![JWT](https://img.shields.io/badge/JWT-Auth-black?style=for-the-badge&logo=jsonwebtokens)
![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)
![Architecture](https://img.shields.io/badge/Architecture-Layered-blue?style=for-the-badge)

---

## 📋 Tabla de Contenidos

- [Descripción](#-descripción)
- [Tecnologías](#-tecnologías)
- [Arquitectura](#-arquitectura)
- [Diagrama de Autenticación](#-diagrama-de-autenticación)
- [Requisitos Previos](#-requisitos-previos)
- [Instalación](#-instalación)
- [Variables de Entorno](#-variables-de-entorno)
- [Endpoints de la API](#-endpoints-de-la-api)
- [Permisos de Usuarios](#-permisos-de-usuarios)
- [Capturas de Pantalla](#-capturas-de-pantalla)
- [Autor](#-autor)
- [Licencia](#-licencia)

---

## 📖 Descripción

**Asados el Ángel** es una aplicación web full-stack que permite a los comensales del restaurante registrar y compartir sus experiencias gastronómicas. Los usuarios pueden crear una cuenta, iniciar sesión y publicar reseñas con calificaciones, fechas de visita y observaciones sobre los cortes de carne premium del restaurante, ubicado en **Envigado, Antioquia, Colombia**.

### Identidad Visual
- **Colores blaugrana** (estilo FC Barcelona): Granate `#A50044`, Azul `#004D98`, Dorado `#C8A96E`
- **Tipografía**: Playfair Display (títulos) + Lato (cuerpo)
- **Tono**: Sofisticado, cálido, premium pero accesible

---

## 🛠 Tecnologías

| Tecnología | Versión | Propósito |
|---|---|---|
| **Angular** | 21 | Frontend SPA con componentes standalone |
| **Node.js** | 20 | Entorno de ejecución backend |
| **Express.js** | ^4.21 | Framework HTTP para API REST |
| **MongoDB** | 7 | Base de datos NoSQL |
| **Mongoose** | ^8.6 | ODM para modelado de datos |
| **JWT** | ^9.0 | Autenticación basada en tokens |
| **bcryptjs** | ^2.4 | Hashing de contraseñas |
| **CORS** | ^2.8 | Middleware de seguridad HTTP |
| **dotenv** | ^16.4 | Variables de entorno |

---

## 🏗 Arquitectura

### Arquitectura por Capas (Backend)

```
┌─────────────────────────────────────────────────────────────┐
│                      RUTAS (routes/)                         │
│            Define endpoints, delega al controlador            │
├─────────────────────────────────────────────────────────────┤
│                   CONTROLADORES (controllers/)                │
│         Recibe req/res, llama al servicio, retorna HTTP       │
├─────────────────────────────────────────────────────────────┤
│                    SERVICIOS (services/)                      │
│     Lógica de negocio: validaciones, reglas, transformaciones │
├─────────────────────────────────────────────────────────────┤
│                  REPOSITORIOS (repositories/)                 │
│            Única capa que habla con MongoDB/Mongoose          │
├─────────────────────────────────────────────────────────────┤
│                     MODELOS (models/)                         │
│                Esquemas Mongoose (User, Reseña)               │
├─────────────────────────────────────────────────────────────┤
│                     MongoDB (Base de Datos)                   │
└─────────────────────────────────────────────────────────────┘
```

### Flujo de una Petición

```
Request → Route → Controller → Service → Repository → Model → MongoDB
Response ← Controller ← Service ← Repository ←────────────────────
```

### Arquitectura del Frontend

```
┌─────────────────────────────────────────────────────────────┐
│                   COMPONENTES (components/)                   │
│          Presentación, eventos de usuario, templates          │
├─────────────────────────────────────────────────────────────┤
│                    SERVICIOS (services/)                      │
│        Lógica de comunicación HTTP, estado de sesión          │
├─────────────────────────────────────────────────────────────┤
│                      GUARDS (guards/)                         │
│                    Protección de rutas                        │
├─────────────────────────────────────────────────────────────┤
│                   INTERCEPTORS (interceptors/)                │
│          Inyección automática del JWT en headers              │
├─────────────────────────────────────────────────────────────┤
│                     MODELOS (models/)                         │
│              Interfaces TypeScript (User, Resena)             │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔐 Diagrama de Autenticación

```
┌──────────┐     ┌──────────┐     ┌──────────┐     ┌──────────┐
│ FRONTEND │     │ BACKEND  │     │  MongoDB │     │ Browser  │
│ (Angular)│     │(Express) │     │          │     │  Storage │
└────┬─────┘     └────┬─────┘     └────┬─────┘     └────┬─────┘
     │                 │                │                 │
     │  POST /login    │                │                 │
     │ {email,pass}    │                │                 │
     ├────────────────►│                │                 │
     │                 │  Buscar User   │                 │
     │                 ├───────────────►│                 │
     │                 │  User Data     │                 │
     │                 │◄───────────────┤                 │
     │                 │                │                 │
     │                 │  bcrypt.compare│                 │
     │                 │  → JWT sign    │                 │
     │                 │                │                 │
     │  {token, user}  │                │                 │
     │◄────────────────┤                │                 │
     │                 │                │                 │
     │  sessionStorage │                │                 │
     │  .setItem()     │                │                 │
     ├──────────────────────────────────────────────►     │
     │                 │                │                 │
     │  GET /resenas   │                │                 │
     │  Authorization: │                │                 │
     │  Bearer <jwt>   │                │                 │
     │  (Interceptor)  │                │                 │
     ├────────────────►│                │                 │
     │                 │  JWT verify    │                 │
     │                 │  → req.user    │                 │
     │                 │                │                 │
     │                 │  Resenas.find  │                 │
     │                 ├───────────────►│                 │
     │                 │  Resenas[]     │                 │
     │                 │◄───────────────┤                 │
     │  Resenas[]      │                │                 │
     │◄────────────────┤                │                 │
```

---

## 📋 Requisitos Previos

- **Node.js** v20 o superior
- **npm** v9 o superior
- **MongoDB** v7 o superior (local o Atlas URI)
- **Angular CLI** (opcional, para desarrollo)

---

## 🚀 Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/tu-usuario/asados-el-angel.git
cd asados-el-angel
```

### 2. Configurar Backend

```bash
cd backend
npm install
cp .env.example .env
# Editar .env con tus credenciales de MongoDB y JWT_SECRET
```

### 3. Configurar Frontend

```bash
cd frontend
npm install
```

### 4. Iniciar la aplicación

**Terminal 1 — Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 — Frontend:**
```bash
cd frontend
ng serve
```

La aplicación estará disponible en `http://localhost:4200` y la API en `http://localhost:3000`.

---

## 🔧 Variables de Entorno

Crear archivo `.env` en `backend/` con las siguientes variables:

```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/asados-el-angel
JWT_SECRET=tu_clave_secreta_super_segura
```

| Variable | Descripción | Valor por Defecto |
|---|---|---|
| `PORT` | Puerto del servidor Express | `3000` |
| `MONGO_URI` | URI de conexión a MongoDB | `mongodb://localhost:27017/asados-el-angel` |
| `JWT_SECRET` | Clave secreta para firmar JWT | — |

---

## 📡 Endpoints de la API

### Auth `/api/auth`

| Método | Ruta | Descripción | Auth |
|---|---|---|---|
| `POST` | `/api/auth/register` | Registrar nuevo usuario | ❌ |
| `POST` | `/api/auth/login` | Iniciar sesión | ❌ |
| `GET` | `/api/auth/me` | Obtener datos del usuario actual | ✅ |

### Reseñas `/api/resenas`

| Método | Ruta | Descripción | Auth |
|---|---|---|---|
| `GET` | `/api/resenas` | Obtener todas las reseñas | ✅ |
| `GET` | `/api/resenas/mis-resenas` | Obtener reseñas del usuario autenticado | ✅ |
| `POST` | `/api/resenas` | Crear una nueva reseña | ✅ |
| `PUT` | `/api/resenas/:id` | Editar una reseña (solo autor) | ✅ |
| `DELETE` | `/api/resenas/:id` | Eliminar una reseña (solo autor) | ✅ |

---

## 🔒 Permisos de Usuarios

| Acción | Usuario Autenticado | Autor de la Reseña |
|---|---|---|
| Ver todas las reseñas | ✅ | ✅ |
| Crear reseña | ✅ | ✅ |
| Editar reseña | ❌ | ✅ |
| Eliminar reseña | ❌ | ✅ |

> **Importante**: La verificación de autoría se realiza tanto en el **frontend** (ocultando botones) como en el **backend** (capa Service, retornando 403 Forbidden).

---

## 📸 Capturas de Pantalla

*(Agregar capturas aquí)*

---

## 👨‍💻 Autor

**Sebastián** — Universidad de Envigado

---

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo [LICENSE](LICENSE) para más detalles.
