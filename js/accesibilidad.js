// ==========================================================
// accesibilidad.js - PREFERENCIAS (paginas/accesibilidad.html)
// ----------------------------------------------------------
// Cada vez que el usuario cambia una opción, añadimos o
// quitamos clases CSS al <body> con classList. El aspecto de
// la página cambia al momento.
// ==========================================================


// ---------- 1. ELEMENTOS DEL DOM ----------
const formAccesibilidad = document.querySelector("#form-accesibilidad");
const selectTamano = document.querySelector("#tamano");
const casillaContraste = document.querySelector("input[name='contraste']");
const mensaje = document.querySelector("#mensaje-accesibilidad");

// Objeto con las preferencias actuales
const preferencias = {
    tema: "claro",
    tamano: "normal",
    contraste: false
};


// ---------- 2. APLICAR LAS PREFERENCIAS ----------
function aplicarPreferencias() {
    const cuerpo = document.body;

    // Primero quitamos todas las clases y luego ponemos las elegidas
    cuerpo.classList.remove("tema-oscuro", "fuente-grande", "fuente-muy-grande", "alto-contraste");

    if (preferencias.tema === "oscuro") {
        cuerpo.classList.add("tema-oscuro");
    }
    if (preferencias.tamano === "grande") {
        cuerpo.classList.add("fuente-grande");
    } else if (preferencias.tamano === "muy-grande") {
        cuerpo.classList.add("fuente-muy-grande");
    }
    if (preferencias.contraste) {
        cuerpo.classList.add("alto-contraste");
    }
}


// ---------- 3. EVENTOS ----------

// Un solo "change" en el formulario: event.target nos dice qué campo ha cambiado
formAccesibilidad.addEventListener("change", (event) => {
    const campo = event.target;

    if (campo.name === "tema") {
        preferencias.tema = campo.value;
    } else if (campo.name === "tamano") {
        preferencias.tamano = campo.value;
    } else if (campo.name === "contraste") {
        preferencias.contraste = campo.checked;
    }

    aplicarPreferencias();
});

formAccesibilidad.addEventListener("submit", (event) => {
    event.preventDefault();
    mostrarMensaje(mensaje, "Preferencias aplicadas. Cuando tengamos servidor se guardarán en tu cuenta.", "ok");
    console.log("Preferencias:", preferencias);
});

// El botón "Restablecer" (type="reset") vuelve el formulario a sus valores iniciales
formAccesibilidad.addEventListener("reset", () => {
    preferencias.tema = "claro";
    preferencias.tamano = "normal";
    preferencias.contraste = false;
    aplicarPreferencias();
    ocultarMensaje(mensaje);
});
