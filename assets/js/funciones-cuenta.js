// Funciones de "Mi cuenta": validación y persistencia de los datos del cliente.
// No tocan el DOM (eso lo hace cuenta.js), así se pueden probar con node:test.

const CLAVE_CUENTA = "cuenta";

// Devuelve un objeto con un mensaje de error por campo inválido.
// Si no hay errores, devuelve un objeto vacío.
export function validarCuenta({ nombre = "", email = "", telefono = "" }) {
  const errores = {};

  if (nombre.trim().length < 3) {
    errores.nombre = "Ingresá tu nombre";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errores.email = "Ingresá un email válido";
  }
  // El teléfono es opcional; si se completa, solo números (8 a 12 dígitos)
  if (telefono.trim() !== "" && !/^[0-9]{8,12}$/.test(telefono.trim())) {
    errores.telefono = "Solo números, con código de área (8 a 12 dígitos)";
  }

  return errores;
}

export function leerCuenta() {
  try {
    const guardado = localStorage.getItem(CLAVE_CUENTA);
    if (guardado == null) return null;
    const cuenta = JSON.parse(guardado);
    return cuenta && typeof cuenta === "object" ? cuenta : null;
  } catch (error) {
    console.error("No se pudo leer la cuenta guardada:", error);
    return null;
  }
}

export function guardarCuenta(cuenta) {
  localStorage.setItem(CLAVE_CUENTA, JSON.stringify(cuenta));
}

export function borrarCuenta() {
  localStorage.removeItem(CLAVE_CUENTA);
}
