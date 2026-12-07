# Registro Dinámico de Usuarios en HTML y JavaScript - Clase-06-10-2026

Práctica de desarrollo web en el lado del cliente con HTML5 y JavaScript vanilla que permite capturar usuarios (nombre y correo) desde un formulario, asignarles un ID incremental en memoria y renderizarlos en una tabla HTML, dejando preparada la estructura para importar/exportar JSON y eliminar registros.

## Tecnologías
- HTML5
- JavaScript (DOM, eventos de formulario, manipulación de arreglos)

## Estructura del proyecto
```text
├── index_2.html: Define la interfaz con un formulario de captura (nombre y correo), controles para importar un archivo .json y descargar JSON, y una tabla con cuerpo #tablaUsuarios (ID, Nombre, Correo, Acciones) que importa app.js.
├── app.js: Mantiene el arreglo usuarios en memoria, calcula IDs incrementales con generarID(), actualiza el contenido de #tablaUsuarios mediante mostrarUsuarios() y escucha el envío del formulario para agregar registros y limpiar los campos.
└── README.md
```

## Ejecución
- Clona o descarga index.html y app.js en el mismo directorio.
- Abre el index.html directamente en el navegador mediante tu servidor local.
- Completa los campos de nombre y correo y envía el formulario para ver los registros agregados en la tabla.

## Autor
Angel Kenneth Sánchez Sandoval
