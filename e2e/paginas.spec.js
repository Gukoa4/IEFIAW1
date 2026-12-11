// E2E: páginas informativas del footer y "Mi cuenta".

import { test, expect } from "@playwright/test";
import { capturar } from "./ayudantes.js";

test.describe("Páginas del footer", () => {
  const paginas = [
    { enlace: "Términos y condiciones", url: /terminos\.html$/, titulo: "Términos y condiciones" },
    { enlace: "Política de privacidad", url: /privacidad\.html$/, titulo: "Política de privacidad" },
    { enlace: "Cambios y devoluciones", url: /cambios-devoluciones\.html$/, titulo: "Cambios y devoluciones" },
    { enlace: "Mi cuenta", url: /mi-cuenta\.html$/, titulo: "Mi cuenta" },
  ];

  for (const { enlace, url, titulo } of paginas) {
    test(`el footer lleva a "${enlace}"`, async ({ page }) => {
      await page.goto("index.html");
      await page.locator(".footer").getByRole("link", { name: enlace }).click();
      await expect(page).toHaveURL(url);
      await expect(page.locator("h1")).toHaveText(titulo);
    });
  }
});

test.describe("Mi cuenta", () => {
  test("valida los datos antes de guardar", async ({ page }, testInfo) => {
    await page.goto("mi-cuenta.html");
    await page.locator("#form-cuenta [type=submit]").click();

    await expect(page.locator("#cuenta-estado")).toContainText("Revisá los campos");
    await expect(page.locator(".campo--error")).toHaveCount(2);
    await capturar(page, testInfo, "13-mi-cuenta-validacion");
  });

  test("guarda los datos, los recuerda al recargar y se pueden borrar", async ({ page }, testInfo) => {
    await page.goto("mi-cuenta.html");
    await page.fill("#cuenta-nombre", "Julieta Fernández");
    await page.fill("#cuenta-email", "julieta@mail.com");
    await page.locator("#form-cuenta [type=submit]").click();
    await expect(page.locator("#cuenta-estado")).toHaveText("Datos guardados.");
    await capturar(page, testInfo, "14-mi-cuenta-guardada");

    await page.reload();
    await expect(page.locator("#cuenta-nombre")).toHaveValue("Julieta Fernández");

    await page.locator("#cuenta-borrar").click();
    await expect(page.locator("#cuenta-nombre")).toHaveValue("");
    await page.reload();
    await expect(page.locator("#cuenta-nombre")).toHaveValue("");
  });
});
