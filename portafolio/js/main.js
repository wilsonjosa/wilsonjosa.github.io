// ---------- Proyectos y filtros ----------
const ETIQUETA_ESTADO = {
  "terminado": "Terminado",
  "en-progreso": "En progreso",
  "proximo": "Próximamente"
};

const NOMBRE_CATEGORIA = {
  "todos": "Todos",
  "web": "Web",
  "backend": "Backend",
  "datos": "Datos"
};

function crearEnlace(texto, url) {
  const a = document.createElement("a");
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener";
  a.textContent = texto;
  return a;
}

function crearTarjeta(p) {
  const card = document.createElement("article");
  card.className = "project";
  card.dataset.categoria = p.categoria;

  const top = document.createElement("div");
  top.className = "project__top";
  const estado = document.createElement("span");
  estado.className = "badge badge--" + p.estado;
  estado.textContent = ETIQUETA_ESTADO[p.estado] || p.estado;
  top.appendChild(estado);

  const titulo = document.createElement("h3");
  titulo.textContent = p.titulo;

  const desc = document.createElement("p");
  desc.textContent = p.descripcion;

  const tags = document.createElement("ul");
  tags.className = "tags tags--small";
  p.tecnologias.forEach(t => {
    const li = document.createElement("li");
    li.textContent = t;
    tags.appendChild(li);
  });

  const links = document.createElement("div");
  links.className = "project__links";
  if (p.repo) links.appendChild(crearEnlace("Código →", p.repo));
  if (p.demo) links.appendChild(crearEnlace("Demo →", p.demo));

  card.append(top, titulo, desc, tags, links);
  return card;
}

function pintarProyectos(categoria) {
  const lista = document.getElementById("lista-proyectos");
  lista.innerHTML = "";
  PROYECTOS
    .filter(p => categoria === "todos" || p.categoria === categoria)
    .forEach(p => lista.appendChild(crearTarjeta(p)));
}

function pintarFiltros() {
  const cont = document.getElementById("filtros");
  const categorias = ["todos", ...new Set(PROYECTOS.map(p => p.categoria))];
  categorias.forEach((c, i) => {
    const b = document.createElement("button");
    b.className = "filter" + (i === 0 ? " is-active" : "");
    b.textContent = NOMBRE_CATEGORIA[c] || c;
    b.setAttribute("role", "tab");
    b.setAttribute("aria-selected", i === 0 ? "true" : "false");
    b.addEventListener("click", () => {
      cont.querySelectorAll(".filter").forEach(x => {
        x.classList.remove("is-active");
        x.setAttribute("aria-selected", "false");
      });
      b.classList.add("is-active");
      b.setAttribute("aria-selected", "true");
      pintarProyectos(c);
    });
    cont.appendChild(b);
  });
}

pintarFiltros();
pintarProyectos("todos");

// ---------- Tema claro / oscuro ----------
const btnTema = document.getElementById("btn-tema");
btnTema.addEventListener("click", () => {
  const raiz = document.documentElement;
  const actual = raiz.getAttribute("data-theme") ||
    (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
  const nuevo = actual === "dark" ? "light" : "dark";
  raiz.setAttribute("data-theme", nuevo);
  localStorage.setItem("tema", nuevo);
});

// ---------- Menú móvil ----------
const btnMenu = document.getElementById("btn-menu");
const menu = document.getElementById("menu");
btnMenu.addEventListener("click", () => {
  const abierto = menu.classList.toggle("is-open");
  btnMenu.setAttribute("aria-expanded", abierto);
});
menu.querySelectorAll("a").forEach(a =>
  a.addEventListener("click", () => {
    menu.classList.remove("is-open");
    btnMenu.setAttribute("aria-expanded", "false");
  })
);

// ---------- Sombra del menú al hacer scroll ----------
const nav = document.getElementById("nav");
window.addEventListener("scroll", () => {
  nav.classList.toggle("is-scrolled", window.scrollY > 10);
});

// ---------- Aparición suave de secciones ----------
const observador = new IntersectionObserver(entradas => {
  entradas.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add("is-visible");
      observador.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".section").forEach(s => {
  s.classList.add("reveal");
  observador.observe(s);
});

// ---------- Año del pie de página ----------
document.getElementById("anio").textContent = new Date().getFullYear();
