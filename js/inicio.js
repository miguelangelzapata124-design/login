const bienvenida = document.querySelector("#bienvenida");
const cerrarSesion = document.querySelector("#cerrarSesion");

// Obtener usuario activo
const usuario = JSON.parse(
    localStorage.getItem("usuarioActivo")
);

// Verificar sesión
if (!usuario) {
    window.location.href = "index.html";

} else {
    bienvenida.textContent = usuario.nombre;

}

// Cerrar sesión
cerrarSesion.addEventListener("click", function () {
    localStorage.removeItem("usuarioActivo");
    window.location.href = "index.html";

});


// ===== FORMULARIO DE ESTUDIANTES (FormData) =====

const formEstudiante = document.querySelector("#formEstudiante");
const mensaje = document.querySelector("#mensajeFormulario");
const listaRegistros = document.querySelector("#listaRegistros");
const totalRegistros = document.querySelector("#totalRegistros");

// Nombres legibles para mostrar cada dato
const etiquetas = {
    nombres: "Nombres",
    apellidos: "Apellidos",
    tipoDocumento: "Tipo de documento",
    documento: "Documento",
    fechaNacimiento: "Fecha de nacimiento",
    genero: "Género",
    correo: "Correo",
    telefono: "Teléfono",
    direccion: "Dirección",
    ciudad: "Ciudad",
    programa: "Programa",
    ficha: "Ficha",
    jornada: "Jornada",
    acudiente: "Acudiente",
    telefonoAcudiente: "Teléfono acudiente"
};

// Mostrar los registros guardados en localStorage
function mostrarRegistros() {

    const registros = JSON.parse(localStorage.getItem("registrosEstudiantes")) || [];

    listaRegistros.innerHTML = "";
    totalRegistros.textContent = registros.length;

    if (registros.length === 0) {
        const vacio = document.createElement("p");
        vacio.textContent = "Aún no hay registros.";
        listaRegistros.appendChild(vacio);
        return;
    }

    registros.forEach(function (registro, indice) {

        const tarjeta = document.createElement("div");
        tarjeta.className = "tarjeta";

        const titulo = document.createElement("h4");
        titulo.textContent = (indice + 1) + ". " + registro.nombres + " " + registro.apellidos;
        tarjeta.appendChild(titulo);

        const lista = document.createElement("dl");

        for (const campo in etiquetas) {
            const dato = document.createElement("div");

            const dt = document.createElement("dt");
            dt.textContent = etiquetas[campo];

            const dd = document.createElement("dd");
            dd.textContent = registro[campo];

            dato.appendChild(dt);
            dato.appendChild(dd);
            lista.appendChild(dato);
        }

        tarjeta.appendChild(lista);
        listaRegistros.appendChild(tarjeta);
    });
}

// Quitar la marca de error cuando el usuario escribe
formEstudiante.querySelectorAll("input, select").forEach(function (campo) {
    campo.addEventListener("input", function () {
        campo.classList.remove("campo-error");
    });
});

formEstudiante.addEventListener("submit", function (e) {

    e.preventDefault();

    // FormData lee todos los campos del formulario según su atributo name
    const datos = new FormData(formEstudiante);

    // Validar que no haya campos vacíos
    const vacios = [];

    formEstudiante.querySelectorAll("input, select").forEach(function (campo) {
        campo.classList.remove("campo-error");
    });

    for (const [campo, valor] of datos.entries()) {
        if (valor.trim() === "") {
            vacios.push(campo);
            formEstudiante.querySelector("[name='" + campo + "']").classList.add("campo-error");
        }
    }

    if (vacios.length > 0) {
        mensaje.className = "mensaje error";
        mensaje.textContent = "Faltan " + vacios.length + " campo(s) por completar.";
        return;
    }

    // Convertir FormData en un objeto y guardarlo en el arreglo
    const registro = Object.fromEntries(datos.entries());

    const registros = JSON.parse(localStorage.getItem("registrosEstudiantes")) || [];
    registros.push(registro);
    localStorage.setItem("registrosEstudiantes", JSON.stringify(registros));

    mensaje.className = "mensaje ok";
    mensaje.textContent = "Registro guardado correctamente.";

    formEstudiante.reset();
    mostrarRegistros();

});

mostrarRegistros();
