// Datos de ejemplo para ver el panel sin conectar el Apps Script (se usan cuando API_URL está vacío).
// Armados con tarjetas y eventos reales del 7 de octubre de 2026.
window.PANEL_DEMO = (function () {
  const T = s => "https://trello.com/b/" + s;
  const marcas = [
    { slug: "isco", nombre: "Isco", canal: true, tableros: [{ tipo: "scl", url: T("3edgu7Qr"), nombre: "SCL ISCO" }, { tipo: "cm", url: T("vRSs2fsU"), nombre: "CM ISCO" }, { tipo: "diseno", url: T("KjVwAluL"), nombre: "Diseño ISCO" }, { tipo: "produccion", url: T("Mk2S1uQK"), nombre: "Produccion ISCO" }, { tipo: "guiones", url: T("jQNQjJct"), nombre: "GUIONES ISCO" }] },
    { slug: "gabriel-varisco", nombre: "Gabriel Varisco", canal: false, tableros: [{ tipo: "scl", url: T("O4clu0an"), nombre: "SCL GV" }, { tipo: "cm", url: T("3qag6F89"), nombre: "CM GV" }, { tipo: "guiones", url: T("tk4Tgmtx"), nombre: "GUIONES GV" }] },
    { slug: "skilfulblack", nombre: "SkilfulBlack", canal: false, tableros: [{ tipo: "scl", url: T("3Zz1eV1r"), nombre: "SCL Skilful" }] },
    { slug: "tritato", nombre: "Tritato", canal: true, tableros: [{ tipo: "scl", url: T("8r1C9pFC"), nombre: "SCL Tritato" }, { tipo: "cm", url: T("8v9SQQsp"), nombre: "CM Tritato" }, { tipo: "guiones", url: T("n3dJ9pCN"), nombre: "GUIONES TRITATO" }] },
    { slug: "vice-burger", nombre: "Vice Burger", canal: true, tableros: [{ tipo: "scl", url: T("eXwN58j7"), nombre: "SCL Vice" }, { tipo: "cm", url: T("WqXOtCbn"), nombre: "CM VICE" }, { tipo: "guiones", url: T("FQuf6QZx"), nombre: "GUIONES VICE" }] }
  ];
  // listas y etiquetas como las de los tableros reales (para probar "Crear tarjeta" y "Mover")
  const LISTAS = {
    scl: ["Efemerides / Calendario Anual", "INPUTS / PEDIDOS DEL CLIENTE", "Calendario Editorial (para revision PM)", "Correcciones", "En revision", "Aprobado", "Brainstorming / Campañas", "Recursos Corporativos", "Fichas tecnicas"],
    cm: ["Listo para programar", "Filtro", "Contenido no programables", "Programado", "Publicado"],
    diseno: ["Pedidos", "En proceso", "Para revisar", "Entregado"], produccion: ["Temas de la semana", "Grabado", "En edición", "Entregado"], guiones: ["Ideas", "Guion listo", "Grabado"]
  };
  const ETQ = [{ n: "Diseño", c: "purple" }, { n: "Carrusel", c: "orange" }, { n: "Reel", c: "red" }, { n: "Historia", c: "blue" }, { n: "Post", c: "green" }, { n: "Urgente", c: "yellow" }];
  marcas.forEach(m => m.tableros.forEach((t, i) => { t.id = m.slug + "-" + t.tipo; t.listas = (LISTAS[t.tipo] || LISTAS.scl).map((n, j) => ({ id: t.id + "-l" + j, n, cat: /aprobad|publicad|programado/i.test(n) ? "hecho" : /input/i.test(n) ? "input" : /correcc/i.test(n) ? "corr" : "trabajo" })); t.etiquetas = ETQ.map((e, j) => ({ id: t.id + "-e" + j, n: e.n, c: e.c })); }));
  const c = (o) => Object.assign({ d: "", lab: [], att: [], dc: false, url: "https://trello.com", act: "2026-10-07T12:00:00Z" }, o);
  const cards = [
    // guiones (tableros GUIONES de cada marca: enlaces a la tarjeta de SCL)
    c({ id: "g1", n: "HALLOWEEN · la Muerte hace las compras", cat: "guion", gest: "pendiente", lista: "Ideas Recibidas (BRIEF SMM)", tipo: "guiones", tablero: "GUIONES ISCO", m: ["isco"], entrega: null, salida: "2026-10-31T20:00:00Z", ourl: "https://trello.com/c/MXfGNNQB" }),
    c({ id: "g2", n: "Reel detrás de escena del local", cat: "guion", gest: "pendiente", lista: "Ideas Recibidas (BRIEF SMM)", tipo: "guiones", tablero: "GUIONES GV", m: ["gabriel-varisco"], entrega: "2026-10-06T12:00:00Z", salida: "2026-10-20T20:00:00Z" }),
    c({ id: "g3", n: "Combo doble explicado en 15 segundos", cat: "guion", gest: "pendiente", lista: "Ideas Recibidas (BRIEF SMM)", tipo: "guiones", tablero: "GUIONES VICE", m: ["vice-burger"], entrega: "2026-10-13T12:00:00Z", salida: "2026-10-24T20:00:00Z" }),
    c({ id: "g4", n: "Tritato: 3 errores al hacer tortas", cat: "guion", gest: "revisar", lista: "Guiones listos para revisión", tipo: "guiones", tablero: "GUIONES TRITATO", m: ["tritato"], entrega: "2026-10-06T12:00:00Z", salida: "2026-10-18T20:00:00Z" }),
    // piezas de Diseño y Producción (vista de revisión de Ivo)
    c({ id: "p1", url: "https://trello.com/c/demo-p1", n: "Carrusel promo miércoles Isco", cat: "pieza", etapa: "revision", formato: "carrusel", lista: "En revision", tipo: "diseno", tablero: "Diseño ISCO", m: ["isco"], salida: "2026-10-14T20:00:00Z" }),
    c({ id: "p2", url: "https://trello.com/c/demo-p2", n: "Reel combo doble", cat: "pieza", etapa: "revision", formato: "reel", lista: "En revision", tipo: "produccion", tablero: "Produccion Vice", m: ["vice-burger"], salida: "2026-10-10T20:00:00Z" }),
    c({ id: "p3", url: "https://trello.com/c/demo-p3", lab: ["Urgente"], hist: { cargada: "2026-10-06T21:10:00Z", fecha: "2026-10-07T10:30:00Z", antes: "2026-10-20T20:00:00Z" }, n: "Post Día de la Madre GV", cat: "pieza", etapa: "pendiente", formato: "diseno", lista: "Pendiente de diseño", tipo: "diseno", tablero: "Diseño GV", m: ["gabriel-varisco"], salida: "2026-10-13T20:00:00Z" }),
    c({ id: "p4", url: "https://trello.com/c/demo-p4", n: "Placas promo viernes Tritato", cat: "pieza", etapa: "pendiente", formato: "diseno", lista: "Pendiente de diseño", tipo: "diseno", tablero: "Diseño Tritato", m: ["tritato"], salida: "2026-10-16T20:00:00Z" }),
    c({ id: "p5", url: "https://trello.com/c/demo-p5", n: "Reel receta cookies", cat: "pieza", etapa: "pendiente", formato: "reel", lista: "Reels pendientes", tipo: "produccion", tablero: "Produccion ISCO", m: ["isco"], salida: "2026-10-08T20:00:00Z" }),
    c({ id: "p6", url: "https://trello.com/c/demo-p6", n: "Historia horarios feriado", cat: "pieza", etapa: "pendiente", formato: "historia", lista: "Historias pendientes", tipo: "produccion", tablero: "Produccion ISCO", m: ["isco"], salida: "2026-10-09T13:00:00Z" }),
    c({ id: "g6", n: "Reel Día del Padre Isco", cat: "guion", gest: "pendiente", salio: true, lista: "Ideas Recibidas (BRIEF SMM)", tipo: "guiones", tablero: "GUIONES ISCO", m: ["isco"], entrega: null, salida: "2026-10-03T20:00:00Z" }),
    c({ id: "g5", n: "Receta cookies con premezcla", cat: "guion", gest: "correccion", lista: "Correcciones", tipo: "guiones", tablero: "GUIONES ISCO", m: ["isco"], entrega: "2026-09-29T12:00:00Z", salida: "2026-10-15T20:00:00Z" }),
    c({ id: "i1", n: "Recetario de Halloween", d: "Recetas tenebrosas para la semana de Halloween: cupcakes calabaza, galletas araña, brownies cementerio.", cat: "input", lista: "INPUTS / PEDIDOS DEL CLIENTE", tipo: "scl", tablero: "SCL ISCO", m: ["isco"], act: "2026-10-07T13:10:00Z", att: [{ n: "Recetario Halloween.pdf", u: "#" }],
      ia: { titular: "Te cargaron un recetario de Halloween: yo bajaría una receta a carrusel y movería recetas tenebrosas por historias toda la semana.", prioridad: "alta",
        acciones: [{ que: "Carrusel paso a paso con la receta más vistosa (cupcakes calabaza) y los productos de Isco etiquetados.", formato: "carrusel" }, { que: "Tanda de historias 'receta tenebrosa del día' del 27 al 31 con sticker de pregunta.", formato: "historias" }, { que: "Reel corto armando las galletas araña, 15 s, con audio en tendencia.", formato: "reel" }, { que: "Difundir el recetario completo en el canal social el 29.", formato: "canal social" }],
        pedir: ["Promos de Halloween en moldes, colorantes y decoración", "Stock de moldes temáticos para mostrar", "Fotos de producto de la línea Halloween"] } }),
    c({ id: "i2", n: "Videos de descarga · Guido", d: "Videos de cuando llegan los productos al local. Usar para mostrar novedades.", cat: "input", lista: "INPUTS / PEDIDOS DEL CLIENTE", tipo: "scl", tablero: "SCL ISCO", m: ["isco"], act: "2026-10-07T14:40:00Z", att: [{ n: "Drive · descargas octubre", u: "#" }],
      ia: { titular: "Llegaron videos de descarga de mercadería: son oro para reels de 'llegó lo nuevo' y para el canal social.", prioridad: "media",
        acciones: [{ que: "Reel 'Llegó la mercadería' con cortes rápidos de las cajas y los productos nuevos con precio.", formato: "reel" }, { que: "Historias en vivo-diferido del día de descarga con encuesta '¿qué querés que traigamos?'.", formato: "historias" }, { que: "Aviso en el canal social: 'Entró stock de…' con las 3 novedades.", formato: "canal social" }],
        pedir: ["Lista de productos nuevos con precio", "Si hay oferta de lanzamiento"] } }),
    c({ id: "i3", n: "Cambio de horario fin de semana largo", cat: "input", lista: "INPUTS / PEDIDOS DEL CLIENTE", tipo: "scl", tablero: "SCL Tritato", m: ["tritato"], act: "2026-10-02T10:00:00Z", estado: { estado: "procesado", fecha: "2026-10-03 11:20", persona: "orne" },
      ia: { titular: "Hay cambio de horario por el fin de semana largo: una historia fija y un post de aviso alcanzan.", prioridad: "media", acciones: [{ que: "Placa de horarios en historias destacadas hasta el lunes.", formato: "historias" }], pedir: ["Confirmar horario exacto de cada día"] } }),
    c({ id: "c1", n: "CHANTILLY TIPS", cat: "corr", lista: "Correcciones", tipo: "scl", tablero: "SCL ISCO", m: ["isco"], due: "2026-10-06T21:00:00Z", lab: ["Carrusel"] }),
    c({ id: "c2", n: "Receta cookies", cat: "corr", lista: "Correcciones", tipo: "scl", tablero: "SCL ISCO", m: ["isco"], due: "2026-10-09T21:00:00Z", lab: ["Reel"] }),
    c({ id: "c3", n: "Promo combo doble", cat: "corr", lista: "Correcciones", tipo: "scl", tablero: "SCL Vice", m: ["vice-burger"], due: "2026-10-08T15:00:00Z" }),
    c({ id: "v1", n: "Carrusel beneficios Mayorista Black", cat: "trabajo", lista: "En revision", tipo: "scl", tablero: "SCL Skilful", m: ["skilfulblack"], due: "2026-10-08T13:00:00Z" }),
    c({ id: "v2", n: "Reel nuevo local", cat: "trabajo", lista: "Calendario Editorial (para revision PM)", tipo: "scl", tablero: "SCL GV", m: ["gabriel-varisco"], due: "2026-10-09T13:00:00Z" }),
    c({ id: "e1", n: "Patrona de Paraná", d: "¿Día no laborable?", cat: "efem", lista: "Efemerides / Calendario Anual", tipo: "scl", tablero: "SCL ISCO", m: ["isco"], due: "2026-10-07T13:00:00Z", enCalendario: false }),
    c({ id: "e2", n: "Halloween", cat: "efem", lista: "Efemerides / Calendario Anual", tipo: "scl", tablero: "SCL ISCO", m: ["isco"], due: "2026-10-31T13:00:00Z", enCalendario: false,
      ia: { titular: "Halloween cae sábado: arrancá la previa el lunes 26 con recetas y cerrá el viernes con la promo de moldes.", prioridad: "alta", acciones: [{ que: "Calendario de 5 días de contenido temático del 26 al 31.", formato: "carrusel + historias" }, { que: "Sorteo de kit de decoración de Halloween.", formato: "sorteo" }], pedir: ["Promo de Halloween para anunciar el 26"] } }),
    c({ id: "e3", n: "Día del veganismo", cat: "efem", lista: "Efemerides / Calendario Anual", tipo: "scl", tablero: "SCL ISCO", m: ["isco"], due: "2026-11-01T13:00:00Z", enCalendario: false }),
    c({ id: "e4", n: "Halloween", cat: "efem", lista: "Efemerides / Calendario Anual", tipo: "scl", tablero: "SCL Vice", m: ["vice-burger"], due: "2026-10-31T13:00:00Z", enCalendario: true }),
    c({ id: "e5", n: "Día de la madre", cat: "efem", lista: "Efemerides / Calendario Anual", tipo: "scl", tablero: "SCL Tritato", m: ["tritato"], due: "2026-10-18T13:00:00Z", enCalendario: true }),
    c({ id: "e6", n: "Cyber monday", cat: "efem", lista: "Efemerides / Calendario Anual", tipo: "scl", tablero: "SCL ISCO", m: ["isco"], due: "2026-11-04T13:00:00Z", enCalendario: false }),
    c({ id: "b1", n: "Navidad 2026 · ideas", d: "Brainstorming de campaña navideña.", cat: "brainstorming", lista: "Brainstorming / Campañas", tipo: "scl", tablero: "SCL ISCO", m: ["isco"] }),
    c({ id: "b2", n: "Brainstorming · Navidad (25/12)", cat: "brainstorming", lista: "Brainstormings", tipo: "scl", tablero: "SCL ISCO", m: ["isco"], due: "2026-10-21T15:00:00Z", url: "#" }),
    c({ id: "b3", n: "Brainstorming · Black Friday (27/11)", cat: "brainstorming", lista: "Brainstormings", tipo: "scl", tablero: "SCL Vice", m: ["vice-burger"], due: "2026-10-02T15:00:00Z", url: "#" }),
    c({ id: "b4", n: "Campaña N1 · Halloween", cat: "brainstorming", lista: "Brainstorming / Campañas", tipo: "scl", tablero: "SCL ISCO", m: ["isco"], due: "2026-10-31T15:00:00Z", url: "#" }),
    c({ id: "r1", n: "Manual de marca Isco", cat: "recursos", lista: "Recursos Corporativos", tipo: "scl", tablero: "SCL ISCO", m: ["isco"], att: [{ n: "Manual de marca.pdf", u: "#" }, { n: "Logos (Drive)", u: "#" }] }),
    c({ id: "r2", n: "Paleta y tipografías", cat: "recursos", lista: "Recursos Corporativos", tipo: "scl", tablero: "SCL ISCO", m: ["isco"], att: [{ n: "Figma", u: "#" }] }),
    c({ id: "r3", n: "Fotos local y equipo", cat: "recursos", lista: "Recursos Corporativos", tipo: "scl", tablero: "SCL Vice", m: ["vice-burger"], att: [{ n: "Drive · fotos", u: "#" }] }),
    c({ id: "r4", n: "Logos y menú", cat: "recursos", lista: "Recursos Corporativos", tipo: "scl", tablero: "SCL Tritato", m: ["tritato"], att: [{ n: "Menú vigente.pdf", u: "#" }] }),
    c({ id: "f1", n: "Ficha · Crema chantilly 1L", cat: "fichas", lista: "Fichas tecnicas", tipo: "scl", tablero: "SCL ISCO", m: ["isco"], att: [{ n: "Ficha técnica.pdf", u: "#" }] }),
    c({ id: "f2", n: "Ficha · Premezcla sin TACC", cat: "fichas", lista: "Fichas tecnicas", tipo: "scl", tablero: "SCL ISCO", m: ["isco"], att: [{ n: "Ficha técnica.pdf", u: "#" }] }),
    c({ id: "p1", url: "https://trello.com/c/demo-p1", n: "ISCO · Pedido de flyer para mostrador", cat: "trabajo", lista: "Pedidos del cliente", tipo: "project", tablero: "Project", m: ["isco"], due: "2026-10-09T15:00:00Z" })
  ];
  const r = (id, tarea, marca, etiqueta, extra) => Object.assign({ clave: "rut:" + id + ":" + (marca || "-") + ":demo", id, tarea, marca: marca || "", etiqueta, vencida: false, estado: null, ayuda: "", enlace: "" }, extra || {});
  const rutinas = [
    r("correcciones", "Revisar Correcciones y tarjetas por vencer", "", "hoy", { ayuda: "Abrí cada SCL y mirá la lista Correcciones." }),
    r("inputs", "Revisar inputs nuevos del project", "", "hoy", { estado: { estado: "hecho", fecha: "2026-10-07 09:12" } }),
    r("promos", "¿Las promos siguen siendo las mismas?", "isco", "esta semana", { vencida: true }),
    r("promos", "¿Las promos siguen siendo las mismas?", "vice-burger", "esta semana", { vencida: true, estado: { estado: "hecho", fecha: "2026-10-05 16:02" } }),
    r("promos", "¿Las promos siguen siendo las mismas?", "tritato", "esta semana", { vencida: true }),
    r("ofertas", "¿Ofertas y diseños de la semana entregados?", "isco", "esta semana", { vencida: true }),
    r("ofertas", "¿Ofertas y diseños de la semana entregados?", "gabriel-varisco", "esta semana", { vencida: true, estado: { estado: "hecho", fecha: "2026-10-06 10:40" } }),
    r("salida", "¿Reels y carruseles listos para salir?", "isco", "esta semana"),
    r("salida", "¿Reels y carruseles listos para salir?", "vice-burger", "esta semana"),
    r("salida", "¿Reels y carruseles listos para salir?", "tritato", "esta semana"),
    r("salida", "¿Reels y carruseles listos para salir?", "skilfulblack", "esta semana"),
    r("salida", "¿Reels y carruseles listos para salir?", "gabriel-varisco", "esta semana"),
    r("promo-isco", "Mover los productos con descuento de la promo del día", "isco", "hoy", { ayuda: "Mostrá el precio final con el descuento. Ej.: si comprás $80.000, el dulce de leche de $50.000 con 10% off te queda en $45.000." }),
    r("produccion-bauti", "Organizar la producción de Bauti de la semana que viene", "isco", "esta semana", { enlace: "crear:produccion", ayuda: "Hablá con el dueño: ¿hay descargas?, ¿quieren mover algo puntual?, ¿promos o productos para mostrar? Dejale a Bauti 3 o 4 temas." }),
    r("produccion-bauti", "Organizar la producción de Bauti de la semana que viene", "vice-burger", "esta semana", { enlace: "crear:produccion" }),
    r("isco-maquinarias", "Mover el área de maquinarias", "isco", "esta semana", { vencida: true })
  ];
  const re = (id, nombre, con, marca, desde, hasta, extra) => Object.assign({ clave: "reu:" + id + ":" + (marca || "orne") + ":2026-10", id, nombre, con, marca: marca || "", desde, hasta, periodo: "2026-10", vencida: false, duracion: 45, estado: null }, extra || {});
  const reuniones = [
    re("ads", "Reunión con Ads", "Juan · Paid Media", "", 25, 31),
    re("cliente", "Reunión mensual con el cliente", "cliente", "isco", 1, 10, { estado: { estado: "agendada", detalle: "2026-10-09 11:00 · evento creado" } }),
    re("cliente", "Reunión mensual con el cliente", "cliente", "tritato", 1, 10),
    re("cliente", "Reunión mensual con el cliente", "cliente", "vice-burger", 1, 10, { estado: { estado: "agendada", detalle: "2026-10-08 17:00" } }),
    re("cliente", "Reunión mensual con el cliente", "cliente", "gabriel-varisco", 1, 10),
    re("entrega-reportes", "Reunión de entrega de reportes", "cliente", "isco", 1, 10),
    re("brainstorming", "Brainstorming del mes siguiente", "equipo", "isco", 10, 20, { estado: { estado: "agendada", detalle: "2026-10-16 10:00 · evento creado" } }),
    re("brainstorming", "Brainstorming del mes siguiente", "equipo", "gabriel-varisco", 10, 20, { estado: { estado: "agendada", detalle: "2026-10-20 10:00" } }),
    re("brainstorming", "Brainstorming del mes siguiente", "equipo", "tritato", 10, 20)
  ];
  const ev = (id, t, s, dia, marcas, extra) => Object.assign({ id, t, s, f: s, dia, marcas: marcas || [], personas: [] }, extra || {});
  const eventos = [
    ev("x1", "Reporte trimestral: Isco, GV, Quality, Quality M, DYB", "2026-10-07T03:00:00Z", true, ["isco", "gabriel-varisco"]),
    ev("x2", "Meet Orne SM/Lu FM", "2026-10-07T19:00:00Z", false, [], { personas: ["orne"] }),
    ev("x3", "Presentacion de Estrategia. ETAPA INICIAL, VICE BURGER", "2026-10-09T03:00:00Z", true, ["vice-burger"]),
    ev("x4", "Reunion Revision Guiones", "2026-10-09T19:00:00Z", false, []),
    ev("x5", "Reunion ideamia", "2026-10-10T03:00:00Z", true, []),
    ev("x6", "Reporte Semanal SCL", "2026-10-12T03:00:00Z", true, []),
    ev("x7", "Entrega quincenal de ideas de REELS (4 ideas · mes siguiente)", "2026-10-12T03:00:00Z", true, []),
    ev("x8", "Presentación de ideas de REELS al guionista", "2026-10-12T19:00:00Z", false, []),
    ev("x9", "isco - Brainstorming Navidad", "2026-10-16T03:00:00Z", true, ["isco"]),
    ev("x10", "Entrega quincenal de calendario · FEED + STORIES (15 días siguientes)", "2026-10-16T03:00:00Z", true, []),
    ev("x11", "GV - Brainstorming Navidad", "2026-10-20T03:00:00Z", true, ["gabriel-varisco"])
  ];
  return {
    ok: true, demo: true, generado: "2026-10-07T15:00:00Z", hoy: "2026-10-07",
    yo: new URLSearchParams(location.search).get("p") === "ivo" ? { clave: "ivo", nombre: "Ivo", rol: "Dirección" } : { clave: "orne", nombre: "Orne", rol: "SM" },
    equipo: [{ clave: "orne", nombre: "Orne", rol: "SM" }, { clave: "ivo", nombre: "Ivo", rol: "Dirección" }, { clave: "rama", nombre: "Rama", rol: "SM" }, { clave: "ale", nombre: "Ale", rol: "CM" }, { clave: "project", nombre: "Joaquín", rol: "Project" }],
    marcas, project: T("30dl2puJ"), cards, rutinas, reuniones, eventos,
    discord: { generado: "2026-10-07T15:00:00Z", conUsuario: true, menciones: [
      { id: "d1", canal: "isco", marca: "isco", autor: "Joaquín", texto: "@Orne ¿me pasás cómo quedó el carrusel de la promo del miércoles? Lo quiere ver el cliente hoy", fecha: "2026-10-07T14:20:00Z", url: "https://discord.com/channels/1/2/3", todos: false },
      { id: "d2", canal: "guiones", autor: "Fede", texto: "@Orne subí el guion de Tritato a revisión, lo vemos el lunes", fecha: "2026-10-07T11:05:00Z", url: "https://discord.com/channels/1/2/4", todos: false },
      { id: "d3", canal: "general", autor: "Ivo", texto: "@everyone mañana arrancamos 9:30 por la reunión con Quality", fecha: "2026-10-06T21:40:00Z", url: "https://discord.com/channels/1/2/5", todos: true }
    ] },
    cobertura: { "isco": { hasta: "2026-10-30", objetivo: "2026-11-16", entrega: "2026-10-16" }, "gabriel-varisco": { hasta: "2026-11-08", objetivo: "2026-11-07" }, "skilfulblack": { hasta: "2026-10-24", objetivo: "2026-11-07" }, "tritato": { hasta: "2026-11-02", objetivo: "2026-11-07" }, "vice-burger": { hasta: "2026-11-07", objetivo: "2026-11-07" } },
    links: { reportes: "https://ideamiacontacto-lab.github.io/reportes-ideamia/", brainstorming: "https://ideamiacontacto-lab.github.io/brainstormings-ideamia/", notion: "https://app.notion.com/p/3d1bab9b1a168166b3cfe5a8818a9265", drive: "" },
    ajustes: { inputDias: 3, porVencer: 3, efemDias: 45 },
    feriados: [{ n: 'Día del Respeto a la Diversidad Cultural', d: '2026-10-12' }, { n: 'Día de la Soberanía Nacional', d: '2026-11-23' }],
    linkReportes: "https://ideamiacontacto-lab.github.io/reportes-ideamia/?resp=orne",
    reportes: [
      { k: "rep:sm:vice-burger:2026-09-28", tipo: "sm", marca: "vice-burger", periodo: "2026-09-28", label: "Reporte semanal Social Media · semana 28/09 al 04/10", vence: "2026-10-06T15:00:00Z" },
      { k: "rep:mensual:tritato:2026-09", tipo: "mensual", marca: "tritato", periodo: "2026-09", label: "Reporte mensual · septiembre", vence: "2026-10-05T15:00:00Z" }
    ],
    semanaInfo: { dias: ["2026-10-05", "2026-10-06", "2026-10-07", "2026-10-08", "2026-10-09", "2026-10-10"], semana: "2026-W41", mes: "2026-10" },
    rutinasDef: [
      { id: "correcciones", tarea: "Revisar Correcciones y tarjetas por vencer", cuando: "diaria", marcas: [] },
      { id: "inputs", tarea: "Revisar inputs nuevos del project", cuando: "diaria", marcas: [] },
      { id: "promos", tarea: "¿Las promos siguen siendo las mismas?", cuando: "semana:lun", marcas: ["isco", "gabriel-varisco", "skilfulblack", "tritato", "vice-burger"] },
      { id: "ofertas", tarea: "¿Ofertas y diseños de la semana entregados?", cuando: "semana:lun", marcas: ["isco", "gabriel-varisco", "skilfulblack", "tritato", "vice-burger"] },
      { id: "salida", tarea: "¿Reels y carruseles listos para salir?", cuando: "semana:mie", marcas: ["isco", "gabriel-varisco", "skilfulblack", "tritato", "vice-burger"] },
      { id: "canal", tarea: "¿Se movió el canal social?", cuando: "semana:vie", marcas: ["isco", "tritato", "vice-burger"] },
      { id: "coordinar", tarea: "Coordinar con el project los pendientes de la semana próxima", cuando: "semana:vie", marcas: [] },
      { id: "promo-isco", tarea: "Mover los productos con descuento de la promo del día", cuando: "dias:mie,sab", marcas: ["isco"] },
      { id: "isco-maquinarias", tarea: "Mover el área de maquinarias", cuando: "semana:mar", marcas: ["isco"] },
      { id: "produccion-bauti", tarea: "Organizar la producción de Bauti de la semana que viene", cuando: "semana:mie", marcas: ["isco", "gabriel-varisco", "vice-burger"], enlace: "crear:produccion" },
      { id: "colaboraciones", tarea: "Buscar colaboradores para campañas o hacer colaboraciones en redes", cuando: "mes:1-31", marcas: ["isco", "gabriel-varisco", "skilfulblack", "tritato", "vice-burger"] },
      { id: "trimestral-check", tarea: "¿Este mes toca reporte trimestral? Organizalo con tiempo", cuando: "mes:1-7", marcas: [] }
    ],
    estRut: { "rut:correcciones:-:2026-10-05": { estado: "hecho" }, "rut:correcciones:-:2026-10-06": { estado: "hecho" }, "rut:inputs:-:2026-10-05": { estado: "hecho" }, "rut:inputs:-:2026-10-07": { estado: "hecho" }, "rut:promos:vice-burger:2026-W41": { estado: "hecho" }, "rut:ofertas:gabriel-varisco:2026-W41": { estado: "hecho" } }
  };
})();

window.PANEL_DEMO_PROJECT = {
  ok: true, demo: true, hoy: "2026-10-07",
  personas: [
    { clave: "orne", nombre: "Orne", rol: "SM", rutinas: { total: 12, hechas: 3, pendientes: [] }, inputs: { total: 3, sinTocar: 2 },
      reuniones: [{ nombre: "Reunión con Ads", marca: "", hasta: 31, estado: null }, { nombre: "Reunión mensual con el cliente", marca: "isco", hasta: 10, estado: { estado: "agendada", detalle: "2026-10-09 11:00 · evento creado", fecha: "2026-10-06 18:20" } }, { nombre: "Reunión mensual con el cliente", marca: "tritato", hasta: 10, estado: null }, { nombre: "Reunión mensual con el cliente", marca: "vice-burger", hasta: 10, estado: { estado: "agendada", detalle: "2026-10-08 17:00", fecha: "2026-10-05 12:02" } }, { nombre: "Brainstorming del mes siguiente", marca: "isco", hasta: 20, estado: { estado: "agendada", detalle: "2026-10-16 10:00", fecha: "2026-10-07 09:30" } }] },
    { clave: "rama", nombre: "Rama", rol: "SM", rutinas: { total: 12, hechas: 7, pendientes: [] }, inputs: { total: 2, sinTocar: 0 },
      reuniones: [{ nombre: "Reunión con Ads", marca: "", hasta: 31, estado: { estado: "agendada", detalle: "2026-10-28 18:00 · evento creado", fecha: "2026-10-07 10:15" } }, { nombre: "Reunión mensual con el cliente", marca: "quality-tienda", hasta: 10, estado: { estado: "agendada", detalle: "2026-10-08 10:00", fecha: "2026-10-04 15:00" } }, { nombre: "Reunión mensual con el cliente", marca: "dyb", hasta: 10, estado: null }] },
    { clave: "ale", nombre: "Ale", rol: "CM", rutinas: { total: 2, hechas: 2, pendientes: [] }, inputs: { total: 0, sinTocar: 0 }, reuniones: [] }
  ],
  registro: [
    { fecha: "2026-10-07 10:15", persona: "rama", tipo: "reunion", clave: "reu:ads:rama:2026-10", marca: "", estado: "agendada", detalle: "2026-10-28 18:00 · evento creado" },
    { fecha: "2026-10-07 09:30", persona: "orne", tipo: "reunion", clave: "reu:brainstorming:isco:2026-10", marca: "isco", estado: "agendada", detalle: "2026-10-16 10:00" },
    { fecha: "2026-10-07 09:12", persona: "orne", tipo: "rutina", clave: "rut:inputs:-:2026-10-07", marca: "", estado: "hecho", detalle: "" },
    { fecha: "2026-10-06 17:48", persona: "orne", tipo: "input", clave: "inp:x", marca: "tritato", estado: "archivado", detalle: "Foto vieja de menú" },
    { fecha: "2026-10-06 10:40", persona: "orne", tipo: "rutina", clave: "rut:ofertas:gabriel-varisco:2026-W41", marca: "gabriel-varisco", estado: "hecho", detalle: "" }
  ],
  marcas: [{ slug: "isco", nombre: "Isco" }, { slug: "gabriel-varisco", nombre: "Gabriel Varisco" }, { slug: "tritato", nombre: "Tritato" }, { slug: "vice-burger", nombre: "Vice Burger" }, { slug: "quality-tienda", nombre: "Quality Tienda" }, { slug: "dyb", nombre: "DyB" }]
};

// Tablero Project de ejemplo para "Mi día" (vista del project)
window.PANEL_DEMO_PROJECT.mio = {
  url: "https://trello.com/b/30dl2puJ/project", leido: "2026-10-07T12:28:00-03:00", dias: 3,
  listas: [{ id: "l1", n: "Bandeja", k: "bandeja" }, { id: "l2", n: "Por hacer", k: "hacer" }, { id: "l3", n: "En proceso", k: "proceso" }, { id: "l4", n: "Enviado / en seguimiento", k: "seguimiento" }, { id: "l5", n: "Listo", k: "listo" }],
  etiquetas: [
    { id: "e1", n: "ISCO", c: "yellow", marca: true }, { id: "e2", n: "GV", c: "blue", marca: true }, { id: "e3", n: "TRITATO", c: "orange", marca: true },
    { id: "e4", n: "VICE", c: "red", marca: true }, { id: "e5", n: "QUALITY", c: "green", marca: true }, { id: "e6", n: "DYB", c: "purple", marca: true },
    { id: "e7", n: "UPPER", c: "sky", marca: true }, { id: "e8", n: "1TAL", c: "pink", marca: true },
    { id: "e9", n: "Urgente", c: "red_dark", marca: false }, { id: "e10", n: "Extra", c: "black", marca: false }, { id: "e11", n: "Ver en minuta", c: "lime", marca: false }
  ],
  cards: [
    { id: "m1", n: "Pedir fotos nuevas del local", d: "", due: null, dc: false, lista: "Bandeja", k: "bandeja", act: "2026-10-07T10:00:00-03:00", url: "#", lab: ["TRITATO"] },
    { id: "m2", n: "Cliente pide sumar promo de transferencia", d: "", due: "2026-10-08T18:00:00-03:00", dc: false, lista: "Bandeja", k: "bandeja", act: "2026-10-07T09:10:00-03:00", url: "#", lab: ["QUALITY", "Urgente"] },
    { id: "m3", n: "Revisar propuesta de campaña del Día de la Madre", d: "", due: "2026-10-07T18:00:00-03:00", dc: false, lista: "En proceso", k: "proceso", act: "2026-10-06T16:00:00-03:00", url: "#", lab: ["ISCO", "Ver en minuta"] },
    { id: "m4", n: "Mandar reporte mensual de septiembre", d: "", due: "2026-10-05T18:00:00-03:00", dc: false, lista: "Por hacer", k: "hacer", act: "2026-10-02T11:00:00-03:00", url: "#", lab: ["DYB"] },
    { id: "m5", n: "Armar brief de la producción de fotos", d: "", due: "2026-10-09T18:00:00-03:00", dc: false, lista: "Por hacer", k: "hacer", act: "2026-10-06T11:00:00-03:00", url: "#", lab: ["VICE"] },
    { id: "m6", n: "Presupuesto de pauta de noviembre", d: "", due: "2026-10-13T18:00:00-03:00", dc: false, lista: "Por hacer", k: "hacer", act: "2026-10-05T11:00:00-03:00", url: "#", lab: ["GV"] },
    { id: "m7", n: "Esperando aprobación del cliente: calendario de octubre", d: "", due: "2026-10-12T18:00:00-03:00", dc: false, lista: "Enviado / en seguimiento", k: "seguimiento", act: "2026-10-01T15:00:00-03:00", url: "#", lab: ["UPPER"] },
    { id: "m8", n: "Le pasé las medidas del banner al cliente", d: "", due: null, dc: false, lista: "Enviado / en seguimiento", k: "seguimiento", act: "2026-10-03T15:00:00-03:00", url: "#", lab: ["QUALITY"] },
    { id: "m9", n: "Definir fecha de la reunión mensual", d: "", due: null, dc: false, lista: "Por hacer", k: "hacer", act: "2026-10-06T15:00:00-03:00", url: "#", lab: ["1TAL"] },
    { id: "m10", n: "Cerrado: enviar facturas", d: "", due: "2026-10-01T18:00:00-03:00", dc: true, lista: "Listo", k: "listo", act: "2026-10-01T15:00:00-03:00", url: "#", lab: [] }
  ]
};

// Filmmaker de ejemplo (Bauti): ?demo=1&p=bauti
(function () {
  var D = window.PANEL_DEMO; if (!D) return;
  D.equipo.push({ clave: "bauti", nombre: "Bauti", rol: "Filmmaker" });
  var pz = function (id, n, formato, etapa, lista, marca, tablero, salida) { return { id: id, url: "https://trello.com/c/demo-" + id, n: n, d: "", cat: "pieza", etapa: etapa, formato: formato, lista: lista, tipo: "produccion", tablero: tablero, m: [marca], salida: salida, lab: [], att: [], act: "2026-10-06T12:00:00Z" }; };
  D.cards.push(
    pz("f1", "Reel receta cookies", "reel", "pendiente", "Reels pendientes", "isco", "Produccion ISCO", "2026-10-08T20:00:00Z"),
    pz("f2", "Reel día de la madre", "reel", "pendiente", "Reels pendientes", "gabriel-varisco", "Produccion GV", "2026-10-11T20:00:00Z"),
    pz("f3", "Historia jueves", "historia", "pendiente", "Historias pendientes", "isco", "Produccion ISCO", "2026-10-09T20:00:00Z"),
    pz("f4", "Reel abasto", "reel", "correccion", "Correccion", "isco", "Produccion ISCO", "2026-10-10T20:00:00Z"),
    pz("f5", "Reel box desayuno", "reel", "pendiente", "Reels pendientes", "gabriel-varisco", "Produccion GV", "2026-10-16T20:00:00Z"),
    pz("f6", "Historia sábado", "historia", "pendiente", "Historias pendientes", "vice-burger", "Produccion Vice", "2026-10-17T20:00:00Z"),
    pz("f7", "Reel long cake", "reel", "revision", "En Revision", "gabriel-varisco", "Produccion GV", "2026-10-12T20:00:00Z")
  );
  var prodDemo = {
    recetas: ["isco", "quality-tienda", "quality-mayorista", "gabriel-varisco"], tipos: { reel: "Reel", historias: "Historias", presencial: "Presencial", otro: "Otro" }, lista: "#", chk: {},
    items: [
      { id: "p1", quien: "bauti", fecha: "2026-10-06", hora: "11:00", marca: "isco", tipo: "reel", que: "Reel abasto", conQuien: "Caro", chk: { actores: true, guion: true, llevar: true }, estado: "" },
      { id: "p2", quien: "bauti", fecha: "2026-10-08", hora: "16:30", marca: "gabriel-varisco", tipo: "reel", que: "Reel box desayuno: receta de budín", conQuien: "Verona y Juli", receta: true, chk: { actores: true, guion: false, llevar: true, encargada: false }, estado: "" },
      { id: "p3", quien: "bauti", fecha: "2026-10-09", hora: "10:00", marca: "vice-burger", tipo: "historias", que: "Historias del local y de la cocina", conQuien: "", chk: {}, estado: "" },
      { id: "p4", quien: "bauti", fecha: "2026-10-13", hora: "12:00", marca: "isco", tipo: "presencial", que: "Cobertura semanal", conQuien: "", chk: {}, estado: "" }
    ],
    publicados: [{ id: "6a0e72ca24c9e9d5a0eef70a", n: "Reel long cake", url: "#", marca: "gabriel-varisco", fecha: "2026-10-06" }]
  };
  var v = function (marca, sem, cuando, ideal) { return { clave: "film:bauti:vis:" + marca + ":" + sem, marca: marca, ideal: ideal || "", periodo: sem, cuando: cuando }; };
  D.film = {
    prod: prodDemo,
    reels: ["isco", "gabriel-varisco"], historias: ["vice-burger"],
    visitas: [v("gabriel-varisco", "2026-W41", "esta semana", "lunes o viernes"), v("isco", "2026-W41", "esta semana"), v("vice-burger", "2026-W41", "esta semana"),
      v("gabriel-varisco", "2026-W42", "la semana que viene", "lunes o viernes"), v("isco", "2026-W42", "la semana que viene"), v("vice-burger", "2026-W42", "la semana que viene")],
    reuniones: [{ clave: "film:bauti:reu:2026-10-05", fecha: "2026-10-05", hora: "16:00" }, { clave: "film:bauti:reu:2026-10-09", fecha: "2026-10-09", hora: "16:00" }, { clave: "film:bauti:reu:2026-10-12", fecha: "2026-10-12", hora: "16:00" }, { clave: "film:bauti:reu:2026-10-16", fecha: "2026-10-16", hora: "16:00" }],
    est: { "film:bauti:reu:2026-10-05": { estado: "novoy", detalle: "", fecha: "2026-10-05 10:00" }, "film:bauti:asis:2026-10-06:isco": { estado: "hecho", detalle: "semanal" }, "film:bauti:asis:2026-10-08:isco": { estado: "hecho", detalle: "semanal" }, "film:bauti:asis:2026-10-07:tritato:x1": { estado: "hecho", detalle: "extra|Fotos del local nuevo" }, "film:bauti:asis:2026-10-13:vice-burger": { estado: "hecho", detalle: "semanal" }, "film:bauti:asis:2026-09-30:quality-tienda": { estado: "hecho", detalle: "semanal" }, "film:bauti:asis:2026-09-24:vice-burger": { estado: "hecho", detalle: "semanal" } }
  };
})();

// Calendario anual por marca (pestaña Anual) y una pieza sin fecha, de ejemplo
window.PANEL_DEMO.anual = { leido: "2026-10-07T09:00:00-03:00", marcas: {
  "isco": { url: "#", okr: "#", nota: "", metas: ["Seguidores netos: 2.600 - 2.800", "Alcance: 130.000 – 140.000", "Contactos: 1.400 – 1.700"], items: [
    { mes: 9, dia: 11, fecha: "11 de Octubre", nombre: "Día del Dulce de Leche", accion: "Acción previa por historias y Reel o publicación + colab (semana del ddl)", nivel: 2 },
    { mes: 9, dia: 18, fecha: "18 de Octubre", nombre: "Día de la Madre", accion: "Campaña integral con influencers y colaboradores, promociones, pauta, acciones en el local", nivel: 1 },
    { mes: 9, dia: 31, fecha: "31 de octubre", nombre: "Halloween", accion: "Acción previa por historias y Reel o publicación", nivel: 2 },
    { mes: 10, dia: 2, fecha: "2 al 4 de Noviembre", nombre: "Cyber Monday", accion: "Campaña integral con influencers y colaboradores, promociones, pauta", nivel: 1 },
    { mes: 10, dia: 11, fecha: "11 de Noviembre", nombre: "Día del Brownie", accion: "Historias alusivas y publicación", nivel: 3 },
    { mes: 11, dia: 24, fecha: "24 y 25 de Diciembre", nombre: "Navidad", accion: "Campaña integral con influencers y colaboradores, promociones, pauta", nivel: 1 },
    { mes: 0, dia: 6, fecha: "6 de Enero", nombre: "Reyes Magos", accion: "Historias alusivas y quizás alguna publicación a feed", nivel: 3 }] },
  "gabriel-varisco": { url: "#", okr: "", nota: "", metas: [], items: [
    { mes: 9, dia: 20, fecha: "20 de octubre", nombre: "Brainstorming (Fiestas)", accion: "", nivel: 0 },
    { mes: 10, dia: 27, fecha: "27 de noviembre", nombre: "Black Friday", accion: "", nivel: 4 },
    { mes: 11, dia: 24, fecha: "24 de diciembre", nombre: "Navidad", accion: "Colaboraciones, sorteos. Campaña integral (influencers + promo + pauta)", nivel: 1 }] },
  "tritato": { url: "", okr: "", nota: "no hay tarjeta \"Calendario anual\" en Recursos Corporativos", metas: [], items: [] }
} };
window.PANEL_DEMO.cards.push({ id: "sf1", n: "Reel Día del Panadero", d: "", cat: "sinfecha", formato: "reel", etapa: "pendiente", lista: "Reels pendientes", tipo: "produccion", tablero: "Produccion GV", m: ["gabriel-varisco"], due: null, att: [], lab: [], url: "#", ourl: "#", act: "2026-10-01T10:00:00Z" });
// pedidos para mantener todos los meses (etiqueta "Mantener todos los meses" en Trello)
window.PANEL_DEMO.lineamientos = [
  { id: "lin1", n: "Mostrar el local los viernes en historias", d: "Una historia del local por la tarde, con gente.", m: "isco", url: "#", tablero: "Project" },
  { id: "lin2", n: "Promo de transferencia en el feed una vez por semana", d: "", m: "tritato", url: "#", tablero: "SCL Tritato" }
];

// CM · Programar (26/10/2026): lo que sale hoy y mañana en las marcas de Ale
window.PANEL_DEMO.cmDia = [
  { id: "cm1", n: "Historia: encuesta ¿qué burger probás este finde?", due: "2026-10-07T11:00:00-03:00", m: "vice-burger", lista: "Programación del día", estado: "dia", prog: false, formato: "historia", url: "https://trello.com/c/demo1", ourl: "https://trello.com/c/demo1o", lab: ["Historia"] },
  { id: "cm2", n: "Carrusel: 5 combos para compartir", due: "2026-10-07T13:00:00-03:00", m: "isco", lista: "Listo para programar", estado: "listo", prog: true, formato: "carrusel", url: "https://trello.com/c/demo2", ourl: "https://trello.com/c/demo2o", lab: ["Carrusel"] },
  { id: "cm3", n: "Reel: armado del sándwich de bondiola", due: "2026-10-07T19:00:00-03:00", m: "isco", lista: "Programado", estado: "programado", prog: true, formato: "reel", url: "https://trello.com/c/demo3", ourl: "https://trello.com/c/demo3o", lab: ["Reel"] },
  { id: "cm4", n: "Placa: horarios del feriado", due: "2026-10-07T20:30:00-03:00", m: "skilfulblack", auto: true, lista: "Listo para programar", estado: "listo", prog: true, formato: "publicación", url: "https://trello.com/c/demo4", ourl: "https://trello.com/c/demo4o", lab: [] },
  { id: "cm5", n: "Historias del local (colab con @cafe)", due: "2026-10-07T21:00:00-03:00", m: "gabriel-varisco", lista: "Contenido no programable", estado: "mano", prog: false, formato: "historia", url: "https://trello.com/c/demo5", ourl: "https://trello.com/c/demo5o", lab: ["Historia"] },
  { id: "cm6", n: "Carrusel: novedades de octubre", due: "2026-10-06T18:00:00-03:00", m: "tritato", lista: "Listo para programar", estado: "listo", prog: true, formato: "carrusel", url: "https://trello.com/c/demo6", ourl: "https://trello.com/c/demo6o", lab: ["Carrusel"] },
  { id: "cm7", n: "Reel: detrás de escena de la sesión de fotos", due: "2026-10-08T12:00:00-03:00", m: "vice-burger", lista: "Filtro", estado: "filtro", prog: true, formato: "reel", url: "https://trello.com/c/demo7", ourl: "https://trello.com/c/demo7o", lab: ["Reel"] },
  { id: "cm8", n: "Historia: cuenta regresiva Día del Dulce de Leche", due: "2026-10-08T10:00:00-03:00", m: "isco", lista: "Contenido no programable", estado: "mano", prog: false, formato: "historia", url: "https://trello.com/c/demo8", ourl: "https://trello.com/c/demo8o", lab: ["Historia"] }
];
