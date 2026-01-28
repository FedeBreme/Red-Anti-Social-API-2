# 🌐 Red Anti-Social API

> Una API REST para gestionar una red social minimalista construida con Node.js y Express

Este proyecto implementa una API REST robusta con **Node.js**, **Express** y **Cloudinary** que permite la gestión completa de **usuarios**, **posts**, **tags**, **comentarios** e **imágenes**. La aplicación ofrece flexibilidad para almacenar imágenes tanto localmente como en la nube mediante **Cloudinary**.

## 📑 Tabla de Contenidos

- [Características](#características)
- [Tecnologías](#tecnologías)
- [Prerrequisitos](#prerrequisitos)
- [Instalación](#instalación)
- [Configuración](#configuración)
- [Uso](#uso)
- [API Endpoints](#api-endpoints)
- [Ejemplo de Respuesta](#ejemplo-de-respuesta)
- [Estructura del Proyecto](#estructura-del-proyecto)

## Características

- Gestión completa de usuarios, posts, comentarios y tags
- Subida de imágenes a Cloudinary o almacenamiento local
- API RESTful con endpoints intuitivos
- Validación de datos mediante middlewares personalizados
- Sistema de relaciones entre entidades (usuarios-posts-comentarios)

## Tecnologías

- **Node.js** - Entorno de ejecución
- **Express** - Framework web
- **Cloudinary** - Servicio de gestión de imágenes en la nube
- **Multer** - Middleware para manejo de archivos
- **Dotenv** - Gestión de variables de entorno
- **Middlewares personalizados** - Para validación y procesamiento
- **JavaScript ES6** - Sintaxis moderna

## Prerrequisitos

- Node.js (v14.x o superior)
- NPM (v6.x o superior)
- Cuenta en Cloudinary (gratuita)

## Instalación

### 1️⃣ Clonar el repositorio

```bash
git clone https://github.com/EP-UnaHur-2025C1/anti-social-relational-the-soldiers.git
cd anti-social-relational-the-soldiers
```

### 2️⃣ Instalar las dependencias

```bash
npm install
```

## Configuración

### Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto con el siguiente contenido:

```env
PORT=puerto
CLOUDINARY_NAME=tu_nombre_cloudinary
CLOUDINARY_API_KEY=tu_api_key
CLOUDINARY_API_SECRET=tu_api_secret
```

> 💡 Puedes obtener tus credenciales de Cloudinary creando una cuenta gratuita en [https://cloudinary.com](https://cloudinary.com).

### Configuración de Cloudinary

El proyecto utiliza Cloudinary para almacenar imágenes en la nube. La configuración se realiza en el archivo `config/cloudinary.config.js`:

```javascript
const cloudinary = require('cloudinary').v2;
require('dotenv').config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

module.exports = { cloudinary };
```

## Uso

Para iniciar el servidor en modo desarrollo:

```bash
npm start
```

La API estará disponible en `http://localhost:9091` (o el puerto que hayas configurado).

## DER
![Imagen DER](https://cdn.discordapp.com/attachments/1034874801598255257/1374095574281883678/WhatsApp_Image_2025-05-18_at_16.29.47_452acb3a.jpg?ex=682ccdba&is=682b7c3a&hm=e54ca9c16a74cfd9b9ee65e2fdb746cccd410994d905a84fb6d37533ae3cf1cd&)

## API Endpoints

### 👤 Usuarios (`/users`)

| Método | Ruta | Descripción | Middlewares |
|--------|------|-------------|-------------|
| GET | `/` | Obtener todos los usuarios | - |
| GET | `/:id` | Obtener usuario por ID | - |
| POST | `/` | Crear un nuevo usuario | Validación |
| PUT | `/:id` | Actualizar un usuario | Validación |
| DELETE | `/:id` | Eliminar un usuario | - |

### 🏷️ Tags (`/tags`)

| Método | Ruta | Descripción | Middlewares |
|--------|------|-------------|-------------|
| GET | `/` | Obtener todos los tags | - |
| POST | `/` | Crear un nuevo tag | - |
| PUT | `/:id` | Editar un tag existente | - |
| DELETE | `/:id` | Eliminar un tag | - |

### 📝 Posts (`/posts`)

| Método | Ruta | Descripción | Middlewares |
|--------|------|-------------|-------------|
| GET | `/` | Obtener todos los posts | - |
| GET | `/:id` | Obtener un post por ID | - |
| POST | `/user/:userId` | Crear un nuevo post para un usuario | - |
| PUT | `/:id` | Actualizar un post | - |
| DELETE | `/:id` | Eliminar un post | - |
| POST | `/:id/tags` | Asignar tags a un post | - |

### 🖼️ Imágenes (`/images`)

| Método | Ruta | Descripción | Middlewares |
|--------|------|-------------|-------------|
| GET | `/` | Listar imágenes | - |
| POST | `/upload/post/:postId` | Subir imagen asociada a un post | Multer, Cloudinary |
| DELETE | `/:id` | Eliminar imagen por ID | - |

### 💬 Comentarios (`/comments`)

| Método | Ruta | Descripción | Middlewares |
|--------|------|-------------|-------------|
| GET | `/` | Obtener todos los comentarios | - |
| GET | `/:id` | Obtener comentario por ID | Validación |
| POST | `/user/:userId/post/:postId` | Crear un comentario | - |
| PUT | `/:id` | Actualizar un comentario | Validación |
| DELETE | `/:id` | Eliminar un comentario | Validación |

## Ejemplo de Respuesta

A continuación, se muestra un ejemplo de la respuesta JSON para un post con sus relaciones:

```json
[
    {
        "id": 1,
        "userId": 1,
        "content": "¿Como crear una api con spring?",
        "creationDate": "2025-05-18T22:06:03.455Z",
        "createdAt": "2025-05-18T22:06:03.455Z",
        "updatedAt": "2025-05-18T22:06:03.455Z",
        "user": {
            "id": 1,
            "nickName": "matias mendoza",
            "email": "mmendoza@gmail.com"
        },
        "comments": [
            {
                "id": 1,
                "message": "Necesitas instalar el JDK",
                "userId": 1
            }
        ],
        "tags": [
            {
                "id": 1,
                "tag": "Programación",
                "PostTag": {
                    "postId": 1,
                    "tagId": 1
                }
            }
        ],
        "images": [
            {
                "id": 1,
                "url": "https://res.cloudinary.com/dleufabjs/image/upload/v1747605964/social/zjua6tctyhworpfzggvd.png"
            }
        ]
    }
]
```

## Estructura del Proyecto

```
red-anti-social/
├── data/                # Datos de la aplicación
├── node_modules/        # Dependencias instaladas
├── src/                 # Código fuente
│   ├── config/          # Configuraciones (Cloudinary, etc)
│   ├── controllers/     # Controladores de la aplicación
│   ├── db/              # Configuración y modelos de base de datos
│   ├── middlewares/     # Middlewares personalizados
│   ├── routes/          # Definición de rutas
│   └── main.js          # Punto de entrada de la aplicación
├── .env                 # Variables de entorno
├── .gitignore           # Archivos ignorados por git
├── package-lock.json    # Versiones exactas de dependencias
├── package.json         # Dependencias y scripts
└── README.md            # Documentación
```