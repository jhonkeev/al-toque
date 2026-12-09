/* ---------- Datos base ---------- */
const NOMBRES = {'ABA-013':'Arroz a granel (kg)', 'BEB-029':'Coca Cola 3 L', 'LAC-006':'Leche Gloria 390 g', 'GAL-011':'Galletas Ducales', 'ABA-002':'Aceite Cocinero 900 ml'};
const PROD = {}; CATALOGO.forEach(p => PROD[p[0]] = {codigo:p[0], nombre:NOMBRES[p[0]] || p[1], cat:p[2], precio:p[3], unidad:p[4], stock0:p[5], mas18:!!p[6]});
const CAT_ORDEN = ['Abarrotes','Bebidas','Lácteos y huevos','Galletas y cereales','Limpieza','Cuidado personal','Frutas y verduras','Snacks y golosinas','Helados','Bazar y hogar','Licores y tabaco','Librería y útiles','Panadería y pastelería','Embutidos y fiambres','Snacks fritos a granel'];
const CATS = CAT_ORDEN.filter(c => CATALOGO.some(p => p[2] === c)).concat([...new Set(CATALOGO.map(p => p[2]))].filter(c => !CAT_ORDEN.includes(c)));
const CNT = {}; CATALOGO.forEach(p => CNT[p[2]] = (CNT[p[2]] || 0) + 1);
const CATSTYLE = {
 'Abarrotes':['package','#FFF1D6','#9A5B00'], 'Bebidas':['cup','#FDE3E1','#C0362C'], 'Lácteos y huevos':['milk','#E3EEFB','#2A5DA8'],
 'Galletas y cereales':['cookie','#FFF1D6','#9A5B00'], 'Limpieza':['sparkles','#E1F5EC','#0F7A52'], 'Cuidado personal':['droplet','#E3EEFB','#2A5DA8'],
 'Frutas y verduras':['apple','#E1F5EC','#0F7A52'], 'Snacks y golosinas':['gift','#FDE3E1','#C0362C'], 'Helados':['icecream','#F1ECF8','#6A3FA0'],
 'Bazar y hogar':['store','#FFF4DB','#8A5A00'], 'Licores y tabaco':['wine','#F1ECF8','#6A3FA0'], 'Librería y útiles':['pencil','#E8EDF5','#23406E'],
 'Panadería y pastelería':['bread','#FFF1D6','#9A5B00'], 'Embutidos y fiambres':['utensils','#FDE3E1','#C0362C'], 'Snacks fritos a granel':['bag','#FFF4DB','#8A5A00']};
/* Subcategorías: se arman con el nombre real de cada producto del catálogo (gana la primera regla que coincide; lo que no entra va a «Otros»). */
const SUBCATS = {
 'Abarrotes':[['Arroz, azúcar y sal', /arroz|azucar|^sal$/], ['Aceites', /aceite/], ['Fideos y sémola', /fideo|semola|ajinomen/], ['Atún y conservas', /atun|filete|montealto|leche condensada/],
  ['Menestras y granos', /arveja seca|lenteja|pallar|popcorn/], ['Salsas y condimentos', /ajinomoto|mostaza|amarillin|condimento|culandrito|dona gusta|mayonesa|pomarola|salsa|sillao|tari|uchucuta|vinagre|apanado/],
  ['Postres y desayuno', /gelatina|mazamorra|mermelada|cocoa|maicena|^te |refresco/]],
 'Bebidas':[['Café', /sello de oro/], ['Aguas', /agua|^cielo|^loa|socosani/], ['Jugos y refrescos', /frugo|jugo|nectarin|chicha|pulp|kiwi|drinky|limonada/],
  ['Rehidratantes y energizantes', /gatorade|sporade|power|generade|flashlyte|monster|fury|energi 360|bolt/], ['Gaseosas', /cola|fanta|pepsi|sprite|crush|^kr|oro|black|energina|concordia|aruba/]],
 'Lácteos y huevos':[['Leches', /leche|batimix|chicolac/], ['Yogures', /yogur/], ['Mantequilla y manjar', /mantequilla|manty|manjar/]],
 'Galletas y cereales':[['Cereales y avena', /avena|cereal|quaker/], ['Galletas', /./]],
 'Limpieza':[['Lavavajillas', /ayudin|lavavajillas/], ['Lejía y limpiadores', /lejia|poet|limpia|saca grasa|cera/], ['Detergentes y jabón de ropa', /detergente|bolivar|jabon|suavizante|downy|dofi/],
  ['Escobas, trapos y bolsas', /escoba|trapo|guantes|bolsa|gancho/]],
 'Cuidado personal':[['Papel higiénico', /papel/], ['Pañales y bebé', /panal|panitos/], ['Higiene bucal', /kolinos|cepillo/], ['Protección femenina', /kotex|nosotras/],
  ['Jabón, desodorante y afeitado', /jaboncillo|desodorante|gillette|alcohol|guante/], ['Cabello', /shampoo|ego|^gel$|colet|gancho|monera|vincha|peine|pinzas/],
  ['Piel y belleza', /esmalte|carmin|crema|bloqueador|protector|dermosol|repelente/], ['Botiquín', /andrews|curitas|hisopo/]],
 'Frutas y verduras':[['Frutas', /^(mandarina|mango|manzana|papaya|platano|uva)/], ['Verduras', /^(ajo|arveja|cebolla|lechuga|espinaca|habas|papa |pepino|tomate|zanahoria)/], ['Granos andinos', /^(quinua|maiz|api)/]],
 'Snacks y golosinas':[['Papitas y piqueos', /lays|cheetos|chetos|chisitos|doritos|piqueos|cuates|takis|tortees|cheese tris|^camote/], ['Chocolates', /chocolate|sublime|princesa|triangulo|obsesion|kit kat|canonazo/],
  ['Caramelos y chicles', /chicle|chupetin|gomitas|halls|mentitas|trident|fruna|trululu/]],
 'Helados':[['Para compartir', /yamboly|caja/], ['Conos, vasos y sándwich', /vaso|cono|copa|sandwich/], ['Paletas y otros', /./]],
 'Bazar y hogar':[['Ropa interior y medias', /boxer|calzoncillo|truza|medias|plantillas|pasadores/], ['Focos, velas y fósforos', /foco|vela|encendedor|fosforo|cinta aislante/], ['Cocina y mesa', /vaso|jarra|tomatodo|jabonera/], ['Hilos y ligas', /hilo|liga/]],
 'Licores y tabaco':[['Cervezas', /cerveza/], ['Vinos y espumantes', /vino|champan|cocteles/], ['Rones, pisco y otros licores', /ron |pisco|anisado|russkaya|old time/], ['Cigarros', /cigarro/]],
 'Librería y útiles':[['Lápices, lapiceros y plumones', /lapic|lapiz|plumon|tajador|regla|goma/], ['Cuadernos y papel', /cuaderno|papelografo|folder|sobre|vinifan/], ['Bolsas de regalo', /bolsa de regalo/], ['Manualidades y oficina', /./]],
 'Panadería y pastelería':[['Panetones', /paneton/], ['Panes', /^pan |paquete de pan/], ['Dulces', /donas|pasteles/]],
};
let SUBDE = null;
function subcatDe(codigo) {
  if (!SUBDE) { SUBDE = {}; CATALOGO.forEach(p => { const r = (SUBCATS[p[2]] || []).find(x => x[1].test(norm(p[1]))); SUBDE[p[0]] = r ? r[0] : 'Otros'; }); }
  return SUBDE[codigo];
}
function subcatsDe(cat) {
  if (!SUBCATS[cat]) return [];
  const n = {}; CATALOGO.forEach(p => { if (p[2] === cat) { const s = subcatDe(p[0]); n[s] = (n[s] || 0) + 1; } });
  return SUBCATS[cat].map(x => x[0]).concat(['Otros']).filter(k => n[k]).map(k => [k, n[k]]);
}
const IGV = 0.18;
const opGravada = total => r2(total / (1 + IGV));
const igvDe = total => r2(total - opGravada(total));
/* Ofertas de la semana del prototipo en Figma */
const OFERTAS = {'LAC-006':{tipo:'precio', precio:3.80, txt:'−10%'}, 'ABA-002':{tipo:'precio', precio:8.90, txt:'−6%'}, 'GAL-011':{tipo:'2x1', txt:'2 × 1'}};
const CAJEROS = [{id:'avigail', nombre:'Avigail', pin:'1234'}];
const DUENA = 'Kelly Díaz La Cita';
const CLAVE_DUENO = '2026', CLAVE_PRUEBA = '1234';
const BAJO = 15, PUNTOS_CANJE = 1500, DESC_CANJE = 15, CUPON_CUMPLE = 5, HORAS_APARTADO = 2;
const COLS = ['stock','clientes','pedidos','ventas','cajas','cierres','pruebas','sus'];
const S = {}; COLS.forEach(c => S[c] = {});
let MODE = 'cargando', db = null, downloads = null, loadNote = '';

const TAREAS = {
  cliente:[['C1','Entrar con la cuenta de prueba'],['C2','Apartar 2 kg de arroz y una Coca Cola de 3 L'],['C3','Mostrar el código para la caja'],['C4','Revisar los puntos en «Mis compras»']],
  cajero:[['K1','Ingresar con PIN y abrir caja'],['K2','Entregar el apartado y cobrar en efectivo'],['K3','Hacer una venta en mostrador sin apartado'],['K4','Cerrar la caja']],
  dueno:[['D1','Ver cuánto se vendió hoy'],['D2','Encontrar los productos con bajo stock'],['D3','Revisar el último cierre de caja']],
};
const SUS_ITEMS = [
  'Creo que me gustaría usar este sistema con frecuencia.','Encontré el sistema innecesariamente complejo.','Pensé que el sistema era fácil de usar.',
  'Creo que necesitaría ayuda de una persona técnica para poder usarlo.','Las funciones del sistema estaban bien integradas.','Pensé que había demasiadas inconsistencias en el sistema.',
  'Imagino que la mayoría de las personas aprendería a usarlo muy rápido.','Encontré el sistema muy incómodo de usar.','Me sentí muy seguro usando el sistema.',
  'Necesité aprender muchas cosas antes de poder usar el sistema.'];

/* ---------- Utilidades ---------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const r2 = n => Math.round(n * 100) / 100;
const soles = n => 'S/ ' + Number(r2(n)).toLocaleString('en-US', {minimumFractionDigits:2, maximumFractionDigits:2});
const miles = n => Number(n).toLocaleString('en-US');
const hora = ts => new Date(ts).toLocaleTimeString('es-PE', {hour:'2-digit', minute:'2-digit', hour12:false});
const fecha = ts => new Date(ts).toLocaleDateString('es-PE', {day:'2-digit', month:'2-digit'}) + ' ' + hora(ts);
const diaCorto = d => d.toLocaleDateString('es-PE', {weekday:'short', day:'numeric', month:'short'}).replace(/\./g, '');
const hoy = ts => new Date(ts).toDateString() === new Date().toDateString();
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const iniciales = n => String(n || '?').split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
const lsGet = (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
const lsSet = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
/* Apariencia (claro/oscuro): se guarda en este dispositivo y vale para las tres vistas */
const MODOS = [['auto', 'monitor', 'Automático', 'Igual que tu celular'], ['claro', 'sun', 'Claro', 'Fondo blanco, ideal de día'], ['oscuro', 'moon', 'Oscuro', 'Fondo oscuro, cansa menos la vista de noche']];
let modoVista = lsGet('altoque-modo', 'auto');
function aplicarModo() { const r = document.documentElement; if (modoVista === 'claro') r.dataset.theme = 'light'; else if (modoVista === 'oscuro') r.dataset.theme = 'dark'; else delete r.dataset.theme; }
aplicarModo();
const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const unidadTxt = u => u === 'kg' ? 'el kg' : u === '100 g' ? 'los 100 g' : 'c/u';
const cantTxt = (c, u) => u === 'kg' ? c + ' kg' : u === '100 g' ? (c * 100) + ' g' : String(c);
const MESES = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const cumpleTxt = c => { if (!c) return 'Sin registrar'; const [d, m] = c.split('/').map(Number); return d + ' de ' + MESES[m - 1]; };
const esMesCumple = c => !!(c && c.cumple && Number(c.cumple.split('/')[1]) === new Date().getMonth() + 1);
const I = {
 home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
 bag:'<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
 qr:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3"/>',
 ticket:'<path d="M3 8a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-2a2 2 0 0 0 0-4z"/><path d="M13 6v2M13 11v2M13 16v2"/>',
 receipt:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
 check:'<path d="M5 12l5 5 9-10"/>', checkCircle:'<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
 arrowR:'<path d="M5 12h14M13 6l6 6-6 6"/>', arrowL:'<path d="M19 12H5M11 6l-6 6 6 6"/>', chevronR:'<path d="M9 6l6 6-6 6"/>',
 plus:'<path d="M12 5v14M5 12h14"/>', minus:'<path d="M5 12h14"/>',
 cart:'<path d="M3 4h2l2 11h11l2-8H6"/><circle cx="9" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/>',
 scan:'<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M7 12h10"/>',
 package:'<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>',
 archive:'<rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v11h14V8M10 12h4"/>',
 banknote:'<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>',
 card:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>', phone:'<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>', lock:'<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
 eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 eyeOff:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path d="M3 3l18 18"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
 gift:'<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13M12 8S10 3 7.5 4.5 9 8 12 8zM12 8s2-5 4.5-3.5S15 8 12 8z"/>',
 tag:'<path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z"/><circle cx="8" cy="8" r="1.5"/>',
 sparkles:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>',
 pin:'<path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
 logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
 store:'<path d="M3 9l1.5-5h15L21 9M3 9v1a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0V9M5 13v8h14v-8M10 21v-5h4v5"/>',
 droplet:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
 apple:'<path d="M12 7c-1.5-1-5-1.5-6.5 1.5S5 16 7.5 19c1.5 1.8 3 1.5 4.5.8 1.5.7 3 1 4.5-.8 2.5-3 3.5-7.5 2-10.5S13.5 6 12 7z"/><path d="M12 7c0-2 1-3.5 3-4"/>',
 cup:'<path d="M6 4h12l-1.5 17h-9z"/><path d="M6.5 9h11"/>', icecream:'<path d="M8 11l4 10 4-10"/><path d="M7 11a5 5 0 0 1 10 0z"/>',
 wine:'<path d="M8 3h8l-.5 6a3.5 3.5 0 0 1-7 0z"/><path d="M12 12.5V20M8.5 21h7"/>', pencil:'<path d="M4 20l1-4L16 5l3 3L8 19z"/><path d="M14 7l3 3"/>',
 cookie:'<circle cx="12" cy="12" r="9"/><path d="M8.5 9.5h.01M14 8h.01M15 14h.01M9.5 15h.01M12 12h.01"/>',
 utensils:'<path d="M6 3v8a2 2 0 0 0 4 0V3M8 11v10M17 21V3c-2 1-3 4-3 7h3"/>', bread:'<path d="M5 11a4 4 0 0 1 1-8h12a4 4 0 0 1 1 8v9H5z"/>',
 milk:'<path d="M8 2h8M9 2v3l-3 4v13h12V9l-3-4V2"/><path d="M6 13h12"/>', user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
 users:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20c1-4 4-6 7-6s6 2 7 6M16 4a3.5 3.5 0 0 1 0 7M18 14c2 .7 3.4 2.6 4 6"/>',
 dashboard:'<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
 chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', flask:'<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"/>',
 sliders:'<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
 shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>', camera:'<path d="M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.5"/>',
 percent:'<path d="M19 5L5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>', bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
 play:'<path d="M7 4l13 8-13 8z" fill="currentColor"/>', chevronD:'<path d="M6 9l6 6 6-6"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
 moon:'<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>', monitor:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
 help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17h0"/>', doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>', userPlus:'<circle cx="9" cy="8" r="4"/><path d="M2 21c1.2-4 4-6 7-6s5.8 2 7 6M19 8v6M16 11h6"/>',
};
const ico = (n, cls) => `<svg class="ico ${cls || ''}" viewBox="0 0 24 24" aria-hidden="true">${I[n] || ''}</svg>`;
const logoB = (h) => `<img class="logo-b" src="${LOGO_BLANCO}" alt="" style="height:${h || 30}px">`;
const marcaB = (h, txt) => `<span class="row" style="gap:8px">${logoB(h)}<span class="marca-txt">${txt || 'Al Toque'}</span></span>`;
function thumb(codigo, cls) {
  const p = PROD[codigo]; if (!p) return `<div class="thumb ${cls || ''}"></div>`;
  if (FOTOS[codigo]) return `<div class="thumb ${cls || ''}"><img src="${FOTOS[codigo]}" alt=""></div>`;
  const st = CATSTYLE[p.cat] || ['package','#F4F6FA','#5B6474'];
  return `<div class="thumb ${cls || ''}" style="background:${st[1]};color:${st[2]}">${ico(st[0])}</div>`;
}
/* Fotos propias de cada categoría: van en img/categorias con estos nombres (.jpg o .png).
   Si la foto todavía no está subida, se usa la de uno de sus productos o su ícono. */
const CATFOTOS = {'Abarrotes':'abarrotes', 'Bebidas':'bebidas', 'Lácteos y huevos':'lacteos-huevos', 'Galletas y cereales':'galletas-cereales', 'Limpieza':'limpieza',
 'Cuidado personal':'cuidado-personal', 'Frutas y verduras':'frutas-verduras', 'Snacks y golosinas':'snacks-golosinas', 'Helados':'helados', 'Bazar y hogar':'bazar-hogar',
 'Licores y tabaco':'licores-tabaco', 'Librería y útiles':'libreria-utiles', 'Panadería y pastelería':'panaderia', 'Embutidos y fiambres':'embutidos', 'Snacks fritos a granel':'snacks-granel'};
const fotoCatOk = {}; // nombre -> 'jpg' | 'png' | 'no'
function fotoCatFalla(img) {
  const n = img.dataset.n;
  if (img.src.endsWith('.jpg')) { fotoCatOk[n] = 'png'; img.src = 'img/categorias/' + n + '.png'; return; }
  fotoCatOk[n] = 'no'; scheduleRender();
}
function catThumb(cat, cls) {
  const n = CATFOTOS[cat], ext = n && (fotoCatOk[n] || 'jpg');
  if (n && ext !== 'no') return `<div class="thumb foto-cat ${cls || ''}" style="background:#fff;border:1px solid var(--borde)"><img src="img/categorias/${n}.${ext}" data-n="${n}" alt="" onerror="fotoCatFalla(this)"></div>`;
  const foto = CATALOGO.find(p => p[2] === cat && FOTOS[p[0]]);
  if (foto) return `<div class="thumb ${cls || ''}" style="background:#fff;border:1px solid var(--borde)"><img src="${FOTOS[foto[0]]}" alt=""></div>`;
  const st = CATSTYLE[cat] || ['package','#F4F6FA','#5B6474'];
  return `<div class="thumb ${cls || ''}" style="background:${st[1]};color:${st[2]}">${ico(st[0])}</div>`;
}

/* ---------- Precios y ofertas ---------- */
const precioUnit = c => { const p = PROD[c], o = OFERTAS[c]; return o && o.tipo === 'precio' ? o.precio : p.precio; };
const lineaTotal = (c, cant) => { const p = PROD[c], o = OFERTAS[c]; if (o && o.tipo === '2x1') return r2(p.precio * (cant - Math.floor(cant / 2))); return r2(precioUnit(c) * cant); };
const subDe = i => i.sub != null ? i.sub : r2(i.precio * i.cant);
const sumItems = items => r2(items.reduce((s, i) => s + subDe(i), 0));
const ahorroDe = items => r2(items.reduce((s, i) => s + r2((i.base != null ? i.base : i.precio) * i.cant) - subDe(i), 0));
const mkItems = carrito => Object.entries(carrito).filter(([k, v]) => v > 0 && PROD[k]).map(([k, v]) => ({codigo:k, nombre:PROD[k].nombre, precio:precioUnit(k), base:PROD[k].precio, unidad:PROD[k].unidad, cant:v, sub:lineaTotal(k, v), oferta:OFERTAS[k] ? OFERTAS[k].txt : null}));
const pctOferta = c => { const o = OFERTAS[c]; return o && o.tipo === 'precio' ? Math.round((1 - o.precio / PROD[c].precio) * 100) : 0; };

/* ---------- Estado compartido ---------- */
const stockDe = c => (S.stock[c] && typeof S.stock[c].stock === 'number') ? S.stock[c].stock : (PROD[c] ? PROD[c].stock0 : 0);
const pedidoVencido = p => p.estado === 'apartado' && Date.now() > p.vence;
const estadoPedido = p => pedidoVencido(p) ? 'vencido' : p.estado;
const pedidos = () => Object.values(S.pedidos);
const ventas = () => Object.values(S.ventas).sort((a, b) => b.ts - a.ts);
const caja = () => S.cajas.caja1 || {abierta:false};
const apartadoDe = c => pedidos().filter(p => estadoPedido(p) === 'apartado').reduce((s, p) => s + (p.items.find(i => i.codigo === c)?.cant || 0), 0);
const comprasDe = cod => ventas().filter(v => v.cliente === cod);

async function put(col, id, data) { S[col][id] = data; if (MODE === 'db') await db.collection(col).doc(id).set(data); else localSave(); }
async function patch(col, id, part) { S[col][id] = Object.assign({}, S[col][id], part); if (MODE === 'db') await db.collection(col).doc(id).update(part); else localSave(); }
async function del(col, id) { delete S[col][id]; if (MODE === 'db') await db.collection(col).doc(id).delete(); else localSave(); }
async function moverStock(items, signo) {
  for (const it of items) { const n = Math.max(0, r2(stockDe(it.codigo) + signo * it.cant)); await put('stock', it.codigo, {stock:n, ts:Date.now()}); }
}
const LKEY = 'altoque-datos-v1';
function localLoad() { const d = lsGet(LKEY, {}); COLS.forEach(c => S[c] = (d && d[c]) || {}); }
function localSave() { lsSet(LKEY, S); }
window.addEventListener('storage', e => { if (e.key === LKEY && MODE === 'local') { localLoad(); scheduleRender(); } });

function subscribe() {
  const pend = new Set(COLS);
  const t = setTimeout(() => { if (pend.size) { loadNote = 'Los datos compartidos todavía no responden. Revisa tu conexión; lo que ves puede estar desactualizado.'; scheduleRender(); } }, 10000);
  COLS.forEach(c => db.collection(c).onSnapshot(snap => {
    const o = {}; snap.docs.forEach(d => o[d.id] = d.data()); S[c] = o;
    if (!snap.metadata.fromCache) {
      if (pend.has(c) && c === 'clientes' && !o['AT-4821']) put('clientes', 'AT-4821', JUAN()).catch(() => {});
      if (pend.has(c) && c === 'cajas' && !o.caja1) put('cajas', 'caja1', {abierta:false}).catch(() => {});
      pend.delete(c); if (!pend.size) { clearTimeout(t); loadNote = ''; }
    }
    scheduleRender();
  }, err => { clearTimeout(t); loadNote = 'Se perdió la conexión con los datos compartidos (' + err.code + '). Recarga la página para seguir.'; scheduleRender(); }));
}

/* ---------- Estado de la interfaz (solo este navegador) ---------- */
const U = {
  cli:{tab:'inicio', sub:'', q:'', cat:'', subcat:'', catAbierta:'', carrito:lsGet('altoque-carrito', {}) || {}, login:{id:'', clave:''}, ver:false, pant:'login', rec:{paso:1, cel:'', cod:'', codigo:''}, confirmado:null, bienvenida:null, cancelar:null, avisos:lsGet('altoque-avisos', true)},
  caj:{sec:'apartados', q:'', sel:null, flujo:null, metodo:'efectivo', recibido:'', bq:'', canje:false, cumple:false, mayor:false, venta:{}, nq:'', ncat:'', sq:'', contado:'', exito:null, confirmCierre:false, nuevo:false, pin:'', quien:'avigail'},
  due:{sec:'panel', iq:'', ifil:'todos', sus:{p:'', r:{}}, reset:0},
};
let sesCliente = lsGet('altoque-cliente', null), sesCajero = lsGet('altoque-cajero', null), sesDueno = lsGet('altoque-dueno', false);
let T = lsGet('altoque-prueba', null), panelPrueba = false;

/* ---------- Avisos y modo prueba ---------- */
function toast(msg, tipo) {
  const box = document.getElementById('toast'); const d = document.createElement('div');
  d.textContent = msg; if (tipo === 'error') d.className = 'err'; box.appendChild(d);
  setTimeout(() => d.remove(), tipo === 'error' ? 4200 : 3000);
  if (tipo === 'error' && T && T.corriendo) { T.errores++; T.ruta.push('Error: ' + msg); guardarT(); }
}
function guardarT() { lsSet('altoque-prueba', T); }
function paso(nombre) { if (T && T.corriendo) { T.ruta.push(nombre); if (T.ruta.length > 60) T.ruta.shift(); guardarT(); } }
function vistaActual() { const h = location.hash.replace('#', ''); return ['cliente', 'cajero', 'dueno'].includes(h) ? h : 'inicio'; }

/* ---------- Colores de la tienda (tokens de diseño editables en vivo) ---------- */
const TEMA_BASE = {cliente:'#6A3FA0', cajero:'#0F7A52', admin:'#23406E'};
const TEMA_ROLES = [['cliente', 'Cliente · app del celular'], ['cajero', 'Cajero · caja del mostrador'], ['admin', 'Dueño · web privada']];
const hexOk = h => /^#[0-9a-fA-F]{6}$/.test(h || '');
const hexRgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const rgbHex = a => '#' + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('').toUpperCase();
const mezcla = (h, con, t) => { const a = hexRgb(h), b = hexRgb(con); return rgbHex(a.map((v, i) => v + (b[i] - v) * t)); };
function luminancia(h) { return hexRgb(h).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0); }
const contrasteBlanco = h => (1.05) / (luminancia(h) + 0.05);
function temaActual() { const t = Object.assign({}, TEMA_BASE); const g = S.cajas && S.cajas.tema; if (g) for (const k in TEMA_BASE) if (hexOk(g[k])) t[k] = g[k].toUpperCase(); return t; }
let temaBorrador = null, temaAplicado = '';
function aplicarTema(t) {
  const clave = JSON.stringify(t); if (clave === temaAplicado) return; temaAplicado = clave;
  const st = document.documentElement.style;
  for (const k in TEMA_BASE) {
    const c = t[k];
    st.setProperty('--' + k + '-solid', c);
    if (c === TEMA_BASE[k]) { ['', '-700', '-100'].forEach(x => st.removeProperty('--' + k + x)); continue; }
    st.setProperty('--' + k, c); st.setProperty('--' + k + '-100', mezcla(c, '#FFFFFF', 0.9));
    if (k === 'cliente') st.setProperty('--cliente-700', mezcla(c, '#000000', 0.25));
  }
  const m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute('content', t.cliente);
}

/* ---------- Render ---------- */
let rq = null;
function scheduleRender() { if (rq) return; rq = requestAnimationFrame(() => { rq = null; render(); }); }
function render() {
  const a = document.activeElement, fid = a && a.id, s1 = a && a.selectionStart, s2 = a && a.selectionEnd;
  const sc = document.querySelector('.carrusel') ? [...document.querySelectorAll('.carrusel')].map(x => x.scrollLeft) : [];
  const v = vistaActual();
  aplicarTema(temaBorrador || temaActual());
  const app = document.getElementById('app');
  let html = '';
  if (MODE === 'cargando') html = `<div class="split" style="--rol-solid:#451B6E"><div class="lado">${marcaB(40)}<h1>Cargando Al Toque…</h1><span></span></div><div class="form"><div class="card"><p class="muted">Conectando con los datos de la tienda.</p></div></div></div>`;
  else if (v === 'cliente') html = vCliente();
  else if (v === 'cajero') html = vCajero();
  else if (v === 'dueno') html = vDueno();
  else html = vInicio();
  // El botón «Prueba · Medir tarea» se quitó a pedido del equipo (se veía en las tres vistas).
  app.className = (v === 'cajero' || v === 'dueno') ? 'desk-v' : '';
  app.innerHTML = html;
  document.querySelectorAll('.carrusel').forEach((x, i) => { if (sc[i]) x.scrollLeft = sc[i]; });
  if (fid) { const el = document.getElementById(fid); if (el) { el.focus(); try { if (s1 != null) el.setSelectionRange(s1, s2); } catch (e) {} } }
  pintarQR(); tickCuentas();
}
function pintarQR() {
  const el = document.getElementById('qr'); if (!el) return;
  if (window.QRCode) { try { new QRCode(el, {text:el.dataset.txt, width:156, height:156, colorDark:'#1F2430', colorLight:'#ffffff', correctLevel:QRCode.CorrectLevel.M}); el.removeAttribute('title'); } catch (e) {} }
  else el.innerHTML = `<span class="small muted">${esc(el.dataset.txt)}</span>`;
}
function tickCuentas() {
  document.querySelectorAll('[data-hasta]').forEach(el => {
    const ms = Number(el.dataset.hasta) - Date.now();
    if (ms <= 0) { el.textContent = 'vencido'; return; }
    const h = Math.floor(ms / 3600000), m = Math.floor(ms % 3600000 / 60000);
    el.textContent = (h ? h + ' h ' : '') + m + ' min';
  });
  document.querySelectorAll('[data-reloj]').forEach(el => { el.textContent = hora(Date.now()) + ' · ' + diaCorto(new Date()); });
  document.querySelectorAll('[data-crono]').forEach(el => { const sg = Math.floor((Date.now() - Number(el.dataset.crono)) / 1000); el.textContent = Math.floor(sg / 60) + ':' + String(sg % 60).padStart(2, '0'); });
}

function vInicio() {
  const n = Object.keys(S.pedidos).length + Object.keys(S.ventas).length;
  return `<main class="home">
  <div class="row" style="gap:14px"><img src="${LOGO_COLOR}" alt="Al Toque · Minimarket Sarahi" style="height:84px;border-radius:14px"><div class="col" style="gap:2px"><h1 style="font-size:30px;line-height:38px">Sistema Al Toque</h1><span class="muted">Minimarket Sarahi «Señor de Huanca» · Arequipa</span></div></div>
  <p class="muted" style="max-width:660px">Las tres vistas trabajan sobre los mismos datos: lo que el cliente aparta aparece en la caja, y lo que la caja registra lo ve el dueño. Abre cada vista en un dispositivo distinto o en otra pestaña.</p>
  <div class="vistas">
   <button class="vista" style="--c:var(--cliente-solid)" data-act="ir" data-v="cliente">${ico('phone')}<h2>Cliente</h2><p>App del celular: ofertas, apartar por 2 horas, código de recojo, puntos y cupones.</p><span class="go">Abrir vista ${ico('arrowR')}</span></button>
   <button class="vista" style="--c:var(--cajero-solid)" data-act="ir" data-v="cajero">${ico('banknote')}<h2>Cajero</h2><p>Computadora del mostrador: entregar apartados, identificar al cliente, registrar cómo pagó y cerrar caja.</p><span class="go">Abrir vista ${ico('arrowR')}</span></button>
   <button class="vista" style="--c:var(--admin-solid)" data-act="ir" data-v="dueno">${ico('dashboard')}<h2>Dueño</h2><p>Web privada: panel del día, inventario, promociones, reportes, cajeros y pruebas con usuarios.</p><span class="go">Abrir vista ${ico('arrowR')}</span></button>
  </div>
  <div class="modo"><span class="dot ${MODE === 'local' ? 'local' : ''}"></span><div class="col" style="gap:2px">
   ${MODE === 'db' ? `<b>Datos compartidos entre dispositivos</b><span class="muted small">Todo lo que se haga aquí se guarda y se ve al instante en las otras vistas. ${n} movimientos registrados hasta ahora.</span>`
   : `<b>Modo de un solo navegador</b><span class="muted small">Todavía no hay conexión con Firebase (falta la configuración en js/firebase-config.js o no hay internet). Las tres vistas funcionan en pestañas de este mismo navegador, pero no entre dispositivos.</span>`}
   ${loadNote ? `<span class="small" style="color:var(--oferta-700)">${esc(loadNote)}</span>` : ''}
  </div></div>
  <div class="card col" style="gap:8px"><b>Datos de prueba</b>
   <span class="muted small">Catálogo real de la tienda: ${CATALOGO.length} productos en ${CATS.length} categorías. Cliente: Juan Pérez, celular 987 654 321 o código AT-4821, contraseña ${CLAVE_PRUEBA}. Cajera: Avigail, PIN 1234. Administradora: Sra. Kelly Díaz La Cita, clave 2026. Las ventas y los clientes son de prueba.</span>
   <span class="muted small">Al Toque nunca cobra: solo registra si el cliente pagó en efectivo, con POS o con el QR de Yape/Plin del mostrador.</span></div>
 </main>`;
}

/* ===== CLIENTE ===== */
function vCliente() {
  const c = sesCliente && S.clientes[sesCliente];
  if (!c) return `<div class="phone">${cAcceso()}</div>`;
  const u = U.cli;
  let body;
  if (u.sub === 'perfil') body = cPerfil(c);
  else if (u.sub === 'preferencias') body = cPreferencias();
  else if (u.sub === 'apariencia') body = cApariencia();
  else if (u.sub === 'ayuda') body = cAyuda(c);
  else if (u.sub === 'privacidad') body = cPrivacidad();
  else if (u.tab === 'inicio') body = cInicio(c);
  else if (u.tab === 'apartar') body = cApartar(c);
  else if (u.tab === 'carrito') body = cCarrito(c);
  else if (u.tab === 'codigo') body = cCodigo(c);
  else if (u.tab === 'cupones') body = cCupones(c);
  else body = cCompras(c);
  const tabs = [['inicio','home','Inicio'],['apartar','store','Categorías'],['carrito','cart','Carrito'],['codigo','qr','Mi código'],['compras','receipt','Compras']];
  const activo = u.sub || u.tab === 'cupones' ? 'inicio' : u.tab;
  const n = unidadesCarrito(), bump = n !== ultimoCarrito; ultimoCarrito = n;
  lsSet('altoque-carrito', u.carrito);
  return `<div class="phone">${body}
   <nav class="tabs">${tabs.map(t => `<button class="tab ${activo === t[0] ? 'on' : ''}" data-act="cTab" data-t="${t[0]}"><span class="pill">${ico(t[1])}${t[0] === 'carrito' && n ? `<span class="tab-badge ${bump ? 'bump' : ''}">${n}</span>` : ''}</span>${t[2]}</button>`).join('')}</nav>
   ${u.confirmado ? cConfirmado() : ''}${u.cancelar ? cCancelarSheet() : ''}${u.bienvenida ? cBienvenida() : ''}
  </div>`;
}
let ultimoCarrito = 0;
const unidadesCarrito = () => Object.values(U.cli.carrito).reduce((s, v) => s + (v > 0 ? v : 0), 0);
const botonCarrito = () => { const n = unidadesCarrito(); return `<button class="cart-btn" data-act="cTab" data-t="carrito" aria-label="Ver carrito (${n} productos)">${ico('cart')}${n ? `<span class="tab-badge">${n}</span>` : ''}</button>`; };
const cBarS = (titulo, s, extra) => `<div class="c-bar"><button class="back" data-act="cSub" data-s="${s}" aria-label="Volver">${ico('arrowL')}</button><h1 class="grow">${titulo}</h1>${extra || ''}</div>`;
const cBar = (titulo, back) => `<div class="c-bar"><button class="back" data-act="${back || 'cTab'}" data-t="inicio" aria-label="Volver">${ico('arrowL')}</button><h1>${titulo}</h1></div>`;
function cAcceso() {
  const u = U.cli;
  if (u.pant === 'registro') return `${cBar('Crear cuenta', 'cPant')}<form class="login-c" data-form="cRegistro">
    <div class="row" style="gap:10px"><label class="lbl grow">Nombres<input class="input" id="rNom" name="nom" autocomplete="given-name" placeholder="Juan"></label><label class="lbl grow">Apellidos<input class="input" id="rApe" name="ape" autocomplete="family-name" placeholder="Pérez Mamani"></label></div>
    <div class="row" style="gap:10px"><label class="lbl grow">DNI<input class="input" id="rDni" name="dni" inputmode="numeric" maxlength="8" placeholder="8 dígitos"></label><label class="lbl grow">Fecha de nacimiento<input class="input" id="rNac" name="nac" type="date"></label></div>
    <label class="lbl">Celular o correo electrónico<span class="field">${ico('phone')}<input id="rCel" name="cel" placeholder="987 654 321" autocomplete="tel"></span></label>
    <label class="lbl">Contraseña<span class="field">${ico('lock')}<input id="rPass" name="pass" type="password" placeholder="Mínimo 4 caracteres" autocomplete="new-password"></span></label>
    <div class="aviso info">${ico('info')}<span>Al crear tu cuenta recibes tu código personal. Solo sirve para identificarte en caja y sumar puntos. Del DNI solo guardamos los 4 últimos dígitos.</span></div>
    <button class="btn full" type="submit">Crear cuenta</button>
    <p class="small muted" style="text-align:center">¿Ya tienes cuenta? <button class="link" type="button" data-act="cPant" data-p="login">Ingresa</button></p></form>`;
  if (u.pant === 'recuperar') {
    const r = u.rec;
    const pasos = `<span class="chip cli">Paso ${r.paso} de 3</span>`;
    let f;
    if (r.paso === 1) f = `<h2>Recupera tu cuenta</h2><p class="muted">Escribe el celular o correo con el que te registraste y te enviaremos un código de 6 números.</p>
      <label class="lbl">Celular o correo electrónico<span class="field">${ico('phone')}<input id="rcCel" name="cel" value="${esc(r.cel)}" placeholder="987 654 321"></span></label><button class="btn full" type="submit">Enviar código</button>`;
    else if (r.paso === 2) f = `<h2>Ingresa el código</h2><p class="muted">Lo enviamos a ${esc(r.cel)}. Vence en 10 minutos.</p>
      <div class="aviso">${ico('info')}<span>Versión de prueba: no se envían SMS. Tu código es <b>${esc(r.codigo)}</b>.</span></div>
      <label class="lbl">Código de verificación<input class="input num" id="rcCod" name="cod" inputmode="numeric" maxlength="6" placeholder="6 números" style="font-size:22px;letter-spacing:8px;text-align:center"></label><button class="btn full" type="submit">Verificar</button>`;
    else f = `<h2>Nueva contraseña</h2><p class="muted">Usa una que recuerdes fácil y que nadie más sepa.</p>
      <label class="lbl">Nueva contraseña<span class="field">${ico('lock')}<input id="rcP1" name="p1" type="password" autocomplete="new-password"></span></label>
      <label class="lbl">Repite la contraseña<span class="field">${ico('lock')}<input id="rcP2" name="p2" type="password" autocomplete="new-password"></span></label><button class="btn full" type="submit">Guardar contraseña</button>`;
    return `${cBar('Recuperar contraseña', 'cPant')}<form class="login-c" data-form="cRecuperar">${pasos}${f}</form>`;
  }
  return `<form class="login-c" data-form="cLogin" style="padding-top:36px">
    <div class="col" style="align-items:center;gap:6px;text-align:center"><img src="${LOGO_COLOR}" alt="Al Toque · Minimarket Sarahi" style="width:150px"><h1>¡Hola de nuevo!</h1><p class="muted">Ingresa para ver tus puntos y apartar tus productos.</p></div>
    <label class="lbl">Celular o correo electrónico<span class="field">${ico('phone')}<input id="lId" data-in="cli.login.id" value="${esc(u.login.id)}" placeholder="987 654 321" autocomplete="username"></span></label>
    <label class="lbl">Contraseña<span class="field">${ico('lock')}<input id="lPass" data-in="cli.login.clave" value="${esc(u.login.clave)}" type="${u.ver ? 'text' : 'password'}" placeholder="••••••••" autocomplete="current-password"><button type="button" data-act="cVer" aria-label="Mostrar contraseña">${ico(u.ver ? 'eyeOff' : 'eye')}</button></span></label>
    <div style="text-align:right"><button class="link" type="button" data-act="cPant" data-p="recuperar">¿Olvidaste tu contraseña?</button></div>
    <button class="btn full" type="submit">Ingresar</button>
    <p class="small muted" style="text-align:center">¿No tienes cuenta?</p>
    <button class="btn sec full" type="button" data-act="cPant" data-p="registro" style="border-color:var(--texto);color:var(--texto)">Crear cuenta</button>
    <p class="small muted" style="text-align:center">Cuenta de prueba: 987 654 321 · contraseña ${CLAVE_PRUEBA}</p>
    <button class="btn ghost sm" type="button" data-act="ir" data-v="">${ico('arrowL')} Volver a elegir vista</button></form>`;
}
function misApartados(c) { return pedidos().filter(p => p.cliente === c.codigo && estadoPedido(p) === 'apartado').sort((a, b) => a.vence - b.vence); }
function cuponesDe(c) {
  const l = [{id:'canje', titulo:'S/ ' + DESC_CANJE + ' de descuento', det:'Con ' + miles(PUNTOS_CANJE) + ' puntos', listo:c.puntos >= PUNTOS_CANJE, ico:'sparkles'}];
  l.push({id:'cumple', titulo:'Regalo de cumpleaños · S/ ' + CUPON_CUMPLE, det:c.cumple ? 'Válido todo el mes de ' + MESES[Number(c.cumple.split('/')[1]) - 1] : 'Registra tu cumpleaños en tu perfil', listo:esMesCumple(c) && !c.cumpleUsado, ico:'gift'});
  return l;
}
function cInicio(c) {
  const ap = misApartados(c), falta = Math.max(0, PUNTOS_CANJE - c.puntos), cup = cuponesDe(c);
  const ofs = Object.keys(OFERTAS).filter(k => PROD[k]);
  return `<div class="c-fijo">
    <div class="top">${marcaB(28)}<span class="grow"></span>${botonCarrito()}<button class="avatar" data-act="cSub" data-s="perfil" aria-label="Mi perfil">${esc(iniciales(c.nombre))}</button></div>
    <form class="field" data-form="cBuscar">${ico('search')}<input id="hq" name="q" placeholder="¿Qué buscas hoy?" autocomplete="off"></form>
   </div>
   <header class="c-head">
    <div><h1 style="color:#fff">Hola, ${esc(c.nombre.split(' ')[0])}</h1><p class="small row" style="gap:4px;opacity:.9">${ico('pin', '')}Minimarket Sarahi «Señor de Huanca»</p></div>
    <div class="puntos"><div class="row between"><span><span class="big num">${miles(c.puntos)}</span> <span class="muted">puntos</span></span><span class="chip cli">Código ${esc(c.codigo)}</span></div>
     <div class="bar"><i style="width:${Math.min(100, c.puntos / PUNTOS_CANJE * 100)}%"></i></div>
     <span class="small muted">${falta ? `Te faltan ${miles(falta)} puntos para tu descuento de S/ ${DESC_CANJE}` : `Ya puedes canjear ${miles(PUNTOS_CANJE)} puntos por S/ ${DESC_CANJE} de descuento en caja`}</span></div>
   </header>
   <div class="c-body">
   <button class="btn full" data-act="cTab" data-t="codigo">Mostrar mi código en caja</button>
   <div class="accesos"><button class="acceso" data-act="cTab" data-t="apartar"><span class="t" style="background:var(--cliente-100);color:var(--cliente)">${ico('grid')}</span><span><b>Categorías</b><br><span class="small muted">Aparta por ${HORAS_APARTADO} horas</span></span></button>
   <button class="acceso" data-act="cTab" data-t="cupones"><span class="t" style="background:var(--oferta-100);color:var(--oferta-700)">${ico('ticket')}</span><span><b>Cupones</b><br><span class="small muted">${cup.length} disponibles</span></span></button></div>
   ${ap.length ? `<div class="col" style="gap:10px"><h2>Tus apartados</h2>${ap.map(p => tarjetaApartado(p, false)).join('')}</div>` : ''}
   <div class="carrusel">${ofs.map(k => ofertaCard(k)).join('')}</div>
   <div class="dots">${ofs.map((k, i) => `<i class="${i === 0 ? 'on' : ''}"></i>`).join('')}</div>
   <div class="col" style="gap:10px"><div class="row between"><h2>Categorías</h2><button class="link" data-act="cCat" data-c="">Ver todas ${ico('chevronR')}</button></div>
   <div class="carrusel">${CATS.map(k => `<button class="cat-mini" data-act="cCat" data-c="${esc(k)}">${catThumb(k)}${esc(k)}</button>`).join('')}</div></div>
   <div class="col" style="gap:10px"><h2>Ofertas de la semana</h2><div class="card" style="padding:4px 14px">${ofs.map(k => filaProd(PROD[k], U.cli.carrito[k] || 0, 'c')).join('')}</div></div>
   </div>`;
}
function ofertaCard(k) {
  const p = PROD[k], o = OFERTAS[k], pr = precioUnit(k), [ent, dec] = pr.toFixed(2).split('.');
  return `<button class="oferta-card" data-act="cOferta" data-c="${k}"><div class="col grow" style="gap:6px"><span class="chip blanco" style="color:var(--oferta-700);align-self:flex-start">Solo esta semana</span>
   <b style="font-family:var(--f-titulo);font-size:18px;line-height:24px">${esc(p.nombre)}</b>
   ${o.tipo === '2x1' ? `<span class="precio">2 × 1</span><span class="small" style="opacity:.9">Llevas 2 y pagas ${soles(p.precio)}</span>` : `<span class="precio"><sup>S/</sup> ${ent}<sup>.${dec}</sup> <span style="font-size:13px;font-family:var(--f-texto)">${unidadTxt(p.unidad)}</span></span><span class="small" style="opacity:.9">Antes <s>${soles(p.precio)}</s></span>`}</div>
   <div class="foto">${FOTOS[k] ? `<img src="${FOTOS[k]}" alt="">` : ico((CATSTYLE[p.cat] || ['tag'])[0])}</div><span class="sello">${esc(o.tipo === '2x1' ? '2×1' : o.txt)}</span></button>`;
}
function tarjetaApartado(p, cancelar) {
  return `<div class="card col" style="gap:8px;border-color:var(--cliente)"><div class="row between"><span class="small muted">Código de recojo</span><span class="chip cli">${ico('clock')} quedan <span data-hasta="${p.vence}"></span></span></div>
   <div class="row between"><span class="codigo" style="font-size:32px;line-height:40px;color:var(--cliente)">${esc(p.codigo)}</span><b class="num">${soles(p.total)}</b></div>
   <span class="small muted">${p.items.length} producto${p.items.length > 1 ? 's' : ''} · recoge hasta las ${hora(p.vence)} · pagas en caja</span>
   ${cancelar ? `<button class="btn ghost xs" style="align-self:flex-start" data-act="cCancelar" data-id="${esc(p.codigo)}">Cancelar apartado</button>` : ''}</div>`;
}
function filtrar(q, cat, sub) {
  const nq = norm(q).trim();
  return CATALOGO.filter(p => (!cat || p[2] === cat) && (!sub || subcatDe(p[0]) === sub) && (!nq || norm(PROD[p[0]].nombre).includes(nq) || norm(p[1]).includes(nq) || norm(p[0]).includes(nq)));
}
const notaIGV = () => `<span class="chip igv-chip">${ico('receipt')} Precios con IGV (18 %) incluido</span>`;
function cApartar(c) {
  const u = U.cli, buscando = norm(u.q).trim() !== '';
  const verCat = !buscando && u.cat;
  const head = `<div class="c-fijo claro">${verCat ? `<div class="c-bar"><button class="back" data-act="cCatVolver" aria-label="Volver a categorías">${ico('arrowL')}</button><h1 class="grow">${esc(u.subcat || u.cat)}</h1>${botonCarrito()}</div>`
     : cBar('Categorías').replace('<h1>', '<h1 class="grow">').replace('</h1>', '</h1>' + botonCarrito())}
    <div class="buscar"><span class="field">${ico('search')}<input id="cq" data-in="cli.q" value="${esc(u.q)}" placeholder="Busca entre ${miles(CATALOGO.length)} productos" autocomplete="off"></span></div></div>`;
  if (!buscando && !u.cat) {
    return `${head}<div class="c-body">
    <div class="row between"><span class="small muted">${CATS.length} categorías · toca una para ver sus subcategorías</span></div>
    <div class="cat-lista">${CATS.map(k => {
      const ab = u.catAbierta === k, subs = ab ? subcatsDe(k) : [];
      return `<div class="cat-item ${ab ? 'abierta' : ''}"><button class="cat-fila" data-act="cCatToggle" data-c="${esc(k)}" aria-expanded="${ab}">${catThumb(k, 'circ')}<span class="grow"><b>${esc(k)}</b><br><span class="small muted">${CNT[k]} productos</span></span><span class="chev">${ico('chevronR')}</span></button>
      ${ab ? `<div class="subcats"><button class="sub-fila todo" data-act="cSubcat" data-c="${esc(k)}" data-s=""><span class="grow">Ver todo ${esc(k)}</span><span class="small muted">${CNT[k]}</span>${ico('chevronR')}</button>
       ${subs.map(([sb, n]) => `<button class="sub-fila" data-act="cSubcat" data-c="${esc(k)}" data-s="${esc(sb)}"><span class="grow">${esc(sb)}</span><span class="small muted">${n}</span>${ico('chevronR')}</button>`).join('')}</div>` : ''}</div>`;
    }).join('')}</div>
    ${miniCarrito()}</div>`;
  }
  const lista = buscando ? filtrar(u.q, '', '') : filtrar('', u.cat, u.subcat), vis = lista.slice(0, buscando ? 80 : 150);
  const subs = verCat ? subcatsDe(u.cat) : [];
  const titulo = buscando ? `Resultados para «${esc(u.q)}»` : u.subcat ? `${esc(u.cat)} › ${esc(u.subcat)}` : `Todo ${esc(u.cat)}`;
  return `${head}<div class="c-body">
   ${subs.length ? `<div class="chips sub-chips"><button class="${!u.subcat ? 'on' : ''}" data-act="cSubcat" data-c="${esc(u.cat)}" data-s="">Todo</button>${subs.map(([sb]) => `<button class="${u.subcat === sb ? 'on' : ''}" data-act="cSubcat" data-c="${esc(u.cat)}" data-s="${esc(sb)}">${esc(sb)}</button>`).join('')}</div>` : ''}
   <div class="row between wrap" style="gap:6px"><h2>${titulo}</h2><span class="small muted">${miles(lista.length)} producto${lista.length === 1 ? '' : 's'}</span></div>
   ${notaIGV()}
   <div class="card" style="padding:4px 14px">${vis.length ? vis.map(p => filaProd(PROD[p[0]], u.carrito[p[0]] || 0, 'c')).join('') : `<div class="empty" style="margin:12px 0">No encontramos productos con «${esc(u.q)}». Prueba con otra palabra.</div>`}</div>
   ${lista.length > vis.length ? `<p class="small muted">Mostrando ${vis.length} de ${miles(lista.length)}. Escribe una palabra más para encontrar más rápido.</p>` : ''}
   ${miniCarrito()}</div>`;
}
function miniCarrito() {
  const items = mkItems(U.cli.carrito); if (!items.length) return '';
  const n = unidadesCarrito();
  return `<button class="mini-carrito" data-act="cTab" data-t="carrito"><span class="t">${ico('cart')}<span class="tab-badge">${n}</span></span>
   <span class="grow" style="text-align:left"><b>${n} producto${n > 1 ? 's' : ''} en tu carrito</b><br><span class="small" style="opacity:.9">${esc(items[items.length - 1].nombre)} agregado</span></span>
   <span class="col" style="gap:0;align-items:flex-end"><b class="num" style="font-size:17px">${soles(sumItems(items))}</b><span class="small" style="opacity:.9">inc. IGV</span></span>${ico('chevronR')}</button>`;
}
function cCarrito(c) {
  const u = U.cli, items = mkItems(u.carrito), total = sumItems(items), ahorro = ahorroDe(items), n = unidadesCarrito();
  if (!items.length) return `${cBar('Mi carrito')}<div class="c-body"><div class="empty col" style="gap:12px;align-items:center;padding:40px 16px">
    <span class="thumb lg" style="background:var(--cliente-100);color:var(--cliente)">${ico('cart')}</span>
    <b style="color:var(--texto);font-size:17px">Tu carrito está vacío</b><span>Elige productos en Categorías: aquí verás cómo se van sumando y el total al momento.</span>
    <button class="btn" data-act="cTab" data-t="apartar">${ico('grid')} Ver categorías</button></div></div>`;
  const puntos = Math.floor(total);
  return `${cBar('Mi carrito')}<div class="c-body">
   <div class="row between"><span class="chip cli"><span class="vivo"></span> Se actualiza al instante</span><button class="link" data-act="cVaciar" style="color:var(--oferta-700)">Vaciar</button></div>
   <div class="card" style="padding:4px 14px">${items.map(i => `<div class="prod">${thumb(i.codigo)}<div class="grow"><b>${esc(i.nombre)}</b>
     <div class="small muted">${soles(i.precio)} ${unidadTxt(i.unidad)}${i.oferta ? ` · <span style="color:var(--oferta-700)">${esc(i.oferta.tipo === '2x1' ? '2 × 1' : i.oferta.txt)}</span>` : ''}</div>
     <div class="row between" style="margin-top:6px"><div class="qty"><button data-act="cMenos" data-c="${i.codigo}" aria-label="Quitar uno">${ico('minus')}</button><span class="num">${i.cant}</span><button class="plus" data-act="cMas" data-c="${i.codigo}" aria-label="Agregar uno">${ico('plus')}</button></div>
     <b class="num">${soles(subDe(i))}</b></div></div></div>`).join('')}</div>
   <button class="btn sec full" data-act="cTab" data-t="apartar">${ico('plus')} Agregar más productos</button>
   <div class="card col" style="gap:8px"><h2>Resumen</h2>
    <div class="row between"><span class="muted">Productos</span><b>${n}</b></div>
    ${ahorro > 0 ? `<div class="row between"><span class="muted">Ahorro por ofertas</span><b style="color:var(--oferta-700)">− ${soles(ahorro)}</b></div>` : ''}
    <div class="row between"><span class="muted">Op. gravada (sin IGV)</span><span class="num">${soles(opGravada(total))}</span></div>
    <div class="row between"><span class="muted">IGV (18 %)</span><span class="num">${soles(igvDe(total))}</span></div>
    <div class="row between" style="border-top:1px solid var(--borde);padding-top:8px"><span><b style="font-size:17px">Total a pagar en caja</b><br><span class="small muted">IGV incluido</span></span><b class="num" style="font-family:var(--f-titulo);font-size:22px">${soles(total)}</b></div>
    <div class="row between"><span class="muted">Puntos al pagar</span><b style="color:var(--cliente)">+${miles(puntos)}</b></div>
    <span class="small muted">Los precios ya traen el IGV; aquí ves cuánto es. Pagas al recoger: efectivo, POS o QR de Yape/Plin del mostrador. Al Toque no cobra.</span></div>
   <div class="resumen"><div class="aviso" style="padding:8px 12px">${ico('clock')}<span>Lo separamos en el mostrador por ${HORAS_APARTADO} horas.</span></div>
    <button class="btn full" data-act="cApartarYa">Apartar por ${HORAS_APARTADO} horas · ${soles(total)}</button></div></div>`;
}
function filaProd(p, cant, pre) {
  const st = stockDe(p.codigo), o = OFERTAS[p.codigo];
  let precio = p.precio == null ? `<span class="chip al">Precio por definir</span>` : `<span class="precio-rol num">${soles(precioUnit(p.codigo))}</span>${o && o.tipo === 'precio' ? ` <span class="tachado num">${soles(p.precio)}</span>` : ''}`;
  let ctrl;
  if (p.precio == null) ctrl = `<span class="small muted">No disponible</span>`;
  else if (st <= 0) ctrl = `<span class="chip of">Agotado</span>`;
  else if (cant > 0) ctrl = `<div class="qty"><button data-act="${pre}Menos" data-c="${p.codigo}" aria-label="Quitar uno">${ico('minus')}</button><span class="num">${cant}</span><button class="plus" data-act="${pre}Mas" data-c="${p.codigo}" aria-label="Agregar uno">${ico('plus')}</button></div>`;
  else ctrl = `<button class="btn sec sm" data-act="${pre}Mas" data-c="${p.codigo}">Agregar</button>`;
  return `<div class="prod">${thumb(p.codigo)}<div class="grow"><b>${esc(p.nombre)}</b><div>${precio}${p.precio != null ? ' <span class="igv-tag">inc. IGV</span>' : ''} <span class="small ${st <= BAJO ? '' : 'muted'}" style="${st <= BAJO ? 'color:var(--oferta-700)' : ''}">· ${st > 0 ? 'quedan ' + miles(st) : 'sin stock'}</span></div>
   ${o ? `<span class="chip of" style="margin-top:4px">${esc(o.tipo === '2x1' ? '2 × 1 esta semana' : o.txt + ' esta semana')}</span>` : ''}${p.mas18 ? ` <span class="chip of" style="margin-top:4px">+18</span>` : ''}</div>${ctrl}</div>`;
}
function cCategorias() {
  return `${cBar('Categorías', 'cSub')}<div class="c-body">
   <form class="field" data-form="cBuscar">${ico('search')}<input id="catq" name="q" placeholder="Busca entre ${CATALOGO.length} productos" autocomplete="off"></form>
   <span class="small muted">${CATS.length} categorías · toca una para ver sus productos</span>
   <div class="cats3">${CATS.map(k => `<button class="cat-card" data-act="cCat" data-c="${esc(k)}">${catThumb(k)}<b>${esc(k)}</b><span class="small muted">${CNT[k]} productos</span></button>`).join('')}</div></div>`;
}
function cConfirmado() {
  const p = S.pedidos[U.cli.confirmado]; if (!p) return '';
  return `<div class="sheet-bg"><div class="sheet" role="dialog" aria-label="Apartado confirmado"><div class="asa"></div><div class="ok-ico">${ico('check')}</div>
   <h2 style="text-align:center">¡Listo! Tu pedido está apartado</h2><p class="muted" style="text-align:center">Lo separamos en el mostrador de la tienda.</p>
   <div class="recojo"><span class="small" style="color:var(--cliente);font-weight:600">Código de recojo</span><div class="codigo">${esc(p.codigo)}</div><span class="small muted">Díselo al cajero cuando llegues</span></div>
   <div class="col small" style="gap:10px"><div class="row" style="align-items:flex-start">${ico('clock')}<span>Recógelo antes de las ${hora(p.vence)}. Si no llegas, se cancela solo y el stock vuelve al estante.</span></div>
   <div class="row" style="align-items:flex-start">${ico('receipt')}<span>${p.items.length} productos · ${soles(p.total)} (IGV incluido: ${soles(igvDe(p.total))}). Pagas en caja: efectivo, POS o el QR de Yape/Plin del mostrador.</span></div></div>
   <button class="btn full" data-act="cVerCodigo">Ver mi código para la caja</button><button class="link" style="align-self:center;font-size:15px;padding:8px" data-act="cCerrarConf">Seguir comprando</button></div></div>`;
}
function cBienvenida() {
  const c = S.clientes[U.cli.bienvenida]; if (!c) return '';
  return `<div class="sheet-bg"><div class="sheet" role="dialog" aria-label="Bienvenida"><div class="ok-ico">${ico('check')}</div>
   <h2 style="text-align:center">¡Bienvenido, ${esc(c.nombre.split(' ')[0])}!</h2><p class="muted" style="text-align:center">Tu cuenta está lista. Este es tu código personal:</p>
   <div class="recojo"><div class="codigo">${esc(c.codigo)}</div><span class="small muted">Muéstralo en caja para sumar puntos</span></div>
   <div class="aviso info">${ico('info')}<span>Este código solo te identifica. No es un medio de pago.</span></div>
   <button class="btn full" data-act="cBienvenidaOk">Empezar</button></div></div>`;
}
function cCancelarSheet() {
  return `<div class="sheet-bg"><div class="sheet"><h2>¿Cancelar el apartado ${esc(U.cli.cancelar)}?</h2><p class="muted">Los productos vuelven al estante y el código deja de servir.</p>
  <button class="btn danger full" data-act="cCancelarSi">Sí, cancelar</button><button class="btn sec full" data-act="cCancelarNo">No, mantener</button></div></div>`;
}
function cCodigo(c) {
  const ap = misApartados(c);
  return `${cBar('Mi código')}<div class="c-body">
   <div class="card col" style="align-items:center;text-align:center;gap:6px;padding:22px"><div class="qr" id="qr" data-txt="${esc(c.codigo)}"></div><div class="codigo">${esc(c.codigo)}</div>
   <span class="small muted">${esc(c.nombre)} · DNI ••••${esc(c.dniFinal || '')}</span>
   <div class="aviso info" style="text-align:left;margin-top:8px">${ico('info')}<span><b>Este código solo te identifica para sumar puntos. No es un cobro.</b></span></div></div>
   ${ap.map(p => `<div class="aviso" style="padding:12px">${ico('package')}<span><b>Tu apartado ${esc(p.codigo)} ya está separado</b><br>${p.items.length} productos · ${soles(p.total)} · recoge hasta las ${hora(p.vence)} <button class="link" style="color:inherit;text-decoration:underline" data-act="cCancelar" data-id="${esc(p.codigo)}">Cancelar</button></span></div>`).join('')}
   <h2>Cómo pagar en la tienda</h2>
   <div class="row" style="align-items:flex-start"><span class="paso-n">1</span><span><b>Muestra este código al cajero</b><br><span class="small muted">Te reconoce y la compra te suma puntos.</span></span></div>
   <div class="row" style="align-items:flex-start"><span class="paso-n">2</span><span><b>Paga como siempre</b><br><span class="small muted">Efectivo, tarjeta en el POS o el QR de Yape/Plin del mostrador. Al Toque nunca recibe tu dinero.</span></span></div></div>`;
}
function cCupones(c) {
  const l = cuponesDe(c);
  return `${cBar('Mis cupones')}<div class="c-body">
   <p class="muted">Los cupones se aplican en caja: dile al cajero que quieres usarlo al momento de pagar.</p>
   ${l.map(x => `<div class="card row" style="gap:14px;${x.listo ? 'border-color:var(--oferta)' : ''}"><span class="thumb lg" style="background:var(--oferta-100);color:var(--oferta-700)">${ico(x.ico)}</span>
    <div class="grow col" style="gap:4px"><b>${esc(x.titulo)}</b><span class="small muted">${esc(x.det)}</span>
    ${x.id === 'canje' && !x.listo ? `<div class="bar"><i style="width:${Math.min(100, c.puntos / PUNTOS_CANJE * 100)}%"></i></div><span class="small muted">Tienes ${miles(c.puntos)} · te faltan ${miles(PUNTOS_CANJE - c.puntos)}</span>` : ''}</div>
    <span class="chip ${x.listo ? 'of' : ''}">${x.listo ? 'Listo para usar' : 'Aún no'}</span></div>`).join('')}
   <h2>Ofertas de esta semana</h2><div class="card" style="padding:4px 14px">${Object.keys(OFERTAS).map(k => filaProd(PROD[k], U.cli.carrito[k] || 0, 'c')).join('')}</div></div>`;
}
function recomendaciones(c) {
  const vs = comprasDe(c.codigo), cats = {}, ya = new Set();
  vs.forEach(v => v.items.forEach(i => { ya.add(i.codigo); const p = PROD[i.codigo]; if (p) cats[p.cat] = (cats[p.cat] || 0) + i.cant; }));
  const top = Object.entries(cats).sort((a, b) => b[1] - a[1]).map(x => x[0]);
  const cand = Object.keys(OFERTAS).filter(k => top.includes(PROD[k].cat) && !ya.has(k));
  top.forEach(cat => CATALOGO.filter(p => p[2] === cat && !ya.has(p[0]) && p[3] != null && stockDe(p[0]) > 0).slice(0, 3).forEach(p => cand.push(p[0])));
  return [...new Set(cand)].slice(0, 3);
}
function cCompras(c) {
  const vs = comprasDe(c.codigo), ultima = vs[0];
  const ps = pedidos().filter(p => p.cliente === c.codigo && ['vencido', 'cancelado'].includes(estadoPedido(p))).sort((a, b) => b.creado - a.creado);
  const falta = Math.max(0, PUNTOS_CANJE - c.puntos), rec = recomendaciones(c);
  return `${cBar('Mis compras')}<div class="c-body">
   <div class="perfil-card" style="gap:10px"><div class="row between"><span><b style="font-family:var(--f-titulo);font-size:30px;line-height:36px" class="num">${miles(c.puntos)}</b> puntos</span>${ultima && hoy(ultima.ts) && ultima.puntos ? `<span class="chip blanco">+${ultima.puntos} por tu compra de hoy</span>` : ''}</div>
   <div class="bar" style="background:rgba(255,255,255,.25)"><i style="width:${Math.min(100, c.puntos / PUNTOS_CANJE * 100)}%;background:#fff"></i></div>
   <span class="small" style="opacity:.9">${falta ? `Te faltan ${miles(falta)} puntos para tu descuento de S/ ${DESC_CANJE}` : `Ya puedes canjear tu descuento de S/ ${DESC_CANJE} en caja`}</span></div>
   <h2>Resumen de compras</h2>${vs.length ? vs.map(v => `<div class="card col" style="gap:6px"><div class="row between"><span><b>${hoy(v.ts) ? 'Hoy' : new Date(v.ts).toLocaleDateString('es-PE', {day:'numeric', month:'short'})} · ${hora(v.ts)}</b><br><span class="small muted">${v.pedido ? 'Apartado ' + esc(v.pedido) : 'Compra en mostrador'} · Caja 1</span></span><b class="num" style="font-family:var(--f-titulo);font-size:18px">${soles(v.total)}</b></div>
    ${v.items.map(i => `<div class="row between small"><span>${esc(cantTxt(i.cant, i.unidad))} × ${esc(i.nombre)}</span><span class="num muted">${soles(subDe(i))}</span></div>`).join('')}
    <div class="row between small muted"><span>IGV incluido (18 %)</span><span class="num">${soles(igvDe(v.total))}</span></div>
    <div class="row wrap" style="gap:6px">${v.puntos ? `<span class="chip caj">+${v.puntos} puntos</span>` : ''}${v.canje ? `<span class="chip of">−${miles(PUNTOS_CANJE)} puntos canjeados</span>` : ''}${v.cumple ? `<span class="chip of">Cupón de cumpleaños</span>` : ''}<span class="chip">Pagado en ${esc(metodoTxt(v.metodo))}</span></div></div>`).join('') : `<div class="empty">Todavía no tienes compras registradas. Cuando pagues en caja con tu código, aparecerán aquí.</div>`}
   ${rec.length ? `<div class="col" style="gap:8px"><h2 class="row" style="gap:6px">${ico('sparkles')} Recomendaciones para ti</h2><span class="small muted">Según lo que sueles llevar, no por una encuesta.</span>
    <div class="card" style="padding:4px 14px">${rec.map(k => filaProd(PROD[k], U.cli.carrito[k] || 0, 'c')).join('')}</div></div>` : ''}
   ${ps.length ? `<div class="col" style="gap:8px"><h2>Apartados no recogidos</h2>${ps.map(p => `<div class="row between small card"><span>${esc(p.codigo)} · ${fecha(p.creado)}</span><span class="chip">${estadoPedido(p) === 'vencido' ? 'Venció' : 'Cancelado'}</span></div>`).join('')}</div>` : ''}</div>`;
}
function cPerfil(c) {
  const n = comprasDe(c.codigo).length, cup = cuponesDe(c);
  return `${cBar('Mi perfil', 'cSub')}<div class="c-body">
   <div class="perfil-card"><div class="row"><span class="avatar" style="width:52px;height:52px;font-size:16px">${esc(iniciales(c.nombre))}</span><span><b style="font-family:var(--f-titulo);font-size:20px;line-height:26px">${esc(c.nombre)}</b><br><span class="small" style="opacity:.9">Cliente de Minimarket Sarahi · ${n} compra${n === 1 ? '' : 's'}</span></span></div>
    <div class="stats3"><div><b class="num">${miles(c.puntos)}</b><span class="small">puntos</span></div><div><b>${cup.length}</b><span class="small">cupones</span></div><div><b>${esc(c.codigo)}</b><span class="small">tu código</span></div></div></div>
   <div class="card" style="padding:0 6px">
    <button class="menu-li" data-act="cTab" data-t="codigo"><span class="t">${ico('qr')}</span><span class="grow"><b>Mi código</b><br><span class="small muted">${esc(c.codigo)} · para identificarte en caja</span></span>${ico('chevronR')}</button>
    <button class="menu-li" data-act="cTab" data-t="compras"><span class="t">${ico('receipt')}</span><span class="grow"><b>Mis compras y puntos</b><br><span class="small muted">Tu historial y recomendaciones</span></span>${ico('chevronR')}</button>
    <button class="menu-li" data-act="cTab" data-t="cupones"><span class="t" style="background:var(--oferta-100);color:var(--oferta-700)">${ico('ticket')}</span><span class="grow"><b>Mis cupones</b><br><span class="small muted">${cup.filter(x => x.listo).length} listos para usar</span></span>${ico('chevronR')}</button>
    <button class="menu-li" data-act="cSub" data-s="categorias"><span class="t">${ico('grid')}</span><span class="grow"><b>Categorías</b><br><span class="small muted">${CATALOGO.length} productos en ${CATS.length} categorías</span></span>${ico('chevronR')}</button>
    <button class="menu-li" data-act="cSub" data-s="preferencias"><span class="t">${ico('sliders')}</span><span class="grow"><b>Preferencias y legal</b><br><span class="small muted">Apariencia, ayuda y privacidad</span></span>${ico('chevronR')}</button></div>
   <div class="card col" style="gap:10px"><h2>Mis datos</h2>
    <div class="row between"><span class="muted">Celular o correo</span><b>${esc(c.celular || c.correo || '—')}</b></div>
    <div class="row between"><span class="muted">DNI</span><b>••••${esc(c.dniFinal || '')}</b></div>
    <div class="row between"><span class="muted">Cumpleaños</span><b>${esc(cumpleTxt(c.cumple))}</b></div>
    <div class="row between"><span class="muted">Avisarme de ofertas y apartados</span><button class="switch ${U.cli.avisos ? 'on' : ''}" data-act="cAvisos" role="switch" aria-checked="${U.cli.avisos}" aria-label="Avisarme de ofertas y apartados"></button></div></div>
   <button class="btn ghost full" data-act="cSalir" style="color:var(--oferta-700)">${ico('logout')} Cerrar sesión</button></div>`;
}
function cPreferencias() {
  const m = MODOS.find(x => x[0] === modoVista) || MODOS[0];
  return `${cBarS('Preferencias y legal', 'perfil')}<div class="c-body">
   <div class="card" style="padding:0 6px">
    <button class="menu-li" data-act="cSub" data-s="apariencia"><span class="t">${ico(modoVista === 'oscuro' ? 'moon' : 'sun')}</span><span class="grow"><b>Apariencia</b><br><span class="small muted">Modo ${esc(m[2].toLowerCase())}</span></span>${ico('chevronR')}</button>
    <button class="menu-li" data-act="cSub" data-s="ayuda"><span class="t">${ico('help')}</span><span class="grow"><b>Ayuda y soporte</b><br><span class="small muted">Preguntas frecuentes y cómo pedir ayuda</span></span>${ico('chevronR')}</button>
    <button class="menu-li" data-act="cSub" data-s="privacidad"><span class="t">${ico('shield')}</span><span class="grow"><b>Políticas de privacidad</b><br><span class="small muted">Qué datos guardamos y para qué</span></span>${ico('chevronR')}</button></div>
   <p class="small muted" style="text-align:center">Al Toque · Minimarket Sarahi «Señor de Huanca» · Arequipa</p></div>`;
}
function cApariencia() {
  return `${cBarS('Apariencia', 'preferencias')}<div class="c-body">
   <p class="muted">Elige cómo quieres ver la app. Se guarda en este dispositivo.</p>
   <div class="col modos" role="radiogroup" aria-label="Apariencia" style="gap:10px">${MODOS.map(([id, ic, t, d]) => `<button class="modo-op ${modoVista === id ? 'on' : ''}" data-act="cModo" data-m="${id}" role="radio" aria-checked="${modoVista === id}">
     <span class="muestra ${id}"><i></i><i></i><i></i></span><span class="grow"><b class="row" style="gap:6px">${ico(ic)} ${t}</b><span class="small muted">${d}</span></span><span class="radio"></span></button>`).join('')}</div>
   <div class="aviso info">${ico('info')}<span>Los colores de la tienda (morado, verde y azul) se mantienen; solo cambia el fondo y el texto.</span></div></div>`;
}
const PREGUNTAS = [
  ['¿Cómo aparto mis productos?', `Entra a <b>Categorías</b>, elige una categoría y luego una subcategoría. Toca <b>Agregar</b> en lo que quieras llevar y revisa todo en <b>Carrito</b>. Al final toca <b>Apartar por ${HORAS_APARTADO} horas</b> y te damos un código de recojo que empieza con R.`],
  ['¿Cuánto tiempo me guardan el pedido?', `${HORAS_APARTADO} horas. Si no llegas a tiempo, el apartado se cancela solo y los productos vuelven al estante. También puedes cancelarlo tú desde <b>Mi código</b>.`],
  ['¿Cómo pago?', `Siempre en la caja de la tienda: en efectivo, con tarjeta en el POS o con el QR de Yape/Plin del mostrador. <b>Al Toque nunca cobra</b> ni te pide datos de tu tarjeta.`],
  ['¿Los precios incluyen IGV?', `Sí. Todos los precios ya tienen el IGV (18 %) incluido. En el carrito te mostramos cuánto es la operación gravada y cuánto es el IGV, pero el total que pagas no cambia.`],
  ['¿Para qué sirve mi código?', `Tu código personal (empieza con AT) solo te identifica en caja para sumar puntos. No es un medio de pago. El código de recojo (empieza con R) es el de cada apartado.`],
  ['¿Cómo gano y uso mis puntos?', `Ganas 1 punto por cada sol entero que pagas. Con ${miles(PUNTOS_CANJE)} puntos tienes S/ ${DESC_CANJE} de descuento, y en tu cumpleaños recibes un cupón de S/ ${CUPON_CUMPLE}. Dile al cajero que quieres usarlos al pagar.`],
  ['Olvidé mi contraseña', `En la pantalla de ingreso toca <b>¿Olvidaste tu contraseña?</b> y sigue los 3 pasos con tu celular o correo.`],
];
function cAyuda(c) {
  return `${cBarS('Ayuda y soporte', 'preferencias')}<div class="c-body">
   <h2>Preguntas frecuentes</h2>
   <div class="card faq" style="padding:0 14px">${PREGUNTAS.map(([q, a]) => `<details><summary><span class="grow">${q}</span>${ico('chevronD')}</summary><p>${a}</p></details>`).join('')}</div>
   <h2>¿Necesitas más ayuda?</h2>
   <div class="card col" style="gap:10px">
    <div class="row" style="align-items:flex-start">${ico('store')}<span><b>Acércate al mostrador</b><br><span class="small muted">En el Minimarket Sarahi «Señor de Huanca» te ayudan con tu cuenta, tus puntos o un apartado.</span></span></div>
    <div class="row" style="align-items:flex-start">${ico('qr')}<span><b>Ten a la mano tu código</b><br><span class="small muted">Dile al cajero tu código ${esc(c.codigo)} para que encuentre tu cuenta rápido.</span></span></div>
    <button class="btn sec full" data-act="cTab" data-t="codigo">${ico('qr')} Ver mi código</button></div></div>`;
}
const POLITICA = [
  ['Quién cuida tus datos', 'El Minimarket Sarahi «Señor de Huanca» (Arequipa) es responsable de los datos que guardas en Al Toque. Los tratamos según la Ley N.° 29733, Ley de Protección de Datos Personales del Perú, y su reglamento.'],
  ['Qué datos guardamos', 'Tus nombres y apellidos, tu celular o correo, los 4 últimos dígitos de tu DNI (nunca el número completo), tu fecha de nacimiento, y lo que compras o apartas con tu código: productos, montos, puntos y cupones.'],
  ['Para qué los usamos', 'Para reconocerte en caja y sumar tus puntos, separar tus apartados por 2 horas, darte el cupón de cumpleaños, mostrarte recomendaciones según lo que sueles llevar y, solo si lo activas, avisarte de ofertas.'],
  ['Lo que nunca guardamos', 'Datos de tarjetas, cuentas bancarias ni claves de Yape o Plin. Al Toque no cobra: solo registra cómo pagaste en la caja.'],
  ['Cámara de la tienda', 'La cámara solo cuenta cuántas personas hay en la cola para atender mejor. No reconoce rostros ni se une a tu cuenta.'],
  ['Con quién los compartimos', 'Con nadie para publicidad. Se guardan en un servicio de nube (Google Firebase) que solo usa la tienda para que la app funcione.'],
  ['Tus derechos', 'Puedes pedir ver, corregir o borrar tus datos, u oponerte a que los usemos (derechos ARCO). Pídelo en el mostrador de la tienda con tu código. Si borras tu cuenta, pierdes tus puntos.'],
];
function cPrivacidad() {
  return `${cBarS('Políticas de privacidad', 'preferencias')}<div class="c-body">
   <div class="aviso info">${ico('shield')}<span>Resumen en palabras simples de cómo Al Toque usa tus datos. Última actualización: diciembre de 2026.</span></div>
   ${POLITICA.map(([t, d], i) => `<div class="card col" style="gap:6px"><b class="row" style="gap:8px"><span class="paso-n">${i + 1}</span>${t}</b><span class="small" style="color:var(--texto2);font-size:13px;line-height:19px">${d}</span></div>`).join('')}
   <p class="small muted">Texto modelo del prototipo académico. Antes de usarlo con clientes reales, la tienda debe revisarlo con un asesor.</p></div>`;
}
const metodoTxt = m => ({efectivo:'efectivo', pos:'tarjeta (POS)', yape:'Yape / Plin'})[m] || m;
const metodoCorto = m => ({efectivo:'Efectivo', pos:'Tarjeta (POS)', yape:'Yape / Plin'})[m] || m;

/* ===== Escritorio: piezas comunes ===== */
function side(rolTxt, menu, act, foot) {
  return `<aside class="side"><div class="brand">${marcaB(30)}</div><div class="sub">${rolTxt}</div>
   ${menu.map(m => `<button class="mi ${m.on ? 'on' : ''}" data-act="${act}" data-s="${m.id}">${ico(m.ico)}${m.txt}${m.badge ? `<span class="badge">${m.badge}</span>` : ''}</button>`).join('')}
   <div class="foot">${foot}</div></aside>`;
}
const mHead = (t, sub, extra) => `<div class="m-head"><div><h1>${t}</h1>${sub ? `<p>${sub}</p>` : ''}</div>${extra || `<span class="reloj">${ico('clock')}<span data-reloj></span></span>`}</div>`;
function splitLogin(rol, titulo, texto, form) {
  return `<div class="split" style="--rol:var(--${rol});--rol-100:var(--${rol}-100);--rol-solid:var(--${rol}-solid)">
   <div class="lado">${marcaB(40)}<div class="col" style="gap:12px"><h1>${titulo}</h1><p style="opacity:.9;max-width:420px">${texto}</p></div><span class="small" style="opacity:.8">Minimarket Sarahi «Señor de Huanca» · Arequipa</span></div>
   <div class="form">${form}</div></div>`;
}

/* ===== CAJERO ===== */
function vCajero() {
  const u = U.caj;
  if (!sesCajero) {
    const pin = u.pin;
    return splitLogin('cajero', 'Caja del mostrador', 'Entrega los apartados, identifica al cliente para sumar puntos y registra cómo pagó. Al Toque no toca el dinero.',
     `<form class="card" data-form="kLogin"><h2>Ingreso del cajero</h2><span class="muted small">Elige tu nombre y escribe tu PIN de 4 números.</span>
      <div class="row wrap" style="gap:8px">${CAJEROS.map(k => `<button type="button" class="chip ${u.quien === k.id ? 'caj' : ''}" style="padding:6px 12px;border:1.5px solid ${u.quien === k.id ? 'var(--cajero)' : 'var(--borde)'}" data-act="kQuien" data-q="${k.id}"><span class="avatar solid" style="width:22px;height:22px;font-size:10px">${esc(iniciales(k.nombre))}</span>${esc(k.nombre)}</button>`).join('')}</div>
      <label class="lbl">PIN<input class="input num" id="kPin" data-in="caj.pin" value="${esc(pin)}" type="password" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="••••" style="font-size:24px;letter-spacing:14px;text-align:center"></label>
      <div class="pin-dots" aria-hidden="true">${[0, 1, 2, 3].map(i => `<i class="${pin.length > i ? 'on' : ''}">${pin.length > i ? '•' : ''}</i>`).join('')}</div>
      <button class="btn full" type="submit">Ingresar</button><p class="small muted">PIN de prueba: 1234.</p>
      <button class="btn ghost sm" type="button" data-act="ir" data-v="">${ico('arrowL')} Volver a elegir vista</button></form>`);
  }
  const cj = caja();
  if (!cj.abierta) return splitLogin('cajero', 'Abrir caja', `Hola, ${esc(sesCajero.nombre)}. Cuenta el efectivo con el que empiezas el turno: el sistema lo usa para cuadrar la caja al cierre.`,
    `<form class="card" data-form="kAbrir"><h2>Apertura · Caja 1</h2>
     <label class="lbl">Efectivo inicial en caja (S/)<input class="input num" id="kFondo" name="fondo" inputmode="decimal" value="150.00" style="font-size:22px;font-family:var(--f-titulo)"></label>
     <div class="billetes">${[100, 150, 200].map(n => `<button type="button" data-act="kFondo" data-n="${n}">S/ ${n}</button>`).join('')}</div>
     <button class="btn full" type="submit">Abrir caja</button><button class="btn ghost sm" type="button" data-act="kSalir">Cambiar de cajero</button></form>`);
  const activos = pedidos().filter(p => estadoPedido(p) === 'apartado');
  const menu = [{id:'nueva', ico:'cart', txt:'Nueva venta'}, {id:'identificar', ico:'scan', txt:'Identificar cliente'}, {id:'cobro', ico:'banknote', txt:'Cobro'}, {id:'apartados', ico:'package', txt:'Pedidos apartados', badge:activos.length}, {id:'stock', ico:'search', txt:'Consulta de stock'}, {id:'cierre', ico:'archive', txt:'Cierre de caja'}].map(m => Object.assign(m, {on:u.sec === m.id}));
  const main = {apartados:kApartados, nueva:kNueva, identificar:kIdentificar, cobro:kCobro, stock:kStock, cierre:kCierre}[u.sec](activos);
  const turno = new Date(cj.apertura).getHours() < 14 ? 'mañana' : 'tarde';
  return `<div class="desk" style="--rol:var(--cajero);--rol-100:var(--cajero-100);--rol-solid:var(--cajero-solid)">
   ${side('Cajero · Caja 1', menu, 'kSec', `<span class="avatar">${esc(iniciales(sesCajero.nombre))}</span><span class="who"><b>${esc(sesCajero.nombre)}</b><br>Turno ${turno} · desde ${hora(cj.apertura)}</span><button data-act="kSalir">Salir</button>`)}
   <main class="main">${loadNote ? `<div class="aviso">${esc(loadNote)}</div>` : ''}${main}</main>
   ${u.exito ? kExito() : ''}</div>`;
}
function itemsFlujo() {
  const f = U.caj.flujo; if (!f) return [];
  if (f.pedido) { const p = S.pedidos[f.pedido]; return p ? p.items : []; }
  return mkItems(U.caj.venta);
}
function stepBar(paso) {
  const f = U.caj.flujo, items = itemsFlujo(), tot = sumItems(items);
  const cli = f && f.cliente && S.clientes[f.cliente];
  const txt = f.pedido ? `Pedido ${esc(f.pedido)} · ${items.length} productos · ${soles(tot)}` : `Venta en mostrador · ${items.length} productos · ${soles(tot)}`;
  return `<div class="stepbar"><span class="t">${ico(f.pedido ? 'package' : 'cart')}</span><b class="small" style="font-size:13px">${txt}${paso === 2 && cli ? ` · ${esc(cli.nombre)} · suma +${Math.floor(tot)} puntos` : ''}</b>
   <div class="steps"><span class="n ${paso === 1 ? 'on' : 'ok'}">${paso === 1 ? '1' : ico('check')}</span><span>Identificar</span><span class="line" style="${paso === 1 ? 'background:var(--borde)' : ''}"></span><span class="n ${paso === 2 ? 'on' : ''}">2</span><span class="${paso === 2 ? '' : 'gris'}">Cobrar</span></div></div>`;
}
function kApartados(activos) {
  const u = U.caj, nq = norm(u.q).replace(/[\s-]/g, '');
  const match = p => !nq || norm(p.codigo).replace('-', '').includes(nq) || norm(p.clienteNombre).replace(/\s/g, '').includes(nq);
  const lista = activos.filter(match).sort((a, b) => a.vence - b.vence);
  const venc = pedidos().filter(p => estadoPedido(p) === 'vencido' && hoy(p.vence)).filter(match);
  const sel = u.sel && S.pedidos[u.sel];
  const fila = (p, off) => `<button class="ped ${u.sel === p.codigo ? 'sel' : ''} ${off ? 'off' : ''}" ${off ? 'disabled' : `data-act="kSel" data-id="${esc(p.codigo)}"`}><span><span class="cod">${esc(p.codigo)}</span><br><span class="small muted">código de recojo</span></span>
    <span class="grow"><b>${esc(p.clienteNombre)}</b><br><span class="small muted">${p.items.length} productos · apartado ${hora(p.creado)}</span></span>
    ${off ? `<span class="chip">Venció ${hora(p.vence)} · stock devuelto</span>` : `<span class="chip al">Vence ${hora(p.vence)} · <span data-hasta="${p.vence}"></span></span>`}<b class="num">${soles(p.total)}</b></button>`;
  return `${mHead('Pedidos apartados', 'Lo que los clientes reservaron desde la app. Se entrega contra el código de recojo.')}
   <div class="grid2"><div class="col">
    <label class="lbl">Buscar por código de recojo<span class="field">${ico('search')}<input id="kq" data-in="caj.q" value="${esc(u.q)}" placeholder="R-315 o nombre del cliente" autocomplete="off"></span></label>
    <span class="small muted strong">Activos (${lista.length})</span>
    ${lista.length ? lista.map(p => fila(p, false)).join('') : `<div class="empty">${activos.length ? 'Ningún pedido coincide con «' + esc(u.q) + '».' : 'No hay pedidos por recoger. Cuando un cliente aparte desde su celular, aparecerá aquí al instante.'}</div>`}
    ${venc.length ? `<span class="small muted strong">Vencidos hoy (${venc.length})</span>${venc.map(p => fila(p, true)).join('')}` : ''}
   </div><div>${sel && estadoPedido(sel) === 'apartado' ? `<div class="card col" style="gap:12px"><div class="row between"><h2>Pedido ${esc(sel.codigo)}</h2><span class="chip caj">Separado en mostrador</span></div>
     <span class="small muted">${esc(sel.clienteNombre)} · apartado ${hora(sel.creado)} · vence ${hora(sel.vence)}</span>
     <div>${sel.items.map(i => `<div class="linea">${thumb(i.codigo)}<span class="grow">${esc(cantTxt(i.cant, i.unidad))} × ${esc(i.nombre)}</span><b class="num">${soles(subDe(i))}</b></div>`).join('')}</div>
     <div class="row between" style="border-top:1px solid var(--borde);padding-top:10px"><b>Total a cobrar</b><b class="num" style="font-family:var(--f-titulo);font-size:20px">${soles(sel.total)}</b></div>
     <span class="small muted row" style="gap:6px">${ico('info')} Apartar no es pagar: se cobra al entregar.</span>
     <button class="btn full" data-act="kEntregar" data-id="${esc(sel.codigo)}">Entregar y cobrar</button></div>`
     : `<div class="empty">Elige un pedido de la lista para entregarlo y cobrarlo.</div>`}</div></div>`;
}
function sinFlujo(t) {
  return `${mHead(t, 'Primero elige un pedido apartado o arma una venta en mostrador.')}<div class="empty col" style="align-items:center">${ico('cart')}<span>No hay ninguna venta en curso.</span>
   <div class="row"><button class="btn sm" data-act="kSec" data-s="apartados">Ver pedidos apartados</button><button class="btn sec sm" data-act="kSec" data-s="nueva">Nueva venta</button></div></div>`;
}
function clientesRecientes() {
  const vistos = [], out = [];
  ventas().forEach(v => { if (v.cliente && !vistos.includes(v.cliente) && S.clientes[v.cliente]) { vistos.push(v.cliente); out.push(S.clientes[v.cliente]); } });
  Object.values(S.clientes).forEach(c => { if (!vistos.includes(c.codigo)) out.push(c); });
  return out;
}
function kIdentificar() {
  const u = U.caj, f = u.flujo; if (!f) return sinFlujo('Identificar cliente');
  const tot = sumItems(itemsFlujo());
  const cli = f.cliente && S.clientes[f.cliente];
  const nq = norm(u.bq).trim();
  const res = nq ? Object.values(S.clientes).filter(c => norm(c.nombre).includes(nq) || norm(c.codigo).replace('-', '').includes(nq.replace('-', '')) || (c.celular || '').replace(/\D/g, '').includes(nq.replace(/\D/g, '') || '§') || (c.dniFinal && nq.replace(/\D/g, '').endsWith(c.dniFinal))).slice(0, 6) : clientesRecientes().filter(c => !cli || c.codigo !== cli.codigo).slice(0, 4);
  const filaC = c => { const n = comprasDe(c.codigo).length; return `<div class="card row" style="padding:10px 14px"><span class="avatar soft">${esc(iniciales(c.nombre))}</span><span class="grow"><b>${esc(c.nombre)}</b><br><span class="small muted">DNI ••••${esc(c.dniFinal || '')} · ${n} compra${n === 1 ? '' : 's'}</span></span><span class="chip">${miles(c.puntos)} puntos</span><button class="btn sec sm" data-act="kElegirCli" data-c="${esc(c.codigo)}">Seleccionar</button></div>`; };
  return `${mHead('Identificar cliente', 'Paso 1 de 2 · El cliente muestra su código o dicta su DNI. Sirve para sumar puntos, no para cobrar.')}${stepBar(1)}
   <div class="card col"><span class="lbl">Buscar por DNI, teléfono, nombre o código</span>
    <div class="row wrap"><span class="field grow" style="min-width:220px">${ico('search')}<input id="kbq" data-in="caj.bq" value="${esc(u.bq)}" placeholder="Ej. 45872103, AT-4821 o Juan" autocomplete="off"></span>
    <button class="btn sec" data-act="kEscanear">${ico('scan')} Escanear código</button><button class="btn sec" data-act="kNuevoCli">${ico('userPlus')} Registrar cliente nuevo</button></div>
    ${u.nuevo ? `<form class="col" data-form="kRegistrar" style="border-top:1px solid var(--borde);padding-top:12px"><b>Cliente nuevo</b><div class="row wrap"><input class="input grow" style="min-width:180px" id="knNom" name="nom" placeholder="Nombres y apellidos"><input class="input" style="width:170px" id="knCel" name="cel" inputmode="tel" placeholder="Celular (9 dígitos)"><input class="input" style="width:150px" id="knDni" name="dni" inputmode="numeric" maxlength="8" placeholder="DNI"></div><div class="row"><button class="btn sm" type="submit">Crear y seleccionar</button><button class="btn ghost sm" type="button" data-act="kNuevoCli">Cancelar</button></div></form>` : ''}</div>
   ${cli ? `<span class="small muted strong">${f.pedido && S.pedidos[f.pedido] && S.pedidos[f.pedido].cliente === cli.codigo ? 'Cliente del apartado' : 'Resultado'}</span>
    <div class="cli-res"><span class="avatar solid">${esc(iniciales(cli.nombre))}</span><span class="grow"><b style="font-family:var(--f-titulo);font-size:18px">${esc(cli.nombre)}</b> <span class="small" style="color:var(--cajero);font-weight:600;margin-left:6px">Código ${esc(cli.codigo)} leído</span><br><span class="small muted">DNI ••••${esc(cli.dniFinal || '')} · ${comprasDe(cli.codigo).length} compras</span></span>
     <span class="r"><b class="num">${miles(cli.puntos)} puntos</b><br><span class="small" style="color:var(--cajero)">+${Math.floor(tot)} con esta compra</span></span><button class="btn" data-act="kAcobrar">Confirmar y cobrar</button></div>` : ''}
   ${res.length ? `<span class="small muted strong">${nq ? 'Coincidencias' : 'Clientes recientes'}</span>${res.map(filaC).join('')}` : nq ? `<div class="empty">No encontramos a «${esc(u.bq)}». Puedes registrarlo como cliente nuevo o seguir sin identificar.</div>` : ''}
   <div class="aviso gris row between"><span class="row" style="gap:8px">${ico('info')}Identificar no es cobrar: aquí solo se registra quién compra. El pago va en el paso 2.</span><button class="link" data-act="kSinIdent">Continuar sin identificar</button></div>`;
}
function kCobro() {
  const u = U.caj, f = u.flujo; if (!f) return sinFlujo('Cobro');
  const items = itemsFlujo(); if (!items.length) return sinFlujo('Cobro');
  const sub = sumItems(items), cli = f.cliente && S.clientes[f.cliente];
  const puedeCanje = cli && cli.puntos >= PUNTOS_CANJE && sub > DESC_CANJE, puedeCumple = cli && esMesCumple(cli) && !cli.cumpleUsado && sub > CUPON_CUMPLE;
  const desc = (puedeCanje && u.canje ? DESC_CANJE : 0) + (puedeCumple && u.cumple ? CUPON_CUMPLE : 0);
  const total = r2(Math.max(0, sub - desc));
  const rec = parseFloat(String(u.recibido).replace(',', '.'));
  const vuelto = !isNaN(rec) ? r2(rec - total) : null;
  const mas18 = items.some(i => PROD[i.codigo]?.mas18);
  const bills = [10, 20, 50, 100, 200].filter(b => b >= total).slice(0, 3);
  return `${mHead('Cobro', 'Paso 2 de 2 · La app registra cómo se pagó; el dinero nunca pasa por ella.')}${stepBar(2)}
   <div class="grid2"><div class="card col" style="gap:14px">
    <div><span class="small muted strong">Total a cobrar</span><div class="total-big num">${soles(total)}</div>${desc ? `<span class="small muted">Subtotal ${soles(sub)} · descuentos −${soles(desc)}</span>` : ''}</div>
    <div class="col" style="gap:8px"><span class="lbl">Método de pago</span><div class="seg3">${[['efectivo','banknote','Efectivo'],['pos','card','Tarjeta (POS)'],['yape','phone','Yape / Plin (QR)']].map(m => `<button class="${u.metodo === m[0] ? 'on' : ''}" data-act="kMetodo" data-m="${m[0]}">${ico(m[1])}${m[2]}${u.metodo === m[0] ? ico('checkCircle') : ''}</button>`).join('')}</div></div>
    ${u.metodo === 'efectivo' ? `<div class="row" style="align-items:flex-end"><label class="lbl grow">Monto recibido<span class="field" style="border-color:var(--cajero)"><span style="color:var(--texto)">S/</span><input id="kRec" data-in="caj.recibido" value="${esc(u.recibido)}" inputmode="decimal" placeholder="0.00" class="num"></span></label>
      <label class="lbl grow">Vuelto (lo calcula el sistema)<div class="vuelto-box num ${vuelto != null && vuelto < 0 ? 'mal' : ''}">${vuelto == null ? '—' : vuelto < 0 ? 'Faltan ' + soles(-vuelto) : soles(vuelto)}</div></label></div>
      <div class="billetes"><span class="small muted">Billetes:</span><button class="${rec === total ? 'on' : ''}" data-act="kBillete" data-n="${total}">Exacto</button>${bills.map(b => `<button class="${rec === b ? 'on' : ''}" data-act="kBillete" data-n="${b}">S/ ${b}</button>`).join('')}</div>`
    : `<div class="aviso info">${ico('info')}<span>${u.metodo === 'pos' ? 'El cliente paga con tarjeta en el POS de la tienda.' : 'El cliente escanea el QR de Yape/Plin pegado en el mostrador.'} Confirma que el pago llegó antes de registrar.</span></div>`}
    ${puedeCanje ? `<label class="aviso info" style="cursor:pointer"><input type="checkbox" id="kCanje" data-chk="caj.canje" ${u.canje ? 'checked' : ''}> Usar ${miles(PUNTOS_CANJE)} puntos: S/ ${DESC_CANJE} de descuento</label>` : ''}
    ${puedeCumple ? `<label class="aviso info" style="cursor:pointer"><input type="checkbox" id="kCumple" data-chk="caj.cumple" ${u.cumple ? 'checked' : ''}> Usar el cupón de cumpleaños: S/ ${CUPON_CUMPLE} de descuento</label>` : ''}
    ${mas18 ? `<label class="aviso" style="cursor:pointer"><input type="checkbox" id="kMayor" data-chk="caj.mayor" ${u.mayor ? 'checked' : ''}> Incluye productos para mayores de 18. Verifiqué la edad del cliente.</label>` : ''}
    <div class="aviso info">${ico('shield')}<span><b>Al Toque solo registra cómo se pagó: el dinero nunca pasa por la app.</b></span></div>
    <button class="btn full" data-act="kRegistrar">Registrar venta · ${soles(total)}</button></div>
   <div class="col">${cli ? `<div class="card row"><span class="avatar solid">${esc(iniciales(cli.nombre))}</span><span class="grow"><b>${esc(cli.nombre)}</b><br><span class="small muted">${esc(cli.codigo)} · ${miles(cli.puntos)} puntos</span></span><span class="chip caj">+${Math.floor(total)}</span></div>`
     : `<div class="card row"><span class="avatar soft">${ico('user')}</span><span class="grow"><b>Sin identificar</b><br><span class="small muted">Esta venta no suma puntos</span></span><button class="link" data-act="kSec" data-s="identificar">Identificar</button></div>`}
    <div class="card col" style="gap:6px"><div class="row between"><h2>Detalle de la venta</h2>${f.pedido ? `<span class="chip">Apartado ${esc(f.pedido)}</span>` : ''}</div>
     ${items.map(i => `<div class="linea">${thumb(i.codigo)}<span class="grow">${esc(cantTxt(i.cant, i.unidad))} × ${esc(i.nombre)}${i.oferta ? ` <span class="chip of">${esc(i.oferta)}</span>` : ''}</span><b class="num">${soles(subDe(i))}</b></div>`).join('')}
     <div class="row between" style="border-top:1px solid var(--borde);padding-top:10px"><b>Total</b><b class="num" style="font-family:var(--f-titulo);font-size:20px">${soles(total)}</b></div></div>
    <button class="btn ghost sm" data-act="kCancelarFlujo">Cancelar esta venta</button></div></div>`;
}
function kNueva() {
  const u = U.caj, base = u.nq.trim() || u.ncat ? filtrar(u.nq, u.ncat) : Object.keys(OFERTAS).concat(['ABA-013', 'BEB-029', 'ABA-014']).map(k => CATALOGO.find(p => p[0] === k)).filter(Boolean);
  const lista = base.slice(0, 40);
  const items = mkItems(u.venta), tot = sumItems(items), ah = ahorroDe(items);
  const chips = ['', 'Abarrotes', 'Bebidas', 'Lácteos y huevos', 'Galletas y cereales', 'Limpieza'];
  return `${mHead('Nueva venta', 'Escanea o toca los productos. Si el cliente tiene su código, identifícalo antes de cobrar.')}
   <div class="grid-k1"><div class="col">
    <span class="field" style="border-color:var(--cajero)">${ico('scan')}<input id="knq" data-in="caj.nq" value="${esc(u.nq)}" placeholder="Escanea el código de barras o busca un producto" autocomplete="off"></span>
    <div class="chips">${chips.map(k => `<button class="${u.ncat === k ? 'on' : ''}" data-act="kNcat" data-c="${esc(k)}">${k ? esc(k.split(' y ')[0]) : 'Todos'}</button>`).join('')}</div>
    ${lista.length ? `<div class="pgrid">${lista.map(p => { const k = p[0], P = PROD[k], st = stockDe(k), n = u.venta[k] || 0, o = OFERTAS[k];
      return `<button class="pcard" data-act="kMas" data-c="${k}" ${P.precio == null || st <= 0 ? 'disabled style="opacity:.5"' : ''}>${n ? `<span class="cnt">${n}</span>` : ''}${thumb(k, 'xl')}<b>${esc(P.nombre)}</b><span class="small"><span class="precio-rol num">${P.precio == null ? '—' : soles(precioUnit(k))}</span>${o ? ` <span class="chip of" style="padding:0 6px">${esc(o.tipo === '2x1' ? '2×1' : o.txt)}</span>` : ''}</span><span class="small muted">${st > 0 ? 'Stock ' + miles(st) : 'Agotado'}</span></button>`; }).join('')}</div>`
     : `<div class="empty">Sin resultados para «${esc(u.nq)}».</div>`}
   </div><div class="card col" style="gap:10px;position:sticky;top:16px"><div class="row between"><h2>Venta actual</h2><span class="chip">${u.flujo && u.flujo.cliente ? esc(S.clientes[u.flujo.cliente]?.nombre || '') : 'Sin identificar'}</span></div>
    ${items.length ? `<div>${items.map(i => `<div class="linea">${thumb(i.codigo)}<span class="grow small">${esc(i.nombre)}${i.oferta ? ` <span class="chip of" style="padding:0 6px">${esc(i.oferta)}</span>` : ''}<br><span class="muted">${soles(i.precio)} ${unidadTxt(i.unidad)}</span></span><div class="qty"><button data-act="kMenos" data-c="${i.codigo}" aria-label="Quitar uno">${ico('minus')}</button><span class="num">${i.cant}</span><button class="plus" data-act="kMas" data-c="${i.codigo}" aria-label="Agregar uno">${ico('plus')}</button></div><b class="num small" style="width:64px;text-align:right">${soles(i.sub)}</b></div>`).join('')}</div>
     ${ah > 0 ? `<div class="row between small"><span class="muted">Ahorro con ofertas</span><span style="color:var(--oferta-700)" class="num">− ${soles(ah)}</span></div>` : ''}
     <div class="row between" style="border-top:1px solid var(--borde);padding-top:10px"><b>Total</b><b class="num" style="font-family:var(--f-titulo);font-size:24px">${soles(tot)}</b></div>
     <span class="small muted row" style="gap:6px">${ico('info')} Si el cliente tiene código, identifícalo para sumarle puntos.</span>
     <button class="btn full" data-act="kVentaIdent">Identificar cliente</button><button class="btn sec full" data-act="kVentaSin">Cobrar sin identificar</button>
     <button class="link" style="align-self:center;color:var(--texto2)" data-act="kVaciar">Vaciar venta</button>` : `<div class="empty">La venta está vacía. Toca un producto para agregarlo.</div>`}</div></div>`;
}
function kStock() {
  const u = U.caj, lista = filtrar(u.sq, '').slice(0, 80);
  return `${mHead('Consulta de stock', 'Cuánto queda en el estante y cuánto está apartado.')}
   <span class="field">${ico('search')}<input id="ksq" data-in="caj.sq" value="${esc(u.sq)}" placeholder="Buscar producto" autocomplete="off"></span>
   ${tablaStock(lista)}<p class="small muted">Disponible = en el estante, sin contar lo apartado. Bajo stock = ${BAJO} o menos.</p>`;
}
function estadoChip(k) {
  const st = stockDe(k), o = OFERTAS[k];
  if (st <= 0) return '<span class="chip of">Agotado</span>';
  if (o) return `<span class="chip of">Oferta ${esc(o.tipo === '2x1' ? '2 × 1' : o.txt)}</span>`;
  if (st <= BAJO) return '<span class="chip al">Bajo stock</span>';
  return '<span class="chip caj">Disponible</span>';
}
function tablaStock(lista) {
  return `<div class="tablewrap"><table><thead><tr><th>Producto</th><th>Categoría</th><th class="r">Stock</th><th class="r">Apartado</th><th>Estado</th><th class="r">Precio</th></tr></thead><tbody>
   ${lista.map(p => { const k = p[0], st = stockDe(k), ap = apartadoDe(k); return `<tr><td><span class="row" style="gap:10px">${thumb(k)}<span><b>${esc(PROD[k].nombre)}</b><br><span class="small muted">${k}</span></span></span></td><td class="muted">${esc(p[2])}</td><td class="r num">${miles(st)}${p[4] === 'kg' ? ' kg' : ''}</td><td class="r num">${ap ? miles(ap) : ''}</td><td>${estadoChip(k)}</td><td class="r num">${p[3] == null ? '—' : soles(precioUnit(k))}</td></tr>`; }).join('')}
   </tbody></table></div>`;
}
function resumenCaja() {
  const cj = caja(); const vs = ventas().filter(v => v.ts >= (cj.apertura || 0) && v.caja === 'caja1');
  const por = m => r2(vs.filter(v => v.metodo === m).reduce((s, v) => s + v.total, 0));
  return {cj, vs, ef:por('efectivo'), pos:por('pos'), yape:por('yape'), esperado:r2((cj.fondo || 0) + por('efectivo'))};
}
function kCierre() {
  const u = U.caj, R = resumenCaja();
  const cont = parseFloat(String(u.contado).replace(',', '.')), dif = isNaN(cont) ? null : r2(cont - R.esperado);
  const tot = r2(R.ef + R.pos + R.yape), ident = R.vs.filter(v => v.cliente).length, entregados = R.vs.filter(v => v.pedido).length;
  return `${mHead('Cierre de caja', 'Fin del turno: el sistema compara lo vendido en efectivo con lo que hay en caja.')}
   <div class="grid2"><div class="card col" style="gap:8px"><h2>Resumen del turno · ${esc(R.cj.cajero || '')} · Caja 1</h2>
    <div class="row between"><span class="muted">Apertura (${hora(R.cj.apertura)})</span><b class="num">${soles(R.cj.fondo)}</b></div>
    <div class="row between"><span class="muted">Ventas en efectivo</span><b class="num">${soles(R.ef)}</b></div>
    <div class="row between"><span class="muted">Tarjeta (POS)</span><b class="num">${soles(R.pos)}</b></div>
    <div class="row between"><span class="muted">Yape / Plin (QR del mostrador)</span><b class="num">${soles(R.yape)}</b></div>
    <div class="row between" style="border-top:1px solid var(--borde);padding-top:10px"><b>Total vendido</b><b class="num" style="font-family:var(--f-titulo);font-size:20px">${soles(tot)}</b></div>
    <div class="kpis" style="grid-template-columns:repeat(3,1fr)"><div class="kpi" style="padding:10px"><b class="num" style="font-size:20px">${R.vs.length}</b><span class="small muted">tickets</span></div><div class="kpi" style="padding:10px"><b class="num" style="font-size:20px">${ident}</b><span class="small muted">clientes identificados</span></div><div class="kpi" style="padding:10px"><b class="num" style="font-size:20px">${entregados}</b><span class="small muted">apartados entregados</span></div></div>
    ${R.vs.length ? `<details><summary class="small strong" style="cursor:pointer">Ver las ${R.vs.length} ventas del turno</summary><div class="col" style="gap:0;margin-top:6px">${R.vs.map(v => `<div class="linea small"><span class="grow">${hora(v.ts)} · ${v.pedido ? esc(v.pedido) : 'Mostrador'}${v.clienteNombre ? ' · ' + esc(v.clienteNombre) : ''}</span><span class="chip">${metodoCorto(v.metodo)}</span><b class="num">${soles(v.total)}</b></div>`).join('')}</div></details>` : ''}</div>
   <div class="card col"><h2>Cuadre de efectivo</h2>
    <div class="row between"><span class="muted small">Efectivo esperado (apertura + ventas)</span><b class="num">${soles(R.esperado)}</b></div>
    <label class="lbl">Efectivo contado en caja<span class="field" style="border-color:var(--cajero)"><span style="color:var(--texto)">S/</span><input id="kCont" data-in="caj.contado" value="${esc(u.contado)}" inputmode="decimal" placeholder="Cuenta billetes y monedas" class="num"></span></label>
    ${dif != null ? `<div class="aviso ${dif === 0 ? 'info' : ''}">${ico(dif === 0 ? 'checkCircle' : 'info')}<b>Diferencia ${soles(dif)}${dif === 0 ? ' · la caja cuadra' : dif > 0 ? ' · sobra dinero' : ' · falta dinero'}</b></div>` : ''}
    <span class="small muted row" style="gap:6px;align-items:flex-start">${ico('info')} Tarjeta y Yape/Plin no se cuentan: ese dinero ya está en la cuenta de la tienda. Al Toque solo lo registra.</span>
    ${u.confirmCierre ? `<div class="aviso">${ico('info')}<span>Al cerrar, la caja queda cerrada hasta el siguiente turno. ¿Confirmas?</span></div><div class="row"><button class="btn grow" data-act="kCerrar">Sí, cerrar caja</button><button class="btn sec" data-act="kCerrarNo">Volver</button></div>`
    : `<button class="btn full" data-act="kCerrarPre">Cerrar caja y salir</button>`}</div></div>`;
}
function kExito() {
  const v = S.ventas[U.caj.exito]; if (!v) return '';
  const cli = v.cliente && S.clientes[v.cliente];
  return `<div class="sheet-bg"><div class="sheet" style="--rol:var(--cajero);--rol-100:var(--cajero-100)"><div class="ok-ico">${ico('check')}</div>
   <h2 style="text-align:center">Venta registrada</h2><p class="muted" style="text-align:center">${v.pedido ? 'Pedido ' + esc(v.pedido) + ' entregado' : 'Venta en mostrador'} · ${hora(v.ts)}</p>
   <div class="col" style="gap:8px">
   <div class="row between"><span class="muted">Total</span><b class="num">${soles(v.total)}</b></div>
   <div class="row between"><span class="muted">Pagó con</span><b>${metodoCorto(v.metodo)}</b></div>
   ${v.metodo === 'efectivo' ? `<div class="row between"><span class="muted">Recibido · vuelto</span><b class="num">${soles(v.recibido)} · ${soles(v.vuelto)}</b></div>` : ''}
   ${cli ? `<div class="row between"><span class="muted">${esc(cli.nombre)}</span><b class="num" style="color:var(--cajero)">+${v.puntos} puntos (${miles(cli.puntos)})</b></div>` : `<span class="small muted">Venta sin cliente identificado: no suma puntos.</span>`}</div>
   <div class="aviso info">${ico('info')}<span>El dueño ya ve esta venta en su panel.</span></div>
   <button class="btn full" data-act="kExitoOk">Listo, siguiente cliente</button></div></div>`;
}

/* ===== DUEÑO ===== */
function vDueno() {
  if (!sesDueno) return splitLogin('admin', 'Web privada del dueño', 'Ventas, stock, apartados y cajas de tu minimarket desde cualquier lugar. Solo entra el dueño.',
    `<form class="card" data-form="dLogin"><h2>Hola, Sra. Kelly</h2><span class="muted small">${DUENA} · Administradora de Minimarket Sarahi «Señor de Huanca»</span>
     <label class="lbl">Clave<span class="field">${ico('lock')}<input id="dClave" name="clave" type="password" autocomplete="off"></span></label>
     <button class="btn full" type="submit">Ingresar al panel</button><p class="small muted">Clave de prueba: 2026.</p>
     <button class="btn ghost sm" type="button" data-act="ir" data-v="">${ico('arrowL')} Volver a elegir vista</button></form>`);
  const u = U.due;
  const menu = [['panel','dashboard','Panel del día'],['inventario','package','Productos e inventario'],['promos','ticket','Promociones y cupones'],['reportes','chart','Reportes y analítica'],['cajeros','users','Gestión de cajeros'],['config','sliders','Configuración'],['pruebas','flask','Pruebas con usuarios']].map(x => ({id:x[0], ico:x[1], txt:x[2], on:u.sec === x[0]}));
  const m = {panel:dPanel, inventario:dInventario, promos:dPromos, reportes:dReportes, cajeros:dCajeros, config:dConfig, pruebas:dPruebas}[u.sec]();
  return `<div class="desk" style="--rol:var(--admin);--rol-100:var(--admin-100);--rol-solid:var(--admin-solid)">
   ${side('Administración', menu, 'dSec', `<span class="avatar">${esc(iniciales(DUENA))}</span><span class="who"><b>${DUENA}</b><br>Administradora · Minimarket Sarahi</span><button data-act="dSalir">Salir</button>`)}
   <main class="main">${loadNote ? `<div class="aviso">${esc(loadNote)}</div>` : ''}${m}</main></div>`;
}
const vivo = () => `<span class="reloj"><span class="vivo"></span>En vivo · <span data-reloj></span></span>`;
const kpi = (icon, t, val, sub, subColor) => `<div class="kpi"><span class="h"><span class="t">${ico(icon)}</span>${t}</span><b class="num">${val}</b>${sub ? `<span class="small" style="color:${subColor || 'var(--texto2)'}">${sub}</span>` : ''}</div>`;
const DONUT = ['var(--admin-solid)', 'color-mix(in srgb, var(--admin-solid) 75%, #fff)', 'color-mix(in srgb, var(--admin-solid) 50%, #fff)', 'color-mix(in srgb, var(--admin-solid) 32%, #fff)', 'color-mix(in srgb, var(--admin-solid) 16%, #fff)'];
function donut(parts) {
  const tot = parts.reduce((s, p) => s + p[1], 0) || 1; let acc = 0; const R = 42, C = 2 * Math.PI * R;
  return `<svg viewBox="0 0 120 120" width="130" height="130" role="img" aria-label="Ventas por categoría"><circle cx="60" cy="60" r="${R}" fill="none" stroke="var(--fondo)" stroke-width="22"/>
   ${parts.map((p, i) => { const len = p[1] / tot * C, s = `<circle cx="60" cy="60" r="${R}" fill="none" stroke="${DONUT[i]}" stroke-width="22" stroke-dasharray="${len} ${C - len}" stroke-dashoffset="${-acc}" transform="rotate(-90 60 60)"/>`; acc += len; return s; }).join('')}</svg>`;
}
function porCategoria(vs) {
  const m = {}; vs.forEach(v => v.items.forEach(i => { const c = PROD[i.codigo]?.cat || 'Otras'; m[c] = (m[c] || 0) + subDe(i); }));
  const arr = Object.entries(m).sort((a, b) => b[1] - a[1]);
  const top = arr.slice(0, 4), resto = arr.slice(4).reduce((s, x) => s + x[1], 0);
  if (resto > 0) top.push(['Otras', resto]);
  return top;
}
function dPanel() {
  const todas = ventas(), vs = todas.filter(v => hoy(v.ts)); const tot = r2(vs.reduce((s, v) => s + v.total, 0));
  const ident = vs.filter(v => v.cliente).length;
  const activos = pedidos().filter(p => estadoPedido(p) === 'apartado').sort((a, b) => a.vence - b.vence);
  const dias = []; for (let i = 6; i >= 0; i--) { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - i); const fin = d.getTime() + 864e5; dias.push({d, v:r2(todas.filter(v => v.ts >= d.getTime() && v.ts < fin).reduce((s, v) => s + v.total, 0))}); }
  const max = Math.max(1, ...dias.map(x => x.v)); const ayerSem = dias[0].v;
  const cats = porCategoria(vs), ctot = cats.reduce((s, x) => s + x[1], 0) || 1;
  const ult = vs[0], nueva = ult && Date.now() - ult.ts < 600000;
  return `${mHead('Panel del día', 'Hola, Sra. Kelly · ' + new Date().toLocaleDateString('es-PE', {weekday:'long', day:'numeric', month:'long'}).replace(/^./, x => x.toUpperCase()) + ' · se actualiza con cada venta que registra el cajero.', vivo())}
   ${nueva ? `<div class="banner">${ico('checkCircle')}<b class="grow">Nueva venta en Caja 1: ${esc(ult.clienteNombre || 'cliente sin identificar')} pagó ${soles(ult.total)} en ${metodoTxt(ult.metodo)}${ult.pedido ? ' · apartado ' + esc(ult.pedido) + ' entregado' : ''}${ult.puntos ? ' · +' + ult.puntos + ' puntos' : ''}</b><span class="small muted">hace ${Math.max(1, Math.round((Date.now() - ult.ts) / 60000))} min</span></div>` : ''}
   <div class="kpis">${kpi('banknote', 'Ventas de hoy', soles(tot), ayerSem ? (tot >= ayerSem ? '+' : '') + Math.round((tot - ayerSem) / ayerSem * 100) + '% vs. el mismo día de la semana pasada' : 'Sin datos de la semana pasada', ayerSem && tot >= ayerSem ? 'var(--cajero)' : '')}
    ${kpi('receipt', 'Tickets emitidos', vs.length, ident + ' con cliente identificado')}
    ${kpi('camera', 'Personas que entraron', '—', 'Cámara no conectada en esta prueba')}
    ${kpi('package', 'Apartados activos', activos.length, activos[0] ? esc(activos[0].codigo) + ' vence a las ' + hora(activos[0].vence) : 'Ninguno por recoger', activos[0] ? 'var(--oferta-700)' : '')}</div>
   <div class="grid2"><div class="card"><div class="row" style="gap:8px;align-items:baseline"><h2>Ventas de los últimos 7 días</h2><span class="small muted">en soles · hoy hasta las ${hora(Date.now())}</span></div>
     <div class="chart-bars">${dias.map((x, i) => `<div class="b ${i === 6 ? 'hoy' : ''}"><span class="num">${x.v ? 'S/ ' + miles(Math.round(x.v)) : ''}</span><i style="height:${Math.max(4, x.v / max * 120)}px"></i><span>${i === 6 ? 'Hoy' : x.d.toLocaleDateString('es-PE', {weekday:'short'}).replace('.', '').replace(/^./, c => c.toUpperCase())}</span></div>`).join('')}</div></div>
    <div class="card col"><h2>Ventas por categoría (hoy)</h2>${cats.length ? `<div class="row">${donut(cats)}<div class="leyenda">${cats.map((c, i) => `<div><i style="background:${DONUT[i]}"></i><span class="grow">${esc(c[0])}</span><b class="num">${Math.round(c[1] / ctot * 100)}%</b></div>`).join('')}</div></div>` : `<div class="empty">Aún no hay ventas hoy.</div>`}</div></div>
   <div class="card col"><h2>Últimas ventas registradas</h2>${vs.length ? `<div class="tablewrap" style="border:none"><table><thead><tr><th>Hora</th><th>Cliente</th><th>Detalle</th><th>Método de pago</th><th class="r">Total</th></tr></thead><tbody>
    ${vs.slice(0, 10).map((v, i) => `<tr class="${i === 0 && Date.now() - v.ts < 15000 ? 'flash' : ''}" style="${i === 0 && nueva ? 'background:var(--admin-100)' : ''}"><td class="num">${hora(v.ts)}</td><td>${v.clienteNombre ? esc(v.clienteNombre) : '<span class="muted">Sin identificar</span>'}${i === 0 && nueva ? ' <span class="chip caj">Nuevo</span>' : ''}</td><td>${v.items.length} productos${v.pedido ? ' · apartado ' + esc(v.pedido) : ''}</td><td>${metodoCorto(v.metodo)}</td><td class="r num"><b>${soles(v.total)}</b></td></tr>`).join('')}</tbody></table></div>` : `<div class="empty">Todavía no hay ventas hoy. Cuando la caja registre una, aparecerá aquí al momento.</div>`}</div>`;
}
function dInventario() {
  const u = U.due, bajos = CATALOGO.filter(p => stockDe(p[0]) <= BAJO);
  const valor = r2(CATALOGO.reduce((s, p) => s + (p[3] || 0) * stockDe(p[0]), 0));
  const ap = pedidos().filter(p => estadoPedido(p) === 'apartado');
  const fil = u.ifil;
  let lista = u.iq.trim() ? filtrar(u.iq, '') : CATALOGO;
  if (fil === 'bajo') lista = lista.filter(p => stockDe(p[0]) <= BAJO).sort((a, b) => stockDe(a[0]) - stockDe(b[0]));
  else if (fil === 'oferta') lista = lista.filter(p => OFERTAS[p[0]]);
  else if (fil !== 'todos') lista = lista.filter(p => p[2] === fil);
  const chipsF = [['todos', 'Todos'], ['bajo', `Bajo stock (${bajos.length})`], ['oferta', `En oferta (${Object.keys(OFERTAS).length})`], ['Bebidas', `Bebidas (${CNT['Bebidas']})`], ['Cuidado personal', `Cuidado personal (${CNT['Cuidado personal']})`], ['Abarrotes', `Abarrotes (${CNT['Abarrotes']})`]];
  return `${mHead('Productos e inventario', `${CATALOGO.length} productos en ${CATS.length} categorías · el stock baja solo con cada venta y cada apartado.`, vivo())}
   <div class="kpis">${kpi('package', 'Productos', CATALOGO.length, 'en ' + CATS.length + ' categorías')}${kpi('info', 'Bajo stock', bajos.length, BAJO + ' unidades o menos', 'var(--oferta-700)')}${kpi('banknote', 'Valor del inventario', soles(valor), 'a precio de venta')}${kpi('bag', 'En apartados ahora', ap.length, ap[0] ? esc(ap[0].codigo) + ' vence a las ' + hora(ap[0].vence) : '')}</div>
   <div class="card col"><div class="row between wrap"><h2>Productos</h2><span class="field" style="width:min(320px,100%);height:40px">${ico('search')}<input id="diq" data-in="due.iq" value="${esc(u.iq)}" placeholder="Buscar en todo el catálogo" autocomplete="off"></span></div>
    <div class="chips">${chipsF.map(c => `<button class="${fil === c[0] ? 'on' : ''}" data-act="dFil" data-f="${esc(c[0])}">${esc(c[1])}</button>`).join('')}</div>
    ${tablaStock(lista.slice(0, 120))}${lista.length > 120 ? `<span class="small muted">Mostrando 120 de ${lista.length}. Usa el buscador para encontrar uno en particular.</span>` : ''}</div>`;
}
function dPromos() {
  return `${mHead('Promociones y cupones', 'Lo que ve el cliente en la app y lo que se aplica solo en caja.', vivo())}
   <h2>Ofertas de la semana</h2><div class="kpis">${Object.entries(OFERTAS).map(([k, o]) => { const p = PROD[k], vend = ventas().reduce((s, v) => s + (v.items.find(i => i.codigo === k)?.cant || 0), 0);
    return `<div class="card col" style="gap:8px"><div class="row">${thumb(k, 'lg')}<span class="grow"><b>${esc(p.nombre)}</b><br><span class="chip of">${esc(o.tipo === '2x1' ? '2 × 1' : o.txt)}</span></span></div>
     <div class="row between small"><span class="muted">Precio normal</span><b class="num">${soles(p.precio)}</b></div><div class="row between small"><span class="muted">Precio de oferta</span><b class="num" style="color:var(--oferta-700)">${o.tipo === '2x1' ? 'Lleva 2, paga 1' : soles(o.precio)}</b></div>
     <div class="row between small"><span class="muted">Unidades vendidas</span><b class="num">${vend}</b></div></div>`; }).join('')}</div>
   <h2>Cupones</h2><div class="kpis"><div class="card col" style="gap:6px"><span class="row">${ico('sparkles')}<b>S/ ${DESC_CANJE} por ${miles(PUNTOS_CANJE)} puntos</b></span><span class="small muted">1 punto por cada sol entero. El cajero lo aplica al cobrar.</span><span class="small">Canjeados: <b>${ventas().filter(v => v.canje).length}</b></span></div>
    <div class="card col" style="gap:6px"><span class="row">${ico('gift')}<b>Cumpleaños · S/ ${CUPON_CUMPLE}</b></span><span class="small muted">Se activa todo el mes del cumpleaños registrado. Una vez por año.</span><span class="small">Usados: <b>${ventas().filter(v => v.cumple).length}</b></span></div></div>
   <div class="aviso gris">${ico('info')}<span>En esta versión de prueba las ofertas son las del prototipo en Figma y no se pueden editar desde aquí.</span></div>`;
}
function dReportes() {
  const vs = ventas(), tot = r2(vs.reduce((s, v) => s + v.total, 0)), ident = vs.filter(v => v.cliente).length;
  const prods = {}; vs.forEach(v => v.items.forEach(i => { const p = prods[i.codigo] = prods[i.codigo] || {cant:0, total:0}; p.cant += i.cant; p.total += subDe(i); }));
  const top = Object.entries(prods).sort((a, b) => b[1].total - a[1].total).slice(0, 8);
  const horas = {}; vs.forEach(v => { const h = new Date(v.ts).getHours(); horas[h] = (horas[h] || 0) + 1; });
  const hs = Object.keys(horas).map(Number).sort((a, b) => a - b), hmax = Math.max(1, ...Object.values(horas));
  const cs = Object.values(S.cierres).sort((a, b) => b.ts - a.ts);
  return `${mHead('Reportes y analítica', 'Todo lo registrado en esta prueba: ventas del cajero y puntos de la app.', `<div class="row">${downloads ? `<button class="btn sec sm" data-act="exp" data-q="ventas">Descargar ventas (CSV)</button>` : ''}${vivo()}</div>`)}
   <div class="kpis">${kpi('banknote', 'Ventas totales', soles(tot), vs.length + ' tickets')}${kpi('receipt', 'Ticket promedio', soles(vs.length ? tot / vs.length : 0), 'por compra')}${kpi('users', 'Clientes identificados', (vs.length ? Math.round(ident / vs.length * 100) : 0) + '%', 'de los tickets usan su código')}${kpi('camera', 'Compraron', '—', 'Necesita el conteo por cámara')}</div>
   <div class="grid2"><div class="card col"><h2>Productos más vendidos</h2>${top.length ? `<div class="tablewrap" style="border:none"><table><thead><tr><th>Producto</th><th class="r">Vendidos</th><th class="r">Ingresos</th></tr></thead><tbody>${top.map(([k, p], i) => `<tr><td><span class="row" style="gap:10px">${thumb(k)}<b>${i + 1} · ${esc(PROD[k]?.nombre || k)}</b></span></td><td class="r num">${p.cant}${PROD[k]?.unidad === 'kg' ? ' kg' : ''}</td><td class="r num">${soles(p.total)}</td></tr>`).join('')}</tbody></table></div>` : `<div class="empty">Aún no hay ventas.</div>`}</div>
    <div class="card col"><h2>Ventas por hora</h2>${hs.length ? `<div class="chart-bars">${hs.map(h => `<div class="b"><span class="num">${horas[h]}</span><i style="height:${horas[h] / hmax * 110}px;background:var(--admin)"></i><span>${h}:00</span></div>`).join('')}</div>` : `<div class="empty">Aún no hay ventas.</div>`}</div></div>
   <div class="card col"><h2>Todas las ventas</h2>${vs.length ? `<div class="tablewrap"><table><thead><tr><th>Fecha</th><th>Origen</th><th>Cliente</th><th>Cajero</th><th>Pago</th><th class="r">Productos</th><th class="r">Total</th><th class="r">Puntos</th></tr></thead><tbody>
    ${vs.map(v => `<tr><td class="num">${fecha(v.ts)}</td><td>${v.pedido ? 'Apartado ' + esc(v.pedido) : 'Mostrador'}</td><td>${v.cliente ? esc(v.clienteNombre) + ' <span class="muted">' + esc(v.cliente) + '</span>' : '<span class="muted">Sin identificar</span>'}</td><td>${esc(v.cajero)}</td><td>${metodoCorto(v.metodo)}</td><td class="r num">${v.items.length}</td><td class="r num">${soles(v.total)}</td><td class="r num">${v.puntos ? '+' + v.puntos : ''}</td></tr>`).join('')}</tbody></table></div>` : `<div class="empty">Aún no hay ventas registradas.</div>`}</div>
   <div class="card col"><h2>Cierres de caja</h2>${tablaCierres(cs)}</div>`;
}
function tablaCierres(cs) {
  return cs.length ? `<div class="tablewrap"><table><thead><tr><th>Cierre</th><th>Cajero</th><th>Turno</th><th class="r">Apertura</th><th class="r">Efectivo</th><th class="r">Esperado</th><th class="r">Contado</th><th class="r">Diferencia</th><th class="r">POS</th><th class="r">Yape/Plin</th></tr></thead><tbody>
   ${cs.map(c => `<tr><td class="num">${fecha(c.ts)}</td><td>${esc(c.cajero)}</td><td class="num">${hora(c.apertura)}–${hora(c.ts)}</td><td class="r num">${soles(c.fondo)}</td><td class="r num">${soles(c.ef)}</td><td class="r num">${soles(c.esperado)}</td><td class="r num">${soles(c.contado)}</td><td class="r num" style="color:${c.dif === 0 ? 'var(--cajero)' : 'var(--oferta-700)'}">${c.dif === 0 ? 'Cuadra' : soles(c.dif)}</td><td class="r num">${soles(c.pos)}</td><td class="r num">${soles(c.yape)}</td></tr>`).join('')}</tbody></table></div>` : `<div class="empty">Aún no hay cierres de caja.</div>`;
}
function dCajeros() {
  const cj = caja(), cs = Object.values(S.cierres).sort((a, b) => b.ts - a.ts);
  return `${mHead('Gestión de cajeros', 'Quién atiende la caja y cómo cerró cada turno.', vivo())}
   <div class="kpis">${CAJEROS.map(k => { const vs = ventas().filter(v => v.cajero === k.nombre); return `<div class="card col" style="gap:8px"><div class="row"><span class="avatar solid" style="width:44px;height:44px">${esc(iniciales(k.nombre))}</span><span class="grow"><b>${esc(k.nombre)}</b><br><span class="small muted">PIN ••••</span></span>${cj.abierta && cj.cajero === k.nombre ? '<span class="chip caj">En caja ahora</span>' : '<span class="chip">Fuera de turno</span>'}</div>
     <div class="row between small"><span class="muted">Ventas registradas</span><b>${vs.length}</b></div><div class="row between small"><span class="muted">Cierres</span><b>${cs.filter(c => c.cajero === k.nombre).length}</b></div></div>`; }).join('')}</div>
   <div class="card col"><h2>Cierres de caja</h2>${tablaCierres(cs)}</div>`;
}
function dConfig() {
  const r = U.due.reset;
  const t = temaBorrador || temaActual(), cambiado = !!temaBorrador, base = JSON.stringify(temaActual()) === JSON.stringify(TEMA_BASE);
  const colores = `<div class="card col" style="gap:12px"><div class="row between wrap"><h2>Colores de la tienda</h2><span class="chip">Tokens de diseño en vivo</span></div>
   <p class="muted small">Cada vista tiene su color. Al cambiarlo aquí, todos los botones, menús y encabezados de esa vista se actualizan, y al guardar el cambio llega al instante al celular del cliente y a la caja.</p>
   ${TEMA_ROLES.map(([k, txt]) => { const c = t[k], r = contrasteBlanco(c), ok = r >= 4.5; return `<div class="row wrap" style="gap:12px;align-items:center;border-top:1px solid var(--borde);padding-top:12px">
     <input type="color" data-color="${k}" value="${c}" aria-label="Color de ${txt}" style="width:52px;height:44px;border:1.5px solid var(--borde);border-radius:12px;padding:2px;background:var(--tarjeta);cursor:pointer">
     <span class="grow"><b>${txt}</b><br><span class="small muted">${c}${c !== TEMA_BASE[k] ? ` · original ${TEMA_BASE[k]}` : ''}</span></span>
     <span class="row" style="gap:8px"><span style="background:${c};color:#fff;border-radius:10px;padding:6px 12px;font-weight:600;font-size:13px">Aa Botón</span>
     <span class="chip" style="background:${ok ? 'var(--cajero-100)' : 'var(--oferta-100)'};color:${ok ? 'var(--cajero)' : 'var(--oferta-700)'}" title="Contraste del texto blanco sobre este color (WCAG 2.2)">${r.toFixed(1)}:1 · ${ok ? 'AA ✓' : 'bajo AA'}</span></span></div>`; }).join('')}
   <p class="small muted">El contraste mide si el texto blanco se lee bien sobre el color: WCAG 2.2 pide al menos 4.5:1 (nivel AA).</p>
   <div class="row wrap">${cambiado ? `<button class="btn" data-act="dTemaGuardar">Guardar para todos los dispositivos</button><button class="btn sec" data-act="dTemaDescartar">Descartar</button>` : ''}
   ${!base || cambiado ? `<button class="btn ghost" data-act="dTemaOriginal">Volver a los colores originales</button>` : ''}</div></div>`;
  return `${mHead('Configuración', 'Datos de la tienda, colores y datos de prueba.', vivo())}${colores}
   <div class="card col" style="gap:8px"><h2>Tienda</h2><div class="row between"><span class="muted">Nombre</span><b>Minimarket Sarahi «Señor de Huanca»</b></div><div class="row between"><span class="muted">Administradora</span><b>Sra. ${DUENA}</b></div><div class="row between"><span class="muted">Cajera</span><b>${CAJEROS.map(k => k.nombre).join(', ')}</b></div><div class="row between"><span class="muted">Ciudad</span><b>Arequipa</b></div><div class="row between"><span class="muted">Apartados</span><b>Duran ${HORAS_APARTADO} horas</b></div><div class="row between"><span class="muted">Puntos</span><b>1 por cada sol entero · ${miles(PUNTOS_CANJE)} = S/ ${DESC_CANJE}</b></div><div class="row between"><span class="muted">Medios de pago</span><b>Efectivo, POS y QR Yape/Plin del mostrador</b></div></div>
   <div class="card col"><h2>Reiniciar datos de prueba</h2>
   <p class="muted">Borra apartados, ventas, cierres, clientes nuevos y movimientos de stock, y deja a Juan Pérez otra vez con 1,250 puntos. Úsalo antes de cada ronda de pruebas. Los resultados de las pruebas y los cuestionarios SUS no se borran.</p>
   ${r === 1 ? `<div class="aviso">${ico('info')}<span>Esto no se puede deshacer. ¿Seguro?</span></div><div class="row"><button class="btn danger" data-act="dReset">Sí, reiniciar</button><button class="btn sec" data-act="dResetNo">Cancelar</button></div>`
   : r === 2 ? `<p><b>Reiniciando…</b></p>` : `<button class="btn" style="align-self:flex-start" data-act="dResetPre">Reiniciar datos</button>`}</div>
   <div class="card col"><h2>Cómo se guardan los datos</h2><p class="muted">${MODE === 'db' ? 'Datos compartidos: todo se guarda en línea y se ve al instante en el celular del cliente, la caja y esta web.' : 'Modo de un solo navegador: los datos viven solo en este navegador.'}</p></div>`;
}
function susPuntaje(r) { let s = 0; for (let i = 0; i < 10; i++) { const v = r[i]; s += i % 2 === 0 ? v - 1 : 5 - v; } return r2(s * 2.5); }
function dPruebas() {
  const ps = Object.values(S.pruebas).sort((a, b) => b.inicio - a.inicio);
  const grupos = {};
  ps.forEach(p => { const k = p.tarea; (grupos[k] = grupos[k] || []).push(p); });
  const ss = Object.values(S.sus).sort((a, b) => b.ts - a.ts);
  const prom = ss.length ? r2(ss.reduce((s, x) => s + x.puntaje, 0) / ss.length) : null;
  const u = U.due.sus;
  const resTxt = {logro:'Lo logró', ayuda:'Con ayuda', no:'No lo logró'};
  return `${mHead('Pruebas con usuarios', 'Resultados de las tareas medidas en todos los dispositivos y del cuestionario SUS.', downloads ? `<div class="row"><button class="btn sec sm" data-act="exp" data-q="pruebas">Tareas (CSV)</button><button class="btn sec sm" data-act="exp" data-q="sus">SUS (CSV)</button></div>` : '')}
   <div class="aviso info">${ico('info')}<span>Para medir una tarea, abre la vista que se va a probar y toca el botón negro «Prueba» de la esquina. Aquí se juntan los resultados de todos los dispositivos.</span></div>
   <div class="kpis">${kpi('flask', 'Intentos registrados', ps.length)}${kpi('checkCircle', 'Lo lograron sin ayuda', (ps.length ? Math.round(ps.filter(p => p.resultado === 'logro').length / ps.length * 100) : 0) + ' %')}${kpi('users', 'Participantes', new Set(ps.map(p => p.participante)).size)}${kpi('chart', 'SUS promedio', prom == null ? '—' : prom, ss.length + ' cuestionario' + (ss.length === 1 ? '' : 's') + ' · 68 es el promedio de referencia')}</div>
   <h2>Por tarea</h2>${Object.keys(grupos).length ? `<div class="tablewrap"><table><thead><tr><th>Tarea</th><th class="r">Intentos</th><th class="r">Lo logró</th><th class="r">Con ayuda</th><th class="r">No lo logró</th><th class="r">Tiempo promedio</th><th class="r">Errores promedio</th></tr></thead><tbody>
   ${Object.entries(grupos).map(([k, g]) => { const t = g.reduce((s, x) => s + x.seg, 0) / g.length, e = g.reduce((s, x) => s + x.errores, 0) / g.length; return `<tr><td><b>${esc(k)}</b> ${esc(g[0].tareaTexto)}</td><td class="r num">${g.length}</td><td class="r num">${g.filter(x => x.resultado === 'logro').length}</td><td class="r num">${g.filter(x => x.resultado === 'ayuda').length}</td><td class="r num">${g.filter(x => x.resultado === 'no').length}</td><td class="r num">${Math.floor(t / 60)}:${String(Math.round(t % 60)).padStart(2, '0')}</td><td class="r num">${r2(e)}</td></tr>`; }).join('')}</tbody></table></div>` : `<div class="empty">Todavía no hay tareas medidas.</div>`}
   ${ps.length ? `<h2>Detalle de cada intento</h2><div class="tablewrap"><table><thead><tr><th>Inicio</th><th>Participante</th><th>Vista</th><th>Tarea</th><th>Resultado</th><th class="r">Tiempo</th><th class="r">Errores</th><th class="r">Toques</th><th>Notas</th><th></th></tr></thead><tbody>
   ${ps.map(p => `<tr><td class="num">${fecha(p.inicio)}</td><td>${esc(p.participante)}</td><td>${esc(p.rol)}</td><td>${esc(p.tarea)}</td><td>${resTxt[p.resultado] || ''}</td><td class="r num">${Math.floor(p.seg / 60)}:${String(p.seg % 60).padStart(2, '0')}</td><td class="r num">${p.errores}</td><td class="r num">${p.pasos}</td><td class="small" style="min-width:180px">${esc(p.notas)}${p.ruta && p.ruta.some(x => x.startsWith('Error')) ? '<br><span class="muted">' + esc(p.ruta.filter(x => x.startsWith('Error')).join(' · ')) + '</span>' : ''}</td><td><button class="btn ghost xs" data-act="dBorrarPrueba" data-id="${esc(p.id)}">Borrar</button></td></tr>`).join('')}</tbody></table></div>` : ''}
   <div class="card col"><h2>Cuestionario SUS</h2><p class="muted small">Se llena al terminar las tareas. El participante responde del 1 (totalmente en desacuerdo) al 5 (totalmente de acuerdo).</p>
    <label class="lbl">Participante<input class="input" id="dSusP" data-in="due.sus.p" value="${esc(u.p)}" placeholder="Ej. P1 o Cajera Avigail"></label>
    <div>${SUS_ITEMS.map((q, i) => `<div class="sus-q"><span>${i + 1}. ${esc(q)}</span><div class="opts">${[1, 2, 3, 4, 5].map(n => `<button class="${u.r[i] === n ? 'on' : ''}" data-act="dSusR" data-i="${i}" data-n="${n}" aria-label="${n}">${n}</button>`).join('')}</div></div>`).join('')}</div>
    <button class="btn" data-act="dSusGuardar">Guardar cuestionario</button>
    ${ss.length ? `<div class="col" style="gap:0">${ss.map(x => `<div class="linea"><span class="grow">${esc(x.participante)} · <span class="muted small">${fecha(x.ts)}</span></span><b class="num">${x.puntaje}</b><button class="btn ghost xs" data-act="dBorrarSus" data-id="${esc(x.id)}">Borrar</button></div>`).join('')}</div>` : ''}</div>`;
}

/* ===== Panel de prueba ===== */
function vPrueba(v) {
  const run = T && T.corriendo;
  let panel = '';
  if (panelPrueba) {
    if (run) panel = `<div class="panel-prueba"><div class="row between"><b>Midiendo · ${esc(T.tarea)}</b><span class="num strong" data-crono="${T.inicio}"></span></div>
     <span class="small muted">${esc(T.tareaTexto)} · ${esc(T.participante)}</span><span class="small">Errores: <b>${T.errores}</b> · Toques: <b>${T.pasos}</b></span>
     <label class="lbl">Notas del observador<textarea class="input" id="pNotas" data-in="T.notas" placeholder="Dónde dudó, qué dijo en voz alta…">${esc(T.notas)}</textarea></label>
     <div class="row wrap" style="gap:8px"><button class="btn sm grow" data-act="pFin" data-r="logro">Lo logró</button><button class="btn sec sm grow" data-act="pFin" data-r="ayuda">Con ayuda</button><button class="btn sec sm grow" data-act="pFin" data-r="no">No lo logró</button></div>
     <button class="btn ghost xs" data-act="pCancelar">Descartar este intento</button></div>`;
    else panel = `<form class="panel-prueba" data-form="pIniciar"><b>Medir una tarea</b><span class="small muted">El cronómetro cuenta el tiempo, los errores y los toques hasta que marques el resultado.</span>
     <label class="lbl">Participante<input class="input" id="pPart" name="part" placeholder="Ej. P1" value="${esc(lsGet('altoque-ultimo-part', ''))}"></label>
     <label class="lbl">Tarea<select class="input" id="pTarea" name="tarea">${TAREAS[v].map(t => `<option value="${t[0]}">${t[0]} · ${esc(t[1])}</option>`).join('')}<option value="Otra">Otra tarea</option></select></label>
     <button class="btn full" type="submit">Empezar</button></form>`;
  }
  return `${panel}<button class="prueba-pill ${run ? 'run' : ''}" data-act="pToggle"><span class="rec">${run ? 'REC' : 'Prueba'}</span>${run ? `<span class="num" data-crono="${T.inicio}"></span>` : 'Medir tarea'}</button>`;
}

/* ---------- Acciones ---------- */
const nuevoFlujo = (pedido, cliente) => Object.assign(U.caj, {flujo:{pedido, cliente}, metodo:'efectivo', recibido:'', canje:false, cumple:false, mayor:false, bq:'', nuevo:false});
const A = {
  ir: el => { location.hash = el.dataset.v ? '#' + el.dataset.v : ''; window.scrollTo(0, 0); },
  pToggle: () => { panelPrueba = !panelPrueba; },
  pCancelar: () => { T = null; guardarT(); panelPrueba = false; },
  pFin: async el => {
    const fin = Date.now(); const id = uid();
    const doc = {id, participante:T.participante, rol:T.rol, tarea:T.tarea, tareaTexto:T.tareaTexto, inicio:T.inicio, fin, seg:Math.round((fin - T.inicio) / 1000), resultado:el.dataset.r, errores:T.errores, pasos:T.pasos, ruta:T.ruta.slice(-40), notas:T.notas || '', modo:MODE};
    T = null; guardarT(); panelPrueba = false;
    try { await put('pruebas', id, doc); toast('Intento guardado: ' + doc.tarea + ' en ' + Math.floor(doc.seg / 60) + ':' + String(doc.seg % 60).padStart(2, '0')); } catch (e) { toast('No se pudo guardar el intento. Revisa la conexión.', 'error'); }
  },
  cTab: el => { U.cli.tab = el.dataset.t || 'inicio'; U.cli.sub = ''; if (U.cli.tab === 'apartar') Object.assign(U.cli, {cat:'', subcat:''}); paso('Cliente: ' + U.cli.tab); window.scrollTo(0, 0); },
  cSub: el => { if (el.dataset.s === 'categorias') { Object.assign(U.cli, {tab:'apartar', sub:'', cat:'', subcat:''}); window.scrollTo(0, 0); return; } U.cli.sub = el.dataset.s || ''; paso('Cliente: ' + (U.cli.sub || 'inicio')); window.scrollTo(0, 0); },
  cCat: el => { U.cli.cat = el.dataset.c; U.cli.subcat = ''; if (el.dataset.c) U.cli.catAbierta = el.dataset.c; U.cli.q = ''; U.cli.tab = 'apartar'; U.cli.sub = ''; paso('Categoría: ' + (el.dataset.c || 'Todas')); window.scrollTo(0, 0); },
  cOferta: el => { U.cli.cat = ''; U.cli.q = PROD[el.dataset.c].nombre; U.cli.tab = 'apartar'; U.cli.sub = ''; paso('Oferta ' + el.dataset.c); },
  cPant: el => { U.cli.pant = el.dataset.p || 'login'; if (U.cli.pant === 'recuperar') U.cli.rec = {paso:1, cel:'', codigo:''}; },
  cVer: () => { U.cli.ver = !U.cli.ver; },
  cAvisos: () => { U.cli.avisos = !U.cli.avisos; lsSet('altoque-avisos', U.cli.avisos); },
  cBienvenidaOk: () => { U.cli.bienvenida = null; },
  cMas: el => agregar(U.cli.carrito, el.dataset.c),
  cMenos: el => { const k = el.dataset.c; U.cli.carrito[k] = Math.max(0, (U.cli.carrito[k] || 0) - 1); if (!U.cli.carrito[k]) delete U.cli.carrito[k]; },
  cCatToggle: el => { const k = el.dataset.c; U.cli.catAbierta = U.cli.catAbierta === k ? '' : k; },
  cSubcat: el => { Object.assign(U.cli, {cat:el.dataset.c, subcat:el.dataset.s || '', q:'', catAbierta:el.dataset.c}); paso('Subcategoría: ' + (el.dataset.s || 'todo ' + el.dataset.c)); window.scrollTo(0, 0); },
  cCatVolver: () => { Object.assign(U.cli, {cat:'', subcat:''}); window.scrollTo(0, 0); },
  cModo: el => { modoVista = el.dataset.m; lsSet('altoque-modo', modoVista); aplicarModo(); toast('Apariencia: modo ' + (MODOS.find(x => x[0] === modoVista) || MODOS[0])[2].toLowerCase() + '.'); },
  cVaciar: () => { U.cli.carrito = {}; toast('Vaciaste tu carrito.'); },
  kMas: el => agregar(U.caj.venta, el.dataset.c),
  kMenos: el => { const k = el.dataset.c; U.caj.venta[k] = Math.max(0, (U.caj.venta[k] || 0) - 1); },
  cApartarYa: () => apartar(),
  cVerCodigo: () => { U.cli.confirmado = null; U.cli.tab = 'codigo'; U.cli.sub = ''; },
  cCerrarConf: () => { U.cli.confirmado = null; },
  cCancelar: el => { U.cli.cancelar = el.dataset.id; },
  cCancelarNo: () => { U.cli.cancelar = null; },
  cCancelarSi: async () => { const p = S.pedidos[U.cli.cancelar]; U.cli.cancelar = null; if (p && p.estado === 'apartado') { await patch('pedidos', p.codigo, {estado:'cancelado', cerrado:Date.now()}); await moverStock(p.items, +1); toast('Apartado ' + p.codigo + ' cancelado. Los productos volvieron al estante.'); } },
  cSalir: () => { sesCliente = null; lsSet('altoque-cliente', null); Object.assign(U.cli, {tab:'inicio', sub:'', carrito:{}, pant:'login', login:{id:'', clave:''}}); },
  kQuien: el => { U.caj.quien = el.dataset.q; },
  kFondo: el => { const i = document.getElementById('kFondo'); if (i) i.value = Number(el.dataset.n).toFixed(2); return 'sin-render'; },
  kSec: el => { U.caj.sec = el.dataset.s; U.caj.confirmCierre = false; paso('Caja: ' + el.dataset.s); },
  kSalir: () => { sesCajero = null; lsSet('altoque-cajero', null); U.caj.pin = ''; },
  kSel: el => { U.caj.sel = el.dataset.id; paso('Pedido ' + el.dataset.id); },
  kEntregar: el => { const p = S.pedidos[el.dataset.id]; if (!p) return; nuevoFlujo(p.codigo, p.cliente); U.caj.sec = 'identificar'; paso('Entregar ' + p.codigo); },
  kVentaIdent: () => { nuevoFlujo(null, U.caj.flujo && !U.caj.flujo.pedido ? U.caj.flujo.cliente : null); U.caj.sec = 'identificar'; },
  kVentaSin: () => { nuevoFlujo(null, null); U.caj.sec = 'cobro'; },
  kVaciar: () => { U.caj.venta = {}; if (U.caj.flujo && !U.caj.flujo.pedido) U.caj.flujo = null; },
  kNcat: el => { U.caj.ncat = el.dataset.c; },
  kElegirCli: el => { U.caj.flujo.cliente = el.dataset.c; U.caj.bq = ''; paso('Identificó ' + el.dataset.c); },
  kEscanear: () => { const i = document.getElementById('kbq'); if (i) { i.focus(); i.placeholder = 'Escribe o escanea el código, ej. AT-4821'; } toast('Lector listo: escanea o escribe el código AT del cliente.'); return 'sin-render'; },
  kNuevoCli: () => { U.caj.nuevo = !U.caj.nuevo; },
  kAcobrar: () => { U.caj.sec = 'cobro'; paso('Paso a cobro'); },
  kSinIdent: () => { U.caj.flujo.cliente = null; U.caj.sec = 'cobro'; paso('Sin identificar'); },
  kCancelarFlujo: () => { const ped = U.caj.flujo && U.caj.flujo.pedido; U.caj.flujo = null; U.caj.sec = ped ? 'apartados' : 'nueva'; },
  kMetodo: el => { U.caj.metodo = el.dataset.m; },
  kBillete: el => { U.caj.recibido = Number(el.dataset.n).toFixed(2); },
  kRegistrar: () => registrarVenta(),
  kExitoOk: () => { U.caj.exito = null; },
  kCerrarPre: () => { const c = parseFloat(String(U.caj.contado).replace(',', '.')); if (isNaN(c)) return toast('Escribe cuánto efectivo contaste antes de cerrar la caja.', 'error'); U.caj.confirmCierre = true; },
  kCerrarNo: () => { U.caj.confirmCierre = false; },
  kCerrar: async () => {
    const R = resumenCaja(), cont = r2(parseFloat(String(U.caj.contado).replace(',', '.'))); const id = uid();
    await put('cierres', id, {id, ts:Date.now(), cajero:R.cj.cajero, apertura:R.cj.apertura, fondo:R.cj.fondo, ef:R.ef, pos:R.pos, yape:R.yape, esperado:R.esperado, contado:cont, dif:r2(cont - R.esperado), ventas:R.vs.length});
    await put('cajas', 'caja1', {abierta:false, cerrada:Date.now()});
    Object.assign(U.caj, {contado:'', confirmCierre:false, sec:'apartados', flujo:null}); sesCajero = null; lsSet('altoque-cajero', null); U.caj.pin = '';
    toast('Caja cerrada. El cierre ya aparece en la web del dueño.');
  },
  dSec: el => { U.due.sec = el.dataset.s; U.due.reset = 0; paso('Dueño: ' + el.dataset.s); },
  dFil: el => { U.due.ifil = el.dataset.f; },
  dSalir: () => { sesDueno = false; lsSet('altoque-dueno', false); },
  dSusR: el => { U.due.sus.r[Number(el.dataset.i)] = Number(el.dataset.n); },
  dSusGuardar: async () => {
    const u = U.due.sus; if (!u.p.trim()) return toast('Escribe quién respondió el cuestionario.', 'error');
    const r = []; for (let i = 0; i < 10; i++) { if (!u.r[i]) return toast('Falta responder la pregunta ' + (i + 1) + '.', 'error'); r.push(u.r[i]); }
    const id = uid(); await put('sus', id, {id, participante:u.p.trim(), respuestas:r, puntaje:susPuntaje(r), ts:Date.now()});
    toast('Cuestionario guardado: ' + susPuntaje(r) + ' puntos.'); U.due.sus = {p:'', r:{}};
  },
  dBorrarPrueba: async el => { await del('pruebas', el.dataset.id); },
  dBorrarSus: async el => { await del('sus', el.dataset.id); },
  dResetPre: () => { U.due.reset = 1; },
  dResetNo: () => { U.due.reset = 0; },
  dReset: async () => {
    U.due.reset = 2; render();
    try {
      for (const col of ['pedidos','ventas','cierres','stock']) for (const id of Object.keys(S[col])) await del(col, id);
      for (const id of Object.keys(S.clientes)) { if (id === 'AT-4821') await put('clientes', id, JUAN()); else await del('clientes', id); }
      await put('cajas', 'caja1', {abierta:false});
      toast('Datos reiniciados. Juan Pérez vuelve a tener 1,250 puntos.');
    } catch (e) { toast('No se pudo reiniciar todo. Intenta de nuevo.', 'error'); }
    U.due.reset = 0;
  },
  exp: el => exportar(el.dataset.q),
  dTemaGuardar: async () => {
    if (!temaBorrador) return;
    try { await put('cajas', 'tema', Object.assign({}, temaBorrador, {ts:Date.now()})); temaBorrador = null; toast('Colores guardados. Ya se ven en todos los dispositivos.'); }
    catch (e) { toast('No se pudieron guardar los colores. Revisa la conexión.', 'error'); }
  },
  dTemaDescartar: () => { temaBorrador = null; },
  dTemaOriginal: async () => {
    temaBorrador = null;
    try { await put('cajas', 'tema', Object.assign({}, TEMA_BASE, {ts:Date.now()})); toast('Se restauraron los colores originales.'); }
    catch (e) { toast('No se pudieron restaurar los colores.', 'error'); }
  },
};
const JUAN = () => ({codigo:'AT-4821', nombre:'Juan Pérez', celular:'987 654 321', dniFinal:'2103', cumple:'12/03', puntos:1250, prueba:true, creado:Date.now()});
function agregar(carrito, k) {
  const p = PROD[k], st = stockDe(k), act = carrito[k] || 0;
  if (p.precio == null) return toast(p.nombre + ' todavía no tiene precio.', 'error');
  if (act + 1 > st) return toast('Solo quedan ' + st + ' de ' + p.nombre + '.', 'error');
  carrito[k] = act + 1;
}
function buscarCliente(txt) {
  const raw = String(txt || '').trim(); if (!raw) return null;
  const t = raw.toUpperCase().replace(/\s/g, '');
  const cod = /^\d{4}$/.test(t) ? 'AT-' + t : t.replace(/^AT(\d)/, 'AT-$1');
  if (S.clientes[cod]) return S.clientes[cod];
  const dig = t.replace(/\D/g, '');
  return Object.values(S.clientes).find(c => (dig.length >= 9 && c.celular && c.celular.replace(/\D/g, '') === dig) || (c.correo && c.correo.toLowerCase() === raw.toLowerCase())) || null;
}
async function apartar() {
  const c = S.clientes[sesCliente]; const u = U.cli;
  const items = mkItems(u.carrito);
  if (!items.length) return;
  const falta = items.find(i => i.cant > stockDe(i.codigo));
  if (falta) return toast('Ya no alcanza el stock de ' + falta.nombre + '. Quedan ' + stockDe(falta.codigo) + '.', 'error');
  const nums = pedidos().map(p => parseInt(String(p.codigo).replace('R-', ''), 10)).filter(n => !isNaN(n));
  let n = Math.max(314, ...nums) + 1, codigo = 'R-' + n;
  if (MODE === 'db') { try { while ((await db.collection('pedidos').doc(codigo).get()).exists) { n++; codigo = 'R-' + n; } } catch (e) {} }
  const ahora = Date.now(), total = sumItems(items);
  try {
    await put('pedidos', codigo, {codigo, cliente:c.codigo, clienteNombre:c.nombre, items, total, estado:'apartado', creado:ahora, vence:ahora + HORAS_APARTADO * 3600000});
    await moverStock(items, -1);
    u.carrito = {}; u.confirmado = codigo; paso('Apartó ' + codigo); render();
  } catch (e) { toast('No se pudo apartar. Revisa tu conexión e inténtalo otra vez.', 'error'); }
}
async function registrarVenta() {
  const u = U.caj, f = u.flujo; if (!f) return;
  const ped = f.pedido ? S.pedidos[f.pedido] : null;
  if (f.pedido && (!ped || estadoPedido(ped) !== 'apartado')) return toast('Este pedido ya no está disponible (se entregó, venció o se canceló).', 'error');
  const items = itemsFlujo();
  if (!items.length) return toast('La venta no tiene productos.', 'error');
  if (!ped) { const x = items.find(i => i.cant > stockDe(i.codigo)); if (x) return toast('No alcanza el stock de ' + x.nombre + '.', 'error'); }
  if (items.some(i => PROD[i.codigo]?.mas18) && !u.mayor) return toast('Marca que verificaste que el cliente es mayor de 18.', 'error');
  const cli = f.cliente ? S.clientes[f.cliente] : null;
  const sub = sumItems(items);
  const canje = !!(cli && u.canje && cli.puntos >= PUNTOS_CANJE && sub > DESC_CANJE);
  const cumple = !!(cli && u.cumple && esMesCumple(cli) && !cli.cumpleUsado && sub > CUPON_CUMPLE);
  const total = r2(Math.max(0, sub - (canje ? DESC_CANJE : 0) - (cumple ? CUPON_CUMPLE : 0)));
  let recibido = null, vuelto = null;
  if (u.metodo === 'efectivo') {
    recibido = parseFloat(String(u.recibido).replace(',', '.'));
    if (isNaN(recibido)) return toast('Escribe cuánto dinero te dio el cliente.', 'error');
    if (recibido < total) return toast('El monto recibido es menor que el total. Faltan ' + soles(total - recibido) + '.', 'error');
    recibido = r2(recibido); vuelto = r2(recibido - total);
  }
  const puntos = cli ? Math.floor(total) : 0;
  const id = uid();
  const venta = {id, ts:Date.now(), caja:'caja1', cajero:sesCajero.nombre, pedido:ped ? ped.codigo : null, cliente:cli ? cli.codigo : null, clienteNombre:cli ? cli.nombre : null, items, subtotal:sub, canje, cumple, total, metodo:u.metodo, recibido, vuelto, puntos};
  try {
    await put('ventas', id, venta);
    if (ped) await patch('pedidos', ped.codigo, {estado:'entregado', cerrado:Date.now(), venta:id});
    else await moverStock(items, -1);
    if (cli) { const cambios = {puntos:cli.puntos + puntos - (canje ? PUNTOS_CANJE : 0)}; if (cumple) cambios.cumpleUsado = new Date().getFullYear(); await patch('clientes', cli.codigo, cambios); }
    Object.assign(u, {sel:null, flujo:null, recibido:'', canje:false, cumple:false, mayor:false, venta:ped ? u.venta : {}, nq:ped ? u.nq : '', exito:id, metodo:'efectivo', sec:ped ? 'apartados' : 'nueva'});
    paso('Registró venta ' + soles(total));
  } catch (e) { toast('No se pudo registrar la venta. Revisa la conexión.', 'error'); }
}
async function vencerApartados() {
  if (vistaActual() !== 'cajero' || !sesCajero) return;
  for (const p of pedidos()) {
    if (p.estado === 'apartado' && Date.now() > p.vence) {
      if (MODE === 'db') { try { const d = await db.collection('pedidos').doc(p.codigo).get(); if (!d.exists || d.data().estado !== 'apartado') continue; } catch (e) { continue; } }
      await patch('pedidos', p.codigo, {estado:'vencido', cerrado:Date.now()}); await moverStock(p.items, +1);
    }
  }
}
function csv(rows) { return rows.map(r => r.map(x => { const s = String(x ?? ''); return /[",\n;]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }).join(',')).join('\n'); }
async function exportar(q) {
  let rows;
  if (q === 'pruebas') rows = [['inicio','participante','vista','tarea','descripcion','resultado','segundos','errores','toques','notas','recorrido']].concat(Object.values(S.pruebas).sort((a, b) => a.inicio - b.inicio).map(p => [new Date(p.inicio).toLocaleString('es-PE'), p.participante, p.rol, p.tarea, p.tareaTexto, p.resultado, p.seg, p.errores, p.pasos, p.notas, (p.ruta || []).join(' > ')]));
  else if (q === 'sus') rows = [['fecha','participante'].concat(SUS_ITEMS.map((x, i) => 'p' + (i + 1)), ['puntaje'])].concat(Object.values(S.sus).map(s => [new Date(s.ts).toLocaleString('es-PE'), s.participante].concat(s.respuestas, [s.puntaje])));
  else rows = [['fecha','origen','cliente','cajero','pago','productos','subtotal','total','recibido','vuelto','puntos']].concat(ventas().map(v => [new Date(v.ts).toLocaleString('es-PE'), v.pedido || 'Mostrador', v.cliente || '', v.cajero, metodoCorto(v.metodo), v.items.length, v.subtotal, v.total, v.recibido ?? '', v.vuelto ?? '', v.puntos]));
  try { await downloads.save({filename:'al-toque-' + q + '.csv', data:'﻿' + csv(rows)}); } catch (e) { if (e && e.code !== 'declined') toast('No se pudo descargar el archivo.', 'error'); }
}

/* ---------- Formularios ---------- */
const F = {
  cLogin: async () => {
    const u = U.cli.login, c = buscarCliente(u.id);
    if (!c) return toast('No encontramos esa cuenta. Revisa tu celular, correo o código, o crea una cuenta.', 'error');
    if ((u.clave || '') !== (c.clave || CLAVE_PRUEBA)) return toast('La contraseña no coincide. Si la olvidaste, puedes recuperarla.', 'error');
    sesCliente = c.codigo; lsSet('altoque-cliente', c.codigo); Object.assign(U.cli, {tab:'inicio', sub:'', login:{id:'', clave:''}}); paso('Cliente entró');
  },
  cBuscar: async fd => { U.cli.q = String(fd.get('q') || ''); U.cli.cat = ''; U.cli.tab = 'apartar'; U.cli.sub = ''; paso('Buscó ' + U.cli.q); },
  cRegistro: async fd => {
    const nom = String(fd.get('nom') || '').trim(), ape = String(fd.get('ape') || '').trim(), dni = String(fd.get('dni') || '').replace(/\D/g, ''), nac = String(fd.get('nac') || ''), cel = String(fd.get('cel') || '').trim(), pass = String(fd.get('pass') || '');
    if (!nom || !ape) return toast('Escribe tus nombres y tus apellidos.', 'error');
    if (!/^\d{8}$/.test(dni)) return toast('El DNI debe tener 8 dígitos.', 'error');
    const esCorreo = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(cel), dig = cel.replace(/\D/g, '');
    if (!esCorreo && !/^9\d{8}$/.test(dig)) return toast('Escribe un celular de 9 dígitos que empiece con 9, o un correo.', 'error');
    if (pass.length < 4) return toast('La contraseña debe tener al menos 4 caracteres.', 'error');
    if (buscarCliente(cel)) return toast('Ya hay una cuenta con ese celular o correo. Ingresa con ella.', 'error');
    let cod; do { cod = 'AT-' + (1000 + Math.floor(Math.random() * 9000)); } while (S.clientes[cod]);
    const doc = {codigo:cod, nombre:nom + ' ' + ape, dniFinal:dni.slice(-4), clave:pass, puntos:0, creado:Date.now()};
    if (esCorreo) doc.correo = cel; else doc.celular = dig.replace(/(\d{3})(\d{3})(\d{3})/, '$1 $2 $3');
    if (nac) { const [y, m, d] = nac.split('-'); doc.cumple = d + '/' + m; }
    try { await put('clientes', cod, doc); } catch (e) { return toast('No se pudo crear la cuenta. Revisa la conexión.', 'error'); }
    sesCliente = cod; lsSet('altoque-cliente', cod); Object.assign(U.cli, {pant:'login', tab:'inicio', sub:'', bienvenida:cod}); paso('Creó cuenta ' + cod);
  },
  cRecuperar: async fd => {
    const r = U.cli.rec;
    if (r.paso === 1) { const c = buscarCliente(fd.get('cel')); if (!c) return toast('No hay ninguna cuenta con ese celular o correo.', 'error'); r.cel = String(fd.get('cel')); r.cli = c.codigo; r.codigo = String(100000 + Math.floor(Math.random() * 900000)); r.paso = 2; }
    else if (r.paso === 2) { if (String(fd.get('cod') || '').trim() !== r.codigo) return toast('El código no coincide. Revisa los 6 números.', 'error'); r.paso = 3; }
    else { const p1 = String(fd.get('p1') || ''), p2 = String(fd.get('p2') || ''); if (p1.length < 4) return toast('La contraseña debe tener al menos 4 caracteres.', 'error'); if (p1 !== p2) return toast('Las dos contraseñas no son iguales.', 'error');
      await patch('clientes', r.cli, {clave:p1}); U.cli.pant = 'login'; U.cli.login.id = r.cel; toast('Contraseña actualizada. Ya puedes ingresar.'); }
  },
  kLogin: async () => { const k = CAJEROS.find(x => x.id === U.caj.quien); if (!k || U.caj.pin !== k.pin) { U.caj.pin = ''; return toast('PIN incorrecto. Inténtalo otra vez.', 'error'); } sesCajero = {id:k.id, nombre:k.nombre}; lsSet('altoque-cajero', sesCajero); U.caj.pin = ''; paso('Cajero entró'); },
  kAbrir: async fd => { const f = parseFloat(String(fd.get('fondo')).replace(',', '.')); if (isNaN(f) || f < 0) return toast('Escribe el efectivo inicial, por ejemplo 150.00.', 'error'); await put('cajas', 'caja1', {abierta:true, cajero:sesCajero.nombre, fondo:r2(f), apertura:Date.now()}); U.caj.sec = 'apartados'; paso('Abrió caja con ' + soles(f)); },
  kRegistrar: async fd => {
    const nombre = String(fd.get('nom') || '').trim(), cel = String(fd.get('cel') || '').replace(/\D/g, ''), dni = String(fd.get('dni') || '').replace(/\D/g, '');
    if (nombre.split(/\s+/).length < 2) return toast('Escribe nombre y apellido del cliente.', 'error');
    if (!/^9\d{8}$/.test(cel)) return toast('El celular debe tener 9 dígitos y empezar con 9.', 'error');
    if (!/^\d{8}$/.test(dni)) return toast('El DNI debe tener 8 dígitos.', 'error');
    if (buscarCliente(cel)) return toast('Ese celular ya tiene una cuenta. Búscalo en la lista.', 'error');
    let cod; do { cod = 'AT-' + (1000 + Math.floor(Math.random() * 9000)); } while (S.clientes[cod]);
    await put('clientes', cod, {codigo:cod, nombre, celular:cel.replace(/(\d{3})(\d{3})(\d{3})/, '$1 $2 $3'), dniFinal:dni.slice(-4), puntos:0, creado:Date.now()});
    U.caj.flujo.cliente = cod; U.caj.nuevo = false; toast('Cliente registrado con el código ' + cod + '. Su contraseña inicial es ' + CLAVE_PRUEBA + '.');
  },
  dLogin: async fd => { if (fd.get('clave') !== CLAVE_DUENO) return toast('Clave incorrecta.', 'error'); sesDueno = true; lsSet('altoque-dueno', true); paso('Dueño entró'); },
  pIniciar: async fd => {
    const part = String(fd.get('part') || '').trim(); if (!part) return toast('Escribe el código del participante, por ejemplo P1.');
    const v = vistaActual(), t = fd.get('tarea'), def = TAREAS[v].find(x => x[0] === t);
    lsSet('altoque-ultimo-part', part);
    T = {corriendo:true, participante:part, rol:v, tarea:t, tareaTexto:def ? def[1] : 'Otra tarea', inicio:Date.now(), errores:0, pasos:0, ruta:[], notas:''}; guardarT(); panelPrueba = false;
  },
};

/* ---------- Eventos ---------- */
document.addEventListener('click', async e => {
  const el = e.target.closest('[data-act]'); if (!el) return;
  const act = el.dataset.act;
  if (T && T.corriendo && !act.startsWith('p')) { T.pasos++; guardarT(); }
  if (A[act]) { e.preventDefault(); const r = await A[act](el); if (r !== 'sin-render') render(); }
});
document.addEventListener('submit', async e => {
  const f = e.target.closest('[data-form]'); if (!f) return; e.preventDefault();
  if (T && T.corriendo && f.dataset.form !== 'pIniciar') { T.pasos++; guardarT(); }
  await F[f.dataset.form](new FormData(f)); render();
});
function setPath(path, val) { const ks = path.split('.'); let o = ks[0] === 'T' ? T : U; if (!o) return; for (let i = ks[0] === 'T' ? 1 : 0; i < ks.length - 1; i++) o = o[ks[i]]; o[ks[ks.length - 1]] = val; if (ks[0] === 'T') guardarT(); }
let inT = null;
const SIN_RENDER = ['T.notas', 'cli.login.id', 'cli.login.clave'];
document.addEventListener('input', e => {
  const el = e.target;
  if (el.dataset.color) { temaBorrador = Object.assign({}, temaBorrador || temaActual(), {[el.dataset.color]:el.value.toUpperCase()}); aplicarTema(temaBorrador); return; }
  if (el.dataset.in) { let v = el.value; if (el.dataset.in === 'caj.pin') { v = v.replace(/\D/g, '').slice(0, 4); el.value = v; } setPath(el.dataset.in, v); if (SIN_RENDER.includes(el.dataset.in)) return; clearTimeout(inT); inT = setTimeout(render, 120); }
});
document.addEventListener('change', e => { const el = e.target; if (el.dataset.color) { render(); return; } if (el.dataset.chk) { setPath(el.dataset.chk, el.checked); render(); } });
document.addEventListener('scroll', e => {
  const c = e.target; if (!c.classList || !c.classList.contains('carrusel')) return;
  const dots = c.nextElementSibling; if (!dots || !dots.classList.contains('dots')) return;
  const i = Math.round(c.scrollLeft / Math.max(1, c.firstElementChild.offsetWidth + 12));
  [...dots.children].forEach((d, j) => d.classList.toggle('on', j === i));
}, true);
window.addEventListener('hashchange', () => { panelPrueba = false; render(); window.scrollTo(0, 0); });

/* ---------- Arranque ---------- */
async function init() {
  render();
  let d = null;
  try { d = await Promise.race([window.nubeLista || Promise.resolve(null), new Promise(r => setTimeout(() => r(null), 8000))]); } catch (e) { d = null; }
  if (d) { db = d; MODE = 'db'; subscribe(); }
  else {
    MODE = 'local'; localLoad();
    if (!S.clientes['AT-4821']) { S.clientes['AT-4821'] = JUAN(); localSave(); }
  }
  render();
  downloads = {save: async ({filename, data}) => {
    const url = URL.createObjectURL(new Blob([data], {type:'text/csv;charset=utf-8'}));
    const a = document.createElement('a'); a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }};
  render();
  setInterval(tickCuentas, 1000);
  setInterval(vencerApartados, 30000);
}
init();
