// Mi cuenta — el cliente guarda sus datos en el navegador (localStorage).
// No hay servidor: los datos no salen de este dispositivo.

import { actualizarContadorHeader } from "./agregar.js";
import { validarCuenta, leerCuenta, guardarCuenta, borrarCuenta } from "./funciones-cuenta.js";

const form = document.getElementById("form-cuenta");
const mensajeEstado = document.getElementById("cuenta-estado");
const botonBorrar = document.getElementById("cuenta-borrar");
const resumen = document.getElementById("cuenta-resumen");

function marcarCampo(input, mensajeError) {
  const campo = input.closest(".campo");
  const ayuda = campo.querySelector(".campo__ayuda");

  if (mensajeError) {
    campo.classList.add("campo--error");
    ayuda.textContent = mensajeError;
    return;
  }

  campo.classList.remove("campo--error");
  ayuda.textContent = ayuda.dataset.textoOriginal || "";
}

function mostrarEstado(texto, esError = false) {
  mensajeEstado.textContent = texto;
  mensajeEstado.classList.toggle("is-error", esError);
}

function leerFormulario() {
  const f = form.elements;
  return { nombre: f.nombre.value, email: f.email.value, telefono: f.telefono.value };
}

function mostrarResumen(cuenta) {
  if (!cuenta) {
    resumen.textContent = "Todavía no guardaste tus datos.";
    botonBorrar.hidden = true;
    return;
  }
  resumen.textContent = `Hola, ${cuenta.nombre}. Tus datos están guardados en este dispositivo.`;
  botonBorrar.hidden = false;
}

function guardar(evento) {
  evento.preventDefault();
  mostrarEstado("");

  const datos = leerFormulario();
  const errores = validarCuenta(datos);

  for (const nombre of ["nombre", "email", "telefono"]) {
    marcarCampo(form.elements[nombre], errores[nombre] || "");
  }

  if (Object.keys(errores).length > 0) {
    mostrarEstado("Revisá los campos marcados.", true);
    return;
  }

  try {
    const cuenta = {
      nombre: datos.nombre.trim(),
      email: datos.email.trim(),
      telefono: datos.telefono.trim(),
    };
    guardarCuenta(cuenta);
    mostrarResumen(cuenta);
    mostrarEstado("Datos guardados.");
  } catch (error) {
    console.error(error);
    mostrarEstado("No se pudieron guardar los datos en este navegador.", true);
  }
}

function borrar() {
  try {
    borrarCuenta();
  } catch (error) {
    console.error(error);
  }
  form.reset();
  mostrarResumen(null);
  mostrarEstado("Datos eliminados de este dispositivo.");
}

function iniciar() {
  actualizarContadorHeader();

  const cuenta = leerCuenta();
  if (cuenta) {
    form.elements.nombre.value = cuenta.nombre || "";
    form.elements.email.value = cuenta.email || "";
    form.elements.telefono.value = cuenta.telefono || "";
  }
  mostrarResumen(cuenta);

  form.addEventListener("submit", guardar);
  botonBorrar.addEventListener("click", borrar);

  // Limpiar el error de un campo apenas el usuario lo corrige
  form.addEventListener("input", (evento) => {
    const campo = evento.target.closest(".campo");
    if (campo && campo.classList.contains("campo--error")) marcarCampo(evento.target, "");
  });
}

iniciar();
