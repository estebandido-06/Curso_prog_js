const tareas = [
  { titulo: "Sacar al perro", prioridad: "alta", estado: "pendiente" },
  { titulo: "Hacer Tarea", prioridad: "media", estado: "pendiente" },
];

function esTituloValido(titulo) {
  return titulo.length >= 3 && titulo.length <= 80;
}

function crearTarea(titulo, prioridad) {
  if (!esTituloValido(titulo)) {
    console.log("Título no válido");
    return false;
  }
  tareas.push({ titulo: titulo, prioridad: prioridad, estado: "pendiente" });
  return true;
}

function contarPendientes() {
  return tareas.filter(t => t.estado === "pendiente").length;
}

function listar() {
  for (const t of tareas) {
    console.log(`${t.titulo} (${t.prioridad}) - ${t.estado}`);
  }
}

listar();
crearTarea("Preparar informe", "media");
listar();

console.log (contarPendientes());