const botonMenu = document.querySelector("#boton-menu");
const menu = document.querySelector("#menu");

botonMenu.addEventListener("click", function() {
  menu.classList.toggle("menu-activo");
});

const enlacesMenu = document.querySelectorAll("#menu a");
for (let i = 0; i < enlacesMenu.length; i++) {
  enlacesMenu[i].addEventListener("click", function() {
    menu.classList.remove("menu-activo");
  });

const modal = document.querySelector("#modal");
const botonDonar= document.querySelector("#boton-donar");
const botonAbrirCalculadora = document.querySelector("#abrir-calculadora");
const botonCerrarModal = document.querySelector("#cerrar-modal");

function abrirModal() {
    modal.classList.add("modal-activo");
}
function cerrarModal() {
    modal.classList.remove("modal-activo");
}
botonDonar.addEventListener("click", function() {
    abrirModal();
});

botonAbrirCalculadora.addEventListener("click", function() {
    abrirModal();
});

botonCerrarModal.addEventListener("click", function() {
    cerrarModal();
});

modal.addEventListener("click", function(event) {
    if (event.target === modal) {
        cerrarModal();
    }
});

const inputMonto = document.querySelector("#monto");
const botonCalcular = document.querySelector("#calcular");
const resultado = document.querySelector("#resultado");

botonCalcular.addEventListener("click", function() {
    const monto = Number(inputMonto.value);
    if (isNaN(monto) || monto <= 0) {
        resultado.textContent = "Por favor, ingresa un monto válido.";
    } else {
        const cantidadAlimentos = Math.floor(monto / 1000);
        const cantidadVacunas = Math.floor(monto / 3000);
        resultado.textContent = `Con $${monto}, puedes donar ${cantidadAlimentos} alimentos y ${cantidadVacunas} vacunas.`;
    }
});

const formulario = document.querySelector("#formulario-contacto");
const mensajeFormulario = document.querySelector("#mensaje-formulario");

formulario.addEventListener("submite", function(event) {
    event.preventDefault();
    const nombre = document.querySelector("#nombre").value;
    const nombre = document.querySelector("#correo").value;
    const nombre = document.querySelector("#mensaje").value;

    if (nombre === "" || correo === "" || mensaje ==="" ) {
        mensajeFormulario.textContent = "Por favor, completá todos los campos.";
    } else {
        mensajeFormulario.textContent =
        "Gracias " + nombre + ". Tu mensaje fue enviado correctamente.";
        formulario.reset();
    }
});
