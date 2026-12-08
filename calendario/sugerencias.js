/* Fechas que se podrían sumar al calendario de cada marca (8/12/2026).
   No reemplazan al documento anual: son ideas para que la social media mire y decida. Se muestran solo las que
   no están ya en el documento ni en el plan. Las fechas móviles (Pascua, Carnaval, Día del Padre, etc.) se calculan para cada año.
   rubro: todas · gastro · hamburguesa · sandwich · pan · pasteleria · inmobiliario · gimnasio · estudiantil */
(function () {
  const pad = n => ('0' + n).slice(-2), ymd = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const fija = (m, d) => y => new Date(y, m - 1, d, 12);
  // n-ésimo día de la semana del mes (dow: 0 domingo … 6 sábado)
  const enesimo = (m, dow, n) => y => { const d = new Date(y, m - 1, 1, 12); while (d.getDay() !== dow) d.setDate(d.getDate() + 1); d.setDate(d.getDate() + 7 * (n - 1)); return d; };
  const pascua = y => { const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), mes = Math.floor((h + l - 7 * m + 114) / 31), dia = ((h + l - 7 * m + 114) % 31) + 1; return new Date(y, mes - 1, dia, 12); };
  const desdePascua = n => y => { const d = pascua(y); d.setDate(d.getDate() + n); return d; };
  const blackFriday = y => { const d = enesimo(11, 4, 4)(y); d.setDate(d.getDate() + 1); return d; };

  const L = [
    // para todas las marcas
    { f: fija(2, 14), n: 'San Valentín', r: 'todas', nv: 2, q: 'Acción para parejas o para regalar: combo, sorteo para dos o pieza para compartir.' },
    { f: desdePascua(-48), n: 'Carnaval (fin de semana largo)', r: 'todas', nv: 4, q: 'Horarios del fin de semana largo y una pieza liviana con el tono de la marca.' },
    { f: fija(3, 8), n: 'Día de la Mujer', r: 'todas', nv: 4, q: 'Mención respetuosa: mostrar a las mujeres del equipo o clientas reales, sin promo.' },
    { f: desdePascua(0), n: 'Pascua', r: 'todas', nv: 3, q: 'Horarios del fin de semana largo y pieza de Pascua.' },
    { f: fija(5, 1), n: 'Día del Trabajador', r: 'todas', nv: 4, q: 'Mostrar al equipo detrás de la marca.' },
    { f: fija(5, 25), n: 'Revolución de Mayo', r: 'todas', nv: 4, q: 'Mención patria y horarios del feriado.' },
    { f: enesimo(6, 0, 3), n: 'Día del Padre', r: 'todas', nv: 2, q: 'Regalo o plan para papá: combo, kit o sorteo.' },
    { f: fija(6, 20), n: 'Día de la Bandera', r: 'todas', nv: 4, q: 'Mención patria y horarios del feriado.' },
    { f: fija(7, 9), n: 'Día de la Independencia', r: 'todas', nv: 4, q: 'Mención patria y horarios del feriado.' },
    { f: fija(7, 20), n: 'Día del Amigo', r: 'todas', nv: 2, q: 'Sorteo para etiquetar amigos o promo para ir en grupo.' },
    { f: enesimo(8, 0, 3), n: 'Día de las Infancias', r: 'todas', nv: 3, q: 'Propuesta para los chicos o la familia.' },
    { f: fija(9, 21), n: 'Día de la Primavera y del Estudiante', r: 'todas', nv: 3, q: 'Pieza de primavera; si la marca tiene público joven, promo para estudiantes.' },
    { f: enesimo(10, 0, 3), n: 'Día de la Madre', r: 'todas', nv: 1, q: 'Regalo, plan o sorteo para mamá. Suele ser de las fechas que más venden.' },
    { f: fija(10, 31), n: 'Halloween', r: 'todas', nv: 3, q: 'Pieza temática o edición especial por unos días.' },
    { f: blackFriday, n: 'Black Friday', r: 'todas', nv: 2, q: 'Descuento por tiempo limitado con fecha y condiciones claras.' },
    { f: fija(11, 20), n: 'Día de la Soberanía (feriado)', r: 'todas', nv: 4, q: 'Horarios del fin de semana largo.' },
    { f: fija(12, 8), n: 'Inmaculada Concepción (feriado)', r: 'todas', nv: 4, q: 'Horarios del feriado; arranque de la comunicación de fiestas.' },
    // gastronomía
    { f: fija(2, 9), n: 'Día Internacional de la Pizza', r: 'gastro', nv: 4, q: 'Solo si la carta tiene algo que se pueda relacionar.' },
    { f: fija(4, 8), n: 'Día de la Empanada', r: 'gastro', nv: 4, q: 'Solo si la carta tiene algo que se pueda relacionar.' },
    { f: fija(5, 3), n: 'Día de la Milanesa', r: 'gastro', nv: 3, q: 'Si hay milanesa en la carta: promo del día o pieza destacada.' },
    { f: fija(5, 28), n: 'Día de la Hamburguesa', r: 'gastro', nv: 2, q: 'Promo del día o edición limitada.' },
    { f: fija(10, 16), n: 'Día Mundial de la Alimentación', r: 'gastro', nv: 4, q: 'Mostrar de dónde vienen los ingredientes o a los proveedores.' },
    { f: fija(11, 3), n: 'Día del Sándwich', r: 'gastro', nv: 2, q: 'Promo del día o sándwich especial por 24 horas.' },
    // panificados
    { f: fija(8, 4), n: 'Día del Panadero', r: 'pan', nv: 3, q: 'Homenaje al equipo que hace el pan, detrás de escena del horno.' },
    { f: fija(10, 16), n: 'Día Mundial del Pan', r: 'pan', nv: 3, q: 'Proceso del pan de punta a punta en un reel.' },
    // insumos de pastelería
    { f: fija(8, 4), n: 'Día del Panadero', r: 'pasteleria', nv: 3, q: 'Saludo a los panaderos clientes y promo en harinas o levaduras.' },
    { f: fija(9, 13), n: 'Día Internacional del Chocolate', r: 'pasteleria', nv: 3, q: 'Promo o receta con los chocolates y coberturas que se venden.' },
    { f: fija(10, 11), n: 'Día del Dulce de Leche', r: 'pasteleria', nv: 3, q: 'Receta o promo con dulce de leche repostero.' },
    { f: fija(11, 15), n: 'Arranque de pan dulce y fiestas', r: 'pasteleria', nv: 2, q: 'Insumos para pan dulce y mesa de fiestas: frutas, chips, moldes. Arrancar 3 a 4 semanas antes.' },
    // inmobiliario
    { f: fija(2, 1), n: 'Temporada de alquileres y estudiantes', r: 'inmobiliario', nv: 3, q: 'Alquileres para estudiantes y mudanzas de febrero y marzo.' },
    { f: enesimo(10, 1, 1), n: 'Día Mundial del Hábitat', r: 'inmobiliario', nv: 4, q: 'Pieza sobre el hogar y la vivienda.' },
    { f: fija(10, 11), n: 'Día del Martillero y Corredor Público', r: 'inmobiliario', nv: 4, q: 'Presentar al equipo y la matrícula: genera confianza.' },
    // gimnasio
    { f: fija(1, 5), n: 'Arranque del año', r: 'gimnasio', nv: 2, q: 'Promo de inscripción con fecha límite real y clase de prueba.' },
    { f: fija(4, 7), n: 'Día Mundial de la Salud', r: 'gimnasio', nv: 4, q: 'Consejo útil del entrenador en un reel corto.' },
    { f: fija(9, 1), n: 'Operación verano', r: 'gimnasio', nv: 2, q: 'Plan de septiembre a diciembre con resultados reales de alumnos.' },
    // turismo estudiantil
    { f: fija(9, 21), n: 'Día del Estudiante', r: 'estudiantil', nv: 2, q: 'Contenido con los chicos y coordinadores; sorteo entre grupos.' },
    { f: fija(3, 1), n: 'Vuelta a clases', r: 'estudiantil', nv: 3, q: 'Arranque de la venta del año: reuniones con familias y cuotas.' }
  ];

  // rubros de cada marca (por slug o nombre)
  function rubros(slug, nombre) {
    const s = (slug + ' ' + (nombre || '')).toLowerCase();
    if (/vice|burger/.test(s)) return ['gastro', 'hamburguesa'];
    if (/tritato/.test(s)) return ['gastro', 'sandwich'];
    if (/1tal/.test(s)) return ['gastro', 'pan'];
    if (/isco|varisco|quality/.test(s)) return ['pasteleria'];
    if (/dyb|demichelis/.test(s)) return ['inmobiliario'];
    if (/sfb|skilful/.test(s)) return ['gimnasio'];
    if (/upper/.test(s)) return ['estudiantil'];
    return [];
  }

  /* Próximas fechas sugeridas (los próximos 12 meses desde hoy) para una marca. ocupado(mes, dia) dice si ya hay algo ese día. */
  window.calSugerencias = function (slug, nombre, hoy, ocupado) {
    const rs = rubros(slug, nombre), out = [], vistos = {};
    L.filter(x => x.r === 'todas' || rs.indexOf(x.r) >= 0).forEach(x => {
      let d = x.f(hoy.getFullYear()); if (d < new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate())) d = x.f(hoy.getFullYear() + 1);
      const k = ymd(d); if (vistos[k]) return; vistos[k] = 1;
      // si ya hay algo ese día o el anterior/siguiente en el documento o el plan, no se sugiere
      const cerca = [-1, 0, 1].some(o => { const e = new Date(d); e.setDate(e.getDate() + o); return ocupado(e.getMonth(), e.getDate()); });
      if (!cerca) out.push({ fecha: ymd(d), mes: d.getMonth(), dia: d.getDate(), nombre: x.n, nivel: x.nv, que: x.q });
    });
    return out.sort((a, b) => a.fecha.localeCompare(b.fecha));
  };
})();
