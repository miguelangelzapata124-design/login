# Mini proyecto: Registro e inicio de sesión

Aplicación web sencilla para crear una cuenta, iniciar sesión y mostrar una página de bienvenida.
Está construida con HTML, CSS y JavaScript, sin dependencias externas.

## Funcionalidades

### Implementadas
- **Validación en tiempo real:** valida nombre, correo y contraseña mientras se escriben.
- **querySelector:** selecciona los formularios, campos y mensajes de error del HTML.
- **Expresiones regulares:** comprueba el formato del correo y los requisitos de la contraseña.
- **localStorage:** guarda la lista de usuarios y la sesión activa en el navegador.
- **Arreglos:** almacena usuarios y busca coincidencias durante el inicio de sesión.
- **window.location:** redirige entre las páginas de registro, inicio de sesión e inicio.
- **Control de sesión:** muestra el nombre del usuario y permite cerrar sesión.
- **FormData:** formulario de 15 campos en `inicio.html` que valida campos vacíos, guarda los datos en localStorage y muestra los registros.

## Estructura de carpetas

```
proyecto-login/
├── index.html        # Página de inicio de sesión
├── inicio.html       # Página de bienvenida y formulario de estudiantes
├── registro.html     # Formulario para crear una cuenta
├── README.md
├── css/
│   └── estilos.css   # Estilos compartidos
└── js/
    ├── inicio.js     # Sesión activa, cierre de sesión y formulario FormData
    ├── login.js      # Validación de credenciales e inicio de sesión
    └── registro.js   # Validaciones y registro de usuarios
```
