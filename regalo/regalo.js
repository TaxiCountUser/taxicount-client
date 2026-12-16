// Tarjeta regalo: compra y entrega. El servidor es backend/src/gift_cards.js.
const local = ['localhost', '127.0.0.1'].includes(location.hostname);
const API = local ? 'http://localhost:3100' : 'https://taxicount-backend.onrender.com';
const TEXT = {
  es: {
    title: 'Regala TaxiCount · Un año de la app para un taxista',
    h1: 'Regala un año de TaxiCount', lead: 'La app que le lleva las cuentas al taxista de tu familia. {price}, un solo pago.',
    xmas: 'Te llega al correo al momento: a tiempo para Navidad y para Reyes.',
    to: '¿Para quién es?', to_ph: 'Papá', to_help: 'El nombre que saldrá en la tarjeta. Si lo dejas en blanco, lo escribes a mano.',
    from: '¿De parte de quién?', from_ph: 'Laia y Marc', email: 'Tu correo', email_help: 'Aquí te mandamos la tarjeta.',
    pay: 'Comprar por {price}', paying: 'Abriendo el pago…', pay_note: 'Pagas con tarjeta en la página segura de Stripe. No hace falta tener cuenta.',
    soon: 'Muy pronto', soon_msg: 'Las tarjetas regalo aún no están a la venta. Vuelve en unos días.',
    off_msg: 'Ahora mismo no podemos abrir la venta. Vuelve a cargar la página en un momento.',
    bad_email: 'Revisa tu correo: parece que le falta algo.', fail: 'No se pudo abrir el pago. Prueba otra vez.',
    card_big: 'Vale por <em>un año</em>', card_sub: 'de la app para llevar tu taxi', card_to: 'Para', card_from: 'De', card_note: 'Así queda la tarjeta. El código va por detrás.',
    ways_h: 'La das como tú quieras',
    w1_h: 'Por WhatsApp o por correo', w1_p: 'Una imagen con los nombres y el código, lista para mandar.',
    w2_h: 'Doblada, como una tarjeta de verdad', w2_p: 'Imprimes una hoja, la doblas y la pegas. Queda del tamaño de una tarjeta del banco.',
    w3_h: 'En una hoja normal', w3_p: 'La imprimes y ya está. Sin recortar ni doblar.',
    faq_h: 'Antes de comprar',
    q1: '¿Qué recibe el taxista?', a1: 'Un año de TaxiCount para un conductor. Entra en la web, escribe el código y lo tiene. No le pedimos tarjeta del banco ni se le cobra nada después.',
    q2: '¿Cuánto tiempo tiene para canjearla?', a2: 'Un año desde hoy. Su año de TaxiCount empieza a contar cuando la canjea.',
    q3: '¿Y si ya usa TaxiCount?', a3: 'También vale. Si ya paga, se le descuenta de sus próximas facturas. Puede usar una tarjeta por conductor y año.',
    q4: '¿Puedo devolverla?', a4: 'Sí. Si nadie la ha canjeado, tienes 14 días para pedirnos la devolución en soporte@taxicount.com.',
    o_wait: 'Confirmando el pago…', o_wait_p: 'Tarda unos segundos. No cierres esta página.',
    o_ok: 'Tu tarjeta está lista', o_ok_p: 'También te la mandamos a {email}. Si no la ves, mira en la carpeta de spam.',
    o_used: 'Esta tarjeta ya se ha canjeado', o_used_p: 'El regalo ha llegado. Ya no hay que hacer nada más.',
    o_void: 'Esta tarjeta está anulada', o_void_p: 'El código ya no vale. Si crees que es un error, escríbenos a soporte@taxicount.com.',
    o_slow: 'El pago aún no está confirmado', o_slow_p: 'Vuelve a cargar esta página en un par de minutos. Si sigue igual, escríbenos a soporte@taxicount.com.',
    o_404: 'No encontramos esta tarjeta', o_404_p: 'Abre el enlace del correo que te mandamos o escríbenos a soporte@taxicount.com.',
    code: 'Código', valid: 'Válida hasta el {date}', copy: 'Copiar el código', copied: 'Código copiado.', resend: 'Mandarla otra vez a mi correo', resent: 'Enviada otra vez a {email}.', resend_fail: 'No se pudo mandar. Descárgala aquí abajo.',
    give_h: 'Elige cómo la regalas', share: 'Compartir la imagen', w1_b: 'Descargar la imagen', w2_b: 'Descargar para doblar', w3_b: 'Descargar la hoja',
    w1_s: ['Comparte la imagen o descárgala.', 'Mándasela por WhatsApp o por correo, como cualquier foto.', 'El código ya va escrito dentro.'],
    w2_s: ['Necesitas tijeras y pegamento de barra.', 'Imprímela en color, en A4 y a tamaño real (100 %).', 'Recorta por la línea gris de fuera.', 'Con pegamento, dobla hacia atrás la mitad derecha, luego la parte de abajo y luego otra vez.', 'Redondea las esquinas por la curva marcada.'],
    w3_s: ['Imprímela en color y en A4.', 'Dásela tal cual, o métela en un sobre.'],
    how_h: 'Qué hará el taxista', how_s: ['Entra en taxicount.com/canjear.', 'Se registra, o entra si ya tiene cuenta.', 'Escribe el código y ya tiene el año.'],
    privacy: 'Política de privacidad', have_card: 'Tengo una tarjeta para canjear',
  },
  ca: {
    title: 'Regala TaxiCount · Un any de l’app per a un taxista',
    h1: 'Regala un any de TaxiCount', lead: 'L’app que li porta els comptes al taxista de casa. {price}, un sol pagament.',
    xmas: 'T’arriba al correu al moment: a temps per Nadal i per Reis.',
    to: 'Per a qui és?', to_ph: 'Papa', to_help: 'El nom que sortirà a la targeta. Si el deixes en blanc, l’escrius a mà.',
    from: 'De part de qui?', from_ph: 'Laia i Marc', email: 'El teu correu', email_help: 'Aquí t’enviem la targeta.',
    pay: 'Comprar per {price}', paying: 'Obrint el pagament…', pay_note: 'Pagues amb targeta a la pàgina segura de Stripe. No cal tenir compte.',
    soon: 'Molt aviat', soon_msg: 'Les targetes regal encara no són a la venda. Torna d’aquí a uns dies.',
    off_msg: 'Ara mateix no podem obrir la venda. Torna a carregar la pàgina d’aquí a un moment.',
    bad_email: 'Revisa el correu: sembla que hi falta alguna cosa.', fail: 'No s’ha pogut obrir el pagament. Torna-ho a provar.',
    card_big: 'Val per <em>un any</em>', card_sub: 'de l’app per portar el teu taxi', card_to: 'Per a', card_from: 'De', card_note: 'Així queda la targeta. El codi va al darrere.',
    ways_h: 'La dones com vulguis',
    w1_h: 'Per WhatsApp o per correu', w1_p: 'Una imatge amb els noms i el codi, a punt per enviar.',
    w2_h: 'Doblegada, com una targeta de veritat', w2_p: 'Imprimeixes un full, el doblegues i l’enganxes. Queda de la mida d’una targeta del banc.',
    w3_h: 'En un full normal', w3_p: 'L’imprimeixes i ja està. Sense retallar ni doblegar.',
    faq_h: 'Abans de comprar',
    q1: 'Què rep el taxista?', a1: 'Un any de TaxiCount per a un conductor. Entra al web, escriu el codi i ja el té. No li demanem targeta del banc ni se li cobra res després.',
    q2: 'Quant temps té per bescanviar-la?', a2: 'Un any des d’avui. El seu any de TaxiCount comença a comptar quan la bescanvia.',
    q3: 'I si ja fa servir TaxiCount?', a3: 'També val. Si ja paga, se li descompta de les pròximes factures. Pot fer servir una targeta per conductor i any.',
    q4: 'La puc tornar?', a4: 'Sí. Si ningú l’ha bescanviat, tens 14 dies per demanar-nos la devolució a soporte@taxicount.com.',
    o_wait: 'Confirmant el pagament…', o_wait_p: 'Triga uns segons. No tanquis aquesta pàgina.',
    o_ok: 'La teva targeta està a punt', o_ok_p: 'També te l’enviem a {email}. Si no la veus, mira a la carpeta de correu brossa.',
    o_used: 'Aquesta targeta ja s’ha bescanviat', o_used_p: 'El regal ha arribat. Ja no cal fer res més.',
    o_void: 'Aquesta targeta està anul·lada', o_void_p: 'El codi ja no val. Si creus que és un error, escriu-nos a soporte@taxicount.com.',
    o_slow: 'El pagament encara no està confirmat', o_slow_p: 'Torna a carregar aquesta pàgina d’aquí a un parell de minuts. Si continua igual, escriu-nos a soporte@taxicount.com.',
    o_404: 'No trobem aquesta targeta', o_404_p: 'Obre l’enllaç del correu que et vam enviar o escriu-nos a soporte@taxicount.com.',
    code: 'Codi', valid: 'Vàlida fins al {date}', copy: 'Copiar el codi', copied: 'Codi copiat.', resend: 'Torna-la a enviar al meu correu', resent: 'Enviada una altra vegada a {email}.', resend_fail: 'No s’ha pogut enviar. Descarrega-la aquí sota.',
    give_h: 'Tria com la regales', share: 'Compartir la imatge', w1_b: 'Descarregar la imatge', w2_b: 'Descarregar per doblegar', w3_b: 'Descarregar el full',
    w1_s: ['Comparteix la imatge o descarrega-la.', 'Envia-la per WhatsApp o per correu, com qualsevol foto.', 'El codi ja hi va escrit.'],
    w2_s: ['Necessites tisores i cola de barra.', 'Imprimeix-la en color, en A4 i a mida real (100 %).', 'Retalla per la línia grisa de fora.', 'Amb cola, doblega cap enrere la meitat dreta, després la part de baix i després una altra vegada.', 'Arrodoneix les cantonades per la corba marcada.'],
    w3_s: ['Imprimeix-la en color i en A4.', 'Dona-la tal com surt, o posa-la en un sobre.'],
    how_h: 'Què farà el taxista', how_s: ['Entra a taxicount.com/canjear.', 'Es registra, o entra si ja té compte.', 'Escriu el codi i ja té l’any.'],
    privacy: 'Política de privacitat', have_card: 'Tinc una targeta per bescanviar',
  },
};
const $ = (id) => document.getElementById(id);
const sessionId = new URLSearchParams(location.search).get('session_id');
let lang = 'es';
try { lang = localStorage.getItem('tc_lang') || ((navigator.language || '').toLowerCase().startsWith('ca') ? 'ca' : 'es'); } catch { /* sin almacenamiento */ }
if (!TEXT[lang]) lang = 'es';
let price = '15 €';
let sale = null;   // null = preguntando; true/false = a la venta o no; 'off' = el servidor no responde
let order = null;  // respuesta de /order
let orderState = 'o_wait';
const t = (k) => TEXT[lang][k].replace('{price}', price).replace('{date}', order?.expires ?? '').replace('{email}', order?.email ?? '');
const payText = (k) => { $('pay').firstElementChild.textContent = t(k); };

function paint() {
  document.documentElement.lang = lang;
  document.title = TEXT[lang].title;
  for (const el of document.querySelectorAll('[data-t]')) el.textContent = t(el.dataset.t);
  for (const el of document.querySelectorAll('[data-h]')) el.innerHTML = TEXT[lang][el.dataset.h];
  for (const el of document.querySelectorAll('[data-ph]')) el.placeholder = t(el.dataset.ph);
  for (const el of document.querySelectorAll('[data-l]')) el.replaceChildren(...TEXT[lang][el.dataset.l].map((s) => Object.assign(document.createElement('li'), { textContent: s })));
  for (const b of document.querySelectorAll('.lang button')) b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
  document.querySelector('[data-privacy]').href = `https://taxicount-backend.onrender.com/privacy?lang=${lang}`;
  say('buy-msg', ''); say('o-msg', '');
  if (sale === false) { payText('soon'); say('buy-msg', t('soon_msg'), true); }
  if (sale === 'off') say('buy-msg', t('off_msg'));
  if (sessionId) paintOrder();
}
function say(id, text, ok = false) { const m = $(id); m.textContent = text; m.classList.toggle('ok', ok); m.hidden = !text; }
for (const b of document.querySelectorAll('.lang button')) {
  b.addEventListener('click', () => { lang = b.dataset.lang; try { localStorage.setItem('tc_lang', lang); } catch { /* nada */ } paint(); });
}

// ---------- Compra ----------
const form = $('form');
async function openSale() {
  try {
    const c = await (await fetch(`${API}/api/v1/gift-cards/config`)).json();
    sale = c.enabled === true;
    price = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', minimumFractionDigits: c.price_cents % 100 ? 2 : 0 }).format(c.price_cents / 100);
    form.elements.to.maxLength = form.elements.from.maxLength = c.name_max;
  } catch { sale = 'off'; }
  $('pay').disabled = sale !== true;
  paint();
}
for (const k of ['to', 'from']) form.elements[k].addEventListener('input', (e) => { $(`p-${k}`).textContent = e.target.value; });
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const f = form.elements;
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.value.trim())) { say('buy-msg', t('bad_email')); f.email.focus(); return; }
  say('buy-msg', '');
  $('pay').disabled = true; payText('paying');
  try {
    const r = await fetch(`${API}/api/v1/gift-cards/checkout`, { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ to: f.to.value, from: f.from.value, email: f.email.value, locale: lang }) });
    const b = await r.json();
    if (!r.ok || !b.url) throw new Error(b.error);
    location.href = b.url;
  } catch {
    $('pay').disabled = false; payText('pay');
    say('buy-msg', t('fail'));
  }
});
// Volver atrás desde Stripe: el navegador puede devolver la página con el botón bloqueado.
addEventListener('pageshow', (e) => { if (e.persisted && sale === true) { $('pay').disabled = false; payText('pay'); } });

// ---------- Pedido ----------
const fileUrl = (k, inline) => `${API}/api/v1/gift-cards/file/${k}?session_id=${encodeURIComponent(sessionId)}${inline ? '&inline=1' : ''}`;
function paintOrder() {
  $('o-title').textContent = t(orderState);
  $('o-lead').textContent = t(`${orderState}_p`);
  const ready = orderState === 'o_ok';
  for (const id of ['o-code', 'o-actions', 'o-ways', 'o-how']) $(id).hidden = !ready;
  if (!ready) return;
  $('o-codetext').textContent = order.code;
  $('o-valid').textContent = t('valid');
}
async function loadOrder() {
  for (let i = 0; i < 20; i++) {
    try {
      const r = await fetch(`${API}/api/v1/gift-cards/order?session_id=${encodeURIComponent(sessionId)}`, { cache: 'no-store' });
      const b = await r.json();
      if (r.status === 404 || r.status === 400) { orderState = 'o_404'; return paintOrder(); }
      if (r.ok && b.status !== 'pending') {
        order = b;
        orderState = { paid: 'o_ok', redeemed: 'o_used' }[b.status] ?? 'o_void';
        for (const a of document.querySelectorAll('[data-file]')) a.href = fileUrl(a.dataset.file);
        if (orderState === 'o_ok') prepareShare();
        return paintOrder();
      }
    } catch { /* sin conexión: se reintenta */ }
    await new Promise((res) => setTimeout(res, i < 5 ? 1500 : 4000));
  }
  orderState = 'o_slow'; paintOrder();
}
// «Compartir» del móvil (abre WhatsApp, correo…) si el navegador deja compartir imágenes.
async function prepareShare() {
  try {
    if (!navigator.canShare) return;
    const blob = await (await fetch(fileUrl('imagen', true))).blob();
    const file = new File([blob], 'taxicount-regalo.png', { type: 'image/png' });
    if (!navigator.canShare({ files: [file] })) return;
    const down = document.querySelector('[data-file="imagen"]');
    down.classList.add('line'); down.classList.remove('push');
    $('share').hidden = false;
    $('share').addEventListener('click', () => navigator.share({ files: [file] }).catch(() => { /* cancelado */ }));
  } catch { /* queda el botón de descargar */ }
}
$('copy').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(order.code); say('o-msg', t('copied'), true); } catch { /* se puede copiar a mano */ }
});
$('resend').addEventListener('click', async (e) => {
  e.target.disabled = true;
  try {
    const r = await fetch(`${API}/api/v1/gift-cards/resend`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ session_id: sessionId }) });
    say('o-msg', t(r.ok ? 'resent' : 'resend_fail'), r.ok);
  } catch { say('o-msg', t('resend_fail')); }
  e.target.disabled = false;
});

$(sessionId ? 'view-order' : 'view-buy').hidden = false;
paint();
if (sessionId) loadOrder(); else openSale();
