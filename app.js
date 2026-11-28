/* ==========================================================
   PROGRAMA DE LA WEB
   Lee los datos de datos.js y "pinta" la página.
   No hace falta tocarlo para actualizar resultados.
   ========================================================== */

// ---------- Utilidades ----------

// Atajo para buscar un elemento por su id
const $ = (id) => document.getElementById(id);

// Atajo: DATA.equipos
const equipos = DATA.equipos;

// Devuelve el HTML de la imagen del escudo de un equipo
function escudo(codigo) {
  const e = equipos[codigo];
  return `<img class="crest" alt="${e.nombre}" src="${e.logo}">`;
}

// ---------- 1. Cabecera: escudos de todos los equipos ----------
function pintarCabecera() {
  $("logos").innerHTML = Object.values(equipos)
    .map((e) => `<img alt="${e.nombre}" title="${e.nombre}" src="${e.logo}">`)
    .join("");
}

// ---------- 2. Resultados ----------
function pintarResultados() {
  if (DATA.resultados.length === 0) {
    $("lista-resultados").innerHTML =
      '<div class="card meta">Todavía no hay resultados.</div>';
    return;
  }
  $("lista-resultados").innerHTML = DATA.resultados
    .map(([jornada, local, golesL, visitante, golesV]) => `
      <div class="card">
        <div class="meta">${jornada} · Finalizado</div>
        <div class="match">
          <div class="t">${escudo(local)}${equipos[local].nombre}</div>
          <div class="score">${golesL} - ${golesV}</div>
          <div class="t">${escudo(visitante)}${equipos[visitante].nombre}</div>
        </div>
      </div>`)
    .join("");
}

// ---------- 3. Amistosos ----------
function pintarAmistosos() {
  if (DATA.amistosos.length === 0) {
    $("lista-amistosos").innerHTML =
      '<div class="card meta">No hay amistosos programados.</div>';
    return;
  }
  $("lista-amistosos").innerHTML = DATA.amistosos
    .map((a) => `
      <div class="card friendly">
        <div class="meta">Partido amistoso · ${a.fecha} · ${a.hora} · ${a.lugar}</div>
        <div class="match">
          <div class="t">${escudo(a.local)}${equipos[a.local].nombre}</div>
          <div class="score">VS</div>
          <div class="t">${escudo(a.visitante)}${equipos[a.visitante].nombre}</div>
        </div>
      </div>`)
    .join("");
}

// ---------- 4. Clasificación ----------
// Calcula puntos, goles, etc. a partir de los resultados
function calcularClasificacion() {
  // Empezamos con todos los equipos a cero
  const tabla = {};
  for (const codigo in equipos) {
    tabla[codigo] = { codigo, pj: 0, g: 0, e: 0, p: 0, gf: 0, gc: 0 };
  }

  // Recorremos cada resultado y sumamos a los dos equipos
  DATA.resultados.forEach(([, local, golesL, visitante, golesV]) => {
    sumarPartido(tabla[local], golesL, golesV);
    sumarPartido(tabla[visitante], golesV, golesL);
  });

  // Añadimos puntos y diferencia de goles, y ordenamos
  return Object.values(tabla)
    .map((t) => ({ ...t, pts: t.g * 3 + t.e, dg: t.gf - t.gc }))
    .sort((a, b) => b.pts - a.pts || b.dg - a.dg || b.gf - a.gf);
}

// Suma un partido a un equipo (golesFavor = los que marca, golesContra = los que recibe)
function sumarPartido(equipo, golesFavor, golesContra) {
  equipo.pj++;
  equipo.gf += golesFavor;
  equipo.gc += golesContra;
  if (golesFavor > golesContra) equipo.g++;       // gana
  else if (golesFavor < golesContra) equipo.p++;  // pierde
  else equipo.e++;                                // empata
}

function pintarClasificacion() {
  $("tabla-clasificacion").innerHTML = calcularClasificacion()
    .map((t, i) => `
      <tr>
        <td>${i + 1}</td>
        <td><div class="tn">${escudo(t.codigo)}<span>${equipos[t.codigo].nombre}</span></div></td>
        <td>${t.pj}</td><td>${t.g}</td><td>${t.e}</td><td>${t.p}</td>
        <td class="hm">${t.gf}</td><td class="hm">${t.gc}</td>
        <td>${t.dg}</td>
        <td class="pts">${t.pts}</td>
      </tr>`)
    .join("");
}

// ---------- 5. MVP ----------
function pintarMVP() {
  const m = DATA.mvp;
  $("mvp-nombre").textContent = m ? `${m.nombre} · ${equipos[m.equipo].nombre}` : "Por determinar";
  $("mvp-info").textContent = m ? m.info : "Aún no se ha elegido MVP.";
}

// ---------- 6. Goleadores y asistentes ----------
// Sirve para las dos tablas: recibe el id de la tabla y la lista de datos
function pintarRanking(idTabla, lista) {
  if (lista.length === 0) {
    $(idTabla).innerHTML = '<tr><td colspan="3">Sin datos todavía</td></tr>';
    return;
  }
  $(idTabla).innerHTML = lista
    .slice()                              // copia, para no cambiar el original
    .sort((a, b) => b[2] - a[2])          // de mayor a menor
    .map(([jugador, equipo, cantidad], i) => `
      <tr>
        <td>${i + 1}</td>
        <td>${jugador} <small style="color:var(--mut)">· ${equipos[equipo].nombre}</small></td>
        <td class="pts">${cantidad}</td>
      </tr>`)
    .join("");
}

// ---------- 7. Menú: mostrar solo la sección elegida ----------
const enlaces = [...document.querySelectorAll("nav a")];
const secciones = [...document.querySelectorAll("section")];

function mostrarSeccion() {
  // La sección activa es la que viene en la URL (#resultados...).
  // Si no hay ninguna válida, se muestra la clasificación.
  let id = location.hash.slice(1);
  if (!secciones.some((s) => s.id === id)) id = "clasificacion";

  secciones.forEach((s) => s.classList.toggle("on", s.id === id));
  enlaces.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + id));
  window.scrollTo(0, 0);

  // En el móvil, centra el botón activo del menú
  const activo = enlaces.find((a) => a.classList.contains("on"));
  if (activo) activo.scrollIntoView({ inline: "center", block: "nearest" });
}

// ---------- Arranque ----------
pintarCabecera();
pintarClasificacion();
pintarResultados();
pintarAmistosos();
pintarMVP();
pintarRanking("tabla-goleadores", DATA.goleadores);
pintarRanking("tabla-asistentes", DATA.asistentes);

addEventListener("hashchange", mostrarSeccion);  // al pulsar el menú
mostrarSeccion();                                // al cargar la página
