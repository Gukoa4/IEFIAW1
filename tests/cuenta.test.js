// Tests unitarios de funciones-cuenta.js con el test runner nativo de Node (node:test).
// Se ejecutan con: npm test

import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { validarCuenta, leerCuenta, guardarCuenta, borrarCuenta } from "../assets/js/funciones-cuenta.js";

describe("validarCuenta", () => {
  const valida = { nombre: "Julieta Fernández", email: "julieta@mail.com", telefono: "3511234567" };

  it("datos correctos: no hay errores", () => {
    assert.deepEqual(validarCuenta(valida), {});
  });

  it("el teléfono es opcional", () => {
    assert.deepEqual(validarCuenta({ ...valida, telefono: "" }), {});
  });

  it("rechaza un nombre muy corto o con solo espacios", () => {
    assert.ok(validarCuenta({ ...valida, nombre: "Ju" }).nombre);
    assert.ok(validarCuenta({ ...valida, nombre: "     " }).nombre);
  });

  it("rechaza un email sin dominio con punto", () => {
    assert.ok(validarCuenta({ ...valida, email: "a@b" }).email);
    assert.ok(validarCuenta({ ...valida, email: "" }).email);
  });

  it("rechaza un teléfono con letras o muy corto", () => {
    assert.ok(validarCuenta({ ...valida, telefono: "abc12345" }).telefono);
    assert.ok(validarCuenta({ ...valida, telefono: "1234" }).telefono);
  });
});

describe("persistencia de la cuenta", () => {
  function simularStorage(inicial = null) {
    let guardado = inicial;
    globalThis.localStorage = {
      getItem: () => guardado,
      setItem: (_clave, valor) => { guardado = valor; },
      removeItem: () => { guardado = null; },
    };
  }

  it("sin datos guardados devuelve null", () => {
    simularStorage();
    assert.equal(leerCuenta(), null);
  });

  it("guarda y vuelve a leer los datos", () => {
    simularStorage();
    guardarCuenta({ nombre: "Julieta", email: "j@mail.com", telefono: "" });
    assert.equal(leerCuenta().nombre, "Julieta");
  });

  it("borrar elimina los datos", () => {
    simularStorage();
    guardarCuenta({ nombre: "Julieta", email: "j@mail.com", telefono: "" });
    borrarCuenta();
    assert.equal(leerCuenta(), null);
  });

  it("un dato dañado devuelve null en lugar de romper", () => {
    simularStorage("{no es json");
    const original = console.error;
    console.error = () => {};
    try {
      assert.equal(leerCuenta(), null);
    } finally {
      console.error = original;
    }
  });
});
