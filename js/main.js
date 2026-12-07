document.addEventListener('DOMContentLoaded', () => {
  // Nota: nav (hamburguesa), acordeón y tabs los maneja Bootstrap con data-bs-* (sin JS propio).

  // Envía un formulario a Netlify Forms sin recargar la página.
  // Netlify detecta los <form data-netlify="true"> al publicar el sitio y recibe los envíos
  // como POST a "/" en formato urlencoded; el campo oculto "form-name" le dice a qué formulario van.
  // Devuelve true si Netlify respondió bien.
  const enviarANetlify = async (form) => {
    const datos = new URLSearchParams(new FormData(form)).toString();
    try {
      const respuesta = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: datos,
      });
      return respuesta.ok;
    } catch (error) {
      return false; // sin conexión, o abierto como archivo local (file://)
    }
  };

  // Valida con HTML5, envía y muestra el aviso que corresponda (éxito o error).
  const prepararFormulario = (form, claseAviso) => {
    const avisoOk = form.querySelector(`.${claseAviso}:not(.${claseAviso}--error)`);
    const avisoError = form.querySelector(`.${claseAviso}--error`);
    const boton = form.querySelector('button[type="submit"]');

    form.addEventListener('submit', async (evento) => {
      evento.preventDefault(); // evitamos la recarga; el envío lo hace fetch()
      avisoOk.classList.remove('visible');
      avisoError.classList.remove('visible');

      if (!form.checkValidity()) {
        form.reportValidity(); // muestra el globito del navegador en el primer campo con error
        return;
      }

      const textoBoton = boton.textContent;
      boton.disabled = true;
      boton.textContent = 'Enviando…';

      const salioBien = await enviarANetlify(form);

      boton.disabled = false;
      boton.textContent = textoBoton;
      if (salioBien) {
        avisoOk.classList.add('visible');
        form.reset();
      } else {
        avisoError.classList.add('visible');
      }
    });
  };

  // Formulario de contacto (Contacto) y suscripción del footer (las 3 páginas)
  document.querySelectorAll('.formulario').forEach((form) => prepararFormulario(form, 'formulario__aviso'));
  document.querySelectorAll('.pie__suscribir-form').forEach((form) => prepararFormulario(form, 'pie__ok'));
});
