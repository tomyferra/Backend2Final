# 🛒 Coderhouse Backend II - Entrega Final

Este proyecto es una API profesional para la gestión de un e-commerce, desarrollada como parte de la entrega final de Coderhouse. Implementa patrones de diseño como **Repository**, **Services**, **DAOs** y **DTOs**, garantizando un código escalable, seguro y desacoplado.

## 🚀 Tecnologías
- **Node.js** & **Express**
- **MongoDB** & **Mongoose** (Persistencia)
- **Passport** & **JWT** (Autenticación y Autorización)
- **Nodemailer** & **Gmail** (Mailing)
- **Bcrypt** (Seguridad de contraseñas)

---

## ⚙️ Instalación y Configuración

1. **Clonar proyecto e instalar dependencias:**
   ```bash
   npm install
   ```

2. **Variables de Entorno:**
   Crea un archivo `.env` en la raíz basándote en el archivo `.env.example`. Asegúrate de completar los datos de MongoDB y las credenciales de Gmail (App Password).

3. **Iniciar Servidor:**
   ```bash
   npm run dev
   ```

---

## 📌 Documentación Detallada de Endpoints

A continuación se detallan todos los endpoints disponibles, incluyendo el método, la URL, los headers necesarios y el cuerpo de la petición.

### 👤 Usuarios y Sesión

#### **Registrar Usuario**
- **Método**: `POST`
- **URL**: `/api/users`
- **Body**:
```json
{
  "first_name": "Nombre",
  "last_name": "Apellido",
  "email": "correo@ejemplo.com",
  "password": "password123",
  "role": "user"
}
```

#### **Login**
- **Método**: `POST`
- **URL**: `/api/users/login`
- **Body**:
```json
{
  "email": "correo@ejemplo.com",
  "password": "password123"
}
```
*Retorna un `token` JWT que debe usarse en los endpoints protegidos.*

#### **Obtener Usuario Actual (Current)**
- **Método**: `GET`
- **URL**: `/api/session/current`
- **Headers**: `Authorization: Bearer <token>`
*Usa un DTO para retornar solo información no sensible.*

#### **Listar Todos los Usuarios**
- **Método**: `GET`
- **URL**: `/api/users`
- **Headers**: `Authorization: Bearer <token_admin>`

#### **Obtener Usuario por ID**
- **Método**: `GET`
- **URL**: `/api/users/:id`
- **Headers**: `Authorization: Bearer <token_admin>`

#### **Eliminar Usuario**
- **Método**: `DELETE`
- **URL**: `/api/users/:id`
- **Headers**: `Authorization: Bearer <token_admin>`

---

### 📧 Recuperación de Contraseña

#### **Solicitar Mail de Restablecimiento**
- **Método**: `POST`
- **URL**: `/api/email/gmail`
- **Body**:
```json
{
  "dest": "tu_correo@gmail.com",
  "name": "Tu Nombre"
}
```

#### **Restablecer Contraseña**
- **Método**: `POST`
- **URL**: `/api/users/reset-password?token=JWT_RECIBIDO`
- **Body**:
```json
{
  "password": "NuevaSeguraPassword123"
}
```

---

### 🛍️ Negocios y Productos

#### **Listar Todos los Negocios**
- **Método**: `GET`
- **URL**: `/api/businesses`

#### **Obtener Negocio por ID**
- **Método**: `GET`
- **URL**: `/api/businesses/:id`

#### **Crear Negocio (Admin)**
- **Método**: `POST`
- **URL**: `/api/businesses`
- **Headers**: `Authorization: Bearer <token_admin>`
- **Body**:
```json
{
  "name": "Nombre del Negocio",
  "products": [
    {
      "name": "Producto 1",
      "description": "Descripción",
      "price": 1000,
      "stock": 50
    }
  ]
}
```

#### **Actualizar Negocio/Stock (Admin)**
- **Método**: `PUT`
- **URL**: `/api/businesses/:id`
- **Headers**: `Authorization: Bearer <token_admin>`
- **Body**: Similar al de creación.

---

### 🛒 Carritos y Compras

#### **Ver Todos los Carritos**
- **Método**: `GET`
- **URL**: `/api/carts`

#### **Ver Carrito por ID**
- **Método**: `GET`
- **URL**: `/api/carts/:id`

#### **Actualizar Carrito (User)**
- **Método**: `PUT`
- **URL**: `/api/carts/:id` (id del carrito)
- **Headers**: `Authorization: Bearer <token_user>`
- **Body**:
```json
{
    "user": "id del usuario",
    "business": "id del negocio",
    "products": [
        {
            "productId": "id del producto 1",
            "quantity": 2
        },
        {
            "productId": "id del producto 2",
            "quantity": 1
        }
    ]
}
```

#### **Finalizar Compra (Purchase)**
- **Método**: `POST`
- **URL**: `/api/carts/:cid/purchase`
- **Headers**: `Authorization: Bearer <token_user>`
*Genera el Ticket de compra y descuenta stock.*

---

### 🎫 Órdenes (Tickets)

#### **Listar Todas las Órdenes**
- **Método**: `GET`
- **URL**: `/api/orders`

#### **Obtener Orden por ID**
- **Método**: `GET`
- **URL**: `/api/orders/:id`

#### **Eliminar Orden**
- **Método**: `DELETE`
- **URL**: `/api/orders/:id`

---

## 🛠️ Guía Paso a Paso para Pruebas

Para probar el sistema correctamente, se recomienda seguir este orden lógico utilizando herramientas como **Postman** o **Insomnia**.

### 1. Configuración de Datos (Rol: Admin)
Antes de que un usuario pueda comprar, un administrador debe crear la oferta:
1. **Crear Admin**: Regístrate en `POST /api/users` con `"role": "admin"`.
2. **Login Admin**: Haz login en `POST /api/users/login` y copia el `token` del JSON de respuesta.
3. **Configurar Negocio**: Usa el `token` en el header `Authorization: Bearer <token>` y crea un negocio en `POST /api/businesses`. 
   - **Importante**: Guarda el `id` del negocio y los `id` de los productos creados que aparecen en la respuesta.

### 2. Flujo de Compra (Rol: User)
1. **Registro**: Crea un usuario normal en `POST /api/users` (`"role": "user"`).
2. **Login**: Inicia sesión en `POST /api/users/login`.
   - **Dato Clave**: En la respuesta verás el campo `cart`. Ese es el `id` de tu carrito personal.
3. **Cargar Carrito**: Usa `PUT /api/carts/:id` (reemplaza `:id` por el id de tu carrito).
   - En el body, envía el `productId` del negocio creado por el admin.
4. **Finalizar Compra**: Ejecuta `POST /api/carts/:cid/purchase` (donde `:cid` es el id de tu carrito).
   - **Resultado**: El sistema verificará el stock. Si hay disponibilidad, generará un **Ticket** y restará el stock del negocio.

### 3. Flujo de Recuperación de Clave
1. **Solicitud**: Llama a `POST /api/email/gmail` con tu correo real (asegúrate de que el `.env` esté configurado).
2. **Revisar Correo**: Recibirás un mail estético. Al hacer clic en el botón (o copiar el enlace), verás un parámetro llamado `token` en la URL.
3. **Cambio de Contraseña**: Copia ese token y úsalo en `POST /api/users/reset-password?token=EL_TOKEN`.
   - **Seguridad**: Si el token tiene más de 1 hora, fallará. Si intentas poner la misma contraseña que ya tenías, el sistema mostrará un error.

### 4. Pruebas de Autorización (RBAC)
- Intenta crear un negocio (`POST /api/businesses`) usando el token de un usuario con rol `user`. 
- **Resultado esperado**: Recibirás un error `403 Forbidden` o similar, ya que esa acción es exclusiva de administradores.

---
*Este proyecto fue diseñado siguiendo la arquitectura por capas para separar responsabilidades de Controladores, Servicios y Repositorios.*
