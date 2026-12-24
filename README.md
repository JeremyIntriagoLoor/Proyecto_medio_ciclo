# Proyecto_medio_ciclo

Sistema de Bróker: aplicación web para registrar y administrar los clientes de una aseguradora.

## Avances de medio ciclo

- Se crearon las páginas `index.html`, `formulario.html` y `clientes.html`.
- Se verificó que cumplan con los requisitos del puntaje de Accesibilidad en Lighthouse.
- Se ajustaron los colores de `style.css`: aunque pasaba la validación de CSS Validation Service, se modificó para que el sitio sea más accesible según las pautas de Lighthouse.

## Mejoras realizadas

- **API REST** en `server.js` con Node.js y Express, con respuestas en formato JSON.
- **CRUD de clientes:** registrar, listar, consultar por ID, editar y eliminar.
- **Conexión de la interfaz con la API** mediante `fetch`.
- **Validaciones** en el formulario y en el servidor, con mensajes de error por campo.
- **Manejo de errores:** datos inválidos o JSON mal formado (400) y cliente no encontrado (404).
- **Ubicación de la sede:** mapa con Leaflet y OpenStreetMap, botón para copiar el enlace e indicador de conexión.

## Rutas de la API

| Método | Ruta | Función |
|---|---|---|
| GET | `/api/clientes` | Listar los clientes |
| GET | `/api/clientes/:id` | Consultar un cliente |
| POST | `/api/clientes` | Registrar un cliente |
| PUT | `/api/clientes/:id` | Actualizar un cliente |
| DELETE | `/api/clientes/:id` | Eliminar un cliente |

## Cómo ejecutar el proyecto

1. Instalar las dependencias: `npm install`
2. Iniciar el servidor: `npm start`
3. Abrir en el navegador: `http://localhost:3000`

> Los datos se guardan en memoria, por lo que se borran al reiniciar el servidor.

## Pruebas

Se realizaron 21 casos de prueba (10 de la API con Thunder Client y 11 de la interfaz en Chrome). Todos fueron aprobados.