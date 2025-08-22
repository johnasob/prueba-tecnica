# Prueba Innclod

Este proyecto fue desarrollado como parte de la prueba práctica para aplicar al cargo de **Desarrollador Front-End Angular** en la empresa **Innclod**.

La aplicación incorpora un sistema de autenticación de usuario simulado mediante **LocalStorage**, e integra el consumo de dos APIs públicas para la gestión de proyectos y sus respectivas tareas. Además, implementa un sistema completo de **CRUD** utilizando **formularios reactivos**, permitiendo crear, editar y eliminar proyectos y tareas, aprovechando también el almacenamiento local para mantener los datos de forma persistente.


## Tecnologías
Este proyecto fue desarrollado completamente con Angular, utilizando LocalStorage tanto para el manejo del inicio de sesión como para la administración de datos generados localmente y los obtenidos desde dos APIs públicas. 

###  Entorno de desarrollo

- Angular CLI: 20.1.6

- Node.js: 24.6.0

- npm: 11.5.1

### Librerias usadas:

- @angular-devkit/architect    0.2001.6
- @angular-devkit/core         20.1.6
- @angular-devkit/schematics   20.1.6
- @angular/build               20.1.6
- @angular/cli                 20.1.6
- @angular/material            20.2.0
- @schematics/angular          20.1.6
- rxjs                         7.8.2
- typescript                   5.8.3
- zone.js                      0.15.1
## Funcionamiento
### Login  
El sistema de autenticación está simulado utilizando **LocalStorage**, donde se guarda el usuario autenticado. Para acceder a la aplicación, debes iniciar sesión con el nombre de usuario **Juan** y la contraseña **123**.

### Home  
Pantalla de bienvenida diseñada para ofrecer una mejor experiencia de entrada y conexión con el usuario.

### Projects  
Al iniciar sesión por primera vez, se realiza una solicitud a una **API pública** para obtener una lista de proyectos.  
Dado que la API original contenía datos de usuario, se adaptó la estructura para que el **nombre del usuario** se utilice como **título del proyecto** y la **frase de la compañía** como **descripción**.  
Una vez cargados, los datos se almacenan en **LocalStorage** para evitar futuras llamadas a la API y permitir modificaciones como si se tratara de una base de datos local.

### Tasks  
Funciona de forma similar a Projects, pero aquí se utiliza otra API.  
Se filtran las tareas por el **ID del proyecto** seleccionado para mostrar únicamente las relacionadas.  
Estas también se almacenan en **LocalStorage** para su gestión y edición local.

### CRUD  
El sistema permite **crear, leer, actualizar y eliminar** tanto proyectos como tareas.  
Toda la gestión se realiza localmente a través de **LocalStorage**, simulando una administración básica de base de datos.

### Manejo de errores  
La aplicación muestra alertas en caso de errores al conectarse con las APIs.  
También se redirige automáticamente a una **página de error** si el usuario intenta acceder a una ruta no válida.
## Estructura detallada del proyecto
La estructura sigue una organización modular y escalable:

- **/pages/**: Contiene las vistas principales (login, home, proyectos y tareas).

- **/modals/**: Componentes modales reutilizables (crear, editar, eliminar).

- **/services/**: Lógica de negocio y conexión con APIs.

- **/interfaces/**: Definición de modelos y tipado de datos.

- **/layout/**: Estructura base de la interfaz.

- **/environments/**: Define las rutas de las APIs en este caso.



```text
src/
│   index.html
│   main.ts
│   styles.css
│
└───app/
    │   app.config.ts
    │   app.css
    │   app.html
    │   app.routes.ts
    │   app.ts
    │
    ├── interfaces/
    │   ├── project.interface.ts
    │   └── task.interface.ts
    │
    ├── layout/
    │   ├── layout.css
    │   ├── layout.html
    │   └── layout.ts
    │
    ├── modals/
    │   ├── create/
    │   ├── delete-project/
    │   ├── delete-task/
    │   └── edit/
    │
    ├── pages/
    │   ├── home/
    │   ├── login/
    │   ├── projects/
    │   └── tasks/
    │
    └── services/
        ├── api.service.ts
        ├── authenticator.service.ts
        └── master.ts

environments/
└── environment.ts
