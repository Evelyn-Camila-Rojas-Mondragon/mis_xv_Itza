const botonAbrir = document.querySelector(".btn-abrir");
const bienvenida = document.querySelector(".bienvenida");
const musica = document.getElementById("musica");
const btnAudio = document.getElementById("btnAudio");
const vinilo = document.querySelector(".vinilo");
const equalizer = document.querySelector(".equalizer");

const actualizarReproductor = (reproduciendo) => {
    btnAudio.textContent = reproduciendo ? "❚❚" : "▶";
    btnAudio.setAttribute("aria-label", reproduciendo ? "Pausar música" : "Reproducir música");
    btnAudio.setAttribute("aria-pressed", String(reproduciendo));
    vinilo.classList.toggle("girando", reproduciendo);
    equalizer.classList.toggle("playing", reproduciendo);
};

const reproducirMusica = async () => {
    try {
        await musica.play();
        actualizarReproductor(true);
    } catch (error) {
        console.warn("No se pudo reproducir la música:", error);
        actualizarReproductor(false);
    }
};

if (musica && btnAudio && vinilo && equalizer) {
    musica.volume = 0.45;
    musica.addEventListener("play", () => actualizarReproductor(true));
    musica.addEventListener("pause", () => actualizarReproductor(false));
    btnAudio.addEventListener("click", () => musica.paused ? reproducirMusica() : musica.pause());
}

if (botonAbrir && bienvenida) {
    botonAbrir.addEventListener("click", () => {
        bienvenida.scrollIntoView({ behavior: "smooth" });
        if (musica?.paused) reproducirMusica();
    });
}

const fechaEvento = new Date(2026, 8, 12, 13, 0, 0).getTime();
const unidades = { dias: 86400000, horas: 3600000, minutos: 60000, segundos: 1000 };

const actualizarContador = () => {
    let restante = Math.max(0, fechaEvento - Date.now());
    Object.entries(unidades).forEach(([id, unidad]) => {
        const valor = Math.floor(restante / unidad);
        restante %= unidad;
        const elemento = document.getElementById(id);
        if (elemento) elemento.textContent = String(valor).padStart(2, "0");
    });
};

actualizarContador();
setInterval(actualizarContador, 1000);

const elementos = document.querySelectorAll(".animar");
if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });
    elementos.forEach((elemento) => observer.observe(elemento));
} else {
    elementos.forEach((elemento) => elemento.classList.add("visible"));
}

window.addEventListener("load", () => {
    const loader = document.getElementById("loader");
    if (!loader) return;
    setTimeout(() => {
        loader.classList.add("oculto");
        setTimeout(() => loader.remove(), 1000);
    }, 1200);
});
