function iniciarTarjetas() {
  const tarjetas = document.querySelectorAll(".tarjeta-materia");

  tarjetas.forEach(tarjeta => {
    tarjeta.addEventListener("click", () => {
      tarjetas.forEach(t => {
        if (t !== tarjeta) {
          t.classList.remove("activo");
        }
      });
      tarjeta.classList.toggle("activo");
    });
  });
}

function iniciarContador() {
  const fechaObjetivo = new Date("Nov 1, 2025 00:00:00").getTime();
  const contadorEl = document.getElementById("contador");
  if (!contadorEl) return;

  setInterval(() => {
    const ahora = new Date().getTime();
    const distancia = fechaObjetivo - ahora;

    if (distancia < 0) {
      contadorEl.innerHTML = "¡La ExpoTec ha comenzado!";
      return;
    }

    const dias = Math.floor(distancia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((distancia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((distancia % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((distancia % (1000 * 60)) / 1000);

    contadorEl.innerHTML = `Faltan ${dias}d ${horas}h ${minutos}m ${segundos}s para la ExpoTec el día en el que se demuestra lo bueno y/o inventos de las materias`;
  }, 1000);
}

document.addEventListener("DOMContentLoaded", () => {
  iniciarTarjetas();
  iniciarContador();
});
    const tarjetas = document.querySelectorAll(".tarjeta-pregunta");
    tarjetas.forEach(t => {
      t.addEventListener("click", () => {
        tarjetas.forEach(other => {
          if(other !== t) other.classList.remove("activo");
        });
        t.classList.toggle("activo");
      });
    });
    function iniciarAulas() {
  const aulas = document.querySelectorAll(".aula");

  aulas.forEach(aula => {
    const encabezado = aula.querySelector(".encabezado");
    encabezado.addEventListener("click", () => {
      aulas.forEach(a => a.classList.remove("activa"));
      aula.classList.add("activa");
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  iniciarAulas();
});
