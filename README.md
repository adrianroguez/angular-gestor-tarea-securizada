# Gestor de Tareas Angular

Este proyecto es una aplicacion web desarrollada en Angular para la gestion de tareas. Permite listar, crear y gestionar tareas interactuando con una API REST segura.

## Caracteristicas

- **Autenticacion**: Login seguro con JWT.
- **Gestion de Tareas**: Listado y creacion de tareas.
- **Proteccion de Rutas**: Guardias para proteger paginas privadas.
- **Interfaz**: Disenio limpio y responsive.

## Requisitos Previos

- Node.js (v18 o superior)
- Angular CLI
- Backend Java ejecutandose (puerto 8080)

## Instalacion

1.  Clonar el repositorio.
2.  Instalar dependencias:
    ```bash
    npm install
    ```

## Ejecucion

Para iniciar el servidor de desarrollo:

```bash
ng serve -o
```

La aplicacion estara disponible en `http://localhost:4200/`.

## Estructura del Proyecto

- `src/app/pages`: Componentes principales (Login, Tasks, NewTask).
- `src/app/services`: Servicios para comunicacion con API (AuthService, TasksApi).
- `src/app/models`: Interfaces de datos (Task, LoginRequest).
- `src/app/guards`: Proteccion de rutas (AuthGuard).
- `src/app/interceptors`: Interceptores HTTP (AuthInterceptor).

## Seguridad

El proyecto implementa seguridad mediante:
- **Interceptor** que aniade el token `Bearer` a las peticiones.
- **Guard** que redirige al login si no hay sesion activa.
- **Navbar** condicional que muestra/deshabilita opciones segun el estado de autenticacion.
