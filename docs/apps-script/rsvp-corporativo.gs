/**
 * Confirmaciones de invitaciones corporativas → Google Sheets.
 * Columnas: Fecha y hora · Nombre · Área · ¿Asiste?
 * Instalación igual que rsvp-a-google-sheets.gs (Extensiones › Apps Script
 * desde la hoja, implementar como Aplicación web para "Cualquier usuario").
 */

const TOKEN = "PEGA_AQUI_LA_CLAVE";
const ENCABEZADOS = ["Fecha y hora", "Nombre", "Área", "¿Asiste?"];

function doPost(e) {
  let datos;
  try {
    datos = JSON.parse(e.postData.contents);
  } catch (err) {
    return respuesta({ ok: false, error: "json" });
  }
  if (datos.token !== TOKEN) return respuesta({ ok: false, error: "token" });

  const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  const candado = LockService.getScriptLock();
  candado.waitLock(10000);
  try {
    if (hoja.getLastRow() === 0) {
      hoja.appendRow(ENCABEZADOS);
      hoja.getRange(1, 1, 1, ENCABEZADOS.length).setFontWeight("bold");
      hoja.setFrozenRows(1);
    }
    hoja.appendRow([new Date(), limpiar(datos.nombre, 120), limpiar(datos.area, 60), limpiar(datos.asiste, 10) || "Sí"]);
  } finally {
    candado.releaseLock();
  }
  return respuesta({ ok: true });
}

function limpiar(valor, max) {
  const texto = String(valor || "").replace(/[\u0000-\u001f]/g, " ").trim().slice(0, max || 140);
  return /^[=+\-@]/.test(texto) ? "'" + texto : texto;
}

function respuesta(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
