// Marca en el menú la sección que está en el centro de la pantalla
const nav = document.querySelector("nav");
const enlaces = [...nav.querySelectorAll("a")];

function activar(id) {
  for (const enlace of enlaces) {
    if (enlace.hash === `#${id}`) {
      enlace.setAttribute("aria-current", "true");
      // En celular el menú se desplaza de costado: centra el enlace activo
      nav.scrollTo({ left: enlace.offsetLeft - (nav.clientWidth - enlace.offsetWidth) / 2 });
    } else {
      enlace.removeAttribute("aria-current");
    }
  }
}

const observador = new IntersectionObserver(
  (entradas) => {
    for (const entrada of entradas) {
      if (entrada.isIntersecting) activar(entrada.target.id);
    }
  },
  { rootMargin: "-50% 0px -50% 0px" }
);

document.querySelectorAll("main section").forEach((seccion) => observador.observe(seccion));