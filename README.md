# Trabajo Final: Lista de Tareas (To-Do List) Fullstack

[cite_start]Este proyecto es una aplicación web que permite a los usuarios gestionar una lista de tareas (CRUD: Crear, Leer, Actualizar, Eliminar)[cite: 4, 5].

## Tecnologías Utilizadas

- [cite_start]**Frontend:** HTML, CSS y JavaScript (Vanilla JS)[cite: 22].
- [cite_start]**Backend:** Node.js con Express.js (API RESTful)[cite: 23, 14].
- [cite_start]**Base de Datos:** MySQL[cite: 24].

## Características Implementadas (CRUD)

[cite_start]La aplicación cumple con todas las características obligatorias de la consigna[cite: 7]:

- [cite_start]**Crear (POST):** Formulario para agregar nuevas tareas[cite: 11].
- [cite_start]**Leer (GET):** Muestra la lista de tareas pendientes y completadas[cite: 10].
- [cite_start]**Actualizar (PUT):** Opción para marcar una tarea como completada (o pendiente)[cite: 12].
- [cite_start]**Eliminar (DELETE):** Opción para eliminar una tarea[cite: 12].

---

## ⚙️ Configuración e Inicialización

### Paso 1: Configuración de la Base de Datos

1.  Abrir MySQL Workbench o la herramienta de administración de MySQL.
2.  Crear la base de datos y la tabla `tareas` (si no existen):

    ```sql
    CREATE DATABASE todolist_db;
    USE todolist_db;

    CREATE TABLE tareas (
        id INT AUTO_INCREMENT PRIMARY KEY,
        nombre VARCHAR(255) NOT NULL,
        descripcion TEXT,
        estado BOOLEAN DEFAULT 0
    );
    ```

### Paso 2: Instalación de Dependencias

1.  Navegar a la carpeta raíz del proyecto (`todo-list-final`) en la terminal.
2.  Ejecutar el siguiente comando para instalar todas las librerías necesarias:

    ```bash
    npm install
    # Esto instalará express, mysql2 y cors, que están listados en package.json.
    ```

### Paso 3: Iniciar el Backend (API REST)

1.  **IMPORTANTE:** Abrir el archivo `server.js` y asegurarse de que la contraseña de MySQL esté correctamente configurada.
2.  Iniciar el servidor de Node.js:

    ```bash
    node server.js
    ```

    El servidor se iniciará en `http://localhost:3000`.

### Paso 4: Iniciar el Frontend

1.  Asegurarse de que el Backend (`node server.js`) esté corriendo.
2.  Abrir el archivo **`index.html`** directamente en cualquier navegador web.

---
