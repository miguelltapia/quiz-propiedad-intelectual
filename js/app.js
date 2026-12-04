/* Quiz de Propiedad Intelectual: lógica de la página. Las preguntas están en js/preguntas.js */
{
  'use strict';

  const $ = s => document.querySelector(s);
  const T = $('#tarjeta');
  const BANCO = window.BANCO;

  if (!BANCO || !Array.isArray(BANCO.preguntas)) {
    T.innerHTML = '<div class="t-cuerpo"><p>No se pudo cargar el banco de preguntas (js/preguntas.js).</p></div>';
  } else {

    /* ---------- datos ---------- */
    const PREGUNTAS = BANCO.preguntas;
    const POR_N = new Map(PREGUNTAS.map(p => [p.n, p]));
    const GLOSARIO = BANCO.glosario || {};
    const LETRAS = 'ABCDEFGH';
    const CLAVE = 'quiz-pi-primer-parcial-v1';
    const ESPERA = 1600; // ms antes de pasar sola a la siguiente al acertar
    const reducido = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };

    const SECCIONES = [['opcion', 'Selección múltiple'], ['emparejar', 'Emparejamiento'], ['vf', 'Verdadero o falso']]
      .map(([id, nombre]) => {
        const l = PREGUNTAS.filter(p => p.tipo === id);
        return { id, nombre, total: l.length, rango: l.length ? `${l[0].n}–${l[l.length - 1].n}` : '' };
      })
      .filter(s => s.total);
    const NOMBRE = Object.fromEntries(SECCIONES.map(s => [s.id, s.nombre]));

    /* ---------- utilidades ---------- */
    const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
    const cursiva = s => esc(s).replace(/\*([^*]+)\*/g, '<em>$1</em>');
    const sinTildes = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    const barajar = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const indices = n => Array.from({ length: n }, (_, i) => i);
    const azar = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
    const unir = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} y ${a[a.length - 1]}`;
    const plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;
    const ambito = p => /OMPI|PCT|Convenio de Bruselas/.test(`${p.fuente || ''} ${p.justificacion || ''}`) ? 'OMPI' : 'Código Ingenios';
    const marcarTrampa = (html, palabra) => palabra
      ? html.replace(new RegExp(`(^|[^\\p{L}])(${palabra})(?=[^\\p{L}]|$)`, 'u'), '$1<mark class="trampa">$2</mark>')
      : html;
    const ICO_SI = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    const ICO_NO = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>';

    /* ---------- progreso guardado en este navegador ----------
       q[n] = { d: dominada, fv: fallada en esta vuelta, r: aciertos seguidos, a: aciertos totales, f: fallos totales } */
    const E = { ajustes: { secciones: SECCIONES.map(s => s.id), orden: 'azar', mezclar: true, auto: true }, q: {} };
    try {
      const g = JSON.parse(localStorage.getItem(CLAVE) || 'null');
      if (g && typeof g === 'object') {
        Object.assign(E.ajustes, g.ajustes || {});
        if (g.q && typeof g.q === 'object') E.q = g.q;
      }
    } catch (e) { /* sin almacenamiento el quiz funciona igual, solo que no recuerda */ }
    if (!Array.isArray(E.ajustes.secciones)) E.ajustes.secciones = [];
    E.ajustes.secciones = E.ajustes.secciones.filter(id => NOMBRE[id]);
    if (!E.ajustes.secciones.length) E.ajustes.secciones = SECCIONES.map(s => s.id);

    const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(E)); } catch (e) { /* nada */ } };
    const est = n => E.q[n] || (E.q[n] = { d: 0, fv: 0, r: 0, a: 0, f: 0 });
    const activas = () => PREGUNTAS.filter(p => E.ajustes.secciones.includes(p.tipo));
    const contarDominadas = l => l.filter(p => est(p.n).d).length;

    /* ---------- sesión ---------- */
    const S = { cola: [], p: null, tok: 0, respondida: false, bloqueo: false, fila: 0, res: [], timer: 0, ok: 0, mal: 0, primera: new Map() };

    function armarCola() {
      const l = activas().filter(p => !est(p.n).d).map(p => p.n);
      S.cola = E.ajustes.orden === 'banco' ? l : barajar(l);
    }
    function volverAPoner(n, distancia) {
      S.cola.splice(Math.min(distancia, S.cola.length), 0, n);
    }

    // Acierto a la primera: dominada. Si la fallaste en esta vuelta, necesita dos aciertos seguidos.
    function registrar(p, ok) {
      const s = est(p.n);
      if (!S.primera.has(p.n)) S.primera.set(p.n, ok);
      if (ok) {
        S.ok++; s.a++; s.r++;
        if (s.r >= (s.fv ? 2 : 1)) s.d = 1;
        else volverAPoner(p.n, azar(5, 8));
      } else {
        S.mal++; s.f++; s.r = 0; s.fv = 1;
        volverAPoner(p.n, azar(2, 4));
      }
      guardar();
      pintarMedidor();
    }

    function pintarMedidor() {
      const l = activas();
      const d = contarDominadas(l);
      $('#m-num').textContent = d;
      $('#m-tot').textContent = l.length;
      $('#m-barra').style.width = `${l.length ? (d / l.length) * 100 : 0}%`;
      const barra = $('#m-prog');
      barra.setAttribute('aria-valuemax', l.length);
      barra.setAttribute('aria-valuenow', d);
      $('#sesion').textContent = S.ok + S.mal
        ? `En esta sesión: ${plural(S.ok, 'acierto', 'aciertos')} y ${plural(S.mal, 'fallo', 'fallos')}.`
        : '';
    }

    function pararCuenta() {
      clearTimeout(S.timer);
      S.timer = 0;
      const b = $('#btn-sig');
      if (b) b.classList.remove('auto');
    }

    function siguiente() {
      pararCuenta();
      if (!S.cola.length) armarCola();
      if (!S.cola.length) { pintarFin(); return; }
      S.p = POR_N.get(S.cola.shift());
      pintarPregunta();
    }

    /* ---------- tarjeta de pregunta ---------- */
    function cabecera(p) {
      const s = est(p.n);
      let pill = '';
      if (s.fv) pill = s.r ? '<span class="pill">Una vez más para dominarla</span>' : '<span class="pill mal">La fallaste antes</span>';
      return `<div class="t-cab"><div class="t-info"><strong>Pregunta ${p.n}</strong><span class="sec">${esc(NOMBRE[p.tipo])}</span>${pill}</div>`
        + `<span class="sello" title="De dónde sale la pregunta">${ambito(p)}</span></div>`;
    }
    const boton = (letra, texto, valor) =>
      `<button type="button" class="op" data-v="${valor}"><span class="letra">${letra}</span><span class="txt">${esc(texto)}</span><span class="ico"></span></button>`;

    function pintarPregunta() {
      const p = S.p;
      S.tok++; S.respondida = false; S.bloqueo = false;
      let cuerpo;
      if (p.tipo === 'opcion') {
        const orden = E.ajustes.mezclar ? barajar(indices(p.opciones.length)) : indices(p.opciones.length);
        cuerpo = `<h2 class="enunciado" tabindex="-1">${esc(p.texto)}</h2>
          <div class="opciones">${orden.map((o, i) => boton(LETRAS[i], p.opciones[o], o)).join('')}</div>`;
      } else if (p.tipo === 'vf') {
        cuerpo = `<p class="tipo">¿Verdadero o falso?</p><h2 class="enunciado" tabindex="-1">${esc(p.texto)}</h2>
          <div class="opciones vf">${boton('V', 'Verdadero', 1)}${boton('F', 'Falso', 0)}</div>`;
      } else {
        S.fila = 0; S.res = [];
        const orden = barajar(indices(p.pares.length)); // en el banco la columna derecha ya viene en orden de respuesta
        // Las opciones van justo debajo de la pregunta; la tabla de abajo se va llenando con tus respuestas
        cuerpo = `<h2 class="enunciado" tabindex="-1">${esc(p.texto)}</h2>
          <p class="pide" id="pide"></p>
          <div class="opciones dos" id="ops-emp">${orden.map((o, i) => boton(LETRAS[i], p.pares[o][1], o)).join('')}</div>
          <div class="scroll tabla-emp"><table class="emp"><thead><tr><th scope="col">${esc(p.columnas[0])}</th><th scope="col">${esc(p.columnas[1])}</th></tr></thead>
          <tbody>${p.pares.map((par, i) => `<tr data-i="${i}"><td>${esc(par[0])}</td><td class="resp"></td></tr>`).join('')}</tbody></table></div>`;
      }
      T.innerHTML = `${cabecera(p)}<div class="t-cuerpo">${cuerpo}<div class="fb" id="fb" aria-live="polite"></div></div>`;
      if (p.tipo === 'emparejar') activarFila();
      enfocarInicio();
    }

    function enfocarInicio() {
      if ($('#v-quiz').hidden) return;
      const h = T.querySelector('.enunciado');
      if (h) h.focus({ preventScroll: true });
      if (T.getBoundingClientRect().top < 0) T.scrollIntoView({ block: 'start' });
    }

    function marcarBotones(cont, correcta, elegida) {
      cont.querySelectorAll('.op').forEach(b => {
        const v = Number(b.dataset.v);
        b.disabled = true;
        if (v === correcta) { b.classList.add('ok'); b.querySelector('.ico').innerHTML = ICO_SI; }
        else if (v === elegida) { b.classList.add('mal'); b.querySelector('.ico').innerHTML = ICO_NO; }
        else b.classList.add('apagada');
      });
    }

    function elegir(v) {
      const p = S.p;
      if (!p || S.respondida || S.bloqueo) return;
      if (p.tipo === 'emparejar') { elegirFila(v); return; }
      S.respondida = true;
      const correcta = p.tipo === 'vf' ? (p.respuesta ? 1 : 0) : p.correcta;
      const ok = v === correcta;
      marcarBotones(T.querySelector('.opciones'), correcta, v);
      registrar(p, ok);
      if (p.tipo === 'opcion') {
        const nota = !ok && GLOSARIO[p.opciones[v]];
        mostrarFb(ok, {
          correcta: ok ? '' : p.opciones[correcta],
          porque: p.retro,
          fuente: p.fuente,
          nota: nota ? `<span class="lbl">Tu elección:</span> «${esc(p.opciones[v])}» → ${esc(nota)}` : ''
        });
      } else {
        if (p.trampa) T.querySelector('.enunciado').innerHTML = marcarTrampa(esc(p.texto), p.trampa);
        mostrarFb(ok, {
          correcta: ok ? '' : (p.respuesta ? 'Verdadero' : 'Falso'),
          etiqueta: 'Justificación',
          porque: p.justificacion,
          nota: p.trampa ? `<span class="lbl">Palabra clave:</span> «${esc(p.trampa)}» es lo que vuelve falsa la frase.` : ''
        });
      }
    }

    /* Emparejamiento: se elige fila por fila entre las mismas cuatro opciones */
    function activarFila() {
      const p = S.p;
      const i = S.fila;
      T.querySelectorAll('.emp tbody tr').forEach((tr, k) => tr.classList.toggle('activa', k === i));
      T.querySelector(`.emp tr[data-i="${i}"] .resp`).innerHTML = '<span class="vacio">↑ elige arriba</span>';
      $('#pide').innerHTML = `<small>Fila ${i + 1} de ${p.pares.length}: elige una opción</small>¿Qué corresponde a «${esc(p.pares[i][0])}»?`;
      T.querySelectorAll('#ops-emp .op').forEach(b => {
        b.disabled = false;
        b.className = 'op';
        b.querySelector('.ico').innerHTML = '';
      });
    }

    function elegirFila(v) {
      const p = S.p;
      const i = S.fila;
      const ok = v === i;
      const tok = S.tok;
      S.bloqueo = true;
      S.res[i] = ok;
      marcarBotones($('#ops-emp'), i, v);
      T.querySelector(`.emp tr[data-i="${i}"] .resp`).innerHTML = ok
        ? `<span class="marca">${esc(p.pares[i][1])}</span>`
        : `<s>${esc(p.pares[v][1])}</s><span class="marca">${esc(p.pares[i][1])}</span>`;
      setTimeout(() => {
        if (tok !== S.tok) return;
        S.bloqueo = false;
        if (i + 1 < p.pares.length) { S.fila = i + 1; activarFila(); }
        else terminarEmparejar();
      }, ok ? 650 : 1500);
    }

    function terminarEmparejar() {
      const p = S.p;
      const buenas = S.res.filter(Boolean).length;
      const ok = buenas === p.pares.length;
      S.respondida = true;
      T.querySelectorAll('.emp tr.activa').forEach(tr => tr.classList.remove('activa'));
      $('#pide').remove();
      $('#ops-emp').remove();
      registrar(p, ok);
      mostrarFb(ok, {
        titulo: ok ? '¡Todas correctas!' : `${buenas} de ${p.pares.length} correctas`,
        porque: p.retro,
        fuente: p.fuente
      });
    }

    /* ---------- retroalimentación ---------- */
    function mostrarFb(ok, d) {
      const s = est(S.p.n);
      let estado;
      if (!ok) estado = 'Volverá a salir en unas preguntas.';
      else if (!s.d) estado = 'Saldrá una vez más para confirmarla.';
      else estado = s.fv ? '¡Ahora sí! Quedó dominada.' : 'Quedó dominada.';
      const fb = $('#fb');
      fb.className = `fb ${ok ? 'si' : 'no'}`;
      fb.innerHTML = `<p class="fb-tit">${ok ? ICO_SI : ICO_NO}<span>${esc(d.titulo || (ok ? 'Correcto' : 'Incorrecto'))}</span></p>`
        + (d.correcta ? `<p><span class="lbl">Respuesta correcta:</span> <span class="marca">${esc(d.correcta)}</span></p>` : '')
        + (d.porque ? `<p><span class="lbl">${esc(d.etiqueta || 'Por qué')}:</span> ${cursiva(d.porque)}</p>` : '')
        + (d.nota ? `<p class="nota">${d.nota}</p>` : '')
        + (d.fuente ? `<p class="fuente">Fuente: ${esc(d.fuente)}</p>` : '')
        + `<div class="fb-pie"><span class="estado">${estado}</span>`
        + `<button type="button" class="sig" id="btn-sig">Siguiente <span aria-hidden="true">→</span><span class="cuenta"></span></button></div>`;
      const b = $('#btn-sig');
      b.focus({ preventScroll: true });
      fb.scrollIntoView({ block: 'nearest', behavior: reducido.matches ? 'auto' : 'smooth' });
      if (ok && E.ajustes.auto) {
        b.style.setProperty('--t', `${ESPERA}ms`);
        b.classList.add('auto');
        S.timer = setTimeout(siguiente, ESPERA);
      }
    }

    /* ---------- fin de la vuelta ---------- */
    function pintarFin() {
      S.p = null; S.respondida = false; S.tok++;
      const l = activas();
      const fallas = l.filter(p => est(p.n).fv).map(p => p.n);
      const vistas = S.primera.size;
      const bien = [...S.primera.values()].filter(Boolean).length;
      const cuales = l.length === PREGUNTAS.length ? `las ${l.length} preguntas` : `las ${l.length} preguntas elegidas`;
      T.innerHTML = `<div class="t-cab"><div class="t-info"><strong>Vuelta terminada</strong></div></div>
        <div class="t-cuerpo fin">
          <h2 class="enunciado" tabindex="-1">¡Listo! Dominaste ${cuales}.</h2>
          ${vistas ? `<p class="fin-num"><b>${bien}</b> de ${vistas} acertadas a la primera en esta sesión.</p>` : ''}
          <p>${fallas.length
            ? `En esta vuelta fallaste ${fallas.length === 1 ? 'la pregunta' : 'las preguntas'} ${unir(fallas)}. Repásalas otra vez para comprobar que ya las sabes.`
            : 'No fallaste ninguna en esta vuelta.'}</p>
          <div class="fin-acc">
            ${fallas.length ? `<button type="button" class="sig" data-accion="falladas">Repasar las ${fallas.length} que fallé</button>` : ''}
            <button type="button" class="${fallas.length ? 'b-sec' : 'sig'}" data-accion="todas">Otra vuelta completa</button>
            <a class="b-sec" href="#respuestas">Ver todas las respuestas</a>
          </div>
        </div>`;
      enfocarInicio();
    }

    function nuevaVuelta(soloFalladas) {
      for (const p of activas()) {
        const s = est(p.n);
        if (!soloFalladas || s.fv) s.d = 0;
        s.fv = 0;
        s.r = 0;
      }
      S.primera = new Map(); S.ok = 0; S.mal = 0;
      guardar();
      armarCola();
      pintarMedidor();
      siguiente();
    }

    function limpiarTarjeta() {
      S.p = null; S.tok++;
      T.innerHTML = '';
    }

    /* ---------- eventos del quiz ---------- */
    T.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.classList.contains('op')) { if (!b.disabled) elegir(Number(b.dataset.v)); }
      else if (b.id === 'btn-sig') siguiente();
      else if (b.dataset.accion === 'falladas') nuevaVuelta(true);
      else if (b.dataset.accion === 'todas') nuevaVuelta(false);
    });
    // Tocar la explicación detiene el paso automático para leer con calma
    T.addEventListener('pointerdown', e => {
      if (S.timer && e.target.closest('.fb') && !e.target.closest('#btn-sig')) pararCuenta();
    });

    const dlg = $('#dlg');
    document.addEventListener('keydown', e => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;
      if ($('#v-quiz').hidden || dlg.open || !S.p) return;
      if (e.target.closest && e.target.closest('input, textarea, select')) return;
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (S.respondida) {
        if (k === 'Enter' || k === ' ' || k === 'ArrowRight') {
          if (e.target.closest && e.target.closest('button, a, summary')) return; // el navegador ya lo activa
          e.preventDefault();
          siguiente();
        } else if (S.timer) pararCuenta();
        return;
      }
      if (S.bloqueo || k.length !== 1) return;
      let i;
      if (S.p.tipo === 'vf') i = { 1: 0, v: 0, 2: 1, f: 1 }[k];
      else { i = '1234'.indexOf(k); if (i < 0) i = 'abcd'.indexOf(k); }
      const ops = T.querySelectorAll('.opciones .op');
      if (i >= 0 && ops[i] && !ops[i].disabled) { e.preventDefault(); ops[i].click(); }
    });
    document.addEventListener('visibilitychange', () => { if (document.hidden) pararCuenta(); });

    /* ---------- opciones ---------- */
    let antes = '';
    let reiniciar = false;
    let borrarT = 0;

    function pintarSecciones(sel) {
      const marcadas = sel || E.ajustes.secciones;
      $('#d-secciones').innerHTML = SECCIONES.map(s => {
        const l = PREGUNTAS.filter(p => p.tipo === s.id);
        const d = contarDominadas(l);
        return `<label class="sec-op"><input type="checkbox" value="${s.id}"${marcadas.includes(s.id) ? ' checked' : ''}>`
          + `<span>${esc(s.nombre)}<small>${s.rango}</small></span><span class="s-cnt">${d}/${l.length}</span>`
          + `<span class="s-bar"><i style="width:${((d / l.length) * 100).toFixed(1)}%"></i></span></label>`;
      }).join('');
    }

    function abrirOpciones() {
      pararCuenta();
      pintarSecciones();
      $('#o-azar').checked = E.ajustes.orden !== 'banco';
      $('#o-banco').checked = E.ajustes.orden === 'banco';
      $('#o-mezclar').checked = !!E.ajustes.mezclar;
      $('#o-auto').checked = !!E.ajustes.auto;
      const b = $('#o-borrar');
      b.classList.remove('seguro');
      b.textContent = 'Borrar mi progreso';
      antes = JSON.stringify([E.ajustes.secciones, E.ajustes.orden]);
      reiniciar = false;
      if (typeof dlg.showModal === 'function') dlg.showModal();
      else dlg.setAttribute('open', '');
    }

    function aplicarOpciones() {
      const secs = [...dlg.querySelectorAll('#d-secciones input:checked')].map(i => i.value);
      if (secs.length) E.ajustes.secciones = secs;
      E.ajustes.orden = $('#o-banco').checked ? 'banco' : 'azar';
      E.ajustes.mezclar = $('#o-mezclar').checked;
      E.ajustes.auto = $('#o-auto').checked;
      guardar();
      pintarMedidor();
      const cambio = reiniciar || JSON.stringify([E.ajustes.secciones, E.ajustes.orden]) !== antes;
      reiniciar = false;
      if (cambio) {
        armarCola();
        if ($('#v-quiz').hidden) limpiarTarjeta();
        else siguiente();
      }
      if (!$('#v-resp').hidden) pintarRespuestas();
    }

    function cerrarOpciones() {
      if (typeof dlg.close === 'function') { if (dlg.open) dlg.close(); } // dispara "close", que aplica los cambios
      else { dlg.removeAttribute('open'); aplicarOpciones(); }
    }

    dlg.addEventListener('close', aplicarOpciones);
    dlg.addEventListener('click', e => { if (e.target === dlg) cerrarOpciones(); });
    $('#btn-opciones').addEventListener('click', abrirOpciones);
    $('#d-cerrar').addEventListener('click', cerrarOpciones);
    $('#d-listo').addEventListener('click', cerrarOpciones);
    $('#d-secciones').addEventListener('change', e => {
      if (!dlg.querySelector('#d-secciones input:checked')) e.target.checked = true; // siempre al menos una sección
    });
    $('#o-borrar').addEventListener('click', e => {
      const b = e.currentTarget;
      if (!b.classList.contains('seguro')) {
        b.classList.add('seguro');
        b.textContent = 'Toca otra vez para borrar todo';
        clearTimeout(borrarT);
        borrarT = setTimeout(() => { b.classList.remove('seguro'); b.textContent = 'Borrar mi progreso'; }, 4000);
        return;
      }
      clearTimeout(borrarT);
      E.q = {};
      S.primera = new Map(); S.ok = 0; S.mal = 0;
      reiniciar = true;
      guardar();
      b.classList.remove('seguro');
      b.textContent = 'Progreso borrado';
      pintarSecciones([...dlg.querySelectorAll('#d-secciones input:checked')].map(i => i.value));
      pintarMedidor();
    });

    /* ---------- todas las respuestas ---------- */
    let filtro = 'todas';
    const INDICE = new Map(PREGUNTAS.map(p => [p.n, sinTildes([
      p.n, p.texto, ...(p.opciones || []), ...(p.pares || []).flat(), ...(p.columnas || []),
      p.retro, p.fuente, p.justificacion, p.tipo === 'vf' ? (p.respuesta ? 'verdadero' : 'falso') : ''
    ].filter(Boolean).join(' '))]));

    function pintarChips() {
      $('#chips').innerHTML = [{ id: 'todas', nombre: 'Todas' }, ...SECCIONES]
        .map(s => `<button type="button" class="chip" data-s="${s.id}" aria-pressed="${filtro === s.id}">${esc(s.nombre)}</button>`)
        .join('');
    }

    function itemRespuesta(p) {
      const s = est(p.n);
      const etiquetas = (s.d ? '<span class="pill">Dominada</span>' : '')
        + (s.f ? `<span class="pill mal">Fallada ${plural(s.f, 'vez', 'veces')}</span>` : '');
      let cuerpo;
      if (p.tipo === 'opcion') {
        cuerpo = `<ul class="it-ops">${p.opciones.map((o, i) => i === p.correcta
            ? `<li class="si"><span class="marca">${LETRAS[i]}) ${esc(o)}</span></li>`
            : `<li>${LETRAS[i]}) ${esc(o)}</li>`).join('')}</ul>
          <p class="it-r"><b>Retroalimentación:</b> ${esc(p.retro)}<span class="fuente">Fuente: ${esc(p.fuente)}</span></p>`;
      } else if (p.tipo === 'emparejar') {
        cuerpo = `<div class="scroll"><table class="emp"><thead><tr><th scope="col">${esc(p.columnas[0])}</th><th scope="col">${esc(p.columnas[1])}</th></tr></thead>
          <tbody>${p.pares.map(r => `<tr><td>${esc(r[0])}</td><td><span class="marca">${esc(r[1])}</span></td></tr>`).join('')}</tbody></table></div>
          <p class="it-r"><b>Retroalimentación:</b> ${esc(p.retro)}<span class="fuente">Fuente: ${esc(p.fuente)}</span></p>`;
      } else {
        cuerpo = `<p class="it-vf"><span class="marca">${p.respuesta ? 'VERDADERO' : 'FALSO'}</span></p>
          <p class="it-r"><b>Justificación:</b> ${cursiva(p.justificacion)}</p>`;
      }
      const enunciado = p.tipo === 'vf' ? marcarTrampa(esc(p.texto), p.trampa) : esc(p.texto);
      return `<li class="item"><p class="it-cab"><strong>${p.n}.</strong><span class="sec">${esc(NOMBRE[p.tipo])}</span>${etiquetas}</p>`
        + `<p class="it-q">${enunciado}</p>${cuerpo}</li>`;
    }

    function pintarRespuestas() {
      const q = sinTildes($('#buscar').value.trim());
      let l = PREGUNTAS.filter(p => (filtro === 'todas' || p.tipo === filtro) && (!q || INDICE.get(p.n).includes(q)));
      if ($('#ord-fallos').checked) l = l.slice().sort((a, b) => est(b.n).f - est(a.n).f || a.n - b.n);
      $('#r-cuenta').textContent = plural(l.length, 'pregunta', 'preguntas');
      $('#lista').innerHTML = l.length
        ? l.map(itemRespuesta).join('')
        : '<li class="vacio-l">Ninguna pregunta coincide con la búsqueda.</li>';
    }

    $('#chips').addEventListener('click', e => {
      const c = e.target.closest('.chip');
      if (!c) return;
      filtro = c.dataset.s;
      pintarChips();
      pintarRespuestas();
    });
    $('#buscar').addEventListener('input', pintarRespuestas);
    $('#ord-fallos').addEventListener('change', pintarRespuestas);

    /* ---------- vistas: quiz o respuestas ---------- */
    function ruta() {
      const resp = location.hash === '#respuestas';
      $('#v-quiz').hidden = resp;
      $('#v-resp').hidden = !resp;
      const b = $('#btn-resp');
      b.setAttribute('href', resp ? '#' : '#respuestas');
      b.setAttribute('aria-label', resp ? 'Volver al quiz' : 'Ver todas las respuestas');
      b.querySelector('.t').textContent = resp ? 'Volver al quiz' : 'Respuestas';
      window.scrollTo(0, 0);
      if (resp) { pararCuenta(); pintarRespuestas(); }
      else if (!T.innerHTML.trim()) siguiente();
    }
    window.addEventListener('hashchange', ruta);

    /* ---------- arranque ---------- */
    document.body.classList.toggle('veterano', Object.values(E.q).some(s => s && (s.a || s.f)));
    pintarChips();
    armarCola();
    pintarMedidor();
    ruta();
  }
}
