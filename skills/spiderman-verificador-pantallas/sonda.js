() => {
  const FILAS_MAXIMAS_SIN_PAGINAR = 50;
  const ESPACIO_LIBRE_SOSPECHOSO = 120;
  const ancho = document.documentElement.clientWidth;
  const alto = window.innerHeight;

  const describir = (el) => {
    const id = el.id ? `#${el.id}` : '';
    const clases = typeof el.className === 'string'
      ? el.className.trim().split(/\s+/).filter(Boolean).slice(0, 4).map((c) => `.${c}`).join('')
      : '';
    const texto = (el.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 50);
    return `${el.tagName.toLowerCase()}${id}${clases}${texto ? ` «${texto}»` : ''}`;
  };

  const esVisible = (el) => {
    const r = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none';
  };

  const caja = (el) => {
    const r = el.getBoundingClientRect();
    return { x: Math.round(r.x), y: Math.round(r.y), ancho: Math.round(r.width), alto: Math.round(r.height) };
  };

  const lineasDelTexto = (el) => {
    const rango = document.createRange();
    const alturas = new Set();
    for (const nodo of el.childNodes) {
      if (nodo.nodeType !== Node.TEXT_NODE || !nodo.textContent.trim()) continue;
      rango.selectNodeContents(nodo);
      for (const r of rango.getClientRects()) if (r.width > 1) alturas.add(Math.round(r.top));
    }
    return alturas.size;
  };

  const textoPropio = (el) => [...el.childNodes].filter((n) => n.nodeType === Node.TEXT_NODE).map((n) => n.textContent).join(' ').trim();

  const elementos = [...document.querySelectorAll('body *')].filter(esVisible);
  const desplazable = (valor) => valor === 'auto' || valor === 'scroll' || valor === 'overlay';
  const recorta = (valor) => valor === 'hidden' || valor === 'clip';

  const conScrollVertical = elementos.filter((el) => desplazable(getComputedStyle(el).overflowY) && el.scrollHeight > el.clientHeight + 1);
  const conScrollHorizontal = elementos.filter((el) => desplazable(getComputedStyle(el).overflowX) && el.scrollWidth > el.clientWidth + 1);
  const paginaHaceScroll = document.scrollingElement.scrollHeight > alto + 1;

  const scrollDentroDeScroll = conScrollVertical
    .filter((el) => paginaHaceScroll || conScrollVertical.some((otro) => otro !== el && otro.contains(el)))
    .map((el) => ({
      elemento: describir(el),
      caja: caja(el),
      contenidoOculto: el.scrollHeight - el.clientHeight,
      dentroDe: conScrollVertical.filter((otro) => otro !== el && otro.contains(el)).map(describir).concat(paginaHaceScroll ? ['la página'] : []),
    }));

  const scrollConEspacioLibre = conScrollVertical
    .map((el) => ({ el, r: el.getBoundingClientRect() }))
    .filter(({ r }) => r.bottom < alto - ESPACIO_LIBRE_SOSPECHOSO && r.bottom > 0)
    .map(({ el, r }) => ({
      elemento: describir(el),
      caja: caja(el),
      contenidoOculto: el.scrollHeight - el.clientHeight,
      espacioLibreDebajo: Math.round(alto - r.bottom),
      alturaMaxima: getComputedStyle(el).maxHeight,
    }));

  const recortados = elementos
    .filter((el) => {
      const s = getComputedStyle(el);
      const cortaAPropositoConPuntos = s.textOverflow === 'ellipsis' || (!!s.webkitLineClamp && s.webkitLineClamp !== 'none');
      if (cortaAPropositoConPuntos) return false;
      const cortaAlto = recorta(s.overflowY) && el.scrollHeight > el.clientHeight + 4 && el.clientHeight > 40;
      const cortaAncho = recorta(s.overflowX) && el.scrollWidth > el.clientWidth + 4 && el.clientWidth > 40;
      return cortaAlto || cortaAncho;
    })
    .map((el) => ({
      elemento: describir(el),
      caja: caja(el),
      pxOcultosAlto: Math.max(0, el.scrollHeight - el.clientHeight),
      pxOcultosAncho: Math.max(0, el.scrollWidth - el.clientWidth),
    }));

  const cuerpo = getComputedStyle(document.body);
  const html = getComputedStyle(document.documentElement);
  const paginaBloqueada = (recorta(cuerpo.overflowY) || recorta(html.overflowY)) && document.body.scrollHeight > alto + 1;

  const tieneAncestroDesplazable = (el) => {
    for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
      if (desplazable(getComputedStyle(p).overflowY) && p.scrollHeight > p.clientHeight + 1) return true;
    }
    return false;
  };
  const inalcanzables = paginaHaceScroll
    ? []
    : elementos
        .filter((el) => el.children.length === 0 && el.getBoundingClientRect().top > alto && !tieneAncestroDesplazable(el))
        .slice(0, 15)
        .map((el) => ({ elemento: describir(el), caja: caja(el) }));

  const desbordeHorizontalDePagina = document.scrollingElement.scrollWidth > ancho + 1;
  const salenPorLaDerecha = elementos
    .filter((el) => el.getBoundingClientRect().right > ancho + 1 && !conScrollHorizontal.some((c) => c.contains(el) && c !== el))
    .filter((el) => !el.parentElement || el.parentElement.getBoundingClientRect().right <= ancho + 1)
    .slice(0, 15)
    .map((el) => ({ elemento: describir(el), caja: caja(el), sobra: Math.round(el.getBoundingClientRect().right - ancho) }));

  const textoAplastado = elementos
    .filter((el) => {
      const texto = textoPropio(el);
      if (texto.length < 8) return false;
      const lineas = lineasDelTexto(el);
      const palabras = texto.split(/\s+/).length;
      return lineas >= 3 && palabras / lineas <= 2;
    })
    .slice(0, 20)
    .map((el) => ({ elemento: describir(el), caja: caja(el) }));

  const hayPaginador = !!document.querySelector('.p-paginator, [class*="paginat"], [class*="pagina"], [aria-label*="pagin" i], nav[aria-label*="página" i]');
  const listas = [...document.querySelectorAll('table, [role="table"], [role="grid"], ul, ol')]
    .filter(esVisible)
    .map((el) => ({ el, filas: el.querySelectorAll(':scope > tbody > tr, :scope > [role="rowgroup"] > [role="row"], :scope > li').length }))
    .filter(({ filas }) => filas > FILAS_MAXIMAS_SIN_PAGINAR)
    .map(({ el, filas }) => ({ elemento: describir(el), filas, hayPaginadorEnLaPagina: hayPaginador }));

  const textosDe = (selector) => [...document.querySelectorAll(selector)].filter(esVisible).map((el) => (el.innerText || '').trim().replace(/\s+/g, ' ')).filter(Boolean);
  const repetidos = (textos) => Object.entries(textos.reduce((acc, t) => ({ ...acc, [t]: (acc[t] || 0) + 1 }), {})).filter(([, n]) => n > 1).map(([texto, veces]) => ({ texto, veces }));

  const migas = textosDe('[aria-label*="breadcrumb" i] li, [class*="breadcrumb"] li, nav[aria-label*="miga" i] li, [class*="miga"] a, [class*="miga"] span');

  const tablasConScrollHorizontal = [...document.querySelectorAll('table')]
    .filter(esVisible)
    .map((tabla) => {
      let contenedor = tabla.parentElement;
      while (contenedor && contenedor !== document.body && !desplazable(getComputedStyle(contenedor).overflowX)) contenedor = contenedor.parentElement;
      return { tabla, contenedor };
    })
    .filter(({ contenedor }) => contenedor && contenedor !== document.body && contenedor.scrollWidth > contenedor.clientWidth + 1)
    .map(({ tabla, contenedor }) => ({ tabla: describir(tabla), anchoTabla: Math.round(tabla.getBoundingClientRect().width), pxOcultos: contenedor.scrollWidth - contenedor.clientWidth }));

  const controlesConScrollHorizontal = conScrollHorizontal
    .filter((el) => el !== document.scrollingElement && el !== document.body && !el.querySelector('table'))
    .slice(0, 10)
    .map((el) => ({ elemento: describir(el), pxOcultos: el.scrollWidth - el.clientWidth }));

  const PATRON_DE_DATO = /(^S\/\s?[\d,.]+$)|(^\S+@\S+$)|(^\d{2}\/\d{2}\/\d{4}$)|(^[A-Z0-9]+(-[A-Z0-9+]+){2,}$)/;
  const datosPartidos = elementos
    .filter((el) => el.children.length === 0)
    .filter((el) => PATRON_DE_DATO.test((el.innerText || '').trim()))
    .filter((el) => lineasDelTexto(el) > 1)
    .slice(0, 10)
    .map((el) => ({ elemento: describir(el), caja: caja(el) }));

  const MESES = { enero: '01', febrero: '02', marzo: '03', abril: '04', mayo: '05', junio: '06', julio: '07', agosto: '08', septiembre: '09', setiembre: '09', octubre: '10', noviembre: '11', diciembre: '12' };
  const FECHA_EN_LETRAS = new RegExp(`\\b(\\d{1,2}) de (${Object.keys(MESES).join('|')})(?: de|,)? (\\d{4})\\b`, 'gi');
  const DATO_EN_TEXTO = /(S\/|US\$)\s?\d[\d,]*(\.\d+)?|\b\d{2}\/\d{2}\/\d{4}\b/g;
  const MONTO_EN_CERO = /^(S\/|US\$)0(\.0+)?$/;
  const datosDelTexto = (texto) => (texto
    .replace(FECHA_EN_LETRAS, (_, dia, mes, anio) => `${dia.padStart(2, '0')}/${MESES[mes.toLowerCase()]}/${anio}`)
    .match(DATO_EN_TEXTO) || [])
    .map((dato) => dato.replace(/\s+/g, ''))
    .filter((dato) => !MONTO_EN_CERO.test(dato));
  const LISTA = 'table, [role="table"], [role="grid"], ul, ol';
  const apariciones = new Map();
  elementos.forEach((el) => new Set(datosDelTexto(textoPropio(el))).forEach((dato) => {
    apariciones.set(dato, [...(apariciones.get(dato) || []), { el, lista: el.closest(LISTA) }]);
  }));
  const datosRepetidos = [...apariciones]
    .filter(([, veces]) => veces.length > 1 && !veces.every(({ lista }) => lista && lista === veces[0].lista))
    .slice(0, 15)
    .map(([dato, veces]) => ({
      dato,
      veces: veces.length,
      en: [...new Map(veces.map(({ el, lista }) => [lista || el, el])).values()].slice(0, 4).map(describir),
    }));

  const TEXTO_TECNICO = /\bundefined\b|\bnull\b|\bNaN\b|\[object Object\]|Invalid Date|\b(Type|Reference|Syntax|Range)Error\b|Http failure|Internal Server Error|Bad Request|Unauthorized|Forbidden|Not Found|Exception\b|ECONNREFUSED|Cannot read propert|status code [45]\d\d|\b([Ee]rror|[Ss]tatus|[Cc]ódigo)\s*:?\s*[45]\d\d\b/;
  const valorDeCampo = (el) => (el.matches('input:not([type="hidden"]):not([type="password"]), textarea') ? el.value : '');
  const textoTecnico = elementos
    .map((el) => ({ el, coincidencia: `${textoPropio(el)} ${valorDeCampo(el)}`.match(TEXTO_TECNICO) }))
    .filter(({ coincidencia }) => coincidencia)
    .slice(0, 15)
    .map(({ el, coincidencia }) => ({ elemento: describir(el), coincide: coincidencia[0] }));

  const INDICADOR_DE_CARGA = '[aria-busy="true"], [role="progressbar"]:not([aria-valuenow]), [class*="spinner"], [class*="skeleton"], [class*="animate-spin"], [class*="animate-pulse"], [class*="loading"], [class*="cargando"]';
  const cargandoVisible = elementos
    .filter((el) => el.matches(INDICADOR_DE_CARGA) || /^(cargando|buscando|loading)\b/i.test(textoPropio(el)))
    .filter((el) => !el.parentElement || !el.parentElement.closest(INDICADOR_DE_CARGA))
    .slice(0, 10)
    .map((el) => ({ elemento: describir(el), caja: caja(el) }));

  const tablasVaciasSinMensaje = [...document.querySelectorAll('table')]
    .filter(esVisible)
    .filter((tabla) => tabla.tBodies.length > 0 && [...tabla.tBodies].every((bloque) => !(bloque.innerText || '').trim()))
    .map((tabla) => ({ tabla: describir(tabla), caja: caja(tabla) }));

  const imagenesSinDiferir = [...document.querySelectorAll('img')]
    .filter((img) => img.loading !== 'lazy' && img.complete && img.naturalWidth > 0 && img.getBoundingClientRect().top > alto)
    .slice(0, 10)
    .map((img) => ({ elemento: describir(img), archivo: img.currentSrc.split('/').pop().slice(0, 60) }));

  return {
    url: location.href,
    viewport: { ancho, alto },
    paginaHaceScroll,
    paginaBloqueada,
    desbordeHorizontalDePagina,
    scrollDentroDeScroll,
    scrollConEspacioLibre,
    recortados: recortados.slice(0, 20),
    inalcanzables,
    salenPorLaDerecha,
    textoAplastado,
    listasLargasSinPaginar: listas,
    titulos: textosDe('h1, h2'),
    ultimaMiga: migas[migas.length - 1] || null,
    botonesRepetidos: repetidos(textosDe('button, a[role="button"], .p-button')),
    titulosRepetidos: repetidos(textosDe('h1, h2, h3')),
    tablasConScrollHorizontal,
    controlesConScrollHorizontal,
    datosPartidos,
    datosRepetidos,
    textoTecnico,
    cargandoVisible,
    tablasVaciasSinMensaje,
    imagenesSinDiferir,
  };
}
