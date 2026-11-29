// BuildSafe - lógica de la página
// 1. Datos: preguntas, tipos de evaluación, zonas y costos
const preguntasGenerales = [
  {
    t: "¿De qué material están hechos los muros?",
    o: [
      ["Ladrillo con columnas y vigas de concreto", 0],
      [
        "Ladrillo sin columnas ni vigas",
        2,
        "Evalúe con un ingeniero el reforzamiento de muros con columnas y vigas.",
      ],
      [
        "Adobe, quincha o piedra",
        2,
        "Los muros de adobe o quincha necesitan reforzamiento especializado.",
      ],
    ],
  },
  {
    t: "¿Cuántos pisos tiene la vivienda?",
    o: [
      ["1 piso", 0],
      ["2 pisos", 1],
      [
        "3 pisos o más",
        2,
        "No agregue más pisos sin planos ni supervisión profesional.",
      ],
    ],
  },
  {
    t: "¿Sobre qué tipo de suelo está construida?",
    o: [
      ["Roca o grava firme", 0],
      ["Arena o suelo mixto", 1],
      [
        "Relleno, ladera o terreno blando",
        2,
        "Consulte un estudio de suelos: el terreno blando amplifica el movimiento.",
      ],
    ],
  },
  {
    t: "¿Hay fisuras o grietas visibles en muros o columnas?",
    o: [
      ["No hay", 0],
      [
        "Pequeñas, de menos de 1 mm",
        1,
        "Marque las fisuras con fecha y vigile si crecen.",
      ],
      [
        "Grandes o que atraviesan el muro",
        2,
        "Haga revisar las grietas con urgencia por un especialista.",
      ],
    ],
  },
  {
    t: "¿Cuántos años tiene la construcción?",
    o: [
      ["Menos de 20 años", 0],
      ["Entre 20 y 40 años", 1],
      [
        "Más de 40 años",
        2,
        "Las construcciones antiguas deben revisarse periódicamente.",
      ],
    ],
  },
  {
    t: "¿Se construyó con planos o supervisión de un profesional?",
    o: [
      ["Sí", 0],
      ["No lo sé", 1],
      [
        "No, fue autoconstrucción",
        2,
        "Solicite una revisión técnica, pues no hubo supervisión profesional.",
      ],
    ],
  },
];
const evaluaciones = [
  {
    n: "Evaluación general",
    d: "6 preguntas sobre toda la vivienda.",
    z: null,
    q: preguntasGenerales,
  },
  {
    n: "Muros y grietas",
    d: "Revise el estado de los muros.",
    z: "mu",
    q: [
      {
        t: "¿Cómo son las grietas más grandes de los muros?",
        o: [
          ["No hay", 0],
          [
            "Finas, de menos de 1 mm",
            1,
            "Marque las grietas con fecha y vigile si crecen.",
          ],
          [
            "Anchas, o en diagonal (en X)",
            2,
            "Las grietas anchas o diagonales exigen revisión urgente de un especialista.",
          ],
        ],
      },
      {
        t: "¿Los muros están derechos?",
        o: [
          ["Sí, se ven a plomo", 0],
          [
            "Parecen algo inclinados",
            1,
            "Verifique con una plomada y vigile cada mes.",
          ],
          [
            "Se ven inclinados o abombados",
            2,
            "Un muro inclinado puede caer en un sismo: consulte a un ingeniero pronto.",
          ],
        ],
      },
      {
        t: "¿Hay humedad o salitre en los muros?",
        o: [
          ["No", 0],
          [
            "Manchas ocasionales",
            1,
            "Corrija las filtraciones: la humedad debilita el ladrillo y el fierro.",
          ],
          [
            "Humedad constante o ladrillo que se deshace",
            2,
            "Repare la humedad y evalúe el daño del ladrillo y del mortero.",
          ],
        ],
      },
      {
        t: "¿Se picaron muros o columnas para instalar tubos o ventanas?",
        o: [
          ["No", 0],
          [
            "Poco",
            1,
            "Evite picar muros y reponga con concreto las zonas dañadas.",
          ],
          [
            "Mucho, incluso columnas",
            2,
            "Picar columnas o muros los debilita: pida un refuerzo profesional.",
          ],
        ],
      },
    ],
  },
  {
    n: "Techo y losa",
    d: "Revise el techo y la azotea.",
    z: "te",
    q: [
      {
        t: "¿Qué tipo de techo tiene?",
        o: [
          ["Losa de concreto armado", 0],
          [
            "Aligerado antiguo o madera en buen estado",
            1,
            "Revise periódicamente la losa y su apoyo en los muros.",
          ],
          [
            "Calamina, madera deteriorada o sin amarre",
            2,
            "Un techo sin amarre a los muros puede soltarse: asegúrelo con un especialista.",
          ],
        ],
      },
      {
        t: "¿Hay goteras o manchas de agua en el techo?",
        o: [
          ["No", 0],
          ["Pocas", 1, "Impermeabilice para evitar que el fierro se oxide."],
          [
            "Muchas, o fierro oxidado a la vista",
            2,
            "El fierro oxidado pierde resistencia: repare la losa con urgencia.",
          ],
        ],
      },
      {
        t: "¿Hay peso extra en la azotea (tanques, materiales, un piso nuevo)?",
        o: [
          ["No", 0],
          [
            "Un tanque o poco material",
            1,
            "Reparta el peso y evite acumular materiales.",
          ],
          [
            "Mucho peso o piso en construcción",
            2,
            "No agregue peso sin que un ingeniero revise si la estructura lo soporta.",
          ],
        ],
      },
      {
        t: "¿Hay fisuras o se ve combada la losa?",
        o: [
          ["No", 0],
          ["Fisuras finas", 1, "Marque las fisuras y vigile si crecen."],
          [
            "Fisuras grandes o se ve combada",
            2,
            "Una losa combada o muy fisurada requiere apuntalar y revisar ya.",
          ],
        ],
      },
    ],
  },
  {
    n: "Cimientos y terreno",
    d: "Revise el suelo y la base.",
    z: "ci",
    q: [
      {
        t: "¿En qué tipo de terreno está la vivienda?",
        o: [
          ["Roca o grava firme", 0],
          [
            "Arena o suelo mixto",
            1,
            "Pida un estudio de suelos antes de ampliar.",
          ],
          [
            "Relleno, ladera o terreno blando",
            2,
            "El terreno blando amplifica el movimiento: consulte un estudio de suelos.",
          ],
        ],
      },
      {
        t: "¿Hay asentamientos (pisos hundidos, desniveles o puertas que no cierran)?",
        o: [
          ["No", 0],
          ["Leves", 1, "Mida los desniveles y vigile si aumentan."],
          [
            "Marcados o crecen con el tiempo",
            2,
            "Un asentamiento activo requiere revisar los cimientos con urgencia.",
          ],
        ],
      },
      {
        t: "¿La vivienda está cerca de una ladera, talud o muro de contención?",
        o: [
          ["No", 0],
          [
            "Cerca de una pendiente",
            1,
            "Revise el estado del talud y el drenaje.",
          ],
          [
            "Sobre una ladera o con muro de contención en mal estado",
            2,
            "Evalúe la estabilidad de la ladera con un especialista.",
          ],
        ],
      },
      {
        t: "¿Se conoce el material y la profundidad de los cimientos?",
        o: [
          ["Sí, con concreto", 0],
          [
            "No lo sé",
            1,
            "Pida un plano o una calicata para conocer los cimientos.",
          ],
          [
            "Sin cimientos o solo piedra suelta",
            2,
            "Cimientos insuficientes: consulte a un ingeniero cómo reforzarlos.",
          ],
        ],
      },
    ],
  },
];
const nombresZona = {
  mu: "Muros",
  co: "Columnas y vigas",
  te: "Techo o losa",
  ci: "Cimientos y suelo",
  es: "Escalera y balcones",
};
const estados = [
    ["Verde", "", "Bien", "#1E7B45"],
    ["Amarillo", "", "Atención", "#8A5A00"],
    ["Rojo", "", "Riesgo", "#A5281B"],
  ],
  coloresEstado = ["#1E7B45", "#E0A100", "#A5281B"],
  nivelNum = { bajo: 0, medio: 1, alto: 2 };
const obras = [
  ["g", "Sellado de grietas", "m", 25, "mu"],
  ["m", "Reforzamiento de muros (malla y tarrajeo)", "m²", 120, "mu"],
  ["c", "Refuerzo de columnas y vigas", "m", 450, "co"],
  ["t", "Reparación e impermeabilización de techo", "m²", 45, "te"],
  ["x", "Mejoramiento de cimientos", "m", 380, "ci"],
  ["e", "Refuerzo de escalera y balcones", "glb", 1500, "es"],
  ["i", "Revisión de un ingeniero civil", "visita", 400, null],
];
const niveles = {
  alto: [
    "Riesgo alto",
    "",
    "Atención prioritaria",
    "Se recomienda solicitar cuanto antes la revisión de un ingeniero civil.",
  ],
  medio: [
    "Riesgo medio",
    "",
    "Seguimiento requerido",
    "Conviene reforzar los puntos débiles y revisar la vivienda en los próximos meses.",
  ],
  bajo: [
    "Riesgo bajo",
    "",
    "Condición estable",
    "Mantenga la vivienda en buen estado y repita la evaluación si hay cambios.",
  ],
};
// 2. Ayudas generales: guardado en el navegador y sesión
const $ = (id) => document.getElementById(id),
  leer = (k) => {
    try {
      return JSON.parse(localStorage.getItem(k));
    } catch {
      return null;
    }
  },
  guardar = (k, v) => {
    try {
      localStorage.setItem(k, JSON.stringify(v));
      return true;
    } catch {
      return false;
    }
  };
const sha256 = async (c, k) =>
  [
    ...new Uint8Array(
      await crypto.subtle.digest(
        "SHA-256",
        new TextEncoder().encode(c + ":" + k),
      ),
    ),
  ]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
let sesion = leer("bs_session"),
  numPregunta = 0,
  respuestas = {},
  enAcceso = false,
  evalActual = null,
  fotos = [],
  partidas = {},
  vieneDeInicio = false,
  fotoReporte = null;
const estadoZonas = () => leer("bs_z_" + sesion.correo) || {},
  guardaEstadoZonas = (o) => guardar("bs_z_" + sesion.correo, o),
  muestraError = (id, m) => {
    $(id).textContent = m;
  };
function guardaHistorial(o) {
  const k = "bs_h_" + sesion.correo,
    H = leer(k) || [];
  H.unshift(o);
  H.length = Math.min(H.length, 40);
  return guardar(k, H);
}
// 3. Conexión y cambio de pantallas
function conn() {
  const o = navigator.onLine;
  $("conn").textContent = o
    ? "Conectado a BuildSafe"
    : "Sin conexión: los registros se guardan en este dispositivo";
  $("conn").className = "conn" + (o ? "" : " off");
}
addEventListener("online", conn);
addEventListener("offline", conn);
function vista() {
  const a = !!sesion;
  if (!a) document.body.classList.remove("osc");
  $("vLanding").hidden = a || enAcceso;
  $("vAcceso").hidden = a || !enAcceso;
  $("vApp").hidden = !a;
  document.querySelectorAll("main").forEach((m) => (m.id = ""));
  document.querySelector(
    a ? "#vApp main" : enAcceso ? "#vAcceso main" : "#vLanding main",
  ).id = "contenido";
  if (a) {
    $("hn").textContent = "Hola, " + sesion.nombre.split(" ")[0];
    $("hr").textContent = sesion.rol;
    // Cada rol ve su herramienta: ficha de campo (voluntario) o panel comunitario (líder)
    document
      .querySelectorAll("[data-rol]")
      .forEach((b) => (b.hidden = b.dataset.rol !== sesion.rol));
    tema();
    $("hola").textContent = "Hola, " + sesion.nombre.split(" ")[0];
    conn();
    partidas = {};
    tab("I");
  }
}
function tab(x) {
  stopGeo();
  lado();
  ["I", "Z", "R", "E", "C", "S", "H", "P", "B", "V"].forEach(
    (k) => ($("p" + k).hidden = k !== x),
  );
  document
    .querySelectorAll("[data-t]:not([data-to])")
    .forEach((b) =>
      b.setAttribute("aria-current", b.dataset.t === x ? "page" : "false"),
    );
  scrollTo({ top: 0, behavior: "instant" });
  ({
    I: inicio,
    R: reporteP,
    Z: zonas,
    E: inicioE,
    C: costos,
    S: simu,
    H: hist,
    P: perfil,
    B: brigada,
    V: panelV,
  })[x]();
  const h = $("p" + x).querySelector("h1");
  h.tabIndex = -1;
  h.focus();
}
function tabA(q) {
  const L = q === "L";
  $("fL").hidden = !L;
  $("fR").hidden = L;
  $("eL").textContent = $("eR").textContent = "";
  document.querySelector("#vAcceso .card").classList.toggle("ancha", !L);
  $("tit").textContent = L ? "Bienvenido nuevamente" : "Cree su cuenta";
  $("sub").textContent = L
    ? "Ingrese sus datos para acceder a su cuenta."
    : "Complete sus datos para evaluar su vivienda.";
  $("cam").innerHTML = L
    ? '¿Todavía no tiene cuenta? <button type="button" data-go="R">Crear cuenta</button>'
    : '¿Ya tiene cuenta? <button type="button" data-go="L">Iniciar sesión</button>';
  $(L ? "fL" : "fR")
    .querySelector("input")
    .focus();
}
// 4. Clics de toda la página
document.addEventListener("click", (e) => {
  const g = e.target.closest("[data-go]"),
    v = e.target.closest("[data-ver]"),
    t = e.target.closest("[data-t]"),
    s = e.target.closest("[data-s]"),
    r = e.target.closest("[data-rf]"),
    h = e.target.closest("#hc [data-z]");
  if (g) {
    e.preventDefault();
    enAcceso = true;
    vista();
    tabA(g.dataset.go);
    scrollTo(0, 0);
  } else if (e.target.closest("[data-back]")) {
    enAcceso = false;
    vista();
    scrollTo(0, 0);
  } else if (v) {
    const t = $(v.dataset.ver),
      o = t.type === "password";
    t.type = o ? "text" : "password";
    v.setAttribute(
      "aria-label",
      o ? "Ocultar contraseña" : "Mostrar contraseña",
    );
  } else if (t) {
    tab(t.dataset.t);
    if (t.dataset.to) $(t.dataset.to).scrollIntoView({ behavior: "smooth" });
  } else if (e.target.closest("[data-pb]"))
    $("rp").value = e.target.closest("[data-pb]").dataset.pb;
  else if (e.target.closest("[data-q0]")) {
    evalActual = evaluaciones[0];
    respuestas = { 0: +e.target.closest("[data-q0]").dataset.q0 };
    numPregunta = 1;
    fotos = [];
    vieneDeInicio = true;
    tab("E");
  } else if (s) {
    evalActual = evaluaciones[+s.dataset.s];
    numPregunta = 0;
    respuestas = {};
    fotos = [];
    paso();
  } else if (r) {
    fotos.splice(+r.dataset.rf, 1);
    pv();
  } else if (h) {
    const Zs = estadoZonas(),
      k = h.dataset.z,
      c = Zs[k];
    if (c === 2) delete Zs[k];
    else Zs[k] = c === undefined ? 0 : c + 1;
    guardaEstadoZonas(Zs);
    zonas();
  }
});
// 5. Registro e inicio de sesión
$("fR").onsubmit = async (e) => {
  e.preventDefault();
  const f = new FormData(e.target),
    v = (k) => f.get(k).trim(),
    c = v("c").toLowerCase(),
    U = leer("bs_users") || {},
    nom = v("n"),
    ape = v("a");
  if (nom.length < 2) return muestraError("eR", "Escriba sus nombres.");
  if (ape.length < 2) return muestraError("eR", "Escriba sus apellidos.");
  if (!/^\S+@\S+\.\S+$/.test(c))
    return muestraError(
      "eR",
      "Escriba un correo válido, por ejemplo nombre@correo.com.",
    );
  if (!/^\d{9}$/.test(v("t")))
    return muestraError("eR", "El número de celular debe tener 9 dígitos.");
  if (!/^\d{8}$/.test(v("d")))
    return muestraError("eR", "El DNI debe tener 8 dígitos.");
  if (f.get("k").length < 8)
    return muestraError(
      "eR",
      "La contraseña debe tener al menos 8 caracteres.",
    );
  if (f.get("k") !== f.get("k2"))
    return muestraError("eR", "Las contraseñas no coinciden.");
  if (U[c])
    return muestraError(
      "eR",
      "Ya existe una cuenta con ese correo. Inicie sesión.",
    );
  U[c] = {
    nombre: nom + " " + ape,
    rol: f.get("r"),
    dni: v("d"),
    k: await sha256(c, f.get("k")),
  };
  guardar("bs_users", U);
  guardar("bs_perfil_" + c, { nom, ape, tel: v("t"), dir: v("di") });
  sesion = { correo: c, nombre: U[c].nombre, rol: U[c].rol };
  guardar("bs_session", sesion);
  vista();
};
$("fL").onsubmit = async (e) => {
  e.preventDefault();
  const f = new FormData(e.target),
    c = f.get("c").trim().toLowerCase(),
    u = (leer("bs_users") || {})[c];
  if (!u || u.k !== (await sha256(c, f.get("k"))))
    return muestraError(
      "eL",
      "Correo o contraseña incorrectos. Revise sus datos o cree una cuenta.",
    );
  sesion = { correo: c, nombre: u.nombre, rol: u.rol };
  guardar("bs_session", sesion);
  vista();
};
$("salir").onclick = () => {
  localStorage.removeItem("bs_session");
  sesion = null;
  enAcceso = false;
  vista();
  scrollTo(0, 0);
};

// 6. Pantalla de inicio de la app
function estadoVivienda() {
  const v = Object.values(estadoZonas()),
    g = v.length ? v.reduce((a, b) => a + b, 0) / v.length : null,
    n = g === null ? null : g >= 1.3 ? "alto" : g >= 0.6 ? "medio" : "bajo";
  return {
    v,
    n,
    c: n ? coloresEstado[nivelNum[n]] : "#6B7785",
    ct: n ? estados[nivelNum[n]][3] : "#6B7785",
    lb: n ? niveles[n][0] : "Sin marcar",
    ico: n ? niveles[n][1] : "",
  };
}
function inicio() {
  mapaP();
  nube();
  const e = estadoVivienda(),
    H = leer("bs_h_" + sesion.correo) || [],
    ult = H[0] ? H[0].f.split(",")[0] : "Sin registros";
  $("i1").innerHTML =
    `<div class="sc">Estado de la vivienda<b style="color:${e.ct}">${e.ico} ${e.lb}</b></div><div class="sc">Zonas en rojo<b>${e.v.filter((x) => x === 2).length}</b></div><div class="sc">Zonas en amarillo<b>${e.v.filter((x) => x === 1).length}</b></div><div class="sc">Última actividad<b style="font-size:1.1rem">${ult}</b></div>`;
  $("rv").innerHTML =
    `<div class="big" style="--c:${e.ct}"><span class="ic" aria-hidden="true">${e.ico}</span><div>Estado actual:<b>${e.lb}</b></div></div><p class="mut" style="margin-top:12px">Última actividad: ${ult}</p><button class="btn sec" data-t="Z" style="width:100%">Ver detalles</button>`;
}
// 7. Recomendaciones de la semana
function nube() {
  const u = (leer("bs_h_" + sesion.correo) || []).find((h) => h.t === "e"),
    boton = (t) => `<button type="button" class="btn" data-t="E">${t}</button>`;
  if (!u) {
    $("nube").innerHTML =
      `<h2>Recomendaciones de la semana</h2><p>Aún no tiene evaluaciones. Haga la primera para recibir pistas sobre su vivienda.</p>${boton("Hacer mi evaluación")}`;
    return;
  }
  const [d, m, a] = u.f.split(",")[0].split("/").map(Number),
    ts = u.ts || new Date(a, m - 1, d).getTime(),
    dias = Math.ceil((ts + 7 * 864e5 - Date.now()) / 864e5),
    toca = !(dias > 0),
    rec = u.rec
      ? u.rec.length
        ? u.rec
        : [
            "No se detectaron puntos críticos. Mantenga la vivienda en buen estado.",
          ]
      : [niveles[u.n][3]];
  $("nube").innerHTML =
    `<h2>Recomendaciones de la semana</h2><p>Última evaluación: <b>${u.s || "Evaluación general"}</b>, ${u.f.split(",")[0]} · ${niveles[u.n][1]} ${niveles[u.n][0]}</p><ul>${rec
      .slice(0, 4)
      .map((x) => `<li>${x}</li>`)
      .join("")}</ul>` +
    (toca
      ? `<p><b>Ya le toca su evaluación semanal.</b></p>${boton("Evaluar ahora")}`
      : `<p>Próxima evaluación semanal en ${dias} ${dias === 1 ? "día" : "días"}.</p>`);
}
// 8. Reportar un problema
const tiposReporte = {
  gr: ["Grietas en paredes", "mu", "#A5281B"],
  te: ["Techo en mal estado", "te", "#B07A00"],
  ox: ["Estructuras oxidadas", "co", "#A5281B"],
  hu: ["Humedad en muros", "mu", "#B07A00"],
};
function reporteP() {
  $("rm").textContent = "";
  $("rpv").innerHTML = "";
  fotoReporte = null;
  $("rp").innerHTML =
    '<option value="">Seleccione una opción</option>' +
    Object.entries(tiposReporte)
      .map(([k, x]) => `<option value="${k}">${x[0]}</option>`)
      .join("");
  $("tl").innerHTML = Object.entries(tiposReporte)
    .map(
      ([k, x]) =>
        `<button type="button" data-pb="${k}" style="--c:${x[2]}">${x[0]}</button>`,
    )
    .join("");
}
$("rf").onchange = async (e) => {
  const f = e.target.files[0];
  if (!f) return;
  fotoReporte = await comprimeFoto(f);
  $("rpv").innerHTML = fotoReporte
    ? `<figure><img src="${fotoReporte}" alt="Foto del reporte"></figure>`
    : "";
  if (!fotoReporte) muestraError("rm", "No se pudo leer la imagen.");
};
$("rsend").onclick = () => {
  const k = $("rp").value;
  if (!fotoReporte && !k)
    return muestraError("rm", "Suba una foto o elija un problema.");
  const x = tiposReporte[k],
    e = {
      t: "r",
      f: new Date().toLocaleString("es-PE"),
      p: x ? x[0] : "Problema sin clasificar",
      ph: fotoReporte ? [fotoReporte] : [],
      off: !navigator.onLine,
    };
  let ok = guardaHistorial(e),
    sf = false;
  if (!ok && e.ph.length) {
    e.ph = [];
    ok = guardaHistorial(e);
    sf = ok;
  }
  if (!ok)
    return muestraError(
      "rm",
      "No se pudo guardar: el almacenamiento del dispositivo está lleno.",
    );
  let m =
    "Reporte guardado" +
    (navigator.onLine ? "." : " sin conexión, en este dispositivo.");
  if (sf) m += " La foto no cupo y no se guardó.";
  if (x) {
    const Zs = estadoZonas();
    Zs[x[1]] = Math.max(Zs[x[1]] ?? 0, 1);
    guardaEstadoZonas(Zs);
    m += ` La zona «${nombresZona[x[1]]}» quedó al menos en amarillo.`;
  }
  fotoReporte = null;
  $("rpv").innerHTML = "";
  $("rp").value = "";
  muestraError("rm", m);
};
// 9. Mapa en tiempo real (Leaflet)
const LEAFLET_URL = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/";
let mapa = null,
  marcaVivienda = null,
  circuloVivienda = null,
  puntoUbicacion = null,
  circuloPrecision = null,
  vigilaGeo = null,
  posicion = null;
const cargaLeaf = () =>
  new Promise((ok, no) => {
    if (window.L) return ok();
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = LEAFLET_URL + "leaflet.min.css";
    document.head.appendChild(l);
    const t = document.createElement("script");
    t.src = LEAFLET_URL + "leaflet.min.js";
    t.onload = ok;
    t.onerror = no;
    document.head.appendChild(t);
  });
const casa = () => leer("bs_casa_" + sesion.correo);
function pinta() {
  if (!mapa) return;
  resumenZ();
  if (marcaVivienda) {
    mapa.removeLayer(marcaVivienda);
    mapa.removeLayer(circuloVivienda);
    marcaVivienda = circuloVivienda = null;
  }
  const h = casa();
  if (!h) return;
  const e = estadoVivienda();
  marcaVivienda = L.marker([h.la, h.lo], {
    icon: L.divIcon({
      className: "",
      iconSize: [34, 44],
      iconAnchor: [17, 44],
      html: `<svg viewBox="0 0 34 44" width="34" height="44" aria-hidden="true"><path d="M17 43C17 43 2 27 2 16a15 15 0 0130 0c0 11-15 27-15 27z" fill="${e.c}" stroke="#fff" stroke-width="2"/><circle cx="17" cy="16" r="6" fill="#fff"/></svg>`,
    }),
    title: "Mi vivienda: " + e.lb,
    keyboard: false,
  })
    .addTo(mapa)
    .bindPopup("<b>Mi vivienda</b><br>Estado: " + e.lb);
  circuloVivienda = L.circle([h.la, h.lo], {
    radius: 60,
    color: e.c,
    fillColor: e.c,
    fillOpacity: 0.15,
    weight: 2,
  }).addTo(mapa);
}
function marca(la, lo) {
  guardar("bs_casa_" + sesion.correo, {
    la: +la.toFixed(6),
    lo: +lo.toFixed(6),
  });
  pinta();
  $("gs").textContent =
    "Vivienda marcada en el mapa. Para cambiarla, marque otro lugar.";
}
function geo() {
  if (vigilaGeo !== null || leePerfil().ubic === false) return;
  if (!navigator.geolocation) {
    $("gs").textContent = "Su navegador no permite obtener la ubicación.";
    return;
  }
  vigilaGeo = navigator.geolocation.watchPosition(
    (p) => {
      const a = [p.coords.latitude, p.coords.longitude],
        first = !posicion;
      posicion = { la: a[0], lo: a[1] };
      if (first) resumenZ();
      if (!puntoUbicacion) {
        puntoUbicacion = L.circleMarker(a, {
          radius: 8,
          color: "#fff",
          weight: 3,
          fillColor: "#1D6FD6",
          fillOpacity: 1,
        }).addTo(mapa);
        circuloPrecision = L.circle(a, {
          radius: p.coords.accuracy,
          color: "#1D6FD6",
          weight: 1,
          fillOpacity: 0.1,
        }).addTo(mapa);
      } else {
        puntoUbicacion.setLatLng(a);
        circuloPrecision.setLatLng(a);
        circuloPrecision.setRadius(p.coords.accuracy);
      }
      if (first) {
        $("gs").textContent = "Ubicación en tiempo real activa (punto azul).";
        if (!casa()) mapa.setView(a, 16);
      }
    },
    (e) => {
      $("gs").textContent =
        e.code === 1
          ? "Permiso de ubicación denegado: actívelo en su navegador para verla en tiempo real. Aún puede marcar su vivienda con un clic."
          : "No se pudo obtener su ubicación en este momento.";
      vigilaGeo = null;
    },
    { enableHighAccuracy: true, maximumAge: 5000, timeout: 20000 },
  );
}
function stopGeo() {
  if (vigilaGeo !== null) {
    navigator.geolocation.clearWatch(vigilaGeo);
    vigilaGeo = null;
  }
  if (mapa && puntoUbicacion) {
    mapa.removeLayer(puntoUbicacion);
    mapa.removeLayer(circuloPrecision);
    puntoUbicacion = circuloPrecision = null;
  }
  posicion = null;
}
// 10. Zonas de peligro (son referenciales, no oficiales)
const zonasPeligro = [
  [
    "ven",
    "Ventanilla y Mi Perú (Callao)",
    "alto",
    -11.865,
    -77.12,
    4500,
    "Posible licuación del suelo y mucha autoconstrucción. Distritos priorizados por CENEPRED.",
  ],
  [
    "cho",
    "Chorrillos",
    "alto",
    -12.17,
    -77.01,
    3000,
    "Posible licuación del suelo. Distrito priorizado por CENEPRED.",
  ],
  [
    "ves",
    "Villa El Salvador",
    "alto",
    -12.215,
    -76.935,
    3800,
    "Entre los distritos con más viviendas expuestas a daño elevado (CISMID, CENEPRED).",
  ],
  [
    "sjl",
    "San Juan de Lurigancho",
    "alto",
    -11.98,
    -77.0,
    4500,
    "Suelo y laderas desfavorables: el movimiento podría ser el doble que en suelo firme (CISMID-UNI).",
  ],
  [
    "ind",
    "Independencia y Comas",
    "alto",
    -11.965,
    -77.05,
    4000,
    "El movimiento podría duplicarse respecto a suelos firmes (CISMID-UNI). Muchas laderas y autoconstrucción.",
  ],
  [
    "vmt",
    "Villa María del Triunfo y San Juan de Miraflores",
    "alto",
    -12.15,
    -76.95,
    4000,
    "Entre los distritos con mayor concentración de viviendas con daño elevado (CISMID).",
  ],
  [
    "ate",
    "Ate",
    "alto",
    -12.03,
    -76.92,
    4000,
    "Distrito priorizado por CENEPRED y señalado entre los menos seguros por CISMID.",
  ],
  [
    "cal",
    "Callao y La Punta",
    "alto",
    -12.06,
    -77.13,
    3000,
    "Alta exposición al peligro sísmico; zona costera, también expuesta a tsunami.",
  ],
  [
    "olv",
    "Los Olivos",
    "medio",
    -11.99,
    -77.075,
    2800,
    "Distrito priorizado por CENEPRED por población en riesgo alto.",
  ],
  [
    "pup",
    "Puente Piedra",
    "medio",
    -11.865,
    -77.075,
    3500,
    "Distrito priorizado por CENEPRED por población en riesgo alto.",
  ],
  [
    "lur",
    "Lurín",
    "medio",
    -12.275,
    -76.87,
    3000,
    "Distrito priorizado por CENEPRED por población en riesgo alto.",
  ],
  [
    "anc",
    "Ancón",
    "medio",
    -11.775,
    -77.17,
    3000,
    "Distrito priorizado por CENEPRED y señalado entre los menos seguros por CISMID.",
  ],
  [
    "cen",
    "Centro de Lima",
    "medio",
    -12.045,
    -77.03,
    1800,
    "Suelo firme, pero más del 80 % de las casonas antiguas tienen algún grado de riesgo.",
  ],
  [
    "se1",
    "Miraflores, San Isidro, Jesús María y Lince",
    "bajo",
    -12.095,
    -77.04,
    3300,
    "Suelo más firme según CISMID. Una vivienda mal construida igual puede fallar.",
  ],
  [
    "se2",
    "Magdalena, San Miguel, Pueblo Libre y Breña",
    "bajo",
    -12.075,
    -77.07,
    3000,
    "Suelo más firme según CISMID. Una vivienda mal construida igual puede fallar.",
  ],
];
const colorZona = { alto: "#D64533", medio: "#E8A317", bajo: "#2E9E5B" },
  textoZona = { alto: "#A5281B", medio: "#8A5A00", bajo: "#1E7B45" },
  ordenZona = { alto: 2, medio: 1, bajo: 0 };
let grupoZonas = null,
  capasZona = null;
const circulosZona = {};
const distancia = (a, b, c, d) => {
  const r = Math.PI / 180,
    x = (c - a) * r,
    y = (d - b) * r,
    h =
      Math.sin(x / 2) ** 2 +
      Math.cos(a * r) * Math.cos(c * r) * Math.sin(y / 2) ** 2;
  return 12742000 * Math.asin(Math.sqrt(h));
};
function zonaDe(la, lo) {
  let b = null;
  zonasPeligro.forEach((z) => {
    if (
      distancia(la, lo, z[3], z[4]) <= z[5] &&
      (!b || ordenZona[z[2]] > ordenZona[b[2]])
    )
      b = z;
  });
  return b;
}
function dibujaZonas() {
  if (grupoZonas) return;
  capasZona = {
    alto: L.layerGroup(),
    medio: L.layerGroup(),
    bajo: L.layerGroup(),
  };
  grupoZonas = L.layerGroup([capasZona.alto, capasZona.medio, capasZona.bajo]);
  [...zonasPeligro]
    .sort((a, b) => ordenZona[a[2]] - ordenZona[b[2]])
    .forEach((z) => {
      const n = z[2],
        G = capasZona[n];
      circulosZona[z[0]] = L.circle([z[3], z[4]], {
        radius: z[5],
        color: colorZona[n],
        weight: 2,
        fillColor: colorZona[n],
        fillOpacity: 0.22,
        dashArray: n === "bajo" ? "6 6" : null,
      })
        .addTo(G)
        .bindPopup(
          `<b>${niveles[n][1]} ${z[1]}</b><br>${niveles[n][0]}<br>${z[6]}`,
        );
      L.marker([z[3], z[4]], {
        icon: L.divIcon({
          className: "",
          iconSize: [26, 26],
          html: `<span class="zi" style="--c:${textoZona[n]}" aria-hidden="true">${niveles[n][1]}</span>`,
        }),
        keyboard: false,
        interactive: false,
      }).addTo(G);
    });
  aplicaFiltros();
  if ($("zt").checked) grupoZonas.addTo(mapa);
}
function aplicaFiltros() {
  if (!capasZona) return;
  ["alto", "medio", "bajo"].forEach((n) => {
    if ($("f_" + n).checked) grupoZonas.addLayer(capasZona[n]);
    else grupoZonas.removeLayer(capasZona[n]);
  });
}
function listaZonas() {
  $("zlist").innerHTML = [...zonasPeligro]
    .sort((a, b) => ordenZona[b[2]] - ordenZona[a[2]])
    .map(
      (z) =>
        `<li><button type="button" class="zb" data-zid="${z[0]}" style="--c:${textoZona[z[2]]}"><b>${niveles[z[2]][1]} ${z[1]}</b><small>${niveles[z[2]][0]} · ${z[6]}</small></button></li>`,
    )
    .join("");
}
function resumenZ() {
  const h = casa(),
    p = h || posicion,
    z = p ? zonaDe(p.la, p.lo) : null,
    nA = zonasPeligro.filter((x) => x[2] === "alto").length,
    col = z ? textoZona[z[2]] : "#0B3C5D",
    cd = (ic, c, l, v, x = "") =>
      `<div class="sc2"><span class="ib" style="--c:${c}"><svg class="i" aria-hidden="true"><use href="#i-${ic}"/></svg></span><div><small>${l}</small><b style="--c:${c}">${v}</b>${x}</div></div>`;
  $("mz").innerHTML =
    cd(
      "pin",
      col,
      h
        ? "Su vivienda está en"
        : p
          ? "Su ubicación actual está en"
          : "Su ubicación",
      z
        ? niveles[z[2]][1] + " " + z[1]
        : p
          ? "Fuera de las zonas marcadas"
          : "Sin marcar",
    ) +
    cd(
      "shield",
      col,
      "Nivel de peligro de la zona",
      z ? niveles[z[2]][1] + " " + niveles[z[2]][0] : "—",
      z ? `<small>${z[6]}</small>` : "",
    ) +
    cd("bolt", "#A5281B", "Zonas de peligro alto en el mapa", "" + nA);
  cercanas();
}
function cercanas() {
  const p = casa() || posicion,
    el = $("zc");
  if (!p) {
    el.innerHTML =
      '<p class="vacz">Marque su vivienda o permita el acceso a su ubicación para ver las zonas de peligro más cercanas.</p>';
    return;
  }
  el.innerHTML =
    '<ul class="zlist">' +
    zonasPeligro
      .map((z) => [z, Math.max(0, distancia(p.la, p.lo, z[3], z[4]) - z[5])])
      .sort((x, y) => x[1] - y[1])
      .slice(0, 5)
      .map(
        ([z, d]) =>
          `<li><button type="button" class="zb" data-zid="${z[0]}" style="--c:${textoZona[z[2]]}"><b>${niveles[z[2]][1]} ${z[1]}</b><small>${niveles[z[2]][0]} · ${d === 0 ? "Usted está dentro de esta zona" : "a " + (d / 1000).toFixed(1) + " km"}</small></button></li>`,
      )
      .join("") +
    "</ul>";
}
const irZ = (e) => {
  const b = e.target.closest("[data-zid]");
  if (!b || !mapa) return;
  const z = zonasPeligro.find((x) => x[0] === b.dataset.zid),
    dl = z[5] / 111320,
    dn = dl / Math.cos((z[3] * Math.PI) / 180);
  mapa.fitBounds([
    [z[3] - dl, z[4] - dn],
    [z[3] + dl, z[4] + dn],
  ]);
  if (circulosZona[z[0]]) circulosZona[z[0]].openPopup();
  $("gs").textContent =
    "Mostrando en el mapa: " + z[1] + ". " + niveles[z[2]][0] + ".";
};
$("zlist").onclick = irZ;
$("zc").onclick = irZ;
$("zt").onchange = () => {
  if (!mapa || !grupoZonas) return;
  if ($("zt").checked) grupoZonas.addTo(mapa);
  else mapa.removeLayer(grupoZonas);
};
listaZonas();
["alto", "medio", "bajo"].forEach(
  (n) => ($("f_" + n).onchange = aplicaFiltros),
);
const cierraF = () => {
  $("mfp").hidden = true;
  $("mf").setAttribute("aria-expanded", "false");
};
$("mf").onclick = () => {
  const o = $("mfp").hidden;
  $("mfp").hidden = !o;
  $("mf").setAttribute("aria-expanded", o);
};
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !$("mfp").hidden) {
    cierraF();
    $("mf").focus();
  }
});
document.addEventListener("click", (e) => {
  if (!$("mfp").hidden && !e.target.closest(".fil")) cierraF();
});
$("mu").onclick = () => {
  if (posicion && mapa) {
    mapa.setView([posicion.la, posicion.lo], 16);
    $("gs").textContent = "Mostrando su ubicación actual.";
  } else {
    $("gs").textContent =
      "Buscando su ubicación… permita el acceso en su navegador.";
    geo();
  }
};
$("mr").onclick = () => {
  resumenZ();
  $("gs").textContent = "Zonas cercanas actualizadas.";
};
$("zv").onclick = () => {
  const o = $("zall").hidden;
  $("zall").hidden = !o;
  $("zv").setAttribute("aria-expanded", o);
  $("zv").textContent = o ? "Ver menos" : "Ver todas las zonas";
};
async function mapaP() {
  muestraError("mm", "");
  $("gs").textContent = "Cargando mapa…";
  try {
    await cargaLeaf();
  } catch {
    $("gs").textContent = "";
    muestraError(
      "mm",
      "No se pudo cargar el mapa. El mapa en tiempo real necesita conexión a internet.",
    );
    return;
  }
  const h = casa();
  if (!mapa) {
    mapa = L.map("mapa").setView(
      h ? [h.la, h.lo] : [-12.0464, -77.0428],
      h ? 17 : 11,
    );
    const rel = L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
        {
          maxZoom: 19,
          attribution:
            "Tiles © Esri — Source: Esri, HERE, Garmin, © OpenStreetMap contributors, and the GIS user community",
        },
      ).addTo(mapa),
      calles = L.tileLayer(
        "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png",
        {
          subdomains: "abcd",
          maxZoom: 20,
          attribution: "© OpenStreetMap contributors © CARTO",
        },
      ),
      sat = L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
        {
          maxNativeZoom: 19,
          maxZoom: 20,
          attribution: "Imágenes © Esri, Maxar, Earthstar Geographics",
        },
      );
    L.control
      .layers({ Relieve: rel, "Calles nítidas": calles, Satélite: sat }, null, {
        position: "topright",
      })
      .addTo(mapa);
    let ba = 0,
      fl = false;
    mapa.on("baselayerchange", () => {
      if (!fl) ba = 0;
    });
    const chk = () => {
      const z = mapa.getZoom();
      if (z >= 16 && mapa.hasLayer(rel)) {
        fl = true;
        mapa.removeLayer(rel);
        calles.addTo(mapa);
        fl = false;
        ba = 1;
      } else if (z < 16 && ba && mapa.hasLayer(calles)) {
        fl = true;
        mapa.removeLayer(calles);
        rel.addTo(mapa);
        fl = false;
        ba = 0;
      }
    };
    mapa.on("zoomend", chk);
    chk();
    dibujaZonas();
    mapa.on("click", (e) => marca(e.latlng.lat, e.latlng.lng));
  }
  setTimeout(() => mapa.invalidateSize(), 60);
  $("gs").textContent = h
    ? "Mapa listo. Su vivienda está marcada."
    : "Mapa listo. Haga clic donde vive para marcar su vivienda.";
  pinta();
  geo();
}
$("mc1").onclick = () => {
  if (!mapa) return;
  const c = mapa.getCenter();
  marca(c.lat, c.lng);
};
$("mc2").onclick = () =>
  posicion
    ? marca(posicion.la, posicion.lo)
    : ($("gs").textContent =
        "Aún no hay ubicación en tiempo real. Permita el acceso a la ubicación en su navegador.");
$("mc3").onclick = () => {
  const h = casa();
  if (h && mapa) mapa.setView([h.la, h.lo], 17);
  else $("gs").textContent = "Todavía no marcó su vivienda.";
};
$("mc4").onclick = () => {
  localStorage.removeItem("bs_casa_" + sesion.correo);
  pinta();
  $("gs").textContent = "Marca quitada.";
};
// 11. Mis zonas y dibujo de la casa
const pisosN = () =>
  Math.min(4, Math.max(1, +leer("bs_pisos_" + sesion.correo) || 1));
const pisosTxt = (n) => (n > 3 ? "4 o más" : n) + (n > 1 ? " pisos" : " piso");
const pisosHTML = (id) => {
  const n = pisosN();
  return `<fieldset class="zr"><legend>¿Cuántos pisos tiene su vivienda?</legend><div>${[1, 2, 3, 4].map((p) => `<label class="pl"><input type="radio" name="pisos_${id}" value="${p}" ${n === p ? "checked" : ""}><span style="--c:#0B3C5D">${p === 4 ? "4 o más" : p + (p === 1 ? " piso" : " pisos")}</span></label>`).join("")}</div></fieldset>`;
};
const dibujaCasa = (Zs, np = 1, u = "a") => {
  const H = 66,
    g = 262,
    tY = g - np * H,
    vt = tY - 70,
    vh = 318 - vt,
    id = (n) => n + u;
  const R = (x, y, w, h, f, e = "") =>
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${e}/>`,
    P = (d, f, e = "") => `<path d="${d}" fill="${f}" ${e}/>`,
    L = (d, c, w = 1) =>
      P(
        d,
        "none",
        `stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`,
      );
  // el color del estado va como una capa encima del material
  const T = (k, d) =>
    Zs[k] === undefined
      ? ""
      : P(d, coloresEstado[Zs[k]], `opacity="${Zs[k] === 2 ? 0.38 : 0.28}"`) +
        L(d, coloresEstado[Zs[k]], 1.8);
  const rd_ = (x, y, w, h) => `M${x} ${y}h${w}v${h}h${-w}z`;
  const vent = (x, y) =>
    R(x - 2, y - 2, 42, 34, "#E9E4DA") +
    R(x, y, 38, 30, `url(#${id("vi")})`, 'stroke="#5B4636" stroke-width="2"') +
    L(`M${x + 19} ${y}v30`, "#5B4636", 2) +
    L(
      `M${x + 6} ${y}v30M${x + 12} ${y}v30M${x + 26} ${y}v30M${x + 32} ${y}v30M${x} ${y + 10}h38M${x} ${y + 20}h38`,
      "#39424C",
      0.8,
    ) +
    R(x - 4, y + 31, 46, 4, "#BDB7AC");
  let mu = "",
    co = "",
    es = "",
    dmu = "",
    dco = "",
    des = "";
  for (let i = 0; i < np; i++) {
    const bt = g - i * H,
      t = bt - H;
    mu +=
      R(56, t, 214, H, `url(#${id("la")})`) +
      P(`M270 ${t}l26 -14v${H}l-26 14z`, `url(#${id("la")})`) +
      P(`M270 ${t}l26 -14v${H}l-26 14z`, "#2A1408", 'opacity=".28"') +
      vent(76, t + 17) +
      vent(212, t + 17) +
      R(279, t + 14, 9, 18, "#7E97A8", 'stroke="#5B4636" stroke-width="1.5"');
    if (i === 0)
      mu +=
        R(143, bt - 50, 40, 50, "#E9E4DA") +
        R(146, bt - 47, 34, 47, "#35536B") +
        L(
          `M152 ${bt - 40}h22v14h-22zM152 ${bt - 20}h22v13h-22z`,
          "#6F8CA3",
          1.2,
        ) +
        `<circle cx="175" cy="${bt - 24}" r="2" fill="#E8D9A8"/>` +
        R(138, bt - 3, 50, 5, "#A9A296");
    else mu += vent(144, t + 17);
    dmu +=
      T("mu", rd_(56, t, 214, H)) + T("mu", `M270 ${t}l26 -14v${H}l-26 14z`);
    if (Zs.mu === 2)
      dmu += L(
        `M118 ${t + 12}l8 9-3 8 9 9-2 9 8 11M252 ${t + 14}l-6 12 6 7-5 15`,
        "#1E0F08",
        1.8,
      );
    else if (Zs.mu === 1 && i === 0)
      dmu += L(`M120 ${bt - 34}l5 8-3 7 5 9`, "#2E1A0E", 1.2);
    [56, 127, 189, 260].forEach((x) => {
      co += R(x, t, 10, H, `url(#${id("co")})`);
      dco += T("co", rd_(x, t, 10, H));
      if (Zs.co === 2 && (x === 127 || x === 260))
        dco += L(
          `M${x + 3} ${bt - 26}v18M${x + 7} ${bt - 24}v16`,
          "#7A3410",
          1.6,
        );
    });
    co += P(`M296 ${t - 14}h-6v${H}l6 -3z`, "#8F9396");
    if (i < np - 1) {
      co +=
        R(52, t - 4, 218, 8, "#B9BCBB") +
        P(`M270 ${t - 4}l26 -14v8l-26 14z`, "#94979A");
      dco += T("co", rd_(52, t - 4, 218, 8));
    }
    // escalera exterior, cambia de lado en cada piso
    const izq = i % 2 === 0,
      x0 = izq ? 352 : 300,
      s = izq ? -1 : 1,
      n = 8,
      dx = 52 / n,
      dy = H / n;
    let d = `M${x0} ${bt}`;
    for (let k = 0; k < n; k++) d += `v${-dy}h${s * dx}`;
    d += `v10L${x0 + s * 10} ${bt}z`;
    es +=
      P(d, "#B4B1AA", 'stroke="#7F7C76" stroke-width="1"') +
      L(`M${x0} ${bt - 24}L${x0 + s * 52} ${t - 24}`, "#2F3A45", 2.2) +
      [0, 0.33, 0.66, 1]
        .map((f) =>
          L(
            `M${x0 + s * 52 * f} ${bt - H * f - 24}v${f === 0 ? 24 : 18}`,
            "#2F3A45",
            1.3,
          ),
        )
        .join("");
    des += T("es", d);
    if (i > 0) {
      es +=
        R(70, bt - 3, 60, 6, "#B9B6AF") +
        L(
          `M72 ${bt - 21}h56M72 ${bt - 21}v18M86 ${bt - 21}v18M100 ${bt - 21}v18M114 ${bt - 21}v18M128 ${bt - 21}v18`,
          "#2F3A45",
          1.6,
        );
      des += T("es", rd_(70, bt - 21, 60, 24));
    }
  }
  const losa = `M50 ${tY - 10}h222v12h-222z`,
    losaS = `M272 ${tY - 10}l28 -15v12l-28 15z`,
    losaT = `M50 ${tY - 10}l28 -15h222l-28 15z`;
  let te = P(losaT, "#CFCDC7") + P(losa, "#B9BCBB") + P(losaS, "#94979A"),
    dte = T("te", losaT) + T("te", losa) + T("te", losaS);
  if (Zs.te >= 1)
    dte +=
      `<ellipse cx="206" cy="${tY - 17}" rx="16" ry="4" fill="#4E4632" opacity=".55"/>` +
      L(`M96 ${tY + 1}v9M101 ${tY + 1}v5`, "#5B6E7A", 1.5);
  const fierros = [64, 134, 196, 266]
    .map((x) =>
      L(`M${x} ${tY - 14}v-17l4 -3M${x + 5} ${tY - 14}v-13`, "#7A4A2B", 1.4),
    )
    .join("");
  const tanque =
    R(98, tY - 24, 34, 5, "#7D8288") +
    R(100, tY - 54, 30, 31, "#2C3238", 'rx="5"') +
    L(`M101 ${tY - 44}h28M101 ${tY - 34}h28`, "#525B64", 1.4) +
    `<ellipse cx="115" cy="${tY - 54}" rx="13" ry="4" fill="#454D55"/>`;
  const zapatas = [56, 127, 189, 260]
      .map(
        (x) =>
          R(x - 2, g + 12, 14, 14, "#9A9C99") +
          R(x - 9, g + 26, 28, 9, "#8B8D8A"),
      )
      .join(""),
    suelo = rd_(0, g + 8, 360, vh + vt - g - 8);
  return `<svg viewBox="0 ${vt} 360 ${vh}" class="casa" aria-hidden="true"><defs>
<linearGradient id="${id("sk")}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B9CFE0"/><stop offset="1" stop-color="#EEF2F4"/></linearGradient>
<linearGradient id="${id("co")}" x1="0" x2="1"><stop offset="0" stop-color="#C9CBC8"/><stop offset="1" stop-color="#9EA19F"/></linearGradient>
<linearGradient id="${id("vi")}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#B8D0DD"/><stop offset="1" stop-color="#4F6D82"/></linearGradient>
<pattern id="${id("la")}" width="18" height="12" patternUnits="userSpaceOnUse"><rect width="18" height="12" fill="#CDBFAE"/><path d="M0 .8h8.2v4.6H0zM9.8 .8H18v4.6H9.8zM.8 6.8h16.4v4.4H.8z" fill="#B4603F"/><path d="M1 1.4h6M11 7.5h5" stroke="#C97A55" stroke-width=".8"/></pattern></defs>
${R(0, vt, 360, vh, `url(#${id("sk")})`)}
${P(`M0 ${g}V${g - 52}L38 ${g - 76}L84 ${g - 50}L140 ${g - 88}L214 ${g - 46}L292 ${g - 80}L360 ${g - 50}V${g}Z`, "#C3BBAE", 'opacity=".65"')}
<g data-z="ci"><title>Cimientos y suelo</title>${R(0, g, 360, 8, "#A8A59D")}${P(suelo, "#9C7A58")}${L(`M20 ${g + 22}h6M96 ${g + 40}h5M166 ${g + 24}h7M232 ${g + 44}h5M318 ${g + 28}h8M44 ${g + 46}h4`, "#C2A383", 2.5)}${zapatas}${R(52, g - 2, 218, 14, "#A9ACAA")}${P(`M270 ${g - 2}l26 -14v14l-26 14z`, "#8B8E8D")}${[56, 127, 189, 260].map((x) => T("ci", rd_(x - 2, g + 12, 14, 14)) + T("ci", rd_(x - 9, g + 26, 28, 9))).join("")}${T("ci", rd_(52, g - 2, 218, 14))}</g>
<g data-z="mu"><title>Muros</title>${mu}${dmu}</g><g data-z="co"><title>Columnas y vigas</title>${co}${dco}</g>
<g data-z="te"><title>Techo o losa</title>${te}${dte}</g><g data-z="es"><title>Escalera y balcones</title>${es}${des}</g>
${fierros}${tanque}</svg>`;
};
function zonas() {
  const Zs = estadoZonas(),
    nt = leer("bs_notas_" + sesion.correo) || {},
    v = Object.values(Zs),
    g = v.length ? v.reduce((a, b) => a + b, 0) / v.length : null,
    n = g === null ? null : g >= 1.3 ? "alto" : g >= 0.6 ? "medio" : "bajo";
  $("sg").innerHTML =
    `<div class="sc">Estado general<b>${n ? niveles[n][1] + " " + niveles[n][0] : "Sin marcar"}</b></div><div class="sc">Zonas en rojo<b>${v.filter((x) => x === 2).length}</b></div><div class="sc">Zonas en amarillo<b>${v.filter((x) => x === 1).length}</b></div><div class="sc">Zonas revisadas<b>${v.length} de 5</b></div>`;
  const np = pisosN();
  $("hc").innerHTML =
    dibujaCasa(Zs, np, "a") + `<p class="hcap">Vivienda de ${pisosTxt(np)}</p>`;
  $("pz").innerHTML = pisosHTML("z");
  $("zl").innerHTML = Object.entries(nombresZona)
    .map(
      ([k, t]) =>
        `<fieldset class="zr"><legend>${t}</legend><div>${estados.map((e, j) => `<label class="pl"><input type="radio" name="z_${k}" value="${j}" ${Zs[k] === j ? "checked" : ""}><span style="--c:${e[3]}">${e[1]} ${e[2]}</span></label>`).join("")}</div><details data-g="${k}" ${abiertos.has(k) ? "open" : ""}><summary>¿Qué revisar?</summary><ul>${guiaZona[k].map((x) => `<li>${x}</li>`).join("")}</ul></details><label class="nl">Mis observaciones<textarea data-nota="${k}" maxlength="300" placeholder="Ej.: grieta junto a la ventana, vista en noviembre">${escapa(nt[k] || "")}</textarea></label></fieldset>`,
    )
    .join("");
}
$("zl").addEventListener("change", (e) => {
  const n = e.target.name;
  if (n && n.startsWith("z_")) {
    const Zs = estadoZonas();
    Zs[n.slice(2)] = +e.target.value;
    guardaEstadoZonas(Zs);
    const f = document.activeElement;
    zonas();
    const b = document.querySelector(`[name=${n}][value="${e.target.value}"]`);
    if (b) b.focus();
  }
});
// 12. Guía y notas por zona
const guiaZona = {
  mu: [
    "Grietas, sobre todo diagonales o en X",
    "Muros inclinados o abombados",
    "Humedad, salitre o ladrillos que se deshacen",
  ],
  co: [
    "Fisuras en la unión de columnas y vigas",
    "Fierro oxidado o a la vista",
    "Concreto con huecos o desprendido",
  ],
  te: [
    "Goteras o manchas de agua",
    "Losa combada o fisurada",
    "Peso excesivo en la azotea",
  ],
  ci: [
    "Pisos hundidos o desniveles",
    "Puertas o ventanas que ya no cierran",
    "Rellenos, laderas o filtraciones junto a la base",
  ],
  es: [
    "Fisuras donde la escalera se une al muro",
    "Balcones inclinados o sin apoyo",
    "Barandas sueltas u oxidadas",
  ],
};
const abiertos = new Set();
$("zl").addEventListener("input", (e) => {
  const k = e.target.dataset.nota;
  if (!k) return;
  const o = leer("bs_notas_" + sesion.correo) || {};
  o[k] = e.target.value;
  guardar("bs_notas_" + sesion.correo, o);
});
$("zl").addEventListener(
  "toggle",
  (e) => {
    const k = e.target.dataset.g;
    if (k) e.target.open ? abiertos.add(k) : abiertos.delete(k);
  },
  true,
);
const escapa = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;");
// 13. Nueva evaluación
function inicioE() {
  if (vieneDeInicio) {
    vieneDeInicio = false;
    return paso();
  }
  evalActual = null;
  const bo = leer("bs_borr_" + sesion.correo),
    pend = bo && evaluaciones[bo.s]
      ? `<div class="pend" data-hu="US12" role="status"><p><b>Tiene una evaluación sin terminar.</b> ${evaluaciones[bo.s].n}, pregunta ${bo.n + 1} de ${evaluaciones[bo.s].q.length}. ¿Desea continuar donde se quedó?</p><div class="acc"><button type="button" class="btn sec" id="bdes">Descartar</button><button type="button" class="btn" id="bcon">Continuar</button></div></div>`
      : "";
  $("caja").innerHTML =
    pend +
    `<h2 class="sh">Elija el tipo de evaluación</h2>` +
    evaluaciones
      .map(
        (s, k) =>
          `<button type="button" class="op tipo" data-s="${k}"><span><b>${s.n}</b><br><small>${s.d}${s.z ? " Actualiza la zona «" + nombresZona[s.z] + "»." : ""}</small></span></button>`,
      )
      .join("");
  if (pend) {
    $("bcon").onclick = () => {
      evalActual = evaluaciones[bo.s];
      numPregunta = bo.n;
      respuestas = bo.r || {};
      fotos = [];
      paso();
    };
    $("bdes").onclick = () => {
      localStorage.removeItem("bs_borr_" + sesion.correo);
      inicioE();
    };
  }
}
// Ilustraciones de referencia para comparar grietas (US02)
const refGrieta = (k) =>
  `<svg class="refg" viewBox="0 0 64 44" aria-hidden="true"><rect x="1" y="1" width="62" height="42" rx="4" fill="#efe6dc" stroke="#b9a48f"/>${[0, 1, 2, 3].map((f) => `<line x1="1" y1="${11 * f + 11}" x2="63" y2="${11 * f + 11}" stroke="#d2c2b0"/>`).join("")}${k === 1 ? '<path d="M30 6l3 9-2 8 3 9-2 7" fill="none" stroke="#6b5a4a" stroke-width="1.2"/>' : k === 2 ? '<path d="M8 6l14 12 6 2 12 12 14 8M54 6L40 18l-6 2-12 12L10 40" fill="none" stroke="#5a2a1a" stroke-width="3"/>' : ""}</svg>`;
function paso() {
  const q = evalActual.q,
    p = q[numPregunta],
    conRef = /grietas/i.test(p.t) && p.o.length === 3;
  // Guardado automático del avance (US12)
  guardar("bs_borr_" + sesion.correo, {
    s: evaluaciones.indexOf(evalActual),
    n: numPregunta,
    r: respuestas,
  });
  $("caja").innerHTML =
    `<p style="margin:0;color:var(--ts)">${evalActual.n} · Pregunta ${numPregunta + 1} de ${q.length}</p>
<div class="prog" role="progressbar" aria-valuemin="0" aria-valuemax="${q.length}" aria-valuenow="${numPregunta + 1}"><i style="width:${((numPregunta + 1) / q.length) * 100}%"></i></div>
<form id="fp" novalidate><p id="ep" class="err" role="alert"></p><fieldset><legend>${p.t}</legend>
${conRef ? '<p class="mut" style="margin:-6px 0 12px">Compare con las imágenes y elija la más parecida a lo que ve.</p>' : ""}${p.o.map((o, k) => `<label class="op${conRef ? " ref" : ""}"${conRef ? ' data-hu="US02"' : ""}><input type="radio" name="q" value="${k}" ${respuestas[numPregunta] === k ? "checked" : ""}>${conRef ? refGrieta(k) : ""}<span>${o[0]}</span></label>`).join("")}</fieldset>
<div class="acc"><button type="button" class="btn sec" id="atras">Atrás</button><button class="btn">${numPregunta === q.length - 1 ? "Continuar" : "Siguiente"}</button></div></form>`;
  $("atras").onclick = () =>
    numPregunta ? (numPregunta--, paso()) : inicioE();
  $("fp").onsubmit = (e) => {
    e.preventDefault();
    const v = new FormData(e.target).get("q");
    if (v === null)
      return muestraError("ep", "Elija una opción para continuar.");
    respuestas[numPregunta] = +v;
    numPregunta < q.length - 1 ? (numPregunta++, paso()) : fotosP();
  };
  const l = $("caja").querySelector("legend");
  l.tabIndex = -1;
  l.focus();
}
const comprimeFoto = (f) =>
  new Promise((r) => {
    const im = new Image(),
      u = URL.createObjectURL(f);
    im.onload = () => {
      const s = Math.min(1, 640 / Math.max(im.width, im.height)),
        c = document.createElement("canvas");
      c.width = im.width * s;
      c.height = im.height * s;
      c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
      URL.revokeObjectURL(u);
      r(c.toDataURL("image/jpeg", 0.6));
    };
    im.onerror = () => r(null);
    im.src = u;
  });
const pv = () => {
  $("pv").innerHTML = fotos
    .map(
      (f, k) =>
        `<figure><img src="${f}" alt="Foto ${k + 1} de la evaluación"><button type="button" class="btn sec" data-rf="${k}" aria-label="Quitar foto ${k + 1}">Quitar</button></figure>`,
    )
    .join("");
};
function fotosP() {
  $("caja").innerHTML =
    `<h2 class="sh" id="fh" tabindex="-1">Fotos de respaldo (opcional)</h2><p class="mut">Hasta 3 fotos de las grietas o de la zona revisada. Se guardan solo en este dispositivo.</p>
<div class="campo"><label for="ph">Elegir fotos</label><input id="ph" type="file" accept="image/*" multiple></div><p id="ef" class="err" role="alert"></p><div id="pv" class="fotos"></div>
<div class="acc"><button type="button" class="btn sec" id="atras">Atrás</button><button type="button" class="btn" id="ver">Ver resultado</button></div>`;
  pv();
  $("fh").focus();
  $("atras").onclick = () => {
    numPregunta = evalActual.q.length - 1;
    paso();
  };
  $("ver").onclick = fin;
  $("ph").onchange = async (e) => {
    muestraError("ef", "");
    for (const f of e.target.files) {
      if (fotos.length >= 3) {
        muestraError("ef", "Máximo 3 fotos.");
        break;
      }
      const d = await comprimeFoto(f);
      if (!d) {
        muestraError("ef", "No se pudo leer una de las imágenes.");
        continue;
      }
      fotos.push(d);
      const cq = await calidadFoto(d);
      if (!cq.ok)
        muestraError(
          "ef",
          `La foto ${fotos.length} ${cq.motivo}. Si puede, quítela y tómela de nuevo con más luz y sin mover el teléfono.`,
        );
    }
    e.target.value = "";
    pv();
  };
}
function fin() {
  const q = evalActual.q,
    pts = q.reduce((s, p, k) => s + p.o[respuestas[k]][1], 0),
    mx = q.length * 2,
    r = pts / mx,
    n = r >= 0.58 ? "alto" : r >= 0.33 ? "medio" : "bajo",
    d = niveles[n],
    rec = q.map((p, k) => p.o[respuestas[k]][2]).filter(Boolean);
  let zm = "";
  if (evalActual.z) {
    const Zs = estadoZonas();
    Zs[evalActual.z] = nivelNum[n];
    guardaEstadoZonas(Zs);
    zm = `<p class="nota">La zona «${nombresZona[evalActual.z]}» quedó marcada en ${estados[nivelNum[n]][0].toLowerCase()} en «Mis zonas».</p>`;
  }
  const e = {
    t: "e",
    ts: Date.now(),
    rec,
    f: new Date().toLocaleString("es-PE"),
    n,
    pts,
    m: mx,
    s: evalActual.n,
    ph: fotos,
    off: !navigator.onLine,
  };
  let ok = guardaHistorial(e),
    sf = false;
  if (!ok && e.ph.length) {
    e.ph = [];
    ok = guardaHistorial(e);
    sf = ok;
  }
  if (ok) localStorage.removeItem("bs_borr_" + sesion.correo);
  $("caja").innerHTML =
    `<div id="rs" tabindex="-1" aria-live="polite">${ok ? "" : '<p class="err" role="alert">No se pudo guardar: el almacenamiento del dispositivo está lleno.</p>'}${sf ? '<p class="err" role="alert">Las fotos no cupieron y no se guardaron; el resultado sí.</p>' : ""}
 <div class="res R-${n}"><span class="ic" aria-hidden="true">${d[1]}</span><div><h2>${d[0]}</h2><p><b>${d[2]}</b> · ${evalActual.n} · ${pts} de ${mx} puntos</p><p>${d[3]}</p></div></div>
 <div class="medidor" aria-hidden="true"><span class="a"></span><span class="b"></span><span class="c"></span><b style="left:${r * 100}%"></b></div><div class="leyenda" aria-hidden="true"><span>Bajo</span><span>Medio</span><span>Alto</span></div>
 ${zm}<h3>Recomendaciones</h3>${rec.length ? `<ul class="rec">${rec.map((x) => `<li>${x}</li>`).join("")}</ul>` : "<p>No se detectaron puntos críticos con las respuestas dadas.</p>"}
 ${e.ph.length ? `<div class="fotos">${e.ph.map((f, k) => `<img src="${f}" alt="Foto ${k + 1} de la evaluación">`).join("")}</div>` : ""}
 <p class="nota">Resultado preliminar y orientativo. No reemplaza la revisión de un ingeniero.${navigator.onLine ? "" : " Sin conexión: se guardó en este dispositivo."}</p>
 <div class="acc"><button class="btn sec" id="hz">Ver mis zonas</button><button class="btn sec" id="comp" data-hu="US13">Compartir resumen</button><button class="btn na" id="otra">Nueva evaluación</button></div><p id="cmsg" class="mut" role="status"></p></div>`;
  $("rs").focus();
  $("comp").onclick = () =>
    compartir(
      `BuildSafe · ${evalActual.n} (${e.f.split(",")[0]})\nResultado: ${d[0]} · ${d[2]}.\n${rec.length ? "Qué hacer:\n- " + rec.join("\n- ") : "No se detectaron puntos críticos."}\nResultado preliminar y orientativo: no reemplaza la revisión de un ingeniero.`,
      "cmsg",
    );
  $("otra").onclick = inicioE;
  $("hz").onclick = () => tab("Z");
}
// 14. Simulador de costos
function costos() {
  $("km").textContent = "";
  $("kl").innerHTML = obras
    .map((k) => {
      const q = partidas[k[0]] || {};
      return `<div class="kr"><label class="kc"><input type="checkbox" data-k="${k[0]}" ${q.on ? "checked" : ""}><span>${k[1]}</span></label><label>Cantidad (${k[2]})<input type="number" min="0" step="any" data-q="${k[0]}" value="${q.q ?? 1}"></label><label>S/ por ${k[2]}<input type="number" min="0" step="any" data-p="${k[0]}" value="${q.p ?? k[3]}"></label><b class="st" id="st_${k[0]}"></b></div>`;
    })
    .join("");
  calc();
}
function calc() {
  let t = 0;
  obras.forEach((k) => {
    const on = document.querySelector(`[data-k=${k[0]}]`).checked,
      q = +document.querySelector(`[data-q=${k[0]}]`).value || 0,
      p = +document.querySelector(`[data-p=${k[0]}]`).value || 0,
      v = on ? q * p : 0;
    partidas[k[0]] = { on, q, p };
    t += v;
    $("st_" + k[0]).textContent = on ? "S/ " + v.toFixed(2) : "—";
  });
  $("kt").innerHTML =
    `Subtotal: S/ ${t.toFixed(2)}<br>Imprevistos (10%): S/ ${(t * 0.1).toFixed(2)}<br><b>Total estimado: S/ ${(t * 1.1).toFixed(2)}</b>`;
}
$("kl").addEventListener("input", calc);
$("kl").addEventListener("change", calc);
$("ks").onclick = () => {
  const Zs = estadoZonas(),
    v = Object.values(Zs);
  if (!v.length) {
    $("km").textContent =
      "Primero marque sus zonas en «Mis zonas» para recibir una sugerencia.";
    return;
  }
  obras.forEach((k) => {
    partidas[k[0]] = {
      q: 1,
      p: k[3],
      ...partidas[k[0]],
      on: k[4] ? Zs[k[4]] >= 1 : v.includes(2),
    };
  });
  costos();
  $("km").textContent =
    "Se marcaron los trabajos de las zonas en amarillo o rojo. Ajuste las cantidades.";
};
// 15. Simulador sísmico
function simu() {
  const np = pisosN();
  $("sh").classList.remove("shake");
  $("sh").innerHTML =
    dibujaCasa(estadoZonas(), np, "b") +
    `<p class="hcap">Vivienda de ${pisosTxt(np)}</p>`;
  $("ps").innerHTML = pisosHTML("s");
  $("sres").innerHTML = "";
}
document.addEventListener("change", (e) => {
  const n = e.target.name;
  if (n && n.startsWith("pisos_")) {
    guardar("bs_pisos_" + sesion.correo, +e.target.value);
    n === "pisos_z" ? zonas() : simu();
    const b = document.querySelector(`[name=${n}][value="${e.target.value}"]`);
    if (b) b.focus();
  }
});
$("mg").oninput = (e) => ($("mv").textContent = (+e.target.value).toFixed(1));
$("sim").onclick = () => {
  const pis = pisosN(),
    Zs = estadoZonas(),
    ks = Object.keys(Zs),
    mag = +$("mg").value,
    v = ks.length ? ks.reduce((s, k) => s + Zs[k], 0) / ks.length / 2 : 0.5,
    d = Math.min(
      1,
      (((0.25 + 0.75 * v) * (mag - 4.5)) / 4) * (1 + (pis - 1) * 0.1),
    ),
    c = d < 0.25 ? 0 : d < 0.5 ? 1 : d < 0.75 ? 2 : 3,
    T = ["Daño leve", "Daño moderado", "Daño importante", "Daño severo"],
    M = [
      "Fisuras finas y caída de objetos.",
      "Fisuras en muros y daños en acabados.",
      "Grietas anchas en muros y columnas: riesgo para las personas.",
      "Posible colapso parcial o total: riesgo muy alto.",
    ],
    ex = Object.keys(nombresZona)
      .filter((k) => Zs[k] >= 1)
      .map((k) => nombresZona[k]),
    box = $("sh");
  box.style.setProperty(
    "--a",
    (2 + (mag - 5) * 2.5) * (1 + (pis - 1) * 0.25) + "px",
  );
  box.classList.remove("shake");
  void box.offsetWidth;
  box.classList.add("shake");
  $("sres").innerHTML =
    `<div class="res R-${["bajo", "medio", "alto", "alto"][c]}"><span class="ic" aria-hidden="true">${""}</span><div><h2>${T[c]}</h2><p>Magnitud ${mag.toFixed(1)}. ${M[c]}</p></div></div>
 <p>Vivienda de ${pisosTxt(pis)}${pis > 1 ? ": a más pisos, la estructura recibe más fuerza y se mueve más." : "."}</p><p>${ks.length ? (ex.length ? "Zonas más expuestas: " + ex.join(", ") + "." : "Todas sus zonas marcadas están en verde.") : "No ha marcado zonas: se usó un estado medio. Márquelas en «Mis zonas» para un resultado más ajustado."}</p>`;
  guardaHistorial({
    t: "s",
    f: new Date().toLocaleString("es-PE"),
    mag,
    c: T[c],
  });
};
// 16. Historial
function hist() {
  const H = leer("bs_h_" + sesion.correo) || [];
  $("lista").innerHTML = H.length
    ? H.map((h) =>
        h.t === "s"
          ? `<div class="item"><span>${h.f} · Simulación de sismo, magnitud ${h.mag.toFixed(1)}</span><span class="chip n">${h.c}</span></div>`
          : h.t === "r"
            ? `<div class="item"><span>${h.f} · Reporte: ${h.p}${h.off ? " · guardado sin conexión" : ""}</span><span class="chip n">Reporte</span>${(h.ph || []).length ? `<div class="fotos">${h.ph.map((f, k) => `<img src="${f}" alt="Foto ${k + 1} del reporte">`).join("")}</div>` : ""}</div>`
            : `<div class="item"><span>${h.f} · ${h.s || "Evaluación general"} · ${h.pts} de ${h.m || 12} puntos${h.off ? " · guardada sin conexión" : ""}</span><span class="chip R-${h.n}"><span aria-hidden="true">${niveles[h.n][1]}</span> ${niveles[h.n][0]}</span>${(h.ph || []).length ? `<div class="fotos">${h.ph.map((f, k) => `<img src="${f}" alt="Foto ${k + 1} de la evaluación">`).join("")}</div>` : ""}</div>`,
      ).join("")
    : `<div class="vacio"><p><b>Aún no tiene registros.</b></p><p>Sus evaluaciones y simulaciones aparecerán aquí.</p></div>`;
}
// 17. Mi perfil
const leePerfil = () => ({ ...(leer("bs_perfil_" + sesion.correo) || {}) }),
  guardaPerfil = (o) => guardar("bs_perfil_" + sesion.correo, o);
const nombreApellido = (p) => {
  const n = sesion.nombre.split(" ");
  return [p.nom ?? n[0], p.ape ?? n.slice(1).join(" ")];
};
const tema = () => document.body.classList.toggle("osc", !!leePerfil().oscuro),
  lado = () => {
    $("zs1").textContent = estadoVivienda().lb;
  };
const msg = (id, t, ok) => {
  const e = $(id);
  e.textContent = t;
  e.className = "pm " + (ok ? "ok" : "ko");
};
const ic = (n) =>
    `<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`,
  fl = (id, l, i, ph = "", t = "text", x = "") =>
    `<div class="fld"><label for="${id}">${l}</label><div class="inp">${ic(i)}<input id="${id}" type="${t}" placeholder="${ph}" ${x}>${t === "password" ? `<button type="button" class="ver" data-ver="${id}" aria-label="Mostrar contraseña">${ic("eye")}</button>` : ""}</div></div>`,
  hd = (t, d, i) =>
    `<div class="ph2"><div><h2>${t}</h2><p>${d}</p></div><span class="ibt">${ic(i)}</span></div>`,
  pw = (id, t, d, i) =>
    `<div class="pr"><span class="ibt">${ic(i)}</span><div><b>${t}</b><small>${d}</small></div><label class="sw"><input type="checkbox" id="${id}" aria-label="${t}"><span class="sl" aria-hidden="true"></span></label></div>`,
  bt = (t, i, x = "") =>
    `<div class="rowb"><button class="btn" ${x}>${ic(i)} ${t}</button></div>`;
function beep() {
  try {
    const a = new (window.AudioContext || window.webkitAudioContext)(),
      o = a.createOscillator(),
      g = a.createGain();
    o.type = "square";
    o.frequency.value = 880;
    g.gain.value = 0.08;
    o.connect(g);
    g.connect(a.destination);
    o.start();
    o.stop(a.currentTime + 0.35);
  } catch {}
}
function cabecera() {
  const p = leePerfil(),
    [a, b] = nombreApellido(p);
  $("cn").textContent = (a + " " + b).trim();
  $("cm").textContent = sesion.correo;
  $("cph").textContent = p.tel || "Sin celular";
  $("cdi").textContent = p.dir || "Sin dirección";
  $("cr").textContent = sesion.rol;
  $("av").innerHTML = p.foto
    ? `<img src="${p.foto}" alt="Foto de perfil">`
    : ic("user");
}
function armaPerfil() {
  $("pcont").innerHTML =
    `<div class="pc"><div class="avw"><div class="av" id="av"></div><label class="avb" for="cfoto" title="Cambiar foto">${ic("cam")}<span class="sr">Cambiar foto de perfil</span></label><input id="cfoto" type="file" accept="image/*" class="sr"></div>
<div class="pi2"><h2 id="cn"></h2><div class="cl"><span>${ic("mail")}<span id="cm"></span></span><span>${ic("phone")}<span id="cph"></span></span><span>${ic("pin")}<span id="cdi"></span></span></div><p class="mut" style="margin:8px 0 0;font-size:13px">Tu tipo de usuario se define al crear la cuenta y no puede modificarse directamente.</p></div><span class="rol">${ic("user")}<span id="cr"></span></span></div>
<div class="pg">
<form class="paso" id="fPer" novalidate>${hd("Información personal", "Actualiza tus datos personales.", "user")}<div class="f2">${fl("qn", "Nombres", "user", "", "text", 'autocomplete="given-name"')}${fl("qa", "Apellidos", "user", "", "text", 'autocomplete="family-name"')}${fl("qe", "Correo electrónico", "mail", "", "email", "disabled")}${fl("qt", "Número de celular", "phone", "9 dígitos", "tel", 'inputmode="numeric" maxlength="9"')}
<div class="fld"><label for="qr">Tipo de usuario</label><div class="inp">${ic("user")}<input id="qr" type="text" disabled></div></div>${fl("qd", "Dirección de residencia", "pin", "Distrito, calle…", "text", 'autocomplete="street-address"')}</div>
<p class="mut" style="font-size:13px;margin:10px 0 0">El tipo de usuario no puede modificarse directamente.</p><p class="pm" id="mPer" role="status"></p>${bt("Guardar cambios", "save")}</form>
<section class="paso" id="fPre">${hd("Preferencias", "Configura las notificaciones de BuildSafe.", "sliders")}${pw("tN", "Notificaciones de alertas", "Muestra recomendaciones y avisos en la campana. No controla el sonido.", "bell")}${pw("tS", "Sonido de emergencia", "Activa o silencia el tono de alertas y avisos, independientemente de mostrarlos.", "sound")}${pw("tU", "Permitir ubicación", "Usa tu ubicación en el mapa para mostrarte las zonas de peligro más cercanas.", "target")}${pw("tO", "Modo oscuro", "Usa una paleta oscura de bajo brillo en toda la aplicación.", "moon")}
<p class="pm" id="mPre" role="status"></p><div class="rowb"><button type="button" class="btn sec" id="bsn">${ic("sound")} Probar sonido</button></div></section>
<form class="paso" id="fCon" novalidate>${hd("Contactos de emergencia", "Guarda hasta dos contactos para tener sus datos disponibles durante una emergencia.", "book")}<div class="f2">${fl("c1n", "Nombre del contacto 1", "user")}${fl("c1t", "Celular del contacto 1", "phone", "9 dígitos", "tel", 'inputmode="numeric" maxlength="9"')}${fl("c2n", "Nombre del contacto 2 (opcional)", "user")}${fl("c2t", "Celular del contacto 2 (opcional)", "phone", "9 dígitos", "tel", 'inputmode="numeric" maxlength="9"')}</div>
<p class="mut" style="font-size:13px;margin:10px 0 0">Los contactos se guardan solo en este dispositivo. El envío directo de mensajes requiere una integración de mensajería configurada.</p><p class="pm" id="mCon" role="status"></p>${bt("Guardar contactos", "save")}</form>
<form class="paso" id="fSeg" novalidate>${hd("Seguridad", "Administra la contraseña de tu cuenta.", "lock")}${fl("sa", "Contraseña actual", "lock", "Ingresa tu contraseña actual", "password", 'autocomplete="current-password"')}<div style="height:12px"></div>${fl("sn", "Nueva contraseña", "key", "Mínimo 8 caracteres", "password", 'autocomplete="new-password"')}<div style="height:12px"></div>${fl("sc", "Confirmar nueva contraseña", "key", "Repite la nueva contraseña", "password", 'autocomplete="new-password"')}<p class="pm" id="mSeg" role="status"></p>${bt("Cambiar contraseña", "key")}</form>
<form class="paso" id="fDel" novalidate>${hd("Eliminar cuenta", "Elimina definitivamente tu perfil y tus datos personales de BuildSafe.", "trash")}<p class="mut" style="font-size:13px">Confirma tu identidad ingresando el DNI del titular y tu contraseña actual.</p><div class="f2">${fl("dn", "DNI del titular", "id", "8 dígitos", "text", 'inputmode="numeric" maxlength="8"')}${fl("dk", "Contraseña actual", "lock", "Ingresa tu contraseña actual", "password", 'autocomplete="current-password"')}</div>
<p class="mut" style="font-size:13px;margin:10px 0 0">Se borrarán tu perfil, tus zonas, tu historial y tus datos de este dispositivo. La eliminación es irreversible.</p><p class="pm" id="mDel" role="alert"></p>${bt("Eliminar mi cuenta", "trash")}</form>
<section class="paso">${hd("Privacidad y cuenta", "Administra las opciones relacionadas con tu cuenta.", "shield")}
<button type="button" class="lnk" id="lpd"><span class="ibt">${ic("lock")}</span><span><b>Protección de datos</b><small>Conoce el enfoque de privacidad de BuildSafe.</small></span>${ic("chev")}</button>
<div id="pdx" class="nota" hidden>BuildSafe guarda tu perfil, tus zonas y tu historial solo en este dispositivo. Las contraseñas se guardan cifradas (hash) y puedes borrar todo desde «Eliminar cuenta».</div>
<button type="button" class="lnk rj" id="lso"><span class="ibt">${ic("user")}</span><span><b>Cerrar sesión</b><small>Salir de tu cuenta en este dispositivo.</small></span>${ic("chev")}</button></section>
</div>`;
  $("cfoto").onchange = async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    const d = await comprimeFoto(f),
      p = leePerfil();
    if (d) {
      p.foto = d;
      guardaPerfil(p);
      cabecera();
    }
  };
  $("fPer").onsubmit = (e) => {
    e.preventDefault();
    const a = $("qn").value.trim(),
      b = $("qa").value.trim(),
      t = $("qt").value.trim();
    if (a.length < 2) return msg("mPer", "Escribe tus nombres.");
    if (t && !/^\d{9}$/.test(t))
      return msg("mPer", "El celular debe tener 9 dígitos.");
    const p = leePerfil();
    Object.assign(p, { nom: a, ape: b, tel: t, dir: $("qd").value.trim() });
    guardaPerfil(p);
    const U = leer("bs_users") || {};
    sesion.nombre = (a + " " + b).trim();
    if (U[sesion.correo]) {
      U[sesion.correo].nombre = sesion.nombre;
      guardar("bs_users", U);
    }
    guardar("bs_session", sesion);
    $("hn").textContent = "Hola, " + a.split(" ")[0];
    $("hola").textContent = "Hola, " + a.split(" ")[0];
    cabecera();
    msg("mPer", "Cambios guardados.", 1);
  };
  $("fPre").addEventListener("change", (e) => {
    const k = { tN: "notif", tS: "sonido", tU: "ubic", tO: "oscuro" }[
      e.target.id
    ];
    if (!k) return;
    const p = leePerfil();
    p[k] = e.target.checked;
    guardaPerfil(p);
    if (k === "oscuro") tema();
    if (k === "ubic") {
      if (e.target.checked) geo();
      else stopGeo();
    }
    msg("mPre", "Preferencia guardada.", 1);
  });
  $("bsn").onclick = () => {
    if (!$("tS").checked)
      return msg("mPre", "El sonido de emergencia está desactivado.");
    beep();
    msg("mPre", "Reproduciendo sonido de prueba.", 1);
  };
  $("fCon").onsubmit = (e) => {
    e.preventDefault();
    const v = (k) => $(k).value.trim(),
      p = leePerfil();
    for (const [n, t] of [
      ["c1n", "c1t"],
      ["c2n", "c2t"],
    ]) {
      if ((v(n) || v(t)) && !v(n))
        return msg("mCon", "Escribe el nombre del contacto.");
      if (v(t) && !/^\d{9}$/.test(v(t)))
        return msg("mCon", "El celular debe tener 9 dígitos.");
      if (v(n) && !v(t)) return msg("mCon", "Escribe el celular del contacto.");
    }
    ["c1n", "c1t", "c2n", "c2t"].forEach((k) => (p[k] = v(k)));
    guardaPerfil(p);
    msg("mCon", "Contactos guardados.", 1);
  };
  $("fSeg").onsubmit = async (e) => {
    e.preventDefault();
    const U = leer("bs_users") || {},
      u = U[sesion.correo],
      a = $("sa").value,
      n = $("sn").value;
    if (!u || u.k !== (await sha256(sesion.correo, a)))
      return msg("mSeg", "La contraseña actual no es correcta.");
    if (n.length < 8)
      return msg(
        "mSeg",
        "La nueva contraseña debe tener al menos 8 caracteres.",
      );
    if (n !== $("sc").value)
      return msg("mSeg", "Las contraseñas nuevas no coinciden.");
    u.k = await sha256(sesion.correo, n);
    guardar("bs_users", U);
    ["sa", "sn", "sc"].forEach((k) => ($(k).value = ""));
    msg("mSeg", "Contraseña actualizada.", 1);
  };
  $("fDel").onsubmit = async (e) => {
    e.preventDefault();
    const U = leer("bs_users") || {},
      u = U[sesion.correo];
    if (!/^\d{8}$/.test($("dn").value.trim()))
      return msg("mDel", "Ingresa los 8 dígitos del DNI.");
    if (u && u.dni && u.dni !== $("dn").value.trim())
      return msg("mDel", "El DNI no coincide con el de tu cuenta.");
    if (!u || u.k !== (await sha256(sesion.correo, $("dk").value)))
      return msg("mDel", "La contraseña actual no es correcta.");
    if (
      !confirm(
        "Esta acción es irreversible. ¿Eliminar tu cuenta y tus datos de este dispositivo?",
      )
    )
      return;
    delete U[sesion.correo];
    guardar("bs_users", U);
    ["z", "h", "casa", "pisos", "notas", "perfil"].forEach((x) =>
      localStorage.removeItem("bs_" + x + "_" + sesion.correo),
    );
    $("salir").click();
  };
  $("lpd").onclick = () => {
    $("pdx").hidden = !$("pdx").hidden;
  };
  $("lso").onclick = () => $("salir").click();
}
function perfil() {
  if (!$("fPer")) armaPerfil();
  const p = leePerfil(),
    [a, b] = nombreApellido(p);
  $("qn").value = a;
  $("qa").value = b;
  $("qe").value = sesion.correo;
  $("qt").value = p.tel || "";
  $("qr").value = sesion.rol;
  $("qd").value = p.dir || "";
  ["c1n", "c1t", "c2n", "c2t"].forEach((k) => ($(k).value = p[k] || ""));
  [
    ["tN", "notif", 1],
    ["tS", "sonido", 1],
    ["tU", "ubic", 1],
    ["tO", "oscuro", 0],
  ].forEach(([i, k, d]) => ($(i).checked = p[k] ?? !!d));
  ["mPer", "mPre", "mCon", "mSeg", "mDel"].forEach((k) => msg(k, ""));
  cabecera();
}
// 18. Ayudas nuevas: calidad de foto, compartir e impresión
// Calidad de la foto (US19): mide brillo y nitidez en el propio teléfono, sin enviar la imagen.
const calidadFoto = (src) =>
  new Promise((r) => {
    const im = new Image();
    im.onload = () => {
      const s = Math.min(1, 320 / Math.max(im.width, im.height)),
        w = Math.max(3, Math.round(im.width * s)),
        h = Math.max(3, Math.round(im.height * s)),
        c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      const x = c.getContext("2d", { willReadFrequently: true });
      x.drawImage(im, 0, 0, w, h);
      const d = x.getImageData(0, 0, w, h).data,
        g = new Float32Array(w * h);
      let suma = 0;
      for (let i = 0; i < w * h; i++) {
        g[i] = 0.299 * d[i * 4] + 0.587 * d[i * 4 + 1] + 0.114 * d[i * 4 + 2];
        suma += g[i];
      }
      let n = 0,
        m = 0,
        m2 = 0;
      for (let y = 1; y < h - 1; y++)
        for (let k = 1; k < w - 1; k++) {
          const i = y * w + k,
            l = 4 * g[i] - g[i - 1] - g[i + 1] - g[i - w] - g[i + w];
          n++;
          m += l;
          m2 += l * l;
        }
      const brillo = suma / (w * h),
        nitidez = n ? m2 / n - (m / n) ** 2 : 0,
        motivo =
          brillo < 45
            ? "está muy oscura"
            : brillo > 235
              ? "tiene demasiada luz"
              : nitidez < 60
                ? "salió borrosa o movida"
                : "";
      r({ ok: !motivo, motivo, brillo: Math.round(brillo), nitidez: Math.round(nitidez) });
    };
    im.onerror = () => r({ ok: false, motivo: "no se pudo leer" });
    im.src = src;
  });
// Compartir un resumen (US13, US32): usa el menú del teléfono o copia el texto y ofrece WhatsApp.
async function compartir(texto, idMsg) {
  const m = $(idMsg);
  try {
    if (navigator.share) {
      await navigator.share({ title: "BuildSafe", text: texto });
      m.textContent = "Resumen compartido.";
      return;
    }
  } catch (e) {
    if (e && e.name === "AbortError") {
      m.textContent = "Envío cancelado.";
      return;
    }
  }
  let copiado = false;
  try {
    await navigator.clipboard.writeText(texto);
    copiado = true;
  } catch {}
  m.innerHTML = `${copiado ? "Resumen copiado. " : ""}<a href="https://wa.me/?text=${encodeURIComponent(texto)}" target="_blank" rel="noopener">Enviar por WhatsApp</a>`;
}
// Reporte imprimible (US24, US33): se guarda como PDF desde el diálogo de impresión, sin conexión.
function imprime(html) {
  $("impresion").innerHTML =
    `<div class="imp-cab"><img src="assets/img/logo.png" alt="BuildSafe" width="786" height="640"><p>Generado el ${new Date().toLocaleString("es-PE")}</p></div>` +
    html +
    `<p class="imp-pie">Resultado preliminar y orientativo. No reemplaza la revisión de un ingeniero ni tiene validez legal o municipal.</p>`;
  window.print();
}

// 19. Ficha de campo del voluntario (modo brigada)
const sistemas = {
    ac: ["Albañilería confinada (ladrillo con columnas y vigas)", 0],
    as: ["Albañilería sin confinar (ladrillo sin columnas ni vigas)", 2],
    ad: ["Adobe, quincha o tapial", 2],
    ca: ["Concreto armado (pórticos)", 0],
    ot: ["Otro o mixto", 1],
  },
  ladrillos = {
    ma: ["Macizo (ladrillo sólido)", 0],
    pa: ["Pandereta o ladrillo hueco", 2],
    na: ["No aplica", 0],
  },
  tiposGrieta = {
    no: ["Sin grietas", 0],
    hv: ["Horizontal o vertical", 1],
    di: ["Diagonal o en X", 2],
  },
  elementos = ["Muro", "Columna", "Viga", "Techo o losa", "Cimiento"],
  manzanas = ["A", "B", "C", "D", "E", "F"],
  leeFichas = () => leer("bs_fichas") || [],
  guardaFichas = (F) => guardar("bs_fichas", F);
let fichaFotos = [],
  fichaGeo = null,
  fichaIncl = null,
  fichaEdit = null,
  fotoDudosa = null;
// Nivel de la ficha: misma escala que la evaluación de la familia
function nivelFicha(f) {
  const ancho = f.gt === "no" ? 0 : f.ga > 5 ? 2 : f.ga >= 1 ? 1 : 0,
    incl = f.incl == null ? 0 : f.incl > 2 ? 2 : f.incl >= 1 ? 1 : 0,
    pts =
      sistemas[f.sis][1] +
      (f.pi >= 3 ? 2 : f.pi === 2 ? 1 : 0) +
      ladrillos[f.lad][1] +
      tiposGrieta[f.gt][1] +
      ancho +
      incl,
    r = pts / 12;
  return r >= 0.58 ? "alto" : r >= 0.33 ? "medio" : "bajo";
}
// Riesgo crítico (US23): combinaciones definidas por el equipo para alertar en el momento
function criticos(f) {
  const c = [];
  if (f.gt === "di" && f.ga >= 5 && f.gu === "Columna")
    c.push("grieta diagonal de 5 mm o más en una columna");
  if (f.lad === "pa" && f.pi >= 3)
    c.push("muros de ladrillo pandereta en una vivienda de 3 pisos o más");
  if (f.incl != null && f.incl > 2) c.push("muro inclinado más de 2 grados");
  return c;
}
function brigada() {
  const F = leeFichas(),
    mias = F.filter((f) => f.au === sesion.correo),
    pend = mias.filter((f) => !f.sync).length,
    crit = mias.filter((f) => f.cr && f.cr.length).length,
    b = leer("bs_fborr_" + sesion.correo) || {};
  fichaFotos = b.fotos || [];
  fichaGeo = b.geo || null;
  fichaIncl = b.incl ?? null;
  fichaEdit = b.edit || null;
  const op = (o, v) =>
      Object.entries(o)
        .map(([k, x]) => `<option value="${k}" ${v === k ? "selected" : ""}>${x[0]}</option>`)
        .join(""),
    ayuda = (t) =>
      `<details class="crit" data-hu="US21"><summary>Criterio normativo</summary><p>${t}</p></details>`;
  $("bst").innerHTML =
    `<div class="sc" data-hu="US16">Fichas de la jornada<b>${mias.length}</b></div><div class="sc" data-hu="US20">Pendientes de sincronizar<b>${pend}</b></div><div class="sc" data-hu="US23">Con riesgo crítico<b>${crit}</b></div>`;
  $("bfo").innerHTML =
    `<form id="fFi" class="paso" novalidate data-hu="US16 US22">
<h2 class="sh">${fichaEdit ? "Editar ficha" : "Nueva ficha técnica"}</h2>
<p class="mut" style="margin-top:-4px">Reemplaza la ficha de papel: lo que registra aquí no hay que transcribirlo después. Se guarda solo mientras escribe.</p>
<p id="efi" class="err" role="alert"></p>
<div class="f2">
<div class="campo"><label for="fl">Código de lote</label><input id="fl" type="text" placeholder="Ej.: VES-14-07" value="${escapa(b.lote || "")}" autocomplete="off"></div>
<div class="campo"><label for="fm">Manzana</label><select id="fm">${manzanas.map((m) => `<option ${b.mz === m ? "selected" : ""}>${m}</option>`).join("")}</select></div>
<div class="campo"><label for="fs">Sistema constructivo</label><select id="fs">${op(sistemas, b.sis || "ac")}</select>${ayuda("Norma E.070 (Albañilería): la albañilería confinada tiene columnas y vigas de amarre en sus muros portantes; sin ellas el muro resiste mucho menos ante un sismo.")}</div>
<div class="campo"><label for="fp">Número de pisos</label><select id="fp">${[1, 2, 3, 4].map((n) => `<option value="${n}" ${+b.pi === n ? "selected" : ""}>${n === 4 ? "4 o más" : n}</option>`).join("")}</select></div>
<div class="campo"><label for="fa">Ladrillo de los muros que cargan peso</label><select id="fa">${op(ladrillos, b.lad || "ma")}</select>${ayuda("Norma E.070: el ladrillo pandereta (hueco) no debe usarse en muros portantes en zonas sísmicas como Lima; es para tabiques que no cargan.")}</div>
<div class="campo"><label for="fg">Grieta más importante</label><select id="fg">${op(tiposGrieta, b.gt || "no")}</select></div>
<div class="campo"><label for="fga">Ancho de la grieta (mm)</label><input id="fga" type="number" min="0" step="0.5" inputmode="decimal" value="${b.ga ?? ""}" aria-describedby="fgah"><small id="fgah">Compare con el grosor de una tarjeta, de cerca de 0,8 mm.</small></div>
<div class="campo"><label for="fgu">Dónde está la grieta</label><select id="fgu">${elementos.slice(0, 3).map((e) => `<option ${b.gu === e ? "selected" : ""}>${e}</option>`).join("")}</select></div>
</div>
<fieldset class="bloque" data-hu="US18"><legend>Inclinación del muro</legend>
<p class="mut">Apoye el borde del teléfono en el muro, en posición vertical, y pulse «Medir».</p>
<div class="acc" style="justify-content:flex-start;flex-wrap:wrap"><button type="button" class="btn sec" id="bmi">Medir con el teléfono</button><div class="campo" style="margin:0"><label for="fin">O escriba los grados medidos</label><input id="fin" type="number" min="0" max="45" step="0.1" inputmode="decimal" value="${fichaIncl ?? ""}"></div></div>
<p id="min" class="mut" role="status"></p></fieldset>
<fieldset class="bloque" data-hu="US25"><legend>Ubicación del lote</legend>
<div class="acc" style="justify-content:flex-start;flex-wrap:wrap"><button type="button" class="btn sec" id="bgp">Registrar ubicación GPS</button></div>
<p id="mgp" class="mut" role="status">${fichaGeo ? `Ubicación: ${fichaGeo.la.toFixed(5)}, ${fichaGeo.lo.toFixed(5)} (precisión ±${fichaGeo.ac} m).` : ""}</p>
<div class="campo"><label for="fre">Referencia del lote (si el GPS falla o es impreciso)</label><input id="fre" type="text" placeholder="Ej.: frente al parque, segundo pasaje" value="${escapa(b.ref || "")}"></div></fieldset>
<fieldset class="bloque" data-hu="US17 US19"><legend>Fotos por elemento</legend>
<div class="f2"><div class="campo"><label for="fel">Elemento</label><select id="fel">${elementos.map((e) => `<option>${e}</option>`).join("")}</select></div>
<div class="campo"><label for="fco">Identificador</label><input id="fco" type="text" placeholder="Ej.: C-01" autocomplete="off"></div></div>
<label class="up" for="fft"><b>Tomar o elegir la foto del elemento</b><small>JPG o PNG · máximo 5 por elemento</small></label><input id="fft" type="file" accept="image/*" capture="environment" class="sr">
<div id="fdu"></div><p id="mft" class="mut" role="status"></p><ul id="ffl" class="flist"></ul></fieldset>
<div class="acc">${fichaEdit ? '<button type="button" class="btn sec" id="fcan">Cancelar edición</button>' : '<button type="button" class="btn sec" id="flim">Limpiar ficha</button>'}<button class="btn">Guardar ficha</button></div>
</form>`;
  pintaFotosFicha();
  listaFichas();
  conn();
  // Guardado del borrador mientras escribe (US22, escenario de batería baja)
  $("fFi").addEventListener("input", borradorFicha);
  $("fFi").addEventListener("change", borradorFicha);
  $("fFi").onsubmit = guardaFicha;
  $("bmi").onclick = mideIncl;
  $("bgp").onclick = ubicaLote;
  $("fft").onchange = fotoFicha;
  if ($("flim"))
    $("flim").onclick = () => {
      localStorage.removeItem("bs_fborr_" + sesion.correo);
      brigada();
    };
  if ($("fcan"))
    $("fcan").onclick = () => {
      localStorage.removeItem("bs_fborr_" + sesion.correo);
      brigada();
    };
}
function datosFicha() {
  const n = (id) => ($(id).value === "" ? null : +$(id).value);
  return {
    lote: $("fl").value.trim().toUpperCase(),
    mz: $("fm").value,
    sis: $("fs").value,
    pi: +$("fp").value,
    lad: $("fa").value,
    gt: $("fg").value,
    ga: n("fga"),
    gu: $("fgu").value,
    incl: n("fin"),
    ref: $("fre").value.trim(),
  };
}
function borradorFicha() {
  const d = datosFicha();
  guardar("bs_fborr_" + sesion.correo, {
    ...d,
    fotos: fichaFotos,
    geo: fichaGeo,
    incl: d.incl,
    edit: fichaEdit,
  });
}
function pintaFotosFicha() {
  $("ffl").innerHTML = fichaFotos
    .map(
      (f, k) =>
        `<li><img src="${f.src}" alt="Foto de ${f.el} ${escapa(f.cod)}"><span><b>${escapa(f.cod)}</b> · ${f.el}${f.baja ? ' · <span class="baja">baja calidad</span>' : ""}</span><button type="button" class="btn sec" data-qf="${k}">Quitar</button></li>`,
    )
    .join("");
  $("ffl")
    .querySelectorAll("[data-qf]")
    .forEach(
      (b) =>
        (b.onclick = () => {
          fichaFotos.splice(+b.dataset.qf, 1);
          pintaFotosFicha();
          borradorFicha();
        }),
    );
}
async function fotoFicha(e) {
  const f = e.target.files[0],
    el = $("fel").value,
    cod = $("fco").value.trim().toUpperCase() || el.slice(0, 1) + "-01";
  e.target.value = "";
  $("mft").textContent = "";
  $("fdu").innerHTML = "";
  if (!f) return;
  if (fichaFotos.filter((x) => x.cod === cod).length >= 5)
    return ($("mft").textContent = `Límite de fotos alcanzado para ${cod}: máximo 5 por elemento.`);
  const src = await comprimeFoto(f);
  if (!src) return ($("mft").textContent = "No se pudo leer la imagen.");
  const q = await calidadFoto(src),
    agrega = (baja) => {
      fichaFotos.push({ el, cod, src, baja });
      $("fdu").innerHTML = "";
      $("mft").textContent = `Foto asociada a ${cod} (${el}).${baja ? " Quedó marcada como de baja calidad." : ""}`;
      pintaFotosFicha();
      borradorFicha();
    };
  if (q.ok) return agrega(false);
  fotoDudosa = src;
  $("fdu").innerHTML =
    `<div class="err" role="alert" style="display:block">La foto ${q.motivo}. Para que sirva como evidencia, tómela de nuevo con más luz y sin mover el teléfono.<div class="acc" style="justify-content:flex-start;flex-wrap:wrap"><button type="button" class="btn" id="fotra">Tomar otra</button><button type="button" class="btn sec" id="fcon">Conservar de todos modos</button></div></div>`;
  $("fotra").onclick = () => {
    fotoDudosa = null;
    $("fdu").innerHTML = "";
    $("fft").click();
  };
  $("fcon").onclick = () => {
    fotoDudosa = null;
    agrega(true);
  };
}
function mideIncl() {
  const m = $("min"),
    lecturas = [],
    escucha = (e) => {
      if (e.gamma != null) lecturas.push(Math.abs(e.gamma));
    },
    termina = () => {
      removeEventListener("deviceorientation", escucha);
      if (!lecturas.length) {
        m.textContent =
          "Este dispositivo no tiene sensor de inclinación disponible. Mida con nivel o plomada y escriba los grados.";
        return;
      }
      const v = lecturas.reduce((a, b) => a + b, 0) / lecturas.length;
      fichaIncl = Math.round(v * 10) / 10;
      $("fin").value = fichaIncl;
      m.textContent = `Inclinación medida: ${fichaIncl.toFixed(1).replace(".", ",")}° respecto de la vertical (valor aproximado).`;
      borradorFicha();
    },
    empieza = () => {
      m.textContent = "Midiendo… mantenga el teléfono quieto 2 segundos.";
      addEventListener("deviceorientation", escucha);
      setTimeout(termina, 2000);
    };
  if (typeof DeviceOrientationEvent === "undefined") return termina();
  if (typeof DeviceOrientationEvent.requestPermission === "function")
    DeviceOrientationEvent.requestPermission()
      .then((r) => (r === "granted" ? empieza() : termina()))
      .catch(termina);
  else empieza();
}
function ubicaLote() {
  const m = $("mgp");
  if (!navigator.geolocation)
    return (m.textContent = "Este dispositivo no permite obtener la ubicación. Escriba una referencia del lote.");
  m.textContent = "Buscando la ubicación…";
  navigator.geolocation.getCurrentPosition(
    (p) => {
      fichaGeo = {
        la: p.coords.latitude,
        lo: p.coords.longitude,
        ac: Math.round(p.coords.accuracy),
      };
      m.textContent =
        `Ubicación: ${fichaGeo.la.toFixed(5)}, ${fichaGeo.lo.toFixed(5)} (precisión ±${fichaGeo.ac} m).` +
        (fichaGeo.ac > 15
          ? " La precisión es baja: puede reintentar o escribir una referencia."
          : "");
      borradorFicha();
    },
    () =>
      (m.textContent =
        "No se pudo obtener la ubicación. Escriba una referencia del lote para ubicarlo después."),
    { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 },
  );
}
function guardaFicha(e) {
  e.preventDefault();
  const d = datosFicha(),
    err = (t) => {
      $("efi").textContent = t;
      $("efi").scrollIntoView({ block: "center" });
    };
  $("efi").textContent = "";
  if (!/^[A-Z0-9-]{3,20}$/.test(d.lote))
    return err("Escriba el código de lote (letras, números y guiones; por ejemplo, VES-14-07).");
  if (d.sis === "ad" && d.lad !== "na")
    return err("Datos contradictorios: si el sistema es de adobe, el tipo de ladrillo debe ser «No aplica». Verifique los valores.");
  if (d.gt !== "no" && d.ga == null)
    return err("Indique el ancho aproximado de la grieta en milímetros.");
  if (d.ga != null && (d.ga < 0 || d.ga > 50))
    return err("El ancho de la grieta está fuera del rango esperado (0 a 50 mm). Verifique la medida.");
  if (d.incl != null && (d.incl < 0 || d.incl > 45))
    return err("La inclinación está fuera del rango esperado (0 a 45°). Verifique la medida.");
  if (d.gt === "no") d.ga = 0;
  const cr = criticos(d);
  if (cr.length && !$("cav")) return alertaCritica(cr);
  if (cr.length && !$("cavc").checked)
    return err("Confirme que informó a la familia sobre el riesgo crítico antes de guardar.");
  const F = leeFichas(),
    ficha = {
      ...d,
      id: fichaEdit || "f" + Date.now(),
      geo: fichaGeo,
      fotos: fichaFotos,
      nv: nivelFicha(d),
      cr,
      au: sesion.correo,
      f: new Date().toLocaleString("es-PE"),
      ts: Date.now(),
      sync: navigator.onLine,
    },
    i = F.findIndex((x) => x.id === ficha.id);
  i >= 0 ? (F[i] = ficha) : F.unshift(ficha);
  let ok = guardaFichas(F);
  if (!ok && ficha.fotos.length) {
    ficha.fotos = [];
    ok = guardaFichas(F);
  }
  if (!ok) return err("Memoria llena: exporte o libere espacio para continuar.");
  localStorage.removeItem("bs_fborr_" + sesion.correo);
  brigada();
  $("mfi").textContent =
    `Ficha ${ficha.lote} ${i >= 0 ? "actualizada" : "guardada"}: ${niveles[ficha.nv][0].toLowerCase()}.` +
    (ficha.sync ? "" : " Sin conexión: quedó pendiente de sincronizar.");
}
function alertaCritica(cr) {
  $("fFi").insertAdjacentHTML(
    "beforeend",
    `<div id="cav" class="res R-alto critico" role="alertdialog" aria-labelledby="cavt" data-hu="US23" tabindex="-1"><div><h2 id="cavt">Riesgo crítico</h2><p>Se detectó: ${cr.join("; ")}.</p><p>Informe a la familia en este momento: recomiende evitar las zonas afectadas y solicitar una inspección profesional urgente.</p><label class="op" style="margin-top:12px"><input type="checkbox" id="cavc"><span>Informé a la familia sobre el riesgo</span></label><div class="acc" style="justify-content:flex-start"><button class="btn">Confirmar y guardar la ficha</button></div></div></div>`,
  );
  $("cav").focus();
}
function listaFichas() {
  const F = leeFichas().filter((f) => f.au === sesion.correo);
  $("bli").innerHTML = F.length
    ? F.map(
        (f) =>
          `<div class="item"><span><b>${escapa(f.lote)}</b> · Mz. ${f.mz} · ${f.f}${f.cr && f.cr.length ? " · riesgo crítico" : ""}<br><small>${f.sync ? "Sincronizada" : "Pendiente de sincronizar"} · ${f.fotos.length} ${f.fotos.length === 1 ? "foto" : "fotos"}</small></span><span class="chip R-${f.nv}">${niveles[f.nv][0]}</span><span class="acc" style="margin:0"><button type="button" class="btn sec" data-fe="${f.id}">Editar</button><button type="button" class="btn sec" data-fr="${f.id}" data-hu="US24">Reporte PDF</button></span></div>`,
      ).join("")
    : `<div class="vacio"><p><b>Aún no hay fichas en esta jornada.</b></p><p>Las fichas que guarde aparecerán aquí, aunque no tenga señal.</p></div>`;
  $("bli")
    .querySelectorAll("[data-fe]")
    .forEach(
      (b) =>
        (b.onclick = () => {
          const f = leeFichas().find((x) => x.id === b.dataset.fe);
          guardar("bs_fborr_" + sesion.correo, { ...f, edit: f.id });
          brigada();
          $("fl").focus();
        }),
    );
  $("bli")
    .querySelectorAll("[data-fr]")
    .forEach((b) => (b.onclick = () => reporteFicha(b.dataset.fr)));
}
function reporteFicha(id) {
  const f = leeFichas().find((x) => x.id === id);
  if (!f) return;
  const bad = f.fotos.some((x) => !x.src);
  if (bad) return ($("mfi").textContent = "Error al procesar una imagen adjunta. Reemplace la foto para generar el PDF.");
  imprime(
    `<h1>Reporte técnico de vivienda</h1>
<table class="imp-t"><tr><th>Lote</th><td>${escapa(f.lote)} (Mz. ${f.mz})</td></tr><tr><th>Fecha de inspección</th><td>${f.f}</td></tr><tr><th>Sistema constructivo</th><td>${sistemas[f.sis][0]}</td></tr><tr><th>Pisos</th><td>${f.pi === 4 ? "4 o más" : f.pi}</td></tr><tr><th>Ladrillo de muros portantes</th><td>${ladrillos[f.lad][0]}</td></tr><tr><th>Grieta principal</th><td>${tiposGrieta[f.gt][0]}${f.gt !== "no" ? ", " + f.ga + " mm, en " + f.gu.toLowerCase() : ""}</td></tr><tr><th>Inclinación del muro</th><td>${f.incl == null ? "No medida" : f.incl + "°"}</td></tr><tr><th>Ubicación</th><td>${f.geo ? f.geo.la.toFixed(5) + ", " + f.geo.lo.toFixed(5) + " (±" + f.geo.ac + " m)" : "Sin GPS"}${f.ref ? " · " + escapa(f.ref) : ""}</td></tr><tr><th>Nivel preliminar</th><td>${niveles[f.nv][0]} · ${niveles[f.nv][2]}</td></tr></table>
${f.cr.length ? `<p><b>Riesgo crítico:</b> ${f.cr.join("; ")}. Se informó a la familia.</p>` : ""}
${f.fotos.length ? `<h2>Fotografías</h2><div class="imp-fotos">${f.fotos.map((x) => `<figure><img src="${x.src}" alt="Foto de ${x.el} ${escapa(x.cod)}"><figcaption>${escapa(x.cod)} · ${x.el}${x.baja ? " (baja calidad)" : ""}</figcaption></figure>`).join("")}</div>` : ""}`,
  );
}
// Sincronización al recuperar la señal (US28)
function sincroniza() {
  const F = leeFichas(),
    p = F.filter((f) => !f.sync);
  if (!p.length) return 0;
  p.forEach((f) => ((f.sync = true), (f.tsSync = Date.now())));
  guardaFichas(F);
  return p.length;
}
addEventListener("online", () => {
  const n = sincroniza();
  if (sesion && n && !$("pB").hidden) {
    brigada();
    $("mfi").textContent = n === 1 ? "Se sincronizó 1 ficha pendiente." : `Se sincronizaron ${n} fichas pendientes.`;
  }
});

// 20. Panel comunitario del líder
// Datos de ejemplo, claramente marcados, para mostrar el panel cuando aún no hay fichas en el equipo.
const ejemploBarrio = [
  ["A", "alto"], ["A", "medio"], ["A", "alto"], ["B", "medio"], ["B", "bajo"], ["B", "medio"],
  ["C", "bajo"], ["C", "bajo"], ["C", "medio"], ["D", "medio"], ["D", "alto"], ["D", "bajo"],
].map(([mz, nv], k) => ({
  id: "e" + k,
  lote: `EJ-${mz}-${String(k + 1).padStart(2, "0")}`,
  mz,
  nv,
  cr: nv === "alto" && k % 2 === 0 ? ["ejemplo"] : [],
  f: "Datos de ejemplo",
  ej: true,
}));
function datosBarrio() {
  const b = leer("bs_barrio") || { total: 40, ej: true, pub: false },
    F = leeFichas();
  return { b, F: F.length || !b.ej ? F : ejemploBarrio };
}
function panelV() {
  const { b, F } = datosBarrio(),
    cnt = { alto: 0, medio: 0, bajo: 0 },
    porMz = {};
  F.forEach((f) => {
    cnt[f.nv]++;
    (porMz[f.mz] = porMz[f.mz] || []).push(f);
  });
  const cub = Object.keys(porMz).length,
    cob = b.total ? Math.min(100, Math.round((F.length / b.total) * 100)) : 0,
    ult = F.find((f) => f.ts),
    nivMz = (L) => {
      const g = L.reduce((s, f) => s + nivelNum[f.nv], 0) / L.length;
      return g >= 1.3 ? "alto" : g >= 0.6 ? "medio" : "bajo";
    },
    filtro = leer("bs_filtro") || { alto: true, medio: true, bajo: true },
    ejemplo = F.length && F[0].ej;
  $("vst").innerHTML =
    `<div class="sc" data-hu="US38">Viviendas evaluadas<b>${F.length}</b></div><div class="sc" data-hu="US38">Cobertura del barrio<b>${cob} %</b><small>${F.length} de ${b.total} viviendas</small></div><div class="sc" data-hu="US38">En riesgo alto<b>${cnt.alto}</b></div><div class="sc" data-hu="US38">Manzanas cubiertas<b>${cub} de ${manzanas.length}</b></div>`;
  $("vej").innerHTML = ejemplo
    ? `<p class="nota" role="note"><b>Datos de ejemplo.</b> Aún no hay fichas de voluntarios en este equipo; el panel muestra un barrio de ejemplo para que vea cómo funciona.</p>`
    : "";
  $("vmz").innerHTML = manzanas
    .map((m) => {
      const L = (porMz[m] || []).filter((f) => filtro[f.nv]);
      if (!(porMz[m] || []).length)
        return `<button type="button" class="mzb sin" data-mz="${m}"><b>Mz. ${m}</b><span>Sin evaluar</span></button>`;
      const n = L.length ? nivMz(L) : null;
      return `<button type="button" class="mzb ${n ? "R-" + n : "sin"}" data-mz="${m}" aria-label="Manzana ${m}: ${n ? niveles[n][0] : "sin viviendas en el filtro"}, ${L.length} ${L.length === 1 ? "vivienda" : "viviendas"}"><b>Mz. ${m}</b><span>${n ? niveles[n][0] : "Fuera del filtro"}</span><small>${L.length} ${L.length === 1 ? "vivienda" : "viviendas"}</small></button>`;
    })
    .join("");
  ["alto", "medio", "bajo"].forEach((k) => ($("vf_" + k).checked = filtro[k]));
  const mx = Math.max(1, cnt.alto, cnt.medio, cnt.bajo);
  $("vgr").innerHTML = ["alto", "medio", "bajo"]
    .map(
      (k) =>
        `<li><span>${niveles[k][0]}</span><span class="bar" aria-hidden="true"><i class="B-${k}" style="width:${(cnt[k] / mx) * 100}%"></i></span><b>${cnt[k]}</b></li>`,
    )
    .join("");
  $("vpu").checked = !!b.pub;
  $("vto").value = b.total;
  $("vup").textContent = ult
    ? `Última actualización: ${ult.f} · Puede consultarse sin conexión.`
    : "Puede consultarse sin conexión: se muestra la última información guardada en este equipo.";
  $("vde").innerHTML = "";
  historicoV();
}
function detalleMz(m) {
  const { b, F } = datosBarrio(),
    filtro = leer("bs_filtro") || { alto: true, medio: true, bajo: true },
    L = F.filter((f) => f.mz === m && filtro[f.nv]);
  $("vde").innerHTML =
    `<h3>Manzana ${m}</h3>` +
    (L.length
      ? `<ul class="flist">${L.map((f) => `<li><span>${b.pub ? "Vivienda " + (L.indexOf(f) + 1) : escapa(f.lote)}</span><span class="chip R-${f.nv}">${niveles[f.nv][0]}</span><small>${mensajeNivel(f.nv)}</small></li>`).join("")}</ul>`
      : `<p class="mut">No hay viviendas evaluadas en esta manzana con el filtro elegido.</p>`);
  $("vde").focus();
}
// Lenguaje constructivo (US37): describe condiciones y acciones, no juzga a las familias
const mensajeNivel = (n) =>
  ({
    alto: "Conviene priorizar una visita técnica y acompañar a la familia.",
    medio: "Hay puntos por reforzar; se puede planificar con la familia.",
    bajo: "Condición estable; repetir la revisión si hay cambios.",
  })[n];
function guardaBarrio(o) {
  guardar("bs_barrio", { ...(leer("bs_barrio") || { total: 40, ej: true, pub: false }), ...o });
}
function reporteV() {
  const { F } = datosBarrio();
  if (!F.length)
    return ($("vmsg").textContent = "No hay evaluaciones para generar el reporte.");
  const cnt = { alto: 0, medio: 0, bajo: 0 };
  F.forEach((f) => cnt[f.nv]++);
  const porMz = manzanas
    .map((m) => [m, F.filter((f) => f.mz === m)])
    .filter(([, L]) => L.length);
  imprime(
    `<h1>Reporte ejecutivo del barrio</h1>${F[0].ej ? "<p><b>Datos de ejemplo.</b></p>" : ""}
<p>Viviendas evaluadas: <b>${F.length}</b> de ${(leer("bs_barrio") || { total: 40 }).total} estimadas.</p>
<table class="imp-t"><tr><th>Nivel</th><th>Viviendas</th><th>Porcentaje</th></tr>${["alto", "medio", "bajo"].map((k) => `<tr><td>${niveles[k][0]}</td><td>${cnt[k]}</td><td>${Math.round((cnt[k] / F.length) * 100)} %</td></tr>`).join("")}</table>
<h2>Por manzana</h2><table class="imp-t"><tr><th>Manzana</th><th>Viviendas</th><th>Alto</th><th>Medio</th><th>Bajo</th></tr>${porMz.map(([m, L]) => `<tr><td>${m}</td><td>${L.length}</td>${["alto", "medio", "bajo"].map((k) => `<td>${L.filter((f) => f.nv === k).length}</td>`).join("")}</tr>`).join("")}</table>
<p>Las viviendas en riesgo alto necesitan una visita técnica prioritaria. El reporte no identifica a las familias.</p>`,
  );
  $("vmsg").textContent = "Reporte ejecutivo listo: elija «Guardar como PDF» en la ventana de impresión.";
}
// Histórico del barrio (US35): se conserva aunque cambie la directiva
function historicoV() {
  const L = leer("bs_levantamientos") || [];
  $("vhi").innerHTML = L.length
    ? L.map((x) => `<li><span>${x.f}</span><span>${x.n} viviendas · ${x.a} alto · ${x.m} medio · ${x.b} bajo</span></li>`).join("")
    : `<li><span class="mut">Aún no hay levantamientos guardados.</span></li>`;
}
function guardaLevantamiento() {
  const { F } = datosBarrio();
  if (!F.length) return ($("vmsg").textContent = "No hay evaluaciones para guardar.");
  const L = leer("bs_levantamientos") || [],
    c = (k) => F.filter((f) => f.nv === k).length;
  L.unshift({ f: new Date().toLocaleString("es-PE"), n: F.length, a: c("alto"), m: c("medio"), b: c("bajo"), ej: !!F[0].ej });
  guardar("bs_levantamientos", L);
  historicoV();
  $("vmsg").textContent = "Levantamiento guardado en el histórico del barrio.";
}
function exportaV() {
  const { F } = datosBarrio(),
    datos = {
      generado: new Date().toISOString(),
      barrio: leer("bs_barrio") || {},
      levantamientos: leer("bs_levantamientos") || [],
      viviendas: F.map(({ lote, mz, nv, f }) => ({ lote, mz, nivel: nv, fecha: f })),
    },
    a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([JSON.stringify(datos, null, 2)], { type: "application/json" }));
  a.download = "buildsafe-barrio-" + new Date().toISOString().slice(0, 10) + ".json";
  document.body.appendChild(a);
  a.click();
  a.remove();
  $("vmsg").textContent = "Respaldo descargado: entréguelo a la nueva directiva para conservar el histórico.";
}
document.addEventListener("click", (e) => {
  const mz = e.target.closest("[data-mz]");
  if (mz) detalleMz(mz.dataset.mz);
  else if (e.target.closest("#vrep")) reporteV();
  else if (e.target.closest("#vlev")) guardaLevantamiento();
  else if (e.target.closest("#vexp")) exportaV();
  else if (e.target.closest("#vcom")) {
    const { F } = datosBarrio(),
      c = (k) => F.filter((f) => f.nv === k).length;
    compartir(
      `BuildSafe · Situación del barrio\nViviendas evaluadas: ${F.length}\nRiesgo alto: ${c("alto")} · medio: ${c("medio")} · bajo: ${c("bajo")}\nLas viviendas en riesgo alto necesitan una visita técnica prioritaria. Resultados preliminares; no reemplazan la revisión de un ingeniero.`,
      "vmsg",
    );
  }
});
document.addEventListener("change", (e) => {
  const id = e.target.id;
  if (/^vf_/.test(id)) {
    const f = leer("bs_filtro") || { alto: true, medio: true, bajo: true };
    f[id.slice(3)] = e.target.checked;
    guardar("bs_filtro", f);
    panelV();
  } else if (id === "vpu") {
    guardaBarrio({ pub: e.target.checked });
    panelV();
  } else if (id === "vto") {
    const v = Math.max(1, Math.min(5000, Math.round(+e.target.value || 1)));
    guardaBarrio({ total: v });
    panelV();
  }
});

vista();
