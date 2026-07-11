# FoodShare

FoodShare es una plataforma web orientada a reducir el desperdicio de alimentos mediante la conexión entre donantes y organizaciones sociales, permitiendo gestionar el proceso de donación de manera sencilla y organizada.

## Tecnologías Utilizadas

### Frontend

* React
* React Router DOM
* Axios
* Bootstrap

### Backend

* Java 21
* Spring Boot
* Spring Data JPA
* Maven

### Base de Datos

* MySQL

## Requisitos

* Node.js
* Java JDK 21 o superior
* Maven
* MySQL Server

## Configuración de la Base de Datos

Crear una base de datos llamada:

```sql
CREATE DATABASE foodshare_db;
```

Configurar las credenciales en:

```properties
src/main/resources/application.properties
```

Ejemplo:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/foodshare_db
spring.datasource.username=root
spring.datasource.password=tu_password
```

## Ejecutar el Backend

Ingresar a la carpeta del backend:

```bash
cd backend
```

Ejecutar el proyecto:

```bash
mvn spring-boot:run
```

El servidor iniciará en:

```bash
http://localhost:8080
```

## Ejecutar el Frontend

Ingresar a la carpeta del frontend:

```bash
cd frontend
```

Instalar dependencias:

```bash
npm install
```

Iniciar la aplicación:

```bash
npm run dev
```

La aplicación estará disponible en:

```bash
http://localhost:5173
```

## Funcionalidades Principales

* Registro e inicio de sesión.
* Gestión de roles (Donante y Organización).
* Publicación de donaciones.
* Solicitud de donaciones.
* Aceptación y rechazo de solicitudes.
* Confirmación de entrega y recepción.
* Gestión de estados de las donaciones.
* Historial de solicitudes realizadas y recibidas.

## Estructura General

```text
foodshare/
├── backend/
├── frontend/
└── README.md
```
