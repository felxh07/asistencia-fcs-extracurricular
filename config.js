/**
 * Configuración central de conexión con Google Apps Script (Backend).
 *
 * INSTRUCCIONES:
 * Reemplaza el texto dentro de las comillas de API_URL por tu URL de implementación
 * de Google Apps Script (la que termina en /exec).
 * Ejemplo:
 *   API_URL: 'https://script.google.com/macros/s/AKfycbx.../exec'
 */
window.APP_CONFIG = {
  API_URL: 'https://script.google.com/macros/s/AKfycbzZ_JqcLZPFLfCguXO3Jkdu9LlJ0J7JvnEJUVW3ILNCFv7eyVu97Yg9j_uk-B1KI9t9/exec'
};

/**
 * Cliente universal para comunicarse con Google Apps Script desde GitHub Pages
 * usando POST con text/plain (sin preflight CORS).
 */
window.callApi = async function (action, params) {
  const apiUrl = String((window.APP_CONFIG && window.APP_CONFIG.API_URL) || '').trim();

  if (!apiUrl || apiUrl.indexOf('PEGA_AQUI') !== -1 || !/^https:\/\/script\.google\.com\//i.test(apiUrl)) {
    throw new Error('Falta configurar tu URL /exec de Google Apps Script en el archivo config.js.');
  }

  const response = await fetch(apiUrl, {
    method: 'POST',
    redirect: 'follow',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({
      action: action,
      params: params || {}
    })
  });

  if (!response.ok) {
    throw new Error('Error HTTP ' + response.status + ' al conectar con Google Apps Script.');
  }

  const rawText = await response.text();
  try {
    return JSON.parse(rawText);
  } catch (e) {
    throw new Error(
      'Google Apps Script devolvió una respuesta no válida (no JSON). ' +
      'Verifica que publicaste la nueva versión de Código.gs con acceso "Cualquier persona".'
    );
  }
};
