/* ==========================================================
   DATOS DE LA LIGA
   Este es el ÚNICO archivo que hay que editar para actualizar
   la web. Respeta las comillas "", las comas , y los corchetes [].
   ========================================================== */

const DATA = {

  // ---------- EQUIPOS ----------
  // La clave (cad, spo, pep, vir) es el "código" que se usa luego
  // en resultados, amistosos, goleadores...
  equipos: {
    cad: { nombre: "Los Cadistas F.S",      logo: "img/cadistas.jpg" },
    spo: { nombre: "Sporting Futsal",       logo: "img/sporting-futsal.jpg" },
    pep: { nombre: "Deportivo Pepinero FS", logo: "img/pepinero.jpg" },
    vir: { nombre: "Esporting Virgili",     logo: "img/virgili.jpg" }
  },

  // ---------- RESULTADOS ----------
  // Formato: [ "Jornada", "código local", goles local, "código visitante", goles visitante ]
  // Ejemplo: [ "Jornada 1", "cad", 4, "spo", 3 ],
  // (la coma final de cada línea es necesaria, salvo en la última)
  resultados: [
  ],

  // ---------- AMISTOSOS ----------
  amistosos: [
    { fecha: "29 de noviembre", hora: "17:00", lugar: "Kortatu",
      local: "spo", visitante: "vir" }
  ],

  // ---------- MVP ----------
  // Ejemplo: { nombre: "Nombre Apellido", equipo: "cad", info: "2 goles y 1 asistencia" }
  // Si todavía no hay MVP, deja:  null
  mvp: null,

  // ---------- GOLEADORES ----------
  // Formato: [ "Jugador", "código equipo", goles ]
  goleadores: [
  ],

  // ---------- ASISTENTES ----------
  // Formato: [ "Jugador", "código equipo", asistencias ]
  asistentes: [
  ]
};
