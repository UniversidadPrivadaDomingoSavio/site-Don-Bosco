/* La estructura está en nuestro-colegio.html.
   Los cursos y aprendizajes están en NIVELES_COLEGIO de contenido.js. */

(() => {
  "use strict";

  if (typeof NIVELES_COLEGIO === "undefined") return;

  const plantillaBoton = document.getElementById("plantilla-curso-boton");
  const plantillaPanel = document.getElementById("plantilla-curso-panel");
  const plantillaArea = document.getElementById("plantilla-curso-area");

  if (!plantillaBoton || !plantillaPanel || !plantillaArea) return;

  const pantallaPequena = window.matchMedia("(max-width: 760px)");
  const movimientoReducido = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  );

  function copiar(plantilla) {
    return plantilla.content.firstElementChild.cloneNode(true);
  }

  NIVELES_COLEGIO.forEach((nivel) => {
    const seccion = document.getElementById(nivel.id);

    if (!seccion) return;

    const mosaico = seccion.querySelector(".nivel-mosaico");
    const lista = seccion.querySelector(".nivel-cursos");
    const detalles = seccion.querySelector(".nivel-detalles");
    const avisoVacio = seccion.querySelector(".nivel-vacio");

    const cursos = Array.isArray(nivel.cursos) ? nivel.cursos : [];

    if (!mosaico || !lista || !detalles) return;

    lista.replaceChildren();
    detalles.replaceChildren();

    mosaico.hidden = cursos.length === 0;

    if (avisoVacio) {
      avisoVacio.hidden = cursos.length > 0;
    }

    if (!cursos.length) return;

    const botones = [];
    const paneles = [];

    let seleccionado = 0;

    // En móvil desplaza solamente la fila de cursos.
    function mostrarBoton(boton) {
      if (!pantallaPequena.matches) return;

      const marco = lista.getBoundingClientRect();
      const caja = boton.getBoundingClientRect();

      const desplazamiento =
        caja.left < marco.left
          ? caja.left - marco.left
          : caja.right > marco.right
            ? caja.right - marco.right
            : 0;

      if (desplazamiento) {
        lista.scrollTo({
          left: lista.scrollLeft + desplazamiento,
          behavior: movimientoReducido.matches ? "instant" : "smooth",
        });
      }
    }

    function seleccionar(indice, enfocar = false) {
      seleccionado = indice;

      botones.forEach((boton, i) => {
        const activo = i === indice;

        boton.setAttribute("aria-selected", String(activo));
        boton.tabIndex = activo ? 0 : -1;
        paneles[i].hidden = !activo;
      });

      if (enfocar) {
        botones[indice].focus({ preventScroll: true });
      }

      mostrarBoton(botones[indice]);
    }

    cursos.forEach((curso, indice) => {
      const id = `${nivel.id}-${curso.id}`;

      // Botón del curso.
      const boton = copiar(plantillaBoton);

      boton.id = `${id}-tab`;
      boton.setAttribute("aria-controls", `${id}-panel`);
      boton.querySelector(".curso-nombre").textContent = curso.nombre;

      // Ícono infantil o número romano.
      const icono = boton.querySelector(".curso-icono");
      const plantillaIcono = document.getElementById(`icono-${curso.icono}`);

      if (plantillaIcono instanceof HTMLTemplateElement) {
        icono.append(plantillaIcono.content.cloneNode(true));
      } else {
        icono.textContent = curso.numero || "";
      }

      // Panel del curso.
      const panel = copiar(plantillaPanel);

      panel.id = `${id}-panel`;
      panel.setAttribute("aria-labelledby", boton.id);
      panel.querySelector(".curso-titulo").textContent = curso.nombre;

      const areas = panel.querySelector(".curso-areas");
      const datosAreas = Array.isArray(curso.areas) ? curso.areas : [];

      datosAreas.forEach((area) => {
        const item = copiar(plantillaArea);

        item.querySelector(".curso-area-titulo").textContent = area.titulo;

        const aprendizajes = item.querySelector(".curso-aprendizajes");
        const datosAprendizajes = Array.isArray(area.aprendizajes)
          ? area.aprendizajes
          : [];

        datosAprendizajes.forEach((texto) => {
          const punto = document.createElement("li");
          punto.textContent = texto;
          aprendizajes.append(punto);
        });

        areas.append(item);
      });

      boton.addEventListener("click", () => seleccionar(indice));

      botones.push(boton);
      paneles.push(panel);

      lista.append(boton);
      detalles.append(panel);
    });

    // Navegación con teclado.
    lista.addEventListener("keydown", (evento) => {
      const anterior = pantallaPequena.matches ? "ArrowLeft" : "ArrowUp";
      const siguiente = pantallaPequena.matches ? "ArrowRight" : "ArrowDown";

      let indice;

      if (evento.key === anterior) {
        indice = (seleccionado - 1 + cursos.length) % cursos.length;
      }

      if (evento.key === siguiente) {
        indice = (seleccionado + 1) % cursos.length;
      }

      if (evento.key === "Home") {
        indice = 0;
      }

      if (evento.key === "End") {
        indice = cursos.length - 1;
      }

      if (indice === undefined) return;

      evento.preventDefault();
      seleccionar(indice, true);
    });

    function actualizarOrientacion() {
      lista.setAttribute(
        "aria-orientation",
        pantallaPequena.matches ? "horizontal" : "vertical",
      );

      mostrarBoton(botones[seleccionado]);
    }

    pantallaPequena.addEventListener("change", actualizarOrientacion);

    seleccionar(0);
    actualizarOrientacion();
  });
})();
