(() => {
'use strict';
const C = window.CASA, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const cria = (t, a = {}, ...f) => { const e = document.createElement(t); for (const k in a) k === 'class' ? a[k] && (e.className = a[k]) : k.startsWith('on') ? e.addEventListener(k.slice(2), a[k]) : a[k] === true ? e.setAttribute(k, '') : a[k] != null && a[k] !== false && e.setAttribute(k, a[k]); e.append(...f.filter(x => x != null)); return e; };
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches, poupa = !!(navigator.connection && (navigator.connection.saveData || /2g/.test(navigator.connection.effectiveType || '')));
const aperta = (x, a, b) => Math.min(b, Math.max(a, x));

/* ---------- anúncio de origem */
const url = new URLSearchParams(location.search), limpo = s => (s || '').toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 40);
const codigo = limpo(url.get('a') || url.get('utm_content')), tem = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
const origem = codigo || 'direto', qual = tem(C.anuncios, codigo) ? C.anuncios[codigo] : tem(C.aberturas, codigo) ? codigo : 'geral', ab = C.aberturas[qual] || C.aberturas.geral;

/* ---------- medição da visita: sem cookies e sem guardar nada no aparelho. O número da visita vive só enquanto a página está aberta.
   Conta segundos com a página à vista e alguém a mexer nela, por ponto da casa. Junta-se ao pedido se a pessoa pedir visita (está escrito no formulário) */
const novoId = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, '0')).join('');
const visita = novoId(), t0 = Date.now(), naoMede = origem === 'eu' || navigator.globalPrivacyControl === true || navigator.doNotTrack === '1'; window.CASA_EVENTOS = [];
const rota = window.CASA_ROTA = { segundos: 0, fundo: 0, ate: '', pontos: {}, fotos: {}, acoes: [], formulario: '' }; let mexeu = t0, mudou = false, enviada = 0;
const ecra = () => matchMedia('(pointer:coarse)').matches ? (Math.min(innerWidth, innerHeight) < 600 ? 'telemóvel' : 'tablet') : 'computador';
const ACOES = { whatsapp: 'WhatsApp', telefone: 'Ligar', partilha: 'Enviou a alguém', abrir_casa: 'Abrir a casa', pergunta: 'Pergunta', planta: 'Planta' }, FORM = { formulario_iniciado: 'começou', formulario_incompleto: 'incompleto', pedido_enviado: 'enviado', respostas_enviadas: 'enviado com respostas', pedido_whatsapp: 'por WhatsApp', pedido_falhou: 'falhou' };
function mede(evento, valor = '') { window.CASA_EVENTOS.push({ evento, valor, anuncio: origem, segundos: Math.round((Date.now() - t0) / 1000) }); mudou = true;
  if (evento === 'divisao') rota.fotos[valor] = (rota.fotos[valor] || 0) + 1; if (FORM[evento]) rota.formulario = FORM[evento];
  if (ACOES[evento]) { const a = ACOES[evento] + (evento === 'pergunta' ? ': ' + valor : ''); if (!rota.acoes.includes(a) && rota.acoes.length < 20) rota.acoes.push(a); }
  if (window.fbq && evento === 'pedido_enviado') window.fbq('track', 'Lead'); }
for (const e of ['scroll', 'pointermove', 'pointerdown', 'touchstart', 'keydown']) addEventListener(e, () => { mexeu = Date.now(); }, { passive: true, capture: true });
function envia() { if (!C.medicao || naoMede || !mudou || rota.segundos < 3) return; mudou = false; enviada = rota.segundos; navigator.sendBeacon(C.medicao, JSON.stringify({ tipo: 'visita', visita, anuncio: origem, ecra: ecra(), percurso: rota })); }
setInterval(() => { if (document.visibilityState !== 'visible' || Date.now() - mexeu > 45000) return; rota.segundos++; mudou = true; const passagem = emViagem(), d = dlg.open && C.divisoes[aberta], n = passagem ? '' : d ? d.titulo || d.nome : calhaI >= 0 ? DESTINOS[calhaI][1] : ''; if (n) rota.pontos[n] = (rota.pontos[n] || 0) + 1; if (!passagem && calhaI >= 0 && DESTINOS.length > 1) { const f = Math.round(100 * calhaI / (DESTINOS.length - 1)); if (f >= rota.fundo) { rota.fundo = f; rota.ate = DESTINOS[calhaI][1]; } } if (rota.segundos === 10 || rota.segundos - enviada >= 30) envia(); }, 1000);
addEventListener('visibilitychange', () => document.visibilityState === 'hidden' && envia()); addEventListener('pagehide', envia);

/* ---------- textos vindos do config */
$$('[data-preco]').forEach(e => e.textContent = C.preco); $$('[data-classe]').forEach(e => e.textContent = C.classe);
$('[data-factos]').textContent = C.factos; $('[data-numeros]').append(...C.numeros.map(([n, q]) => cria('div', {}, cria('dt', {}, q), cria('dd', {}, n)))); $('[data-frase]').textContent = ab.frase; $('[data-abrir]').textContent = ab.botao;
const linhas = (alvo, L) => $(alvo).append(...L.map(([a, b]) => cria('div', {}, cria('dt', {}, a), cria('dd', {}, b)))); linhas('[data-ficha]', C.ficha); linhas('[data-contas]', C.contas);
$('[data-resumo]').textContent = C.resumo; $('[data-distancias]').append(...C.distancias.map(([a, t, km]) => cria('li', {}, cria('b', {}, t), cria('span', {}, a), km ? cria('i', {}, km) : null)));
$('[data-perguntas]').append(...C.perguntas.map(([p, r]) => cria('details', { ontoggle: e => e.target.open && mede('pergunta', p) }, cria('summary', {}, p), cria('p', {}, r))));
const msgWa = 'Olá! Vi a moradia T4 em Aradas e gostava de marcar uma visita.' + (codigo ? ` (ref. ${codigo})` : ''), wa = t => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(t)}`;
$$('[data-wa]').forEach(e => { e.href = wa(msgWa); e.addEventListener('click', () => mede('whatsapp')); });
$$('[data-tel]').forEach(e => { e.href = 'tel:' + C.telefone.replace(/\s/g, ''); e.replaceChildren('Ligar', cria('span', { class: 'longo' }, ' ' + C.telefone)); e.setAttribute('aria-label', 'Ligar ' + C.telefone); e.addEventListener('click', () => mede('telefone')); });
$$('[data-mail]').forEach(e => { e.href = 'mailto:' + C.email; e.textContent = C.email; });

/* enviar a casa a quem decide com a pessoa: usa o menu de partilha do telemóvel; no computador copia o link */
$('[data-partilha]').addEventListener('click', async e => { const b = e.currentTarget, link = location.origin + location.pathname + '?a=partilha'; mede('partilha'); try { if (navigator.share && matchMedia('(pointer:coarse)').matches) return await navigator.share({ title: document.title, text: `Moradia T4 em Aradas, Aveiro. ${C.preco}, classe energética ${C.classe}.`, url: link }); await navigator.clipboard.writeText(link); b.textContent = 'Link copiado'; setTimeout(() => { b.textContent = 'Enviar a casa a alguém'; }, 2500); } catch (x) { if (x.name !== 'AbortError') location.href = 'https://wa.me/?text=' + encodeURIComponent(link); } });
/* planta */
$('.pl-pisos').append(...window.PLANTA.map(p => { const f = cria('figure', { class: 'piso' }, cria('figcaption', {}, p.nome)); f.insertAdjacentHTML('beforeend', window.desenhaPiso(p, C.divisoes)); return f; }));
$('.pl-pisos').addEventListener('click', () => mede('planta')); $('.pl-pisos').addEventListener('keydown', e => { const z = e.target.closest('.zona'); if (z && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); mede('planta'); abre(z.dataset.divisao); } });

/* ---------- filme: imagens numa tela, comandadas pelo scroll. Só carrega a parte que lhe toca e larga a memória quando sai de cena */
class Filme {
  constructor(tela, palco, { pasta, de, ate, chave, larg = { h: 1920, v: 1080 }, alfa = false, aoMudar }) {
    Object.assign(this, { tela, palco, pasta, de, ate, chave, larg, alfa, aoMudar }); this.ctx = tela.getContext('2d', { alpha: alfa }); this.f = null; this.alvo = this.atual = de; this.feito = -1; this.corre = false; this.ligado = false; this.volta = 0; this.zera(); }
  zera() { this.volta++; (this.imagens || new Map()).forEach(b => b.close()); this.imagens = new Map(); this.nitidas = new Map(); this.nitida = -1; this.dados = []; this.pede = new Set(); this.curso = 0; this.falhas = 0; this.falta = []; }
  liga() { if (this.ligado || !this.f) return; this.ligado = true; const nivel = i => this.chave.includes(i) ? 0 : i % 8 === 0 ? 1 : i % 4 === 0 ? 2 : i % 2 === 0 ? 3 : 4; for (let i = this.de; i <= this.ate; i++) { const v = nivel(i); if (!(poupa && v > 2)) this.falta.push([v, i]); } this.puxa(); }
  mede() { const W = this.palco.clientWidth, H = this.palco.clientHeight, f = W < H ? 'v' : 'h', d = Math.min(devicePixelRatio || 1, Math.max(.75, this.larg[f] / W, this.larg[f] * (f === 'v' ? 16 / 9 : 9 / 16) / H)); if (this.f !== f) { const l = this.ligado; this.zera(); this.f = f; this.ligado = false; this.feito = -1; if (l) this.liga(); }
    const w = Math.round(W * d), h = Math.round(H * d); if (this.tela.width !== w || this.tela.height !== h) { this.tela.width = w; this.tela.height = h; this.feito = -1; } this.acorda(); }
  puxa() { const t = this.volta, q = this.meta ?? this.alvo; while (this.curso < 10 && this.falta.length && this.falhas < 12) {
      let m = 0, c = 1e9; this.falta.forEach(([v, i], k) => { const x = v * 40 + Math.abs(i - q) + (i < q ? 6 : 0); if (x < c) c = x, m = k; }); const [, i] = this.falta.splice(m, 1)[0]; this.curso++;
      fetch(`media/${this.pasta(this.f)}-l/${String(i).padStart(3, '0')}.webp`).then(r => { if (!r.ok) throw 0; return r.blob(); }).then(b => { if (t === this.volta) { this.dados[i] = b; this.acorda(); } }).catch(() => { if (t === this.volta) this.falhas++; }).finally(() => { if (t === this.volta) { this.curso--; this.puxa(); if (!this.curso && !this.falta.length && this.aoChegar) { const f = this.aoChegar; this.aoChegar = null; f(); } } }); } }
  perto(i) { for (let d = 0; d <= this.ate - this.de; d++) { if (this.dados[i - d]) return i - d; if (this.dados[i + d]) return i + d; } return -1; }
  /* prepara com antecedência as imagens no sentido em que a página vai. Numa viagem elas passam depressa demais para isso: só uma de cada vez, até chegar perto do destino */
  imagem(i) { const s = Math.sign(this.alvo - this.atual) || 1, corre = emViagem() && (this.meta == null || Math.abs(i - this.meta) > 14); if (corre && this.pede.size) i = this.feito; else for (const d of corre ? [0] : [0, s, 2 * s, 3 * s, 4 * s, 5 * s, 6 * s, -s]) { const k = i + d; if (this.dados[k] && !this.imagens.has(k) && !this.pede.has(k) && this.pede.size < 6) this.prepara(k); } const q = this.perto(i); if (q >= 0 && !this.imagens.has(q) && !this.pede.has(q)) this.prepara(q);
    let r = null, c = 1e9; for (const [k] of this.imagens) { const x = Math.abs(k - i); if (x < c) c = x, r = k; } return r; }
  prepara(k) { const t = this.volta; this.pede.add(k); createImageBitmap(this.dados[k]).then(b => { if (t !== this.volta) return b.close(); this.pede.delete(k); this.imagens.set(k, b); if (this.imagens.size > 18) { const longe = [...this.imagens.keys()].sort((x, y) => Math.abs(y - this.atual) - Math.abs(x - this.atual))[0]; if (longe !== k) { this.imagens.get(longe).close(); this.imagens.delete(longe); } } this.acorda(); }).catch(() => { this.pede.delete(k); }); }
  desenha(b) { const W = this.tela.width, H = this.tela.height, c = cobre(W, H, b.width, b.height); if (this.alfa) this.ctx.clearRect(0, 0, W, H); this.ctx.drawImage(b, c.x, c.y, b.width * c.s, b.height * c.s); this.palco.classList.add('vivo'); }
  /* parada: troca a imagem leve pela nítida */
  busca(i) { if (!this.nitidas.has(i)) this.nitidas.set(i, fetch(`media/${this.pasta(this.f)}/${String(i).padStart(3, '0')}.webp`).then(r => { if (!r.ok) throw 0; return r.blob(); }).catch(() => { this.nitidas.delete(i); return null; })); return this.nitidas.get(i); }
  afina(i) { if (poupa || this.nitida === i) return; const t = this.volta; clearTimeout(this.calma); this.calma = setTimeout(() => this.busca(i).then(b => b && createImageBitmap(b)).then(b => { if (!b) return; if (t === this.volta && !this.corre && Math.round(this.atual) === i && this.feito === i) { this.desenha(b); this.nitida = i; } b.close(); }).catch(() => {}), 60); }
  dorme() { if (this.imagens.size > 1) this.imagens.forEach((b, k) => { if (k !== this.feito) { b.close(); this.imagens.delete(k); } }); }
  vai(x) { if (x !== this.alvo) { this.alvo = x; this.acorda(); } }
  acorda() { if (!this.corre && this.ligado) { this.corre = true; requestAnimationFrame(() => this.passo()); } }
  passo() { const dif = this.alvo - this.atual; this.atual = calmo || Math.abs(dif) < .04 ? this.alvo : this.atual + dif * .22; const i = Math.round(this.atual), k = this.imagem(i);
    if (k !== null && k !== this.feito) { this.desenha(this.imagens.get(k)); this.feito = k; this.nitida = -1; }
    this.aoMudar && this.aoMudar(i, this.feito); if (this.atual !== this.alvo || this.pede.size) requestAnimationFrame(() => this.passo()); else { this.corre = false; if (this.feito === i) this.afina(i); } }
}
const cobre = (W, H, w, h) => { const s = Math.max(W / w, H / h); return { s, x: (W - w * s) / 2, y: (H - h * s) / 2 }; };

/* ---------- a casa a abrir-se */
const casa = $('#casa'), palco = $('.palco');
const FASES = [['abre', 50], ['volta', 150], ['telhado', 150], ['para1', 120], ['andar', 100], ['para0', 120], ['noite', 70]], SOMA = FASES.reduce((s, f) => s + f[1], 0), INI = {}; FASES.reduce((s, [k, v]) => (INI[k] = s, s + v), 0);
let P = null, N = null, dia = null, pro = 0, comecaDia = false; const grupos = [];
const quadro = x => x < INI.volta ? 0 : x < INI.telhado ? P.volta * (x - INI.volta) / 150 : x < INI.para1 ? P.volta + (P.um - P.volta) * (x - INI.telhado) / 150 : x < INI.andar ? P.um : x < INI.para0 ? P.um + (P.zero - P.um) * (x - INI.andar) / 100 : P.zero;
const sitio = n => (INI[n] + FASES.find(f => f[0] === n)[1] * .5) / SOMA;
const falas = Object.fromEntries($$('.fala').map(e => [e.dataset.fala, e])), nota = $('.nota'), andares = Object.fromEntries($$('.pontos').map(e => [e.dataset.piso, e])), titulo = $('.titulo'), casca = $('.casca'), penumbra = $('.penumbra'), sombra = $('.sombra'), anoitece = $('.anoitece');
const mostra = (e, o) => { o = Math.round(aperta(o, 0, 1) * 100) / 100; if (e.o === o) return; e.o = o; e.style.opacity = o; e.style.visibility = o > .01 ? 'visible' : 'hidden'; const i = o < .5; if (e.inert !== i) e.inert = i; };
const janela = (x, a, b, c, d) => Math.min((x - a) / (b - a), (d - x) / (d - c)), mole = x => { x = aperta(x, 0, 1); return x * x * (3 - 2 * x); };
let xv = -1;
function falasEm(x) { if (x === xv) return; xv = x; const A = INI.para1, B = INI.andar, D = INI.para0, F = INI.noite, V = INI.volta, t = x / V, alto = innerWidth < innerHeight;
  /* o título desliza para trás da casa enquanto a rua clareia */
  titulo.style.transform = calmo ? '' : alto ? `translate3d(0,${mole(t) * 17}vh,0)` : `translate3d(${mole(t) * 24}vw,${mole(t) * 5}vh,0)`; titulo.style.opacity = aperta(1 - (t - .5) / .42, 0, 1); atras.style.display = t < .95 ? '' : 'none';
  const pen = 1 - mole((t - .18) / .8); penumbra.style.opacity = pen; casca.style.setProperty('--pen', pen.toFixed(3)); casca.style.visibility = x < V ? 'visible' : 'hidden'; sombra.style.opacity = aperta((x - V + 20) / 40, 0, 1);
  mostra(falas.abre, 1 - (x - 26) / 16); mostra(falas.volta, janela(x, V + 26, V + 42, INI.telhado - 12, INI.telhado + 6)); mostra(falas.cima, janela(x, A - 34, A - 16, B - 4, B + 12)); mostra(falas.baixo, janela(x, D - 26, D - 8, F - 6, F + 10)); mostra(nota, janela(x, A - 20, A, F - 6, F + 10)); mostra(anoitece, mole((x - F - 6) / 58)); }
const parou = Object.create(null);
function pontosEm(i, feito) { const x = pro * SOMA, antes = x < INI.noite + 2; for (const [n, q] of [['1', P.um], ['0', P.zero]]) { const e = andares[n], v = antes && i === q && feito === q; if (e.classList.contains('ve') !== v) { e.classList.toggle('ve', v); e.inert = !v; if (v && !parou[n]) { parou[n] = 1; mede('casa_aberta', n === '1' ? '1.º andar' : 'rés do chão'); } } } }
let topoC = 0, cursoC = 1, alturaDoc = 1; const topo = $('.topo'), atras = $('.atras'), topoY = () => topoC, curso = () => cursoC, medeCasa = () => { topoC = altura(casa); cursoC = casa.offsetHeight - palco.clientHeight; alturaDoc = document.documentElement.scrollHeight; }, marcos = new Set();

/* ---------- a noite: que fotograma mostrar a cada altura da página */
const altura = e => { let y = 0; while (e) { y += e.offsetTop; e = e.offsetParent; } return y; };
let camadas = [], claras = [], luz = [];
function medeTudo() {
  medeCasa(); if (!P) return; dia.mede(); const W = palco.clientWidth, H = palco.clientHeight, f = W < H ? 'v' : 'h', [w, h] = f === 'v' ? [1080, 1920] : [1920, 1080], c = cobre(W, H, w, h); $$('.pontos button').forEach(b => { const [x, y] = P[f][b.dataset.divisao]; b.style.left = `${c.x + x * w * c.s}px`; b.style.top = `${c.y + y * h * c.s}px`; });
  for (const g of grupos) { g.y = altura(g.sec); g.fim = g.y + g.sec.offsetHeight; g.vh = g.cena.clientHeight; g.a = g.pars.map(e => altura(e)); g.filme.mede(); }
  claras = $$('.dia,#preco,#zona,#perguntas').map(e => { const y = altura(e); return [y - (comecaDia && e.previousElementSibling === null ? innerHeight : 30), y + e.offsetHeight - 30]; }); luz = [...$$('.dia,#preco,#zona,#perguntas').map(e => [altura(e), altura(e) + e.offsetHeight]), ...$$('.ceu').map(e => { const y = altura(e), h = e.offsetHeight; return e.classList.contains('desce') ? [y, y + h * .42] : [y + h * .58, y + h]; })]; xv = -1; precoY = altura(ppalco); precoH = ppalco.offsetHeight; camadas = $$('[data-vel]').map(e => ({ e, y: altura(e), h: e.offsetHeight, v: +e.dataset.vel, foco: $('.turva', e) ? e : null })); const antes = pontos.length && Math.abs(pontos[ondeP(scrollY)] - scrollY) < 8 ? ondeP(scrollY) : -1; medePontos(); if (antes >= 0 && !anda && !dedo && !calmo && Math.abs(pontos[antes] - scrollY) > folga) scrollTo(0, pontos[antes]); rolou(); }
function noiteEm(g, y) { const v = g.vh, S = g.quais.map(k => N.paragens[k]); let q = g.cola ? 0 : S[0][0];
  const lin = (a, b, y0, y1) => a + (b - a) * aperta((y - y0) / (y1 - y0), 0, 1);
  S.forEach(([i0, i1], j) => { const a = g.a[j], fim = j + 1 < S.length ? g.a[j + 1] - .95 * v : g.fim - v; if (j === 0) { if (g.cola) q = lin(0, i0, g.y, a + .05 * v); } else q = y > a - .95 * v ? lin(S[j - 1][1], i0, a - .95 * v, a + .12 * v) : q; const ini = a + (j ? .12 : .05) * v; if (y > ini) q = lin(i0, i1, ini, Math.max(fim, ini + 1)); });
  if (calmo) { let m = 0; S.forEach((_, j) => { if (y > g.a[j] - .5 * v) m = j; }); q = Math.round((S[m][0] + S[m][1]) / 2); } return q; }

function rolou() {
  const y = scrollY, vh = innerHeight; if (pontos.length) { const F = fimP(), i = ondeP(y); if (i !== vez) { vez = i; [...passos.children].forEach((e, k) => e.classList.toggle('feito', k < i)); } passos.classList.toggle('some', y > F + 20); barra.classList.toggle('some', y + vh * .55 > marcarY); calhaEm(y, vh); escuta(y < F + vh * 1.5); } pro = aperta((y - topoY()) / curso(), 0, 1); const x = pro * SOMA; falasEm(x);
  if (P) { let q = quadro(x); if (calmo) q = q < P.volta ? 0 : q < P.um ? P.volta : q < P.zero ? P.um : P.zero; dia.vai(q); if (!dia.corre) pontosEm(Math.round(dia.atual), dia.feito);
    for (const g of grupos) { if (y > g.y - 4.5 * vh && y < g.fim + vh && !(emViagem() && (anda.fim < g.y - 4.5 * vh || anda.fim > g.fim + vh))) g.filme.liga(); if (g.cola) { g.sec.classList.toggle('espera', y < g.y - 1); g.cena.style.setProperty('--entra', mole((y - g.y) / vh / .8).toFixed(3)); } if (y > g.y - vh && y < g.fim) g.filme.vai(noiteEm(g, y)); else if (y < g.y - 2 * vh || y > g.fim + vh) g.filme.dorme(); }
    for (const l of camadas) { const p = (y + vh - l.y) / (vh + l.h); if (p < -.15 || p > 1.15) continue; if (!calmo && l.v) l.e.style.transform = `translate3d(0,${((.5 - p) * l.v * vh).toFixed(1)}px,0)`; if (l.foco) l.e.style.setProperty('--turvo', aperta(1 - ((y + vh - l.y) / vh - .06) / .3, 0, 1).toFixed(3)); } }
  topo.classList.toggle('cheio', y > topoY() + curso() + 40); corCalha(y, comecaDia && x > INI.noite + 40 && x < SOMA); topo.classList.toggle('claro', (comecaDia && x > INI.noite + 40 && x < SOMA) || claras.some(([a, b]) => y >= a && y < b)); const t = y / Math.max(1, alturaDoc - innerHeight); for (const m of [25, 50, 75, 95]) if (t * 100 >= m && !marcos.has(m)) { marcos.add(m); mede('scroll', m + '%'); } }
addEventListener('scroll', rolou, { passive: true });

/* ---------- paragens: cada gesto leva a página ao enquadramento seguinte e ninguém fica a meio caminho.
   Só vale do princípio até ao preço; daí para baixo o scroll é livre. Com "movimento reduzido" ligado, não mexe em nada */
const passos = $('.passos'), barra = $('.barra'); let vez = -1, marcarY = 1e9, parado = 0, saltou = false, pontos = [], anda = null, dedo = null, espera = 0, roda = { t: 0, v: 0, soma: 0 }; const folga = 3;
function medePontos() { const c = topoY(), v = innerHeight, alto = palco.clientWidth < palco.clientHeight, L = [0, c + 150 / SOMA * curso(), c + sitio('para1') * curso(), c + sitio('para0') * curso()];
  $$('.paragem').forEach(e => { const y = altura(e); L.push(y + (alto ? .12 : .2) * v); });
  $$('.fora-p').forEach(e => L.push(altura(e))); L.push(altura($('#preco'))); const max = document.documentElement.scrollHeight - v; pontos = [...new Set(L.map(y => Math.round(Math.min(y, max))))].sort((a, b) => a - b); window.CASA_PONTOS = pontos; marcarY = altura($('#marcar')); medeCalha();
  if (passos.childElementCount !== pontos.length - 1) { passos.replaceChildren(...pontos.slice(1).map(() => cria('i'))); vez = -1; } }
const fimP = () => pontos[pontos.length - 1] || 0, livre = () => calmo || !pontos.length || dlg.open || folha.open, ondeP = y => { let m = 0; pontos.forEach((p, i) => { if (Math.abs(p - y) < Math.abs(pontos[m] - y)) m = i; }); return m; };
const para = () => { anda = null; };
function desliza(fim, ms, solta) { const ini = scrollY, d = Math.abs(fim - ini) / innerHeight; if (d < .002) return; if (calmo || ms === 0) return scrollTo(0, fim); const a = anda = { t: performance.now(), fim, ini, ms: ms || (solta ? aperta(460 + d * 400, 420, 1400) : aperta(620 + d * 430, 650, 1700)) };
  (function f(t) { if (anda !== a) return; const u = aperta((t - a.t) / a.ms, 0, 1), k = solta ? 1 - (1 - u) ** 2.6 : .5 - Math.cos(Math.PI * u) / 2; scrollTo(0, ini + (fim - ini) * k); if (u < 1) requestAnimationFrame(f); else { anda = null; roda.livre = t; } })(a.t); }
/* viagem: um clique leva a página até ao sítio a correr. Arranca devagar, acelera e trava à chegada; quanto mais longe, mais forte é a onda e mais tempo tem para se ver.
   Um gesto da pessoa a meio manda mais do que a viagem. As imagens do destino começam a carregar à partida; as do caminho só passam se já cá estiverem */
function viaja(onde, chegou) { const alvo = () => Math.round(aperta(onde(), 0, document.documentElement.scrollHeight - innerHeight)), ini = scrollY, fim = alvo(), d = Math.abs(fim - ini) / innerHeight; clearTimeout(espera); if (calmo || d < .02) { para(); scrollTo(0, fim); return chegou && chegou(); }
  const n = aperta(1.9 + d * .08, 1.9, 2.9), a = anda = { t: performance.now(), fim, ini, ms: aperta(500 + 210 * Math.sqrt(d), 620, 1600), viagem: true }; let u = 0, antes = a.t;
  for (const g of grupos) { g.filme.meta = null; if (fim > g.y - innerHeight && fim < g.fim) { g.filme.meta = Math.round(noiteEm(g, fim)); g.filme.liga(); } }
  requestAnimationFrame(function f(t) { if (anda !== a) return; u = Math.min(1, u + aperta(t - antes, 0, 40) / a.ms); antes = t; const w = u ** .86, s = w ** n, k = s / (s + (1 - w) ** n);
    if (u < 1) { scrollTo(0, ini + (fim - ini) * k); return requestAnimationFrame(f); } scrollTo(0, alvo()); anda = null; roda.livre = t; for (const g of grupos) g.filme.meta = null; chegou && chegou(); }); }
const emViagem = () => anda && anda.viagem;
/* a paragem seguinte (ou anterior) à posição atual; se já vai a caminho de uma, conta a partir dessa */
function passa(dir) { const y = anda ? anda.fim : scrollY, q = dir > 0 ? pontos.find(p => p > y + folga) : pontos.filter(p => p < y - folga).pop(); if (q != null) desliza(q); return q != null; }
addEventListener('wheel', e => { if (livre() || e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; const t = performance.now(), v = e.deltaY * (e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? innerHeight : 1), dir = Math.sign(v), m = Math.abs(v), y = scrollY, F = fimP(); if (!dir) return;
  if (emViagem()) { e.preventDefault(); const gesto = t - roda.t > 140 || m > roda.v + 6; roda.t = t; roda.v = m; if (gesto && dir !== Math.sign(anda.fim - anda.ini) && m > 6 && t - anda.t > 120) { para(); if (y < F - folga) passa(dir); } return; }
  if (!anda && y >= F - folga && (dir > 0 || y > F + folga)) { if (dir < 0 && y + v <= F) { e.preventDefault(); scrollTo(0, F); roda = { t, v: m, soma: 0, livre: t }; } else if (dir > 0 && roda.preso && t - roda.t < 140 && m < 50) { e.preventDefault(); roda.t = t; } else roda.preso = false; return; }
  e.preventDefault(); const novo = t - roda.t > 140 || dir !== roda.dir, sobe = m > roda.v + 6; if (novo) roda.soma = 0; roda.t = t; roda.v = m; roda.dir = dir;
  if (anda) { const s = Math.sign(anda.fim - anda.ini); if (dir !== s && t - anda.t > 200 && m > 6) passa(dir); else if (anda.ms > 2500 && t - anda.t > 300) desliza(anda.fim); return; }
  /* logo a seguir a uma paragem ainda chega o embalo do trackpad: só conta um gesto novo ou com força */
  if (!novo && !sobe && m < 50 && t - (roda.livre || 0) < 900) return; roda.soma += m; if (roda.soma >= 10) { roda.soma = 0; roda.preso = true; passa(dir); } }, { passive: false });
addEventListener('keydown', e => { if (livre() || e.altKey || e.ctrlKey || e.metaKey) return; const T = e.target, k = e.key, dir = k === 'ArrowDown' || k === 'PageDown' || (k === ' ' && !e.shiftKey) ? 1 : k === 'ArrowUp' || k === 'PageUp' || k === ' ' ? -1 : 0; if (!dir || /^(INPUT|TEXTAREA|SELECT)$/.test(T.tagName) || (k === ' ' && T.closest('button,summary,a'))) return;
  if (emViagem()) { e.preventDefault(); if (dir !== Math.sign(anda.fim - anda.ini)) { para(); if (scrollY < fimP() - folga) passa(dir); } return; }
  if (scrollY > fimP() + folga || (dir > 0 && scrollY >= fimP() - folga && !anda)) return; e.preventDefault(); if (!e.repeat || !anda) passa(dir); });
/* dedo: a página segue-o um pouco e, ao largar, vai para a paragem seguinte ou volta à mesma */
addEventListener('touchstart', e => { dedo = null; if (emViagem()) { para(); descansa(); } if (livre() || e.touches.length > 1) return; const a = e.touches[0]; dedo = { x: a.clientX, y: a.clientY, u: a.clientY, t: performance.now(), s: scrollY, m: null }; }, { passive: true });
const segue = e => { if (!dedo) return; if (e.touches.length > 1) { dedo = null; return; } const a = e.touches[0], dy = dedo.y - a.clientY, dx = dedo.x - a.clientX;
  if (dedo.m === null) { if (!dy && !dx) return; const F = fimP(), y = scrollY, lado = !!e.target.closest('.p-tira'); dedo.m = !(Math.abs(dx) > Math.abs(dy) * (lado ? 1 : 1.4) || y > F + folga || (dy > 0 && y >= F - folga) || (dy < 0 && y <= folga)); if (!dedo.m) { dedo = null; if (!lado) para(); return; } dedo.d = anda ? anda.fim : pontos[ondeP(y)]; para(); dedo.s = y; }
  if (e.cancelable) e.preventDefault(); const t = performance.now(), dt = Math.max(t - dedo.t, 4); dedo.v = .6 * (dedo.u - a.clientY) / dt + .4 * (dedo.v || 0); dedo.t = t; dedo.u = a.clientY; scrollTo(0, aperta(dedo.s + dy, 0, fimP())); };
/* só se fica à escuta do dedo onde há paragens: no resto da página o scroll é o do telemóvel, sem ninguém no meio */
let ouve = false; const escuta = o => { if (o !== ouve) { ouve = o; o ? addEventListener('touchmove', segue, { passive: false }) : removeEventListener('touchmove', segue, { passive: false }); } }; escuta(true);
const larga = e => { const d = dedo; dedo = null; if (!d || !d.m) return descansa(); const dy = d.y - d.u, v = performance.now() - d.t > 60 ? 0 : d.v || 0, dir = Math.sign(dy); if (e.type === 'touchcancel') return desliza(d.d);
  const volta = v * dir < -.2, passa = !volta && (Math.abs(dy) > innerHeight * .07 || (Math.abs(dy) > 8 && Math.abs(v) > .3)); if (!passa) return desliza(d.d, 320, true); const q = dir > 0 ? pontos.find(p => p > d.d + folga) : pontos.filter(p => p < d.d - folga).pop(); desliza(q == null ? d.d : q, 0 || undefined, true); };
addEventListener('touchend', e => e.touches.length || larga(e)); addEventListener('touchcancel', larga);
/* barra de scroll, ligações e tudo o resto: se a página ficar parada a meio, acaba na paragem mais próxima.
   Quem vem de baixo e passa o preço por pouco (embalo do dedo) para no preço; quem vai mais longe fica onde escolheu */
function descansa() { clearTimeout(espera); espera = setTimeout(() => { const y = scrollY, F = fimP(), debaixo = parado > F + folga; if (anda || dedo) return; parado = y; if (livre() || y > F - folga) return; const q = debaixo && !saltou && F - y < innerHeight * 1.2 ? F : pontos[ondeP(y)]; saltou = false; if (Math.abs(q - y) > folga) desliza(q); }, 170); }
addEventListener('scroll', () => { if (!anda) descansa(); }, { passive: true }); addEventListener('popstate', () => { saltou = true; });
/* as ligações para um ponto da página fazem a mesma viagem. Ficam no histórico, para o botão de voltar trazer a pessoa ao sítio onde estava */
$$('a[href^="#"]:not(.salta)').forEach(a => a.closest('dialog') || a.addEventListener('click', e => { if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); const h = a.getAttribute('href'), teclado = e.detail === 0; if (location.hash !== h) history.pushState({ ponto: 1 }, '', h); salta(h, teclado ? () => { const s = $(h); s.tabIndex = -1; s.focus({ preventScroll: true }); } : null); }));
function vaiPara(fase, ms) { desliza(topoY() + sitio(fase) * curso(), ms); }
$('[data-abrir]').addEventListener('click', () => { mede('abrir_casa'); vaiPara('para1', 6000); });
const D1 = k => (C.divisoes[k] || {}).piso;

/* ---------- pontos sobre a casa */
for (const [k, d] of Object.entries(C.divisoes)) if (d.piso !== 'fora') andares[d.piso].append(cria('button', { 'data-divisao': k, 'aria-label': `${d.nome}: ver fotografias` }, cria('span', {}, d.curto || d.nome)));

/* ---------- visita: grupos de noite (dentro) e de dia (fora) */
const FT = window.FOTOS || {}, foto = (k, i, m) => `media/fotos/${k}-${i}${m ? '-' + m : ''}.webp`, nFotos = k => (FT[k] || []).length;
/* moldura: aceita qualquer fotografia, ao alto (4:5) ou deitada (3:2); a versão pequena, desfocada, está por cima até entrar em cena */
function moldura(k, i, cls, vel, larg) { const [w, h] = (FT[k] || [])[i - 1] || [4, 5], deitada = w > h, d = C.divisoes[k], leg = d.legendas && d.legendas[i];
  return cria('figure', { class: cls + (deitada ? ' deitada' : ''), 'data-vel': vel }, cria('button', { class: 'foto', style: `--r:${deitada ? '3/2' : '4/5'}${d.foco && d.foco[i] ? ';--foco:' + d.foco[i] : ''}`, 'data-divisao': k, 'data-foto': i, 'aria-label': `${d.nome}: abrir fotografia ${i}` }, cria('img', { class: 'nitida', src: foto(k, i, 'm'), alt: '', loading: 'lazy', decoding: 'async' }), cria('img', { class: 'turva', src: foto(k, i, 'd'), alt: '', loading: 'lazy' })), leg ? cria('figcaption', {}, leg) : null); }
const VEL = [0, .16], fotosDe = k => [...new Set([...((window.FOTOS_NOVAS || []).includes(k) ? [] : (C.destaque || {})[k] || []), 1, 2, 3])].filter(i => i <= nFotos(k)).slice(0, 2).map((i, j) => moldura(k, i, 'f' + (j + 1), VEL[j]));
const ordemFotos = k => [...new Set([...((window.FOTOS_NOVAS || []).includes(k) ? [] : (C.destaque || {})[k] || []), ...(FT[k] || []).map((_, i) => i + 1)])].filter(i => i <= nFotos(k));
const tiraDe = k => { const d = C.divisoes[k]; return cria('div', { class: 'p-tira', role: 'group', 'aria-label': `Fotografias: ${d.nome}` }, ...ordemFotos(k).map(i => { const [w, h] = FT[k][i - 1], leg = d.legendas && d.legendas[i]; return cria('button', { class: 'foto', style: `--r:${w}/${h}`, 'data-divisao': k, 'data-foto': i, 'aria-label': `${d.nome}: abrir fotografia ${i}` }, cria('img', { src: foto(k, i, 'm'), alt: '', loading: 'lazy', decoding: 'async', draggable: 'false' }), leg ? cria('span', { class: 'leg' }, leg) : null); })); };
const botao = k => cria('button', { class: 'botao', 'data-divisao': k }, nFotos(k) > 1 ? `Ver as ${nFotos(k)} fotografias` : 'Ver a fotografia');
const dentro = k => { const d = C.divisoes[k]; return cria('article', { class: 'paragem', 'data-p': k }, cria('div', { class: 'p-texto' }, cria('h2', {}, d.nome), cria('div', { class: 'linha' }, cria('div', {}, d.medida ? cria('p', { class: 'medida' }, d.medida) : null, cria('p', {}, d.frase))), botao(k), tiraDe(k)), cria('div', { class: 'p-fotos' }, ...fotosDe(k))); };
const forax = k => { const d = C.divisoes[k]; return cria('article', { class: 'fora-p' + ((d.titulo || d.nome).length > 12 ? ' longa' : ''), 'data-p': k }, cria('h2', {}, d.titulo || d.nome), ...fotosDe(k), tiraDe(k), cria('div', { class: 'f-texto' }, d.medida ? cria('p', { class: 'medida' }, d.medida) : null, cria('p', {}, d.frase), botao(k))); };
function montaVisita() {
  const v = C.visita.slice(), g0 = v.includes(ab.primeira) ? ab.primeira : /^quarto/.test(ab.primeira) ? 'quartos' : v[0], i = v.indexOf(g0), L = [...v.slice(i), ...v.slice(0, i)].flatMap(k => k === 'quartos' ? ['quarto2', 'quarto3', 'quarto4'] : k), alvo = $('#visita');
  const B = []; for (const k of L) { const t = N && N.paragens[k] ? 'noite' : 'dia', u = B[B.length - 1], seg = u && t === 'noite' && u.t === t && N.paragens[k][0] > N.paragens[u.L[u.L.length - 1]][0]; if (u && u.t === t && (t === 'dia' || seg)) u.L.push(k); else B.push({ t, L: [k] }); }
  B.forEach((b, j) => { const ant = j ? B[j - 1].t : null;
    if (b.t === 'dia') { if (j) alvo.append(cria('div', { class: 'ceu', 'aria-hidden': 'true' })); alvo.append(cria('section', { class: 'dia', 'aria-label': 'Cá fora' }, ...b.L.map(forax))); return; }
    if (ant === 'dia') alvo.append(cria('div', { class: 'ceu desce', 'aria-hidden': 'true' }));
    const cola = !j && b.L[0] === 'sala', S = b.L.map(k => N.paragens[k]), p0 = String(cola ? 0 : S[0][0]).padStart(3, '0'), pars = b.L.map(dentro), tela = cria('canvas');
    const cena = cria('div', { class: 'cena', 'aria-hidden': 'true' }, cria('div', { class: 'halo' }), cria('picture', {}, cria('source', { media: '(max-aspect-ratio: 1/1)', srcset: `media/noite/v/${p0}.webp` }), cria('img', { src: `media/noite/h/${p0}.webp`, alt: '', loading: 'lazy' })), tela, cria('div', { class: 'veu' }));
    const sec = cria('section', { class: 'noite' + (cola ? ' cola espera' : ''), 'aria-label': 'Visita às divisões' }, cena, cria('div', { class: 'paragens' }, cola ? cria('div', { class: 'chegada' }) : null, ...pars)); alvo.append(sec);
    grupos.push({ sec, cena, pars, quais: b.L, cola, filme: new Filme(tela, cena, { pasta: f => 'noite/' + f, de: cola ? 0 : S[0][0], ate: S[S.length - 1][1], chave: S.map(s => Math.round((s[0] + s[1]) / 2)), larg: { h: 1600, v: 810 }, alfa: true }) }); });
  if (B[B.length - 1].t === 'noite') alvo.append(cria('div', { class: 'ceu', 'aria-hidden': 'true' }));
  if (!grupos.some(g => g.cola)) anoitece.replaceChildren(); if (B[0].t === 'dia') { anoitece.style.background = 'var(--manha)'; comecaDia = true; }
  const o = new IntersectionObserver(E => E.forEach(e => { if (e.isIntersecting) { mede('paragem', e.target.dataset.p); o.unobserve(e.target); } }), { rootMargin: '-45% 0px' }); $$('[data-p]').forEach(e => o.observe(e)); }

/* ---------- folha "Ir para": toda a visita ao alcance do polegar */
const folha = $('dialog.folha');
/* fechar anda um passo atrás no histórico; só depois disso é que se salta, senão o navegador repõe a posição antiga por cima */
function depois(fn) { if (!history.state || !(history.state.folha || history.state.divisao)) return fn(); let feito = false; const vai = () => { if (feito) return; feito = true; removeEventListener('popstate', vai); requestAnimationFrame(() => { fn(); setTimeout(() => { history.scrollRestoration = 'auto'; }, 400); }); }; history.scrollRestoration = 'manual'; addEventListener('popstate', vai); setTimeout(vai, 700); }
const yDe = alvo => { if (alvo === '#casa') return 0; if (alvo === '#preco') return fimP(); if (alvo === 'cima' || alvo === 'baixo') return topoY() + sitio(alvo === 'cima' ? 'para1' : 'para0') * curso(); if (alvo === '#marcar') return altura($(alvo));
  if (/^[#.]/.test(alvo)) { const e = $(alvo), h = topo.offsetHeight; return altura(e) - (parseFloat(getComputedStyle(e).paddingTop) < h * .5 ? h + 32 : 0); } const y = altura($(`[data-p="${alvo}"]`)); return pontos.find(q => q >= y - folga) || y; };
function salta(alvo, chegou) { depois(() => { saltou = true; viaja(() => yDe(alvo), chegou); }); fechaFolha(); }
/* calha (a linha do tempo, à direita): todos os pontos da página à distância de um clique, já que o scroll anda de paragem em paragem */
const calha = $('.calha'), subir = $('[data-subir]'), aqui = $('[data-aqui]'); let calhaY = [], calhaI = -1, calhaB = [], calhaC = '', DESTINOS = [];
/* as divisões só entram na página depois de o plano da casa chegar: monta-se quando já lá estão */
function montaCalha() { DESTINOS = [['#casa', 'Início', 'casa'], ['cima', '1.º andar', 'casa'], ['baixo', 'Rés do chão', 'casa'], ...$$('[data-p]').map(e => { const k = e.dataset.p, d = C.divisoes[k]; return [k, d.titulo || d.nome, d.piso === 'fora' ? 'fora' : 'dentro']; }), ['#preco', 'Preço', 'saber'], ['#planta', 'Planta', 'saber'], ['.tabelas', 'Características', 'saber'], ['#zona', 'Zona', 'saber'], ['#perguntas', 'Perguntas', 'saber'], ['#marcar', 'Marcar visita', 'marcar']];
  calha.replaceChildren(...DESTINOS.map(([alvo, nome, grupo], i) => cria('button', { class: i && DESTINOS[i - 1][2] !== grupo ? 'grupo' : null, onclick: () => { para(); mede('salto', nome); salta(alvo); } }, cria('span', {}, nome), cria('i', { 'aria-hidden': 'true' })))); }
function medeCalha() { if (DESTINOS.length !== $$('[data-p]').length + 9) montaCalha(); calhaY = DESTINOS.map(([a]) => a === '#casa' ? 0 : a === 'cima' ? pontos[2] : a === 'baixo' ? pontos[3] : altura($(/^[#.]/.test(a) ? a : `[data-p="${a}"]`))); calhaI = -1; calhaB = calha.offsetHeight ? [...calha.children].map(b => { const r = b.getBoundingClientRect(); return r.top + r.height / 2; }) : []; calhaC = ''; }
/* a linha atravessa zonas claras e escuras ao mesmo tempo: cada nome tem a cor do sítio que está por trás dele */
function corCalha(y, dia) { if (!calhaB.length) return; const c = calhaB.map(b => dia || luz.some(([a, f]) => y + b >= a && y + b < f) ? 1 : 0), k = c.join(''); if (k === calhaC) return; calhaC = k; [...calha.children].forEach((b, i) => b.classList.toggle('claro', !!c[i])); }
function calhaEm(y, vh) { let i = 0; calhaY.forEach((c, k) => { if (c <= y + vh * .4) i = k; }); if (y + vh >= alturaDoc - 4) i = calhaY.length - 1; if (i === calhaI) return; calhaI = i; [...calha.children].forEach((b, k) => { b.classList.toggle('feito', k < i); k === i ? b.setAttribute('aria-current', 'location') : b.removeAttribute('aria-current'); }); aqui.textContent = DESTINOS[i] ? DESTINOS[i][1] : ''; subir.inert = i === 0; }
subir.addEventListener('click', () => { para(); mede('salto', 'topo'); salta('#casa'); }); $('[data-ir]').addEventListener('click', () => $('[data-folha]').click());
function montaFolha() { const item = (alvo, nome, k) => cria('button', { onclick: () => { mede('salto', nome); salta(alvo); } }, k && nFotos(k) ? cria('img', { src: foto(k, ordemFotos(k)[0], 'm'), alt: '', loading: 'lazy' }) : null, cria('span', {}, nome)), grupo = (...L) => cria('div', { class: 'f-grupo' }, ...L);
  $('.f-lista').append(grupo(item('#casa', 'Início'), item('baixo', 'Rés do chão'), item('cima', '1.º andar')), grupo(...$$('[data-p]').map(e => { const k = e.dataset.p, d = C.divisoes[k]; return item(k, d.titulo || d.nome, k); })), grupo(item('#preco', 'Preço'), item('#planta', 'Planta'), item('.tabelas', 'Características'), item('#zona', 'Zona'), item('#perguntas', 'Perguntas'))); }
function fechaFolha(porHistoria) { if (!folha.open) return; folha.close(); document.documentElement.style.overflow = ''; if (!porHistoria && history.state && history.state.folha) history.back(); }
$('[data-folha]').addEventListener('click', () => { para(); if (!$('.f-lista').childElementCount) montaFolha(); $$('.f-lista button').forEach(b => b.classList.toggle('aqui-esta', b.textContent === aqui.textContent)); folha.showModal(); document.documentElement.style.overflow = 'hidden'; history.pushState({ folha: 1 }, ''); mede('folha'); });
$('[data-fecha-folha]').addEventListener('click', () => fechaFolha()); folha.addEventListener('click', e => { if (e.target === folha) fechaFolha(); }); folha.addEventListener('cancel', e => { e.preventDefault(); fechaFolha(); }); addEventListener('popstate', () => fechaFolha(true));
/* puxar para baixo fecha: a folha e a galeria saem por onde entraram */
function puxaFecha(el, fn, deixa) { let d = null; el.addEventListener('touchstart', e => { d = e.touches.length > 1 || (window.visualViewport && visualViewport.scale > 1.05) || (deixa && deixa(e)) ? null : { x: e.touches[0].clientX, y: e.touches[0].clientY, u: e.touches[0].clientY, t: performance.now(), v: 0, m: null }; }, { passive: true });
  el.addEventListener('touchmove', e => { if (!d) return; if (e.touches.length > 1) { el.style.transform = ''; d = null; return; } const a = e.touches[0], dy = a.clientY - d.y, dx = a.clientX - d.x; if (d.m === null) { if (!dy && !dx) return; if (dy <= 0 || Math.abs(dx) > dy) { d = null; return; } d.m = true; el.style.transition = 'none'; } if (e.cancelable) e.preventDefault(); const t = performance.now(); d.v = .6 * (a.clientY - d.u) / Math.max(t - d.t, 4) + .4 * d.v; d.t = t; d.u = a.clientY; el.style.transform = `translate3d(0,${Math.max(0, dy)}px,0)`; }, { passive: false });
  const fim = e => { const x = d; d = null; if (!x || !x.m) return; const dy = x.u - x.y, v = performance.now() - x.t > 60 ? 0 : x.v, sai = e.type !== 'touchcancel' && v > -.2 && (dy > 110 || (dy > 12 && v > .45)); el.style.transition = 'transform .24s cubic-bezier(.32,.72,0,1)'; el.style.transform = sai ? 'translate3d(0,100%,0)' : ''; setTimeout(() => { if (sai) fn(); el.style.transition = el.style.transform = ''; }, 240); }; el.addEventListener('touchend', fim); el.addEventListener('touchcancel', fim); }
puxaFecha(folha, () => fechaFolha(), e => { const l = e.target.closest('.f-lista'); return l && l.scrollTop > 0; });

/* ---------- divisão aberta */
const dlg = $('dialog.divisao'), tira = $('.d-tira'), ordem = Object.keys(C.divisoes); let aberta = null, volta = null;
function conta() { const F = $$('figure', tira), n = F.length; if (!n) return; const fim = tira.scrollLeft + tira.clientWidth >= tira.scrollWidth - 4; let m = 0; F.forEach((f, i) => { if (Math.abs(f.offsetLeft - F[0].offsetLeft - tira.scrollLeft) < Math.abs(F[m].offsetLeft - F[0].offsetLeft - tira.scrollLeft)) m = i; }); const x = `${(fim && tira.scrollLeft > 4 ? n - 1 : m) + 1} de ${n}`, e = $('.d-conta'); if (e.textContent !== x) e.textContent = x; }
tira.addEventListener('scroll', conta, { passive: true }); puxaFecha(dlg, () => fecha());
function enche(k, i = 0) { const d = C.divisoes[k]; aberta = k; $('#dn').textContent = d.nome; $('.d-medida').textContent = d.medida || ''; $('.d-frase').textContent = d.frase; $('.d-notas').replaceChildren(...d.notas.map(n => cria('li', {}, n)));
  $('.d-fundo').src = foto(k, 1, 'd');
  tira.replaceChildren(...(FT[k] || []).map(([w, h], j) => cria('figure', {}, cria('img', { src: foto(k, j + 1), alt: `${d.nome}, fotografia ${j + 1} de ${nFotos(k)}`, loading: j < 2 ? 'eager' : 'lazy', width: w, height: h }), d.legendas && d.legendas[j + 1] ? cria('figcaption', {}, d.legendas[j + 1]) : null)));
  const fs = $$('figure', tira), ph = fs.filter(f => $('img', f)); conta(); tira.scrollLeft = 0; const curto = x => { const e = C.divisoes[ordem[(ordem.indexOf(k) + x + ordem.length) % ordem.length]]; return e.curto || e.titulo || e.nome; }; $('.d-depois').textContent = `Seguinte: ${curto(1)}`; $('.d-antes').textContent = `Anterior: ${curto(-1)}`; if (i) requestAnimationFrame(() => { tira.scrollLeft = ph[i - 1].offsetLeft - ph[0].offsetLeft; }); mede('divisao', d.titulo || d.nome); }
function abre(k, i) { if (!tem(C.divisoes, k)) return; para(); volta = document.activeElement; enche(k, i); if (!dlg.open) { dlg.showModal(); document.documentElement.style.overflow = 'hidden'; history.pushState({ divisao: 1 }, ''); } }
function fecha(porHistoria) { if (!dlg.open) return; dlg.close(); tira.replaceChildren(); document.documentElement.style.overflow = ''; volta && volta.focus && volta.focus({ preventScroll: true }); if (!porHistoria && history.state && history.state.divisao) history.back(); }
document.addEventListener('click', e => { const b = e.target.closest('[data-divisao]'); b && abre(b.dataset.divisao, +b.dataset.foto || 0); });
$('.d-fecha', dlg).addEventListener('click', () => fecha()); dlg.addEventListener('cancel', e => { e.preventDefault(); fecha(); }); addEventListener('popstate', () => fecha(true));
const troca = d => enche(ordem[(ordem.indexOf(aberta) + d + ordem.length) % ordem.length]); $('.d-antes').addEventListener('click', () => troca(-1)); $('.d-depois').addEventListener('click', () => troca(1));
$('.d-accoes .botao').addEventListener('click', e => { e.preventDefault(); mede('marcar', 'na divisão'); depois(() => { saltou = true; viaja(() => yDe('#marcar')); }); fecha(); });

/* ---------- formulário */
const form = $('form'), resp = $('.resposta'); $$('[data-escolha]').forEach(d => d.append(...d.dataset.opcoes.split('|').map(o => cria('label', {}, cria('input', { type: 'radio', name: d.dataset.escolha, value: o }), cria('span', {}, o)))));
const erroDe = c => c.closest('.campo,fieldset').querySelector('.erro'), marca = (n, t) => { const c = form.elements[n], i = c.length ? c[0] : c; erroDe(i).textContent = t; if (!c.length) t ? i.setAttribute('aria-invalid', 'true') : i.removeAttribute('aria-invalid'); return t ? i : null; };
const emailMau = v => v.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) && 'Este email não parece completo. Corrija-o ou deixe em branco.';
const REGRAS = { nome: v => v.trim().length < 2 && 'Escreva o seu nome.', telefone: v => { const n = v.replace(/[\s().-]/g, ''); return !/^(\+|00)?\d{9,15}$/.test(n) && 'Escreva um número com 9 algarismos, ou com indicativo se for de fora de Portugal.'; }, quando: v => !v && 'Escolha uma opção.' };
const valida = n => marca(n, REGRAS[n](form.elements[n].value || '') || ''), enviar = $('button[type=submit]', form), PEDE = C.pedidos ? 'Pedir visita' : 'Pedir visita por WhatsApp'; let comecou = false, tentou = false, pedido = novoId();
enviar.textContent = PEDE; $('[data-segue]').hidden = !C.pedidos || naoMede;
form.addEventListener('input', e => { if (!comecou) { comecou = true; mede('formulario_iniciado'); } if (tentou && REGRAS[e.target.name]) valida(e.target.name); });
function responde(...f) { resp.replaceChildren(...f); resp.hidden = false; resp.focus(); }
const manda = async d => { const r = await fetch(C.pedidos, { method: 'POST', body: JSON.stringify(d), signal: AbortSignal.timeout ? AbortSignal.timeout(20000) : undefined }), j = await r.json(); if (!r.ok || !j.ok) throw 0; };
/* primeiro o essencial, que segue logo; as perguntas de preparação vêm depois e são opcionais. O mesmo pedido enviado duas vezes conta uma */
form.addEventListener('submit', async e => { e.preventDefault(); tentou = true; resp.hidden = true; const mau = Object.keys(REGRAS).map(valida).filter(Boolean)[0]; if (mau) { mede('formulario_incompleto', mau.name); return mau.focus(); }
  const F = Object.fromEntries(new FormData(form)); if (F.empresa) return; const d = { tipo: 'pedido', id: pedido, nome: F.nome.trim(), telefone: F.telefone.trim(), quando: F.quando, consentimento: F.consentimento ? 'sim' : 'não', anuncio: origem };
  const link = wa(`Olá! Sou ${d.nome} e gostava de visitar a moradia T4 em Aradas.\nQuando prefiro: ${d.quando}\nTelefone: ${d.telefone}${codigo ? '\nRef.: ' + codigo : ''}`), porWa = t => cria('a', { href: link, target: '_blank', rel: 'noopener', onclick: () => mede('whatsapp', 'pedido') }, t);
  if (!C.pedidos) { mede('pedido_whatsapp'); open(link, '_blank', 'noopener'); return responde(cria('p', {}, 'A mensagem já está escrita no WhatsApp. Falta só carregar em enviar.'), cria('p', {}, porWa('Abrir o WhatsApp outra vez'))); }
  enviar.disabled = true; enviar.textContent = 'A enviar'; try { mede('pedido_enviado'); await manda(naoMede ? d : { ...d, visita, ecra: ecra(), percurso: rota }); envia(); form.hidden = true; mais.hidden = false; const r = $('.recebido'); r.focus({ preventScroll: true }); if (mais.getBoundingClientRect().top < topo.offsetHeight) mais.scrollIntoView({ block: 'start' }); }
  catch { mede('pedido_falhou'); responde(cria('p', {}, `O pedido não chegou a seguir. As respostas continuam preenchidas: tente outra vez, ligue para ${C.telefone}, ou envie por mensagem:`), cria('p', {}, porWa('Enviar este pedido por WhatsApp'))); } finally { enviar.disabled = false; enviar.textContent = PEDE; } });
const mais = $('form.mais'), fim = $('.mais-fim');
mais.addEventListener('submit', async e => { e.preventDefault(); const F = Object.fromEntries(new FormData(mais)), b = $('button', mais), em = mais.elements.email, t = emailMau(F.email || '') || ''; erroDe(em).textContent = t; t ? em.setAttribute('aria-invalid', 'true') : em.removeAttribute('aria-invalid'); if (t) return em.focus(); const diz = x => { fim.textContent = x; fim.hidden = false; fim.focus(); };
  if (!F.financiamento && !F.mudanca && !F.vender && !F.email.trim()) return diz('Escolha pelo menos uma resposta, ou deixe assim: o seu pedido já seguiu.');
  b.disabled = true; b.textContent = 'A enviar'; try { mede('respostas_enviadas'); await manda({ tipo: 'respostas', id: pedido, financiamento: F.financiamento || '', mudanca: F.mudanca || '', vender: F.vender || '', email: F.email.trim() }); envia(); $$('fieldset,.campo,.mais-intro,button', mais).forEach(x => { x.hidden = true; }); diz('Obrigado, as respostas também já seguiram.'); }
  catch { diz('As respostas não seguiram, mas o pedido de visita sim. Pode tentar outra vez ou responder quando ligarmos.'); b.disabled = false; b.textContent = 'Enviar respostas'; } });

/* ---------- pixel da Meta: só com autorização */
if (C.pixelMeta) { const liga = () => { !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js'); fbq('init', C.pixelMeta); fbq('track', 'PageView'); }; let r = null; try { r = localStorage.getItem('pixel'); } catch {} if (r === 'sim') liga(); else if (r !== 'nao') { const f = x => () => { try { localStorage.setItem('pixel', x); } catch {} c.remove(); x === 'sim' && liga(); }, c = cria('div', { class: 'cookies', role: 'region', 'aria-label': 'Cookies' }, cria('p', {}, 'Podemos usar um cookie da Meta para saber que anúncio o trouxe até aqui? O site funciona igual sem ele.'), cria('div', {}, cria('button', { class: 'botao', onclick: f('nao') }, 'Recusar'), cria('button', { class: 'botao', onclick: f('sim') }, 'Aceitar'))); document.body.append(c); } }

/* ---------- o preço: o número anda mais devagar do que a casa */
let precoY = 1e9, precoH = 0; const valor = $('.valor'), pcasa = $('.p-casa'), ppalco = $('.p-palco');
function precoEm() { if (calmo) return; const vh = innerHeight, cima = precoY - scrollY; if (cima + precoH < 0 || cima > vh) return; const p = cima / vh; valor.style.transform = `translate3d(0,${(-p * (innerWidth < innerHeight ? 5 : 13)).toFixed(2)}vh,0)`; pcasa.style.transform = `translate3d(0,${(p * (innerWidth < innerHeight ? 4 : 9)).toFixed(2)}vh,0)`; }
addEventListener('scroll', precoEm, { passive: true });

/* ---------- os factos em formato que o Google lê, sempre iguais aos do config */
document.head.append(Object.assign(document.createElement('script'), { type: 'application/ld+json', textContent: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Offer', price: C.preco.replace(/\D/g, ''), priceCurrency: 'EUR', availability: 'https://schema.org/InStock', url: location.origin + location.pathname, itemOffered: { '@type': 'SingleFamilyResidence', name: 'Moradia T4 em Aradas, Aveiro', description: C.resumo, numberOfBedrooms: 4, numberOfBathroomsTotal: 3, yearBuilt: 2006, floorSize: { '@type': 'QuantitativeValue', value: 196, unitCode: 'MTK' }, address: { '@type': 'PostalAddress', addressLocality: 'Aradas, Aveiro', addressCountry: 'PT' } } }) }));

/* ---------- arranque */
const lê = u => fetch(u).then(r => { if (!r.ok) throw 0; return r.json(); }).catch(() => null);
Promise.all([lê('media/pontos.json'), lê('media/noite/guiao.json')]).then(([p, n]) => { P = p; N = n; montaVisita(); if (P) { dia = new Filme($('.filme'), palco, { pasta: f => f, de: 0, ate: P.n - 1, chave: [P.um, P.zero], aoMudar: pontosEm }); dia.f = null; medeTudo(); if (!poupa) [dia, ...grupos.map(g => g.filme)].forEach((f, i, L) => { if (L[i + 1]) f.aoChegar = () => L[i + 1].liga(); }); dia.liga(); } rolou(); precoEm(); document.fonts && document.fonts.ready.then(medeTudo); });
let larg = innerWidth; addEventListener('resize', () => { medeTudo(); precoEm(); }); new ResizeObserver(() => { clearTimeout(larg); larg = setTimeout(medeTudo, 120); }).observe(document.body); falasEm(0); mede('chegada', qual);
})();
