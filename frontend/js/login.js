
// FORMULARIOS DE BLACKSTEEL SELLER

const formularios = {
    login: document.getElementById("formLogin"),
    registro: document.getElementById("formRegistro"),
    recuperacion: document.getElementById("formRecuperacion")
};

// Cambiar entre los formularios
document.querySelectorAll(".link-formulario").forEach((boton) => {

    boton.addEventListener("click", () => {

        const formularioSeleccionado = boton.dataset.form;

        Object.values(formularios).forEach((formulario) => {
            formulario.hidden = true;
        });

        if (formularios[formularioSeleccionado]) {
            formularios[formularioSeleccionado].hidden = false;
        }

    });

});
