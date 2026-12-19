/*
 * LISTA DE PROYECTOS
 * Para agregar un proyecto nuevo, copia uno de los bloques { ... } y cambia los datos.
 *
 *  - estado: "terminado" | "en-progreso" | "proximo"
 *  - categoria: se usa para los filtros ("web", "backend", "datos")
 *  - repo / demo: enlaces. Déjalos en "" si todavía no existen.
 */
const PROYECTOS = [
  {
    titulo: "Portafolio personal",
    descripcion: "Este sitio. Diseño responsive, modo claro y oscuro, y proyectos cargados desde un archivo de datos con JavaScript.",
    tecnologias: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
    categoria: "web",
    estado: "terminado",
    repo: "https://github.com/wilsonjosa/wilsonjosa.github.io",
    demo: "https://wilsonjosa.github.io"
  },
  {
    titulo: "Gestor de tareas",
    descripcion: "CRUD completo de tareas con usuarios: crear, editar, completar y eliminar. Primer proyecto con Django y PostgreSQL.",
    tecnologias: ["Python", "Django", "PostgreSQL"],
    categoria: "backend",
    estado: "proximo",
    repo: "",
    demo: ""
  },
  {
    titulo: "API REST de productos",
    descripcion: "API para gestionar productos y clientes, documentada automáticamente con Swagger.",
    tecnologias: ["Python", "FastAPI", "PostgreSQL", "Swagger"],
    categoria: "backend",
    estado: "proximo",
    repo: "",
    demo: ""
  },
  {
    titulo: "Sistema de inventario",
    descripcion: "Control de productos, entradas, salidas y alertas de stock bajo para un negocio pequeño.",
    tecnologias: ["Python", "Django", "PostgreSQL"],
    categoria: "backend",
    estado: "proximo",
    repo: "",
    demo: ""
  },
  {
    titulo: "Validador de datos en Excel/CSV",
    descripcion: "Subes un archivo, la app detecta errores (vacíos, duplicados, formatos) y genera un reporte de calidad.",
    tecnologias: ["Python", "Pandas"],
    categoria: "datos",
    estado: "proximo",
    repo: "",
    demo: ""
  },
  {
    titulo: "Frontend en React",
    descripcion: "Interfaz web que consume la API de productos o el sistema de inventario.",
    tecnologias: ["React", "JavaScript", "API REST"],
    categoria: "web",
    estado: "proximo",
    repo: "",
    demo: ""
  }
];
