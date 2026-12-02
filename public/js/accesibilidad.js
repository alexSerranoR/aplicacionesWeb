const formAccesibilidad = document.querySelector("#form-accesibilidad");
const selectTamano = document.querySelector("#tamano");
const casillaContraste = document.querySelector("#contraste");
const mensaje = document.querySelector("#mensaje");

const preferencias = leerPreferencias();

function pintarFormulario() {
    document.querySelector(`input[name='tema'][value='${preferencias.tema}']`).checked = true;
    selectTamano.value = preferencias.tamano;
    casillaContraste.checked = preferencias.contraste;
}

function guardarPreferencias() {
    localStorage.setItem("preferencias", JSON.stringify(preferencias));
    aplicarPreferencias(preferencias);
    mostrarMensaje(mensaje, "Preferencias guardadas.", "ok");
}

formAccesibilidad.addEventListener("change", (event) => {
    const campo = event.target;
    if (campo.name === "tema") {
        preferencias.tema = campo.value;
    } else if (campo.name === "tamano") {
        preferencias.tamano = campo.value;
    } else if (campo.name === "contraste") {
        preferencias.contraste = campo.checked;
    }
    guardarPreferencias();
});

formAccesibilidad.addEventListener("reset", (event) => {
    event.preventDefault();
    preferencias.tema = "claro";
    preferencias.tamano = "normal";
    preferencias.contraste = false;
    pintarFormulario();
    guardarPreferencias();
});

pintarFormulario();
