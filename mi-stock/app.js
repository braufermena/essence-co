
/* ===================== DATOS ===================== */
// Escala de temperatura: 0 frío, 1 fresco, 2 templado, 3 calor, 4 calor extremo
const TEMP = ["Frío","Fresco","Templado","Calor","Calor extremo"];
const FAM = {fresco:"Fresco",acuatico:"Acuático",citrico:"Cítrico",dulce:"Dulce",gourmand:"Gourmand",especiado:"Especiado",amaderado:"Amaderado",floral:"Floral",frutal:"Frutal",aromatico:"Aromático",ambar:"Ámbar",ahumado:"Ahumado",cremoso:"Cremoso",salado:"Salado",cuero:"Cuero y tabaco"};
const OC = {dia:"Día",oficina:"Oficina",noche:"Noche",cita:"Cita",fiesta:"Fiesta"};
const PR = ["","Accesible","Medio","Premium"];

// Catálogo Essence & Co (precios actualizados el 2 de noviembre de 2026). t: A árabe, D diseñador, C Cuba, B body mist.
// precios por pieza según total del pedido: [1–4, 5–14, 15–24, 25–49, 50–99, 100+]. costo: precio del proveedor (IanCarloMV) en los mismos niveles; stock: existencias del proveedor al 2 de noviembre de 2026. Familias, clima y demanda: clasificación a partir de las notas.
const BASE = window.__BASE__ || [];
// [id, nombre, población Censo 2020 (millones), personas en pobreza 2024 (miles, INEGI), temp. verano, temp. invierno, humedad, ciudades, nota]
const ESTADOS = [
 ["ags","Aguascalientes",1.425,255.4,2,1,"baja","Aguascalientes","Industria automotriz. La Feria de San Marcos (abril–mayo) mueve mucho regalo y compra."],
 ["bc","Baja California",3.769,373.4,3,1,"baja","Tijuana, Mexicali, Ensenada","Mexicali pasa de 45 °C en verano; Tijuana y Ensenada son templadas. Frontera: el cliente compara con precios de EUA."],
 ["bcs","Baja California Sur",0.798,89.3,3,2,"media","La Paz, Los Cabos","Turismo en Los Cabos y La Paz. Calor seco con brisa de mar."],
 ["camp","Campeche",0.928,347.5,4,3,"alta","Campeche, Cd. del Carmen","Calor húmedo todo el año. Cd. del Carmen tiene trabajadores de la industria petrolera."],
 ["coah","Coahuila",3.147,421.8,4,1,"baja","Saltillo, Torreón, Monclova","Torreón es muy caluroso en verano; Saltillo es más templado. Inviernos fríos y fuerte base industrial."],
 ["col","Colima",0.731,108.8,4,3,"alta","Colima, Manzanillo","Calor húmedo; Manzanillo es puerto. Mercado pequeño con buen nivel de ingreso."],
 ["chis","Chiapas",5.544,3866.0,3,2,"alta","Tuxtla Gutiérrez, Tapachula, San Cristóbal","Tuxtla y Tapachula son calurosas; San Cristóbal es fría. Es el estado con más pobreza: decants y árabes accesibles."],
 ["chih","Chihuahua",3.742,587.3,3,0,"baja","Cd. Juárez, Chihuahua","Veranos calurosos y secos; inviernos de los más fríos del país, con heladas y nieve. Cd. Juárez es frontera."],
 ["cdmx","Ciudad de México",9.209,1843.5,2,1,"media","Toda la ciudad","Templado casi todo el año, con mañanas frías en invierno. Mucha desigualdad: hay zonas de alto poder adquisitivo y zonas populares."],
 ["dgo","Durango",1.833,529.0,3,1,"baja","Durango, Gómez Palacio, Lerdo","La capital tiene inviernos fríos; La Laguna (Gómez Palacio, Lerdo) es muy calurosa en verano."],
 ["gto","Guanajuato",6.167,1642.9,2,1,"baja","León, Irapuato, Celaya, San Francisco del Rincón","Tu base: puedes entregar en persona. Clima templado y seco."],
 ["gro","Guerrero",3.541,2092.6,4,3,"alta","Acapulco, Chilpancingo, Zihuatanejo, Iguala","Costa con calor húmedo todo el año. Nivel económico bajo: prioriza precio y decants."],
 ["hgo","Hidalgo",3.082,1140.5,2,1,"media","Pachuca, Tulancingo","Pachuca es fría y con mucho viento; la Huasteca hidalguense es cálida."],
 ["jal","Jalisco",8.348,1626.4,3,2,"media","Guadalajara, Zapopan, Puerto Vallarta","Guadalajara tiene calor seco en abril–mayo y lluvias en verano. Puerto Vallarta: calor húmedo todo el año."],
 ["mex","Estado de México",16.992,5530.4,2,1,"media","Toluca, Ecatepec, Naucalpan, Nezahualcóyotl","El mercado más grande del país por población. Toluca es de las ciudades más frías del centro."],
 ["mich","Michoacán",4.749,1694.1,3,2,"media","Morelia, Uruapan, Lázaro Cárdenas","Morelia es templada; Tierra Caliente y Lázaro Cárdenas son muy calurosas."],
 ["mor","Morelos",1.971,697.2,3,2,"media","Cuernavaca, Cuautla","Cuernavaca es templada todo el año; Cuautla y el oriente son más calurosos."],
 ["nay","Nayarit",1.235,292.1,4,3,"alta","Tepic, Bahía de Banderas","Calor húmedo en la costa (Riviera Nayarit); Tepic es más templado."],
 ["nl","Nuevo León",5.784,648.5,4,1,"media","Monterrey y zona metropolitana","Monterrey supera los 38 °C en verano y tiene inviernos cortos pero fríos. Uno de los niveles de ingreso más altos."],
 ["oax","Oaxaca",4.132,2203.5,3,2,"media","Oaxaca, Salina Cruz, Puerto Escondido","Valles centrales templados; la costa es caliente y húmeda. Nivel económico bajo."],
 ["pue","Puebla",6.583,2865.0,2,1,"media","Puebla, Tehuacán, Atlixco","Templado con inviernos frescos. Cerca de CDMX; gran mercado."],
 ["qro","Querétaro",2.368,414.0,2,1,"baja","Querétaro, San Juan del Río","Ciudad en crecimiento con industria y empleo formal. Clima templado y seco."],
 ["qroo","Quintana Roo",1.858,339.8,4,3,"alta","Cancún, Playa del Carmen, Chetumal","Calor húmedo todo el año y muchos trabajadores del turismo."],
 ["slp","San Luis Potosí",2.822,874.8,3,1,"baja","San Luis Potosí, Cd. Valles","La capital es templada y seca; la Huasteca potosina es calurosa y húmeda."],
 ["sin","Sinaloa",3.027,533.1,4,3,"alta","Culiacán, Mazatlán, Los Mochis","Verano muy caluroso y húmedo. Inviernos suaves."],
 ["son","Sonora",2.944,431.7,4,2,"baja","Hermosillo, Cd. Obregón, Nogales","Hermosillo supera los 45 °C en verano, con calor seco. Inviernos templados."],
 ["tab","Tabasco",2.402,881.5,4,3,"alta","Villahermosa","Calor húmedo todo el año, de los más intensos del país."],
 ["tamps","Tamaulipas",3.527,720.4,4,2,"alta","Tampico, Reynosa, Matamoros, Nuevo Laredo","Tampico es húmedo; Reynosa, Matamoros y Nuevo Laredo son calurosos y fronterizos."],
 ["tlax","Tlaxcala",1.343,598.7,2,1,"media","Tlaxcala, Apizaco","Templado-frío. Estado pequeño, cerca de Puebla."],
 ["ver","Veracruz",8.063,3601.9,4,3,"alta","Veracruz, Xalapa, Coatzacoalcos, Poza Rica","El puerto y Coatzacoalcos tienen calor húmedo. Xalapa es templada y lluviosa."],
 ["yuc","Yucatán",2.320,633.6,4,3,"alta","Mérida, Progreso, Valladolid","Mérida pasa de 40 °C en abril–mayo y es húmeda. Inviernos suaves."],
 ["zac","Zacatecas",1.622,605.3,2,0,"baja","Zacatecas, Fresnillo","Semiseco con inviernos fríos; de los estados más fríos del centro-norte."]
].map(a=>({id:a[0],n:a[1],pob:a[2],pobres:a[3],v:a[4],i:a[5],hum:a[6],ciudades:a[7],nota:a[8]}));
// Porcentajes publicados por INEGI para los tres estados con menos pobreza; el resto es aproximado con la población del Censo 2020
const POBREZA_PUBLICADA = {bc:9.9,bcs:10.2,nl:10.6};

const MESES = ["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];
const TEMPORADA = [
 "Reyes (6 de enero) y cuesta de enero: ofrece decants y opciones económicas.",
 "14 de febrero: la fecha fuerte para regalar perfume a la pareja. Arma kits de regalo desde finales de enero.",
 "Empieza la primavera: suben los perfumes frescos. Prepara inventario para Semana Santa.",
 "Semana Santa y calor: frescos y acuáticos se venden más.",
 "10 de mayo (Día de las Madres): perfumes de mujer y sets de regalo.",
 "Día del Padre (tercer domingo de junio): perfumes de hombre.",
 "Vacaciones de verano: frescos, cítricos y decants de viaje.",
 "Regreso a clases: el gasto se va a útiles. Ofrece decants y opciones accesibles.",
 "Fiestas patrias. Buen momento para conseguir revendedores nuevos antes de fin de año.",
 "Prepara fin de año: los revendedores compran inventario para el Buen Fin y Navidad.",
 "Buen Fin (mediados de noviembre) y arranque de la temporada navideña: la mejor época para revendedores. Los dulces y especiados empiezan a venderse más.",
 "Navidad, aguinaldo e intercambios: el mes más fuerte para regalos."
];

/* ===================== ESTADO Y GUARDADO ===================== */
let S = {clientes:[], borrados:[], cat:{}, extra:[], cfg:{diaCompra:4}};
let dbRef = null, saveMode = "local", saving = false, pending = false;
const LS_KEY = "essence-centro-v1";
function lsGet(){ try{ const r = localStorage.getItem(LS_KEY); return r? JSON.parse(r): null; }catch(e){ return null; } }
function lsSet(){ try{ localStorage.setItem(LS_KEY, JSON.stringify(S)); return true; }catch(e){ return false; } }
function setPill(txt, cls){ const p = document.getElementById("savePill"); p.textContent = txt; p.className = "pill " + (cls||""); }
let saveTimer = null, saveTimerVivo = false;
const SOLO_CONSULTA = !window.__BASE__;
async function saveFinanzas(){
  S.finanzas = finz();
  if(!SOLO_CONSULTA){ save(); return; }
  lsSet();
  if(!dbRef){ return; }
  try{ setPill("Guardando…","plain"); await dbRef.update({finanzas:S.finanzas, extra:S.extra||[]}); setPill("Guardado en tu cuenta","good"); }
  catch(e){ setPill("No se pudo guardar","bad"); }
}
function save(){
  if(SOLO_CONSULTA){ toast("Esta versión es solo de consulta: registra los cambios en la página de GitHub"); setTimeout(()=>location.reload(), 1800); return; }
  lsSet();
  if(saveMode !== "db"){ setPill(lsSet()? "Guardado en este navegador" : "Sin guardar", lsSet()? "warn":"bad"); return; }
  clearTimeout(saveTimer);
  setPill("Guardando…","plain");
  remotoPendiente = null; // lo local es más nuevo
  saveTimerVivo = true;
  saveTimer = setTimeout(()=>{ saveTimerVivo = false; flush(); }, 600);
}
async function flush(){
  if(!dbRef) return;
  if(saving){ pending = true; return; }
  saving = true;
  try{
    await dbRef.set({clientes:S.clientes, borrados:S.borrados||[], finanzas:finz(), cat:S.cat, extra:S.extra, cfg:S.cfg||{}, persona:yo(), actualizado:new Date().toISOString()});
    setPill("Guardado en tu cuenta","good");
  }catch(e){
    if(e && e.code === "unavailable"){ await new Promise(r=>setTimeout(r, 800+Math.random()*800)); saving=false; return flush(); }
    if(e && e.code === "invalid_argument"){ saving=false; setPill("Tu acceso es solo de lectura: pide a Braulio que te comparta como Colaborador","bad"); return; }
    setPill("No se pudo guardar en tu cuenta; quedó en este navegador","warn");
  }
  saving = false;
  remotoPendiente = null; // lo que llegó mientras guardabas es anterior a tu cambio
  if(pending){ pending = false; flush(); }
}
let OTROS = {}, MI_UID = null, ES_DUENO = null, migrado = false, remotoPendiente = null;
function saveTimer_activo(){ return !!saveTimerVivo; }
const SOCIOS_EQ = ["Braulio","Santiago"];
function yo(){ return (S.cfg&&S.cfg.persona) || (ES_DUENO===false? "Santiago" : "Braulio"); }
function cargarS(d){ S = {finanzas: JSON.parse(JSON.stringify(d.finanzas||{gastos:[],pagosIan:[],restocks:[]})), clientes: JSON.parse(JSON.stringify(d.clientes||[])), borrados: JSON.parse(JSON.stringify(d.borrados||[])), cat: JSON.parse(JSON.stringify(d.cat||{})), extra: JSON.parse(JSON.stringify(d.extra||[])), cfg: JSON.parse(JSON.stringify(d.cfg||{diaCompra:4}))}; }
async function initStore(){
  const local = lsGet();
  if(local){ S = Object.assign({clientes:[],cat:{},extra:[],cfg:{diaCompra:4}}, local); }
  setPill(local? "Guardado en este navegador":"Listo", local? "warn":"plain");
  renderAll();
  if(!window.claude || !window.claude.use) return;
  try{
    const [db, user] = await Promise.all([claude.use("db"), claude.use("user")]);
    if(!db || !user) return;
    const uid = await user.id();
    if(!uid) return;
    MI_UID = uid;
    try{ ES_DUENO = user.isOwner? !!(await user.isOwner()) : null; }catch(e){ ES_DUENO = null; }
    const privado = db.doc("data/users/" + uid + "/centro");
    dbRef = db.doc("equipo/" + uid);
    let first = true;
    const t = setTimeout(()=>{ if(first) setPill("No se pudo conectar; usando este navegador","warn"); }, 10000);
    db.collection("equipo").onSnapshot(async qs=>{
      if(!qs.metadata.fromCache) clearTimeout(t);
      const otros = {}; let mio = null;
      qs.docs.forEach(d=>{ if(!d.exists) return; if(d.id===uid) mio = d; else otros[d.id] = d.data(); });
      OTROS = otros;
      saveMode = "db";
      if(mio){
        if(!mio.metadata.hasPendingWrites){
          const nuevo = mio.data();
          if($("#ov").classList.contains("on") || saving || saveTimer_activo()) remotoPendiente = nuevo;
          else { cargarS(nuevo); lsSet(); }
        }
        setPill("Guardado en tu cuenta","good");
      } else if(first && !qs.metadata.fromCache && !migrado){
        migrado = true;
        // primera vez con la versión compartida: trae lo que estaba guardado antes
        try{ const old = await privado.get(); if(old.exists) cargarS(old.data()); }catch(e){}
        S.cfg = S.cfg||{diaCompra:4};
        if(!S.cfg.persona) S.cfg.persona = (ES_DUENO===false? "Santiago" : "Braulio");
        if(S.clientes.length || Object.keys(S.cat||{}).length || (S.extra||[]).length || S.cfg.persona) flush();
      }
      if(!qs.metadata.fromCache) first = false;
      renderAll();
    }, err=>{ clearTimeout(t); saveMode="local"; setPill("Guardado en este navegador","warn"); renderAll(); });
  }catch(e){ /* sin capacidad: se queda en el navegador */ }
}

/* ===================== UTILIDADES ===================== */
const $ = s=>document.querySelector(s);
const esc = s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const money = n=>"$" + (Math.round(n)||0).toLocaleString("es-MX");
const uid = ()=>Math.random().toString(36).slice(2,10);
function hoyISO(){ const d=new Date(); d.setMinutes(d.getMinutes()-d.getTimezoneOffset()); return d.toISOString().slice(0,10); }
function addDays(iso, n){ const d = new Date(iso+"T12:00:00"); d.setDate(d.getDate()+n); return d.toISOString().slice(0,10); }
function diffDays(a, b){ return Math.round((new Date(a+"T12:00:00") - new Date(b+"T12:00:00"))/86400000); }
function fecha(iso){ const d=new Date(iso+"T12:00:00"); return d.toLocaleDateString("es-MX",{day:"numeric",month:"short"}); }
function toast(t){ const el=$("#toast"); el.textContent=t; el.classList.add("on"); clearTimeout(el._t); el._t=setTimeout(()=>el.classList.remove("on"),1800); }
async function copiar(txt){
  try{ await navigator.clipboard.writeText(txt); toast("Mensaje copiado"); }
  catch(e){
    const ta=document.createElement("textarea"); ta.value=txt; document.body.appendChild(ta); ta.select();
    let ok=false; try{ ok=document.execCommand("copy"); }catch(_){}
    ta.remove(); toast(ok? "Mensaje copiado" : "No se pudo copiar: mantén presionado el texto para copiarlo");
  }
}
function waLink(tel, txt){ const n=String(tel||"").replace(/\D/g,""); if(!n) return ""; const full = n.length===10? "52"+n : n; return "https://wa.me/"+full+"?text="+encodeURIComponent(txt); }
document.addEventListener("click", e=>{
  const b = e.target.closest("[data-copy]");
  if(b){ const src = document.getElementById(b.dataset.copy); if(src) copiar(src.textContent); }
  const bf = e.target.closest("[data-notapdf],[data-notaxls]");
  if(bf){ const [cid,pid] = (bf.dataset.notapdf||bf.dataset.notaxls).split("|"); const c = clientesVista().concat(S.borrados||[]).find(x=>x.id===cid); const p = c && (c.pedidos||[]).find(x=>x.id===pid); if(c&&p){ bf.disabled=true; (bf.dataset.notapdf? notaPDF(c,p) : notaExcel(c,p)).catch(err=>toast("No se pudo crear el archivo. Revisa tu conexión e inténtalo otra vez")).finally(()=>bf.disabled=false); } }
  const bn = e.target.closest("[data-copynota]");
  if(bn){ const [cid,pid] = bn.dataset.copynota.split("|"); const c = clientesVista().concat(S.borrados||[]).find(x=>x.id===cid); const p = c && (c.pedidos||[]).find(x=>x.id===pid); if(c&&p) copiarTabla(c,p); }
});

function perfumes(){ const ids=new Set(BASE.map(p=>p.id).concat((S.extra||[]).map(p=>p.id))); const otros=[]; Object.values(OTROS).forEach(d=>((d&&d.extra)||[]).forEach(p=>{ if(p&&p.id&&!ids.has(p.id)){ ids.add(p.id); otros.push(p); } })); return BASE.concat(S.extra||[], otros); }
function catDueno(){ const d = Object.values(OTROS).find(x=>x&&x.persona==="Braulio"); return (d&&d.cat)||{}; }
function info(p){ return S.cat[p.id] || (yo()!=="Braulio"? catDueno()[p.id] : null) || {}; }
function costoDe(p, pz){ const o=info(p).costo; const t=tierIdx(pz||1); if(o) return o*(1-[0,.10,.15,.18,.20,.22][t]); return p.costo? p.costo[t] : 0; }
function agotado(p){ const i=info(p); if(typeof i.agotado==="boolean") return i.agotado; if(p.stock==null) return !String(p.id).startsWith("x"); return p.stock<=0; }
// Regla de margen de Braulio (sobre el costo del proveedor)
function margenRegla(c){ return c<300? .35 : c<=700? .20 : c<=1500? .15 : c<=2500? .10 : .08; }
function minRegla(c){ return c<300? 0 : c<=700? 100 : c<=1500? 140 : c<=2500? 225 : 250; }
function precioRegla(c){ return Math.round(Math.max(c*(1+margenRegla(c)), c+minRegla(c))/5)*5; }
const TIPO = {A:"Árabe",D:"Diseñador",C:"Cuba",B:"Body mist"};
function tierIdx(pz){ return pz>=100?5: pz>=50?4: pz>=25?3: pz>=15?2: pz>=5?1: 0; }
function precioDe(p, pz){ const pr=p.precios||[]; return pr[tierIdx(pz||1)] || pr[0] || 0; }
function precioTxt(p, rev){ const a=precioDe(p,1); if(!a) return ""; return rev? `${money(precioDe(p,5))} en mayoreo (5+ piezas)` : money(a); }

/* ===================== SOBRE PEDIDO: catálogo de Ian ===================== */
// Todo el catálogo público de Ian (hoja MASTER) entra como "Sobre pedido". Se guarda una copia en este
// navegador con su fecha para que funcione sin internet. Un perfume que está en tu stock y en Ian sale una sola vez.
const IAN_HOJA = "19R5QP8YlFsJujsyJaUVIjaMQxzQRbsMPMNA5IvDl92M";
const IAN_LS = "ms_ian_catalogo_v1";
const IAN_DESC = [0,.10,.15,.18,.20,.22]; // escala de Ian por piezas: 1–4, 5–14, 15–24, 25–49, 50–99, 100+
const SP_ESTADOS = [["porPedir","Por pedir"],["pedido","Pedido a Ian"],["llego","Llegó"],["entregado","Entregado"]];
let IAN = {fecha:null, items:[]}, IAN_CLAVE = {}, ianSoloCache = {firma:"", lista:[]};
// Misma clave para "Mont Blanc Legend Red EDP" y "Montblanc Legend Red EDP", sin importar el orden de las palabras
function claveNombre(m, n){
  let s = (String(m||"")+" "+String(n||"")).normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();
  s = s.replace(/\bmont\s+blanc\b/g,"montblanc").replace(/\byves\s+saint\s+laurent\b/g,"ysl").replace(/\bdolce\s*(?:&|and|y)?\s*gabbana\b/g,"dolce gabbana").replace(/\bpor\b/g,"pour");
  const fuera = new Set(["perfume","caballero","dama","para","de","del","la","el","y","and"]);
  return s.split(/[^a-z0-9]+/).filter(t=>t && !fuera.has(t)).sort().join(" ");
}
function aplicarIan(c){
  IAN = c && Array.isArray(c.items)? c : {fecha:null, items:[]};
  IAN_CLAVE = {}; IAN.items.forEach(it=>{ const k=claveNombre(it.m, it.n); if(!IAN_CLAVE[k]) IAN_CLAVE[k]=it; });
  ianSoloCache.firma = "";
}
async function cargarIan(){
  try{ aplicarIan(JSON.parse(localStorage.getItem(IAN_LS))); }catch(e){}
  if(!navigator.onLine) return;
  const pedir = async sel=>{
    const r = await fetch(`https://docs.google.com/spreadsheets/d/${IAN_HOJA}/gviz/tq?tqx=out:json&sheet=MASTER${sel? "&tq="+encodeURIComponent("select "+sel) : ""}`);
    const j = JSON.parse((await r.text()).match(/google\.visualization\.Query\.setResponse\(([\s\S]*)\)/)[1]);
    if(j.status==="error") throw new Error("gviz");
    const cols = j.table.cols.map(c=>String(c.label||"").trim()), ci = n=>cols.indexOf(n);
    if(["ID","MARCA","PERFUME","STOCK","PRECIO_PUBLICO"].some(n=>ci(n)<0)) return null;
    const v = (r,n)=>{ const i=ci(n); return i<0||!r.c[i]? null : r.c[i].v; };
    return j.table.rows.filter(r=>v(r,"ID") && String(v(r,"EN_CATALOGO")||"").trim().toUpperCase()!=="NO").map(r=>({
      iid:String(v(r,"ID")), m:String(v(r,"MARCA")||"").trim(), n:String(v(r,"PERFUME")||"").trim(),
      ml: v(r,"TAMAÑO")? String(v(r,"TAMAÑO")).replace(/\.0$/,"")+" ml" : "", gen:String(v(r,"TIPO")||"").trim(),
      stock: parseInt(v(r,"STOCK"))||0, p1: parseFloat(v(r,"PRECIO_PUBLICO"))||0 })).filter(it=>it.p1>0);
  };
  try{
    let items = null;
    try{ items = await pedir("A,C,D,E,F,H,J,W"); }catch(e){}
    if(!items) items = await pedir("");
    if(!items || !items.length) return;
    const c = {fecha: hoyISO(), items};
    try{ localStorage.setItem(IAN_LS, JSON.stringify(c)); }catch(e){}
    aplicarIan(c); renderAll();
  }catch(e){ console.warn("Catálogo de Ian:", e); }
}
// Precios de sobre pedido que ya publica essenceyco.com (catalogo/productos.js): si un perfume está ahí, se usa ese precio
const SITIO_LS = "ms_sitio_precios_v1";
let SITIO = {};
function aplicarSitio(c){ SITIO = (c && c.precios) || {}; }
async function cargarSitio(){
  try{ aplicarSitio(JSON.parse(localStorage.getItem(SITIO_LS))); }catch(e){}
  if(!navigator.onLine) return;
  try{
    const t = await (await fetch("https://essenceyco.com/catalogo/productos.js", {cache:"no-store"})).text();
    const d = JSON.parse(t.slice(t.indexOf("=")+1).trim().replace(/;\s*$/,""));
    const precios = {};
    (d.productos||[]).forEach(p=>{ if(p && p.entrega==="sobre_pedido" && Array.isArray(p.mayoreo) && p.precio) precios[claveNombre(p.marca, p.nombre)] = p.mayoreo.map(m=>+m[1]||0); });
    const c = {fecha: hoyISO(), precios};
    try{ localStorage.setItem(SITIO_LS, JSON.stringify(c)); }catch(e){}
    aplicarSitio(c); renderAll();
  }catch(e){ console.warn("Precios del sitio:", e); }
}
function precioSitio(p){ const pr = p && SITIO[claveNombre(p.m, p.n)]; return pr && pr.length===6 && pr[0]? pr : null; }
function ianDe(p){ if(!p) return null; if(p.ian) return p.ianItem; return IAN_CLAVE[claveNombre(p.m, p.n)] || null; }
// Perfumes que solo están en Ian (no en tu stock ni en los que agregaste)
function ianSolo(){
  const ps = perfumes(), firma = ps.length+"|"+IAN.fecha+"|"+IAN.items.length;
  if(ianSoloCache.firma===firma) return ianSoloCache.lista;
  const tuyos = new Set(ps.map(p=>claveNombre(p.m, p.n))), vistos = new Set();
  const G = {Hombre:"H", Mujer:"M", Unisex:"U"};
  const lista = IAN.items.filter(it=>{ const k=claveNombre(it.m, it.n); if(tuyos.has(k) || vistos.has(k)) return false; vistos.add(k); return true; })
    .map(it=>({id:"ian-"+String(it.iid).toLowerCase().replace(/[^a-z0-9]+/g,"-"), n:it.n, m:it.m, ml:it.ml, g:G[it.gen]||"U", t:"", fam:[], oc:[], notas:[], ian:true, ianItem:it, img:0}));
  ianSoloCache = {firma, lista};
  return lista;
}
function catalogoCompleto(){ return perfumes().concat(ianSolo()); }
// Lo que tienes en tu stock (0 si solo está en Ian o lo marcaste agotado)
function tienes(p){ if(!p || p.ian) return 0; if(info(p).agotado===true) return 0; return Math.max(0, Math.floor(+p.stock||0)); }
// Etiqueta de cada perfume: En stock · N / Últimas N / Sobre pedido · 3–7 días / Sin existencia con proveedor
function modoVenta(p){
  const n = tienes(p);
  if(n>=3) return {tipo:"stock", n, txt:`En stock · ${n}`, cls:"good"};
  if(n>=1) return {tipo:"ultimas", n, txt:`Últimas ${n}`, cls:"amber"};
  const it = ianDe(p);
  if(it && it.stock<=0) return {tipo:"sinprov", n:0, txt:"Sin existencia con proveedor", cls:"bad"};
  return {tipo:"pedido", n:0, txt:"Sobre pedido · 3–7 días", cls:"plain"};
}
function esSobrePedido(p){ const t=modoVenta(p).tipo; return t==="pedido" || t==="sinprov"; }
// Regla de márgenes de la app, redondeada hacia arriba a múltiplos de $5
function precioRegla5(c){ return Math.ceil(Math.max(c*(1+margenRegla(c)), c+minRegla(c))/5)*5; }
// Lo que te cuesta con Ian según las piezas (si no está en Ian, tu costo de siempre)
function costoIan(p, pz){ const it=ianDe(p); if(it && it.p1) return it.p1*(1-IAN_DESC[tierIdx(pz||1)]); return costoDe(p, pz); }
// Escala de sobre pedido. Un agotado se trata igual que uno que solo está en Ian: no conserva su precio de antes.
//  · Con costo de Ian: cada nivel es tu regla de márgenes sobre lo que te cuesta con Ian en ese mismo nivel
//    (1–4: p1, 5–14: p1 × 0.90, 15–24: × 0.85, 25–49: × 0.82, 50–99: × 0.80, 100+: × 0.78). Siempre ganas tu margen.
//    Si por el redondeo un nivel saliera más caro que el anterior, se usa el del anterior.
//  · Sin costo de Ian: se deja la escala que ya tenía (la tuya o la del sitio) con el aviso "Sin costo de Ian: revisa el precio".
const SP_PCT = [0, 0, .055, .09, .11, .13]; // solo para los que no tienen costo de Ian ni escala del sitio
function preciosPedido(p){
  const it = ianDe(p);
  if(it && it.p1){
    const out = [];
    IAN_DESC.forEach((d,t)=>{ const pr = precioRegla5(it.p1*(1-d)); out.push(t? Math.min(out[t-1], pr) : pr); });
    return out;
  }
  const sitio = !(p.precios&&p.precios[0]) && precioSitio(p);
  if(sitio) return sitio.slice();
  const base = (p.precios&&p.precios[0]) || 0;
  if(!base) return [0,0,0,0,0,0];
  return SP_PCT.map(x=>Math.ceil(base*(1-x)/5)*5);
}
function precioPedido(p, pz){ return preciosPedido(p)[tierIdx(pz||1)]; }
// Precio según la etiqueta: sobre pedido usa su escala; en stock (incluye Últimas 1 y 2), la de siempre
function precioVenta(p, pz){ return esSobrePedido(p)? precioPedido(p, pz) : precioDe(p, pz); }
// Aviso solo cuando un sobre pedido no tiene costo de Ian: su precio no se pudo calcular con tu regla
function margenBajo(p){ if(!esSobrePedido(p)) return ""; const it=ianDe(p); return it && it.p1? "" : "Sin costo de Ian: revisa el precio"; }
function estadoSP(it){ return it.spE || "porPedir"; }
function textoSP(e){ return (SP_ESTADOS.find(x=>x[0]===e)||SP_ESTADOS[0])[1]; }
// Días que lleva una línea en "Pedido a Ian"
function diasPedidoIan(it){ return estadoSP(it)==="pedido" && it.spF && it.spF.pedido? diffDays(hoyISO(), it.spF.pedido) : 0; }
function fotoHTML(p, cls){ return p && p.img? `<img class="foto ${cls||""}" src="img/${p.id}.jpg" alt="${esc(p.n)}" loading="lazy" width="56" height="56">` : `<span class="foto nofoto ${cls||""}">Sin foto</span>`; }
function huele(p){
  if(p.huele) return p.huele;
  const parts=(p.notas||[]).map(x=>(x||"").split(",").map(y=>y.trim()).filter(Boolean));
  const pick=[...(parts[0]||[]).slice(0,2),...(parts[1]||[]).slice(0,1),...(parts[2]||[]).slice(0,1)];
  if(!pick.length) return "—";
  return pick.length===1? pick[0] : pick.slice(0,-1).join(", ")+" y "+pick[pick.length-1].toLowerCase();
}
function estadoById(id){ return ESTADOS.find(e=>e.id===id); }
function pobrezaPct(e){ return POBREZA_PUBLICADA[e.id] || (e.pobres/1000)/e.pob*100; }
function nivelEcon(e){
  const p = pobrezaPct(e);
  if(p<16) return {n:5,t:"Alto"}; if(p<22) return {n:4,t:"Medio-alto"}; if(p<33) return {n:3,t:"Medio"}; if(p<45) return {n:2,t:"Medio-bajo"}; return {n:1,t:"Bajo"};
}
function climaMes(e, m){ // m 0-11
  if(m>=3 && m<=9) return {t:e.v, s:"Temporada de calor y lluvias"};
  if(m===11 || m<=1) return {t:e.i, s:"Invierno"};
  return {t:Math.min(e.v, e.i+1), s: m===10? "Otoño: días templados, noches frescas" : "Primavera: empieza el calor"};
}
function generoOk(p, g){ return g==="T" || p.g===g || p.g==="U"; }

/* Puntaje de un perfume para un contexto */
function puntaje(p, ctx){
  let s = 0, why = [];
  const t = ctx.t;
  if(t < p.cmin){ s -= (p.cmin-t)*3; } else if(t > p.cmax){ s -= (t-p.cmax)*3; } else { s += 3; why.push("va bien con clima " + TEMP[t].toLowerCase()); }
  const fresco = p.fam.some(f=>["acuatico","citrico","fresco"].includes(f));
  if(ctx.hum==="alta" && t>=3){
    if(p.int===3) s -= 2;
    if(p.fam.includes("gourmand")) s -= 2;
    if(fresco){ s += 1; why.push("aguanta la humedad sin empalagar"); }
  }
  if(t<=1 && p.int>=2 && !fresco){ s += 0.5; }
  const w = ctx.tipo==="rev"? 1.5 : 0.8;
  s += p.dem * w;
  if(p.dem===3) why.push(ctx.tipo==="rev"? "alta rotación: se vende rápido" : "de los más buscados");
  if(ctx.econ){
    const ideal = ctx.econ<=2? 1 : ctx.econ===3? 1.5 : ctx.econ===4? 2 : 2.5;
    const d = Math.abs(p.pr - ideal);
    s -= d * (ctx.tipo==="rev"? 1.6 : 1.0);
    if(d<=0.5) why.push("precio acorde a la zona");
  }
  if(ctx.pres){ s -= Math.abs(p.pr - ctx.pres) * 2; }
  if(ctx.estilo && ctx.estilo!=="nose"){
    const mapa = {fresco:["fresco","acuatico","citrico","aromatico"],dulce:["dulce","gourmand","cremoso","ambar"],amaderado:["amaderado","especiado","ahumado","ambar"],floral:["floral","frutal"]};
    if(p.fam.some(f=>mapa[ctx.estilo].includes(f))){ s += 4; why.push("es del estilo que le gusta"); } else s -= 2;
  }
  if(ctx.momento){
    const mm = ctx.momento==="noche"? ["noche","fiesta"] : [ctx.momento];
    if(p.oc.some(o=>mm.includes(o))){ s += 2; why.push("ideal para " + (OC[ctx.momento]||ctx.momento).toLowerCase()); } else s -= 1;
  }
  if(ctx.gusta){
    const g = perfumes().find(x=>x.id===ctx.gusta);
    if(g && g.id!==p.id){ const c = p.fam.filter(f=>g.fam.includes(f)).length; s += c*1.5; if(c>=2) why.push("se parece en estilo a " + g.n); }
    if(g && g.id===p.id) s -= 5;
  }
  if(p.t==="C"||p.t==="B") s -= 3;
  return {s, why};
}
function recomendar(ctx, n){
  let lista = perfumes().filter(p=>generoOk(p, ctx.g));
  lista = lista.filter(p=>!agotado(p));
  if(!ctx.extra) lista = lista.filter(p=>p.t!=="C" && p.t!=="B");
  if(ctx.linea==="A" || ctx.linea==="D") lista = lista.filter(p=>p.t===ctx.linea);
  return lista.map(p=>Object.assign({p}, puntaje(p, ctx))).sort((a,b)=>b.s-a.s).slice(0,n);
}
function consejosClima(t, hum){
  if(t>=3 && hum==="alta") return {si:["Cítricos","Acuáticos","Frutales ligeros","Frescos"], no:"Gourmands muy dulces e intensos de día: con calor húmedo se vuelven empalagosos.", tip:"Recomienda 2 o 3 atomizaciones y llevar un decant para retocar."};
  if(t>=3) return {si:["Frescos especiados","Aromáticos","Acuáticos","Dulces solo de noche"], no:"Perfumes muy pesados de día con el calor más fuerte.", tip:"Con calor seco el perfume se evapora rápido: ofrece los de buena duración y un decant para retocar."};
  if(t===2) return {si:["Versátiles","Frescos de día","Dulces y amaderados de noche"], no:"Casi nada: es el clima más fácil para vender de todo.", tip:"Ofrece un fresco para el día y uno dulce para la noche: dos ventas en lugar de una."};
  return {si:["Dulces","Gourmand","Especiados","Ámbar y vainilla"], no:"Acuáticos muy ligeros: con frío casi no se notan.", tip:"Con frío los perfumes intensos lucen más y duran más: es buen momento para los árabes dulces."};
}
function consejoEcon(n){
  return ["",
   "Prioriza árabes accesibles y decants. Ofrece apartado o pagos en partes y sets de decants para probar.",
   "La mayoría en árabes, con 1 o 2 de diseñador muy conocidos para quien quiera marca.",
   "Mezcla árabes con diseñador. Los árabes dan la ganancia; el diseñador da confianza.",
   "Buen poder de compra: más diseñador y árabes premium. Cuida la presentación y el empaque.",
   "El cliente valora marca y originalidad: diseñador, árabes premium y kits de regalo bien presentados."][n];
}

/* ===================== HOY ===================== */
const EJEMPLOS = [
  {id:"ej1",nombre:"Mariana (ejemplo)",tel:"",estado:"gto",ciudad:"León",tipo:"rev",entrega:"local",notas:"Vende en su trabajo",ejemplo:true,pedidos:[{id:"p1",fecha:addDays(hoyISO(),-14),entregado:true,fechaEntrega:addDays(hoyISO(),-14),semanas:4,piezas:6,total:3340,anticipo:1000,abonos:[{fecha:addDays(hoyISO(),-7),monto:585}],items:[{n:"Khamrah",m:"Lattafa",q:2,precio:615},{n:"Yara Moi EDP",m:"Lattafa",q:2,precio:560},{n:"Asad EDP",m:"Lattafa",q:2,precio:510}],perfumes:"Khamrah x2, Yara Moi x2, Asad x2",seg:{d7:addDays(hoyISO(),-7)},garantia:{}}]},
  {id:"ej2",nombre:"Jorge (ejemplo)",tel:"",estado:"nl",ciudad:"Monterrey",tipo:"per",entrega:"paqueteria",notas:"",ejemplo:true,pedidos:[{id:"p2",fecha:addDays(hoyISO(),-3),enviado:true,paqueteria:"Estafeta",guia:"7012345678",fechaEnvio:addDays(hoyISO(),-2),piezas:1,total:2335,anticipo:2335,envioCobrado:140,items:[{n:"Ultra Male EDT",m:"Jean Paul Gaultier",q:1,precio:2195}],perfumes:"Ultra Male EDT",seg:{},garantia:{}}]},
  {id:"ej3",nombre:"Luis (ejemplo)",tel:"",estado:"gto",ciudad:"San Francisco del Rincón",tipo:"per",entrega:"local",notas:"",ejemplo:true,pedidos:[{id:"p3",fecha:addDays(hoyISO(),-1),entregado:false,piezas:1,total:690,anticipo:300,items:[{n:"Odyssey Mandarin Sky",m:"Armaf",q:1,precio:690}],perfumes:"Odyssey Mandarin Sky",seg:{},garantia:{}}]}
];
EJEMPLOS.forEach(c=>c.pedidos.forEach(p=>(p.items||[]).forEach(it=>{ const f=BASE.find(x=>x.n===it.n && x.m===it.m); if(f) it.id=f.id; })));
function vendCliente(c){ if(!c) return yo(); if(c.vend) return c.vend; const ps=(c.pedidos||[]).filter(p=>p.vend); if(ps.length){ const n={}; ps.forEach(p=>n[p.vend]=(n[p.vend]||0)+1); return Object.keys(n).sort((a,b)=>n[b]-n[a])[0]; } return yo(); }
let filtroVend = "todos";
document.addEventListener("click", e=>{ const b=e.target.closest("[data-cv]"); if(!b) return; filtroVend=b.dataset.cv; document.querySelectorAll("[data-cv]").forEach(x=>x.setAttribute("aria-pressed", x===b?"true":"false")); renderClientes(); });
function clientesVista(){ return S.clientes.length? S.clientes : EJEMPLOS; }
function piezasTot(c){ return (c.pedidos||[]).reduce((a,p)=>a+(+p.piezas||0),0); }
function nivelSocio(c){
  if(c.tipo!=="rev") return {t:"Cliente",cls:"plain"};
  const n = piezasTot(c);
  if(n>=75) return {t:"Socio Oro",cls:"amber"};
  if(n>=30) return {t:"Socio Plata",cls:""};
  if(n>0) return {t:"Socio",cls:"good"};
  return {t:"Prospecto",cls:"plain"};
}
const PAQUETERIAS = ["Estafeta","DHL","FedEx","Paquetexpress","J&T Express","99 Minutos","Redpack","Correos de México","Otra"];
function entregaDe(c,p){ return c.entrega || (p&&p.entrega) || (c.estado==="gto"? "local" : "paqueteria"); }
function garantiaAplica(c,p){ return c.tipo==="rev" && +p.piezas>=5 && entregaDe(c,p)==="local"; }
function fueEntregado(p){ return p.entregado!=null? !!p.entregado : p.estado==="Entregado"; }
function fueEnviado(p){ return p.enviado!=null? !!p.enviado : (p.estado==="Enviado"||p.estado==="Entregado"); }
function pagado(p){ return (+p.anticipo||0) + (p.abonos||[]).reduce((a,x)=>a+(+x.monto||0),0); }
function saldo(p){ return Math.max(0, Math.round((+p.total||0) - pagado(p))); }
function pagoSemanal(p){ const n=+p.semanas||0; if(!n) return 0; return Math.ceil(Math.max(0,(+p.total||0)-(+p.anticipo||0))/n); }
function proxCobro(c,p){ if(entregaDe(c,p)!=="local" || !(+p.semanas) || saldo(p)<=0 || !fueEntregado(p)) return null; return addDays(p.fechaEntrega||p.fecha, 7*((p.abonos||[]).length+1)); }
function estadoPed(c,p){
  const s = saldo(p), sem = +p.semanas>0;
  if(entregaDe(c,p)==="local"){
    if(!fueEntregado(p)) return {t:"Por entregar", cls:"warn", fin:false};
    if(s>0) return {t: sem? "Pagando a semanas" : "Entregado, con saldo", cls:"warn", fin:false};
    return {t: sem? "Liquidado" : "Entregado y pagado", cls:"good", fin:true};
  }
  if(!fueEnviado(p)) return {t:"Por enviar", cls:"warn", fin:false};
  if(s>0) return {t:"Enviado, con saldo", cls:"warn", fin:false};
  return {t:"Enviado y pagado", cls:"good", fin:true};
}
function catPed(c,p){
  const loc = entregaDe(c,p)==="local", sem = +p.semanas>0, s = saldo(p);
  return {porEnviar: loc? !fueEntregado(p) : !fueEnviado(p), enviados: !loc && fueEnviado(p), semanas: sem && s>0, liquidados: sem && s<=0};
}
function oroElegible(p){ const o=info(p).oro; if(typeof o==="boolean") return o; if(!p || !p.precios || !costoDe(p,5) || p.t==="C" || p.t==="B") return false; const g=precioDe(p,15)-costoDe(p,5); return g>=60 && g/precioDe(p,15)>=0.10; }
function tierLabel(pz){ return ["1–4","5–14","15–24","25–49","50–99","100+"][tierIdx(pz)] + " piezas"; }
function perfById(id){ return perfumes().find(x=>x.id===id) || (String(id).startsWith("ian-")? ianSolo().find(x=>x.id===id) : undefined); }
function calcPedido(lines, desc, envCob, envCosto, pzPrecio){
  const pz = lines.reduce((a,l)=>a+(+l.q||0),0), pzP = Math.max(pz, +pzPrecio||0);
  let sub=0, costo=0;
  // Las líneas sobre pedido (l.sp) usan la escala de sobre pedido y el costo de Ian; no llevan precio Oro
  const det = lines.map(l=>{ const p=perfById(l.id); const oro = !!(p && !l.sp && pzP>pz && oroElegible(p)); const pr = (l.pm!=null && l.pm!=="")? (+l.pm||0) : (l.sp && l.fijo && +l.precio)? +l.precio : p? (l.sp? precioPedido(p, pz) : precioDe(p, oro? pzP : pz)) : (+l.precio||0); const c = (l.sp && l.fijo && l.costo!=null)? +l.costo : p? (l.sp? costoIan(p,pz) : costoDe(p,pz)) : (+l.costo||0); sub += pr*l.q; costo += c*l.q; return {l,p,pr,oro,c}; });
  const total = Math.max(0, sub - (+desc||0)) + (+envCob||0);
  return {pz, sub, costo, total, det, gan: sub - (+desc||0) + (+envCob||0) - (+envCosto||0) - costo};
}
function primerNombre(c){ return c.nombre.replace(/ \(ejemplo\)$/,"").split(" ")[0]; }
function notaPedido(c, p){
  const items = (p.items||[]).map(it=>`• ${it.q} × ${it.n} (${it.m}) – ${money(it.precio)} c/u = ${money(it.precio*it.q)}`).join("\n") || (p.perfumes? "• "+p.perfumes : "");
  const loc = entregaDe(c,p)==="local", s = saldo(p);
  let t = `¡Hola ${primerNombre(c)}! Este es tu pedido de Essence & Co (${fecha(p.fecha)}):\n\n${items}\n\nPiezas: ${p.piezas} (precio de ${tierLabel(p.piezas)})` +
    (p.subtotal!=null? `\nSubtotal: ${money(p.subtotal)}`:"") + (+p.descuento? `\nDescuento: -${money(p.descuento)}`:"") +
    (loc? `\nEntrega en persona` : (+p.envioCobrado? `\nEnvío por paquetería: ${money(p.envioCobrado)}` : `\nEnvío por paquetería: te paso el costo según tu código postal`)) +
    `\nTotal: ${money(p.total)}`;
  if(pagado(p)) t += `\nPagado: ${money(pagado(p))}`;
  if(s>0) t += `\nResta: ${money(s)}`;
  if(loc && +p.semanas && s>0) t += `\n\nPlan de pagos: ${p.semanas} semana${+p.semanas===1?"":"s"} de ${money(pagoSemanal(p))}. Próximo pago: ${fecha(proxCobro(c,p)||addDays(p.fechaEntrega||p.fecha,7))}.`;
  if(!loc && fueEnviado(p) && p.guia) t += `\n\nTu pedido ya va en camino por ${p.paqueteria||"paquetería"}. Número de guía: ${p.guia}`;
  if(garantiaAplica(c,p)) t += `\n\nComo te lo entrego en persona, si en 30 días algún perfume sellado no se te vende, te lo cambio por otro del mismo precio (hasta el ${fecha(addDays(p.fecha,30))}).`;
  return t + `\n\n¡Gracias por tu compra!`;
}
/* Nota en forma de tabla: en WhatsApp sale como cuadrícula (texto monoespaciado) y en Excel/Sheets se pega en celdas */
function notaTabla(c, p){
  const W = 32, loc = entregaDe(c,p)==="local", s = saldo(p);
  const pad = (t,n)=>{ t=String(t); return t.length>=n? t.slice(0,n) : t+" ".repeat(n-t.length); };
  const lpad = (t,n)=>{ t=String(t); return t.length>=n? t : " ".repeat(n-t.length)+t; };
  const corta = (t,n)=>{ const ws=String(t).split(/\s+/), out=[]; let l=""; ws.forEach(w=>{ while(w.length>n){ if(l){ out.push(l); l=""; } out.push(w.slice(0,n)); w=w.slice(n); } if(!w) return; if((l?l+" "+w:w).length>n){ out.push(l); l=w; } else l = l? l+" "+w : w; }); if(l) out.push(l); return out.length? out : [""]; };
  const linea = ch=>ch.repeat(W);
  const fila = (izq,der)=> pad(izq, W-String(der).length-1)+" "+der;
  const its = (p.items||[]).length? p.items : (p.perfumes? [{q:p.piezas||1, n:p.perfumes, m:"", precio:(+p.subtotal||+p.total||0)/(p.piezas||1)}] : []);
  let L = [];
  L.push(pad("CANT",4)+" "+pad("PERFUME",18)+" "+lpad("IMPORTE",8));
  L.push(linea("─"));
  its.forEach(it=>{
    const nom = corta(it.n, 18);
    L.push(lpad(it.q,3)+"  "+pad(nom[0],18)+" "+lpad(money(it.precio*it.q),8));
    nom.slice(1).forEach(x=>L.push("     "+x));
    L.push("     "+pad(((it.m? it.m+" · ":"")+money(it.precio)+" c/u"),27));
  });
  L.push(linea("─"));
  L.push(fila("Piezas", String(p.piezas)));
  L.push(fila("Precio de", tierLabel(p.piezas)));
  if(p.subtotal!=null) L.push(fila("Subtotal", money(p.subtotal)));
  if(+p.descuento) L.push(fila("Descuento", "-"+money(p.descuento)));
  L.push(fila("Envío", loc? "En persona" : (+p.envioCobrado? money(p.envioCobrado) : "Por cotizar")));
  L.push(linea("═"));
  L.push(fila("TOTAL", money(p.total)));
  if(pagado(p)) L.push(fila("Pagado", money(pagado(p))));
  if(s>0) L.push(fila("RESTA", money(s)));
  let t = `¡Hola ${primerNombre(c)}! Este es tu pedido de Essence & Co (${fecha(p.fecha)}):\n\n\`\`\`\n${L.map(x=>x.replace(/\s+$/,"")).join("\n")}\n\`\`\``;
  let extra = [];
  if(loc && +p.semanas && s>0) extra.push(`Plan de pagos: ${p.semanas} semana${+p.semanas===1?"":"s"} de ${money(pagoSemanal(p))}. Próximo pago: ${fecha(proxCobro(c,p)||addDays(p.fechaEntrega||p.fecha,7))}.`);
  if(!loc && fueEnviado(p) && p.guia) extra.push(`Tu pedido ya va en camino por ${p.paqueteria||"paquetería"}. Número de guía: ${p.guia}`);
  if(garantiaAplica(c,p)) extra.push(`Como te lo entrego en persona, si en 30 días algún perfume sellado no se te vende, te lo cambio por otro del mismo precio (hasta el ${fecha(addDays(p.fecha,30))}).`);
  t += (extra.length? "\n\n"+extra.join("\n\n") : "") + `\n\n¡Gracias por tu compra!`;
  // versión para Excel / Google Sheets
  const td = (v,al)=>`<td style="border:1px solid #999;padding:4px 8px;${al?"text-align:right;":""}">${esc(v)}</td>`;
  const th = v=>`<th style="border:1px solid #999;padding:4px 8px;background:#3A3A3C;color:#F2E6D8">${esc(v)}</th>`;
  let h = `<table style="border-collapse:collapse;font-family:Arial;font-size:11pt"><tr><td colspan="5"><b>Essence &amp; Co · Pedido de ${esc(c.nombre)} · ${esc(fecha(p.fecha))}</b></td></tr><tr>${th("Cantidad")}${th("Perfume")}${th("Marca")}${th("Precio c/u")}${th("Importe")}</tr>`;
  its.forEach(it=>{ h += `<tr>${td(it.q,1)}${td(it.n)}${td(it.m||"")}${td(money(it.precio),1)}${td(money(it.precio*it.q),1)}</tr>`; });
  const tot = (k,v,b)=>{ h += `<tr><td colspan="3"></td>${td(b? k.toUpperCase():k)}<td style="border:1px solid #999;padding:4px 8px;text-align:right;${b?"font-weight:bold;":""}">${esc(v)}</td></tr>`; };
  tot("Piezas", String(p.piezas)); if(p.subtotal!=null) tot("Subtotal", money(p.subtotal)); if(+p.descuento) tot("Descuento", "-"+money(p.descuento));
  tot("Envío", loc? "En persona" : (+p.envioCobrado? money(p.envioCobrado) : "Por cotizar")); tot("Total", money(p.total), 1);
  if(pagado(p)) tot("Pagado", money(pagado(p))); if(s>0) tot("Resta", money(s), 1);
  h += `</table>`;
  return {t, h};
}
/* ---- Nota como archivo (PDF o Excel) ---- */
function cargarScript(src){ return new Promise((res,rej)=>{ if(document.querySelector(`script[data-lib="${src}"]`)) return res(); const sc=document.createElement("script"); sc.src=src; sc.dataset.lib=src; sc.onload=res; sc.onerror=()=>{ sc.remove(); rej(new Error("no cargó")); }; document.head.appendChild(sc); }); }
const LIB = { jspdf:"https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js", autotable:"https://cdn.jsdelivr.net/npm/jspdf-autotable@3.8.2/dist/jspdf.plugin.autotable.min.js", exceljs:"https://cdn.jsdelivr.net/npm/exceljs@4.4.0/dist/exceljs.min.js" };
function datosNota(c, p){
  const loc = entregaDe(c,p)==="local", s = saldo(p);
  const its = (p.items||[]).length? p.items : (p.perfumes? [{q:p.piezas||1, n:p.perfumes, m:"", precio:(+p.subtotal||+p.total||0)/(p.piezas||1)}] : []);
  const tot = [["Piezas", String(p.piezas)], ["Precio de", tierLabel(p.piezas)]];
  if(p.subtotal!=null) tot.push(["Subtotal", money(p.subtotal)]);
  if(+p.descuento) tot.push(["Descuento", "-"+money(p.descuento)]);
  tot.push(["Envío", loc? "Entrega en persona" : (+p.envioCobrado? money(p.envioCobrado) : "Por cotizar según tu C.P.")]);
  tot.push(["TOTAL", money(p.total), 1]);
  if(pagado(p)) tot.push(["Pagado", money(pagado(p))]);
  if(s>0) tot.push(["RESTA", money(s), 1]);
  const extra = [];
  if(loc && +p.semanas && s>0) extra.push(`Plan de pagos: ${p.semanas} semana${+p.semanas===1?"":"s"} de ${money(pagoSemanal(p))}. Próximo pago: ${fecha(proxCobro(c,p)||addDays(p.fechaEntrega||p.fecha,7))}.`);
  if((p.abonos||[]).length) extra.push("Pagos registrados: " + [(+p.anticipo? `anticipo ${money(p.anticipo)}` : "")].concat(p.abonos.map(a=>`${fecha(a.fecha)} ${money(a.monto)}`)).filter(Boolean).join(" · ") + ".");
  if(!loc && fueEnviado(p) && p.guia) extra.push(`Tu pedido va en camino por ${p.paqueteria||"paquetería"}. Número de guía: ${p.guia}`);
  if(garantiaAplica(c,p)) extra.push(`Garantía de rotación: si en 30 días algún perfume sellado no se te vende, te lo cambio por otro del mismo precio (hasta el ${fecha(addDays(p.fecha,30))}).`);
  const archivo = ("Pedido " + (c.nombre||"cliente") + " " + (p.fecha||hoyISO())).normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^A-Za-z0-9 _-]/g,"").trim().replace(/\s+/g,"-");
  return {its, tot, extra, archivo, cliente:c.nombre||"Cliente", fechaTxt:fecha(p.fecha)+" "+String(p.fecha||hoyISO()).slice(0,4), lugar:[c.ciudad, (ESTADOS.find(e=>e[0]===c.estado)||[])[1]].filter(Boolean).join(", "), entrega: loc? "En persona" : "Paquetería"};
}
async function entregarArchivo(blob, nombre){
  const f = new File([blob], nombre, {type: blob.type});
  if(/Android|iPhone|iPad|iPod/i.test(navigator.userAgent) && navigator.canShare && navigator.canShare({files:[f]})){
    try{ await navigator.share({files:[f], title:nombre}); return; }catch(e){ if(e && e.name==="AbortError") return; }
  }
  const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download=nombre; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href), 5000); toast("Archivo listo: "+nombre);
}
async function notaPDF(c, p){
  toast("Creando PDF…");
  await cargarScript(LIB.jspdf); await cargarScript(LIB.autotable);
  const d = datosNota(c, p), {jsPDF} = window.jspdf;
  const doc = new jsPDF({unit:"mm", format:"a5"}), W = doc.internal.pageSize.getWidth(), M = 10;
  const STORM=[58,58,60], CREAM=[242,230,216], GOLD=[140,106,63];
  doc.setFillColor(...STORM); doc.rect(0,0,W,28,"F");
  doc.setTextColor(...CREAM); doc.setFont("helvetica","bold"); doc.setFontSize(20); doc.text("ESSENCE & CO", M, 15);
  doc.setFont("helvetica","normal"); doc.setFontSize(9); doc.setTextColor(201,164,110); doc.text("NOTA DE PEDIDO", M, 22);
  doc.setTextColor(...CREAM); doc.text(d.fechaTxt, W-M, 22, {align:"right"});
  doc.setTextColor(40,40,40); doc.setFontSize(10);
  let y = 36;
  doc.setFont("helvetica","bold"); doc.text("Cliente:", M, y); doc.setFont("helvetica","normal"); doc.text(d.cliente + (d.lugar? "  ·  "+d.lugar : ""), M+16, y);
  y += 5; doc.setFont("helvetica","bold"); doc.text("Entrega:", M, y); doc.setFont("helvetica","normal"); doc.text(d.entrega, M+16, y);
  doc.autoTable({ startY: y+5, margin:{left:M, right:M}, theme:"grid",
    head:[["Cant","Perfume","Marca","Precio c/u","Importe"]],
    body: d.its.map(it=>[it.q, it.n, it.m||"", money(it.precio), money(it.precio*it.q)]),
    styles:{fontSize:8.5, cellPadding:2, lineColor:[210,200,188], lineWidth:.2, textColor:[40,40,40]},
    headStyles:{fillColor:STORM, textColor:CREAM, fontStyle:"bold"},
    alternateRowStyles:{fillColor:[248,244,238]},
    columnStyles:{0:{halign:"center", cellWidth:12}, 3:{halign:"right", cellWidth:22}, 4:{halign:"right", cellWidth:22}} });
  doc.autoTable({ startY: doc.lastAutoTable.finalY+3, margin:{left:W/2, right:M}, theme:"plain",
    body: d.tot.map(r=>[r[0], r[1]]),
    styles:{fontSize:9, cellPadding:1.4, textColor:[40,40,40]},
    columnStyles:{1:{halign:"right"}},
    didParseCell: h=>{ const r=d.tot[h.row.index]; if(r && r[2]){ h.cell.styles.fontStyle="bold"; h.cell.styles.fillColor=CREAM; h.cell.styles.textColor=STORM; } } });
  y = doc.lastAutoTable.finalY + 6;
  doc.setFontSize(8.5); doc.setTextColor(70,70,70);
  d.extra.forEach(t=>{ const ls = doc.splitTextToSize(t, W-2*M); if(y + ls.length*4 > doc.internal.pageSize.getHeight()-16){ doc.addPage(); y = 14; } doc.text(ls, M, y); y += ls.length*4 + 2; });
  const H = doc.internal.pageSize.getHeight();
  doc.setDrawColor(...GOLD); doc.setLineWidth(.3); doc.line(M, H-14, W-M, H-14);
  doc.setFontSize(9); doc.setTextColor(...GOLD); doc.setFont("helvetica","bold"); doc.text("¡Gracias por tu compra!", W/2, H-9, {align:"center"});
  doc.setFont("helvetica","normal"); doc.setFontSize(7.5); doc.setTextColor(110,110,110); doc.text("Essence & Co  ·  WhatsApp 476 110 2899", W/2, H-5, {align:"center"});
  await entregarArchivo(doc.output("blob"), d.archivo + ".pdf");
}
async function notaExcel(c, p){
  toast("Creando Excel…");
  await cargarScript(LIB.exceljs);
  const d = datosNota(c, p), wb = new ExcelJS.Workbook(), ws = wb.addWorksheet("Pedido", {views:[{showGridLines:false}]});
  ws.columns = [{width:8},{width:38},{width:18},{width:14},{width:14}];
  const STORM="FF3A3A3C", CREAM="FFF2E6D8", GOLD="FF8C6A3F", borde={top:{style:"thin",color:{argb:"FFD2C8BC"}},left:{style:"thin",color:{argb:"FFD2C8BC"}},bottom:{style:"thin",color:{argb:"FFD2C8BC"}},right:{style:"thin",color:{argb:"FFD2C8BC"}}};
  ws.mergeCells("A1:E1"); const t=ws.getCell("A1"); t.value="ESSENCE & CO · Nota de pedido"; t.font={bold:true,size:16,color:{argb:CREAM}}; t.fill={type:"pattern",pattern:"solid",fgColor:{argb:STORM}}; t.alignment={vertical:"middle"}; ws.getRow(1).height=30;
  ws.addRow([]); ws.addRow(["Cliente", d.cliente + (d.lugar? " · "+d.lugar : "")]); ws.addRow(["Fecha", d.fechaTxt]); ws.addRow(["Entrega", d.entrega]);
  [3,4,5].forEach(r=>{ ws.getCell("A"+r).font={bold:true,color:{argb:GOLD}}; });
  ws.addRow([]);
  const hr = ws.addRow(["Cant.","Perfume","Marca","Precio c/u","Importe"]);
  hr.eachCell(cl=>{ cl.font={bold:true,color:{argb:CREAM}}; cl.fill={type:"pattern",pattern:"solid",fgColor:{argb:STORM}}; cl.border=borde; cl.alignment={horizontal:"center"}; });
  const fmt = '"$"#,##0';
  d.its.forEach((it,i)=>{ const r = ws.addRow([+it.q, it.n, it.m||"", +it.precio, null]); r.getCell(5).value = {formula:`A${r.number}*D${r.number}`, result: it.q*it.precio};
    r.eachCell({includeEmpty:true}, (cl,ci)=>{ cl.border=borde; if(i%2) cl.fill={type:"pattern",pattern:"solid",fgColor:{argb:"FFF8F4EE"}}; if(ci>=4) cl.numFmt=fmt; if(ci===1) cl.alignment={horizontal:"center"}; if(ci===2) cl.alignment={wrapText:true}; }); });
  ws.addRow([]);
  d.tot.forEach(rw=>{ const num = /^-?\$[\d,]+(\.\d+)?$/.test(rw[1])? Number(rw[1].replace(/[$,]/g,"")) : (rw[0]==="Piezas"? +rw[1] : rw[1]); const r = ws.addRow(["","","",rw[0], num]); if(typeof num==="number" && rw[0]!=="Piezas") r.getCell(5).numFmt='"$"#,##0'; r.getCell(5).alignment={horizontal:"right"};
    if(rw[2]){ [4,5].forEach(ci=>{ const cl=r.getCell(ci); cl.font={bold:true,color:{argb:STORM}}; cl.fill={type:"pattern",pattern:"solid",fgColor:{argb:CREAM}}; }); } else r.getCell(4).font={color:{argb:"FF555555"}}; });
  if(d.extra.length){ ws.addRow([]); d.extra.forEach(x=>{ const r=ws.addRow([x]); ws.mergeCells(`A${r.number}:E${r.number}`); r.getCell(1).alignment={wrapText:true,vertical:"top"}; r.height = 15*Math.ceil(x.length/95); r.getCell(1).font={size:10,color:{argb:"FF555555"}}; }); }
  ws.addRow([]); const g = ws.addRow(["¡Gracias por tu compra! · Essence & Co · WhatsApp 476 110 2899"]); ws.mergeCells(`A${g.number}:E${g.number}`); g.getCell(1).font={bold:true,color:{argb:GOLD}}; g.getCell(1).alignment={horizontal:"center"};
  ws.pageSetup = {paperSize:9, orientation:"portrait", fitToPage:true, fitToWidth:1, fitToHeight:0, margins:{left:.4,right:.4,top:.5,bottom:.5,header:.2,footer:.2}};
  const buf = await wb.xlsx.writeBuffer();
  await entregarArchivo(new Blob([buf], {type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}), d.archivo + ".xlsx");
}
async function copiarTabla(c, p){
  const {t, h} = notaTabla(c, p);
  try{
    if(window.ClipboardItem && navigator.clipboard && navigator.clipboard.write){
      await navigator.clipboard.write([new ClipboardItem({"text/plain": new Blob([t],{type:"text/plain"}), "text/html": new Blob([h],{type:"text/html"})})]);
      toast("Nota copiada: pégala en WhatsApp o en Excel"); return;
    }
  }catch(e){}
  copiar(t);
}
function formAbono(c, p){
  const sug = Math.min(saldo(p), pagoSemanal(p) || saldo(p));
  abrir(`<h3 id="ovTitle">Registrar pago de ${esc(c.nombre)}</h3>
  <form id="fAb" style="display:grid;gap:10px">
    <p class="meta">Total ${money(p.total)} · pagado ${money(pagado(p))} · resta <strong>${money(saldo(p))}</strong>${+p.semanas? ` · pago semanal ${money(pagoSemanal(p))}`:""}</p>
    <div class="fields">
      <label for="faMonto">Monto recibido ($)<input id="faMonto" type="number" inputmode="decimal" min="1" value="${sug}" required></label>
      <label for="faFecha">Fecha<input id="faFecha" type="date" value="${hoyISO()}" required></label>
    </div>
    ${(p.abonos||[]).length? `<div class="meta">Pagos anteriores: ${p.abonos.map(a=>`${fecha(a.fecha)} ${money(a.monto)}`).join(" · ")}</div>`:""}
    <div class="row" style="justify-content:flex-end"><button type="button" class="quiet" data-cerrar>Cancelar</button><button type="submit">Guardar pago</button></div>
  </form>`);
  $("#fAb").addEventListener("submit", ev=>{
    ev.preventDefault();
    const m = +$("#faMonto").value||0; if(m<=0) return;
    { const cAct = S.clientes.find(x=>x.id===c.id); const pAct = cAct && (cAct.pedidos||[]).find(x=>x.id===p.id); if(pAct) p = pAct; }
    p.abonos = p.abonos||[]; p.abonos.push({fecha:$("#faFecha").value, monto:m});
    save(); cerrar(); renderAll(); toast(saldo(p)<=0? "¡Pedido liquidado!" : `Pago guardado. Resta ${money(saldo(p))}`);
  });
}
function tareas(){
  const hoy = hoyISO(), out = [];
  clientesVista().forEach(c=>{
    (c.pedidos||[]).forEach(p=>{
      const seg = p.seg||{};
      const list = c.tipo==="rev"? [["d7",7],["d21",21]] : [["d90",90]];
      list.forEach(([k,d])=>{
        if(seg[k]) return;
        const due = addDays(p.fecha, d);
        const dd = diffDays(due, hoy);
        if(dd<=7) out.push({c,p,k,due,dd});
      });
      const pc = proxCobro(c,p);
      if(pc){ const dd = diffDays(pc, hoy); if(dd<=3) out.push({c,p,k:"cobro",due:pc,dd}); }
    });
  });
  return out.sort((a,b)=>a.dd-b.dd);
}
function textoTarea(k, c, p){
  const nom = primerNombre(c);
  if(k==="cobro") return `¡Hola ${nom}! Te recuerdo tu pago de esta semana de ${money(Math.min(pagoSemanal(p),saldo(p)))} por tu pedido de perfumes. Te quedan ${money(saldo(p))} por pagar. ¿Me avisas cuando lo hagas? ¡Gracias!`;
  if(k==="d7") return `¡Hola ${nom}! ¿Cómo vas con los perfumes? ¿Qué te han preguntado tus clientes? Si necesitas fotos, textos o ayuda para cerrar una venta, aquí estoy.`;
  if(k==="d21") return `¡Hola ${nom}! ¿Qué se te vendió más de tu pedido? Te armo el resurtido con lo que más se mueve.${garantiaAplica(c,p)? ` Recuerda que si algún perfume sellado no se te ha vendido, tienes hasta el ${fecha(addDays(p.fecha,30))} para cambiarlo por otro.` : ""}`;
  return `¡Hola ${nom}! ¿Cómo te ha ido con tu ${p.perfumes||"perfume"}? Seguro ya se te está acabando. ¿Te aparto otro o te recomiendo algo nuevo para la temporada?`;
}
function renderHoy(){
  const hoy = hoyISO(), m = new Date().getMonth();
  $("#hoyFecha").textContent = new Date().toLocaleDateString("es-MX",{weekday:"long",day:"numeric",month:"long"});
  const cs = clientesVista(), ts = tareas();
  const vencidas = ts.filter(t=>t.dd<=0).length;
  const garantias = [], enProceso = [];
  let porCobrar = 0;
  cs.forEach(c=>(c.pedidos||[]).forEach(p=>{
    if(garantiaAplica(c,p) && !(p.garantia||{}).usada){ const v=addDays(p.fecha,30); const dd=diffDays(v,hoy); if(dd>=0) garantias.push({c,p,v,dd}); }
    porCobrar += saldo(p);
    if(!estadoPed(c,p).fin) enProceso.push({c,p});
  }));
  const ej = !S.clientes.length;
  $("#hoyTiles").innerHTML = [
    [cs.length,"clientes registrados"],[vencidas,"mensajes para hoy"],[enProceso.length,"pedidos pendientes"],[money(porCobrar),"por cobrar"]
  ].map(([n,t])=>`<div class="tile ${ej?"example":""}"><b>${n}</b><span>${t}</span></div>`).join("");
  $("#hoyTareas").innerHTML = (ej? `<p class="pill amber" style="justify-self:start">Ejemplo: agrega tu primer cliente en la pestaña Clientes y esto se llenará con tus datos</p>`:"") + (ts.length? ts.map((t,ix)=>{
    const txt = textoTarea(t.k,t.c,t.p), id="tt"+ix, wa = waLink(t.c.tel, txt);
    const lbl = {d7:"Seguimiento 7 días",d21:"Seguimiento 21 días: resurtido",d90:"Recordatorio 3 meses",cobro:`Cobro semanal ${(t.p.abonos||[]).length+1} de ${t.p.semanas}`}[t.k];
    const when = t.dd<0? `Atrasado ${-t.dd} día${t.dd===-1?"":"s"}` : t.dd===0? "Hoy" : `En ${t.dd} día${t.dd===1?"":"s"} (${fecha(t.due)})`;
    const accion = t.c.ejemplo? "" : t.k==="cobro"? `<button class="small quiet" data-abono="${t.c.id}|${t.p.id}">Registrar pago</button>` : `<button class="small quiet" data-hecho="${t.c.id}|${t.p.id}|${t.k}">Marcar como hecho</button>`;
    return `<div class="item ${t.dd<=0?"due":"soon"} ${t.c.ejemplo?"example":""}">
      <div class="row between"><strong>${esc(t.c.nombre)}</strong><span class="pill ${t.dd<=0?"bad":"warn"}">${when}</span></div>
      <div class="meta">${lbl} · pedido del ${fecha(t.p.fecha)} · ${esc(t.p.piezas)} pieza${t.p.piezas==1?"":"s"}${t.k==="cobro"?` · resta ${money(saldo(t.p))}`:""}</div>
      <div class="msg" id="${id}">${esc(txt)}</div>
      <div class="row"><button class="small" data-copy="${id}">Copiar mensaje</button>${wa?`<a class="btn small ghost" href="${wa}" target="_blank" rel="noopener">Abrir WhatsApp</a>`:""}${accion}</div>
    </div>`;}).join("") : `<p class="empty">No tienes mensajes pendientes esta semana.</p>`);
  $("#hoyGarantias").innerHTML = garantias.length? garantias.sort((a,b)=>a.dd-b.dd).map(g=>`<div class="item ${g.dd<=5?"soon":"okk"} ${g.c.ejemplo?"example":""}"><div class="row between"><strong>${esc(g.c.nombre)}</strong><span class="pill ${g.dd<=5?"warn":"good"}">Vence ${fecha(g.v)}</span></div><div class="meta">${esc(g.p.piezas)} piezas · ${esc(g.p.perfumes||"")}</div></div>`).join("") : `<p class="empty">Ninguna garantía activa.</p>`;
  const cortes = negociosActivos().filter(n=>n.proxCorte && diffDays(n.proxCorte,hoy)<=7).sort((a,b)=>a.proxCorte.localeCompare(b.proxCorte));
  $("#hoyCortes").innerHTML = cortes.map(n=>{ const dd=diffDays(n.proxCorte,hoy); return `<span${dd<=0? ` style="color:var(--${dd<0?"bad":"warn"})"` : ""}>${dd<0? "Corte atrasado" : dd===0? "Corte hoy" : "Próximo corte"}: <strong>${esc(n.nombre)}</strong>, ${dd<0?"era el ":""}${fechaDia(n.proxCorte)}</span>`; }).join("<br>");
  $("#hoyCortes").hidden = !cortes.length;
  $("#hoyTemporada").textContent = TEMPORADA[m];
  const pc = porComprar(), pzc = pc.reduce((a,x)=>a+(+x.p.piezas||0),0), pdc = proxDiaCompra();
  $("#hoyCompra").innerHTML = `<div class="row between"><h3>Día de compra</h3><span class="pill ${pdc.diff===0?"warn":"plain"}">${pdc.diff===0? "Hoy" : pdc.nombre+" "+fecha(pdc.iso)}</span></div>
    <p>${pc.length? `Tienes ${pc.length} pedido${pc.length===1?"":"s"} (${pzc} piezas) por comprarle a Ian.` : "No tienes pedidos pendientes por comprar."}</p>
    ${pc.length? `<a class="btn small ghost" href="#compras" style="justify-self:start">Ver la compra de la semana</a>`:""}`;
  $("#hoyPedidos").innerHTML = enProceso.length? enProceso.sort((a,b)=>a.p.fecha.localeCompare(b.p.fecha)).map(({c,p})=>{ const st=estadoPed(c,p), s=saldo(p); return `<div class="item ${s>0?"soon":"okk"} ${c.ejemplo?"example":""}">
      <div class="row between"><strong>${esc(c.nombre)}</strong><span class="pill ${st.cls}">${st.t}</span></div>
      <div class="meta">${fecha(p.fecha)} · ${esc(p.piezas)} pz · ${money(p.total)} · ${entregaDe(c,p)==="local"?"Local":"Paquetería"}${s>0? ` · <strong style="color:var(--warn)">Resta ${money(s)}</strong>`:" · Pagado"}${+p.semanas&&s>0?` · ${money(pagoSemanal(p))} por semana`:""}</div>
      <div class="meta">${esc(p.perfumes||"")}</div>
      ${c.ejemplo?"":`<div class="row"><button class="small quiet" data-editped="${c.id}|${p.id}">Actualizar pedido</button>${s>0?`<button class="small quiet" data-abono="${c.id}|${p.id}">Registrar pago</button>`:""}</div>`}
    </div>`; }).join("") : `<p class="empty">No hay pedidos pendientes.</p>`;
}
document.addEventListener("click", e=>{
  const b = e.target.closest("[data-hecho]"); if(!b) return;
  const [cid,pid,k] = b.dataset.hecho.split("|");
  const c = S.clientes.find(x=>x.id===cid); if(!c) return;
  const p = c.pedidos.find(x=>x.id===pid); if(!p) return;
  p.seg = p.seg||{}; p.seg[k] = hoyISO(); save(); renderAll(); toast("Marcado como hecho");
});

/* ===================== ESTADOS ===================== */
function fillSelects(){
  const opts = ESTADOS.map(e=>`<option value="${e.id}">${esc(e.n)}</option>`).join("");
  const wv = $("#wEstado").value;
  $("#eEstado").innerHTML = opts; $("#qEstado").innerHTML = opts; $("#wEstado").innerHTML = opts;
  $("#eEstado").value = "gto"; $("#qEstado").value = "gto"; $("#wEstado").value = wv || "gto";
  $("#eMes").innerHTML = MESES.map((m,i)=>`<option value="${i}">${m}</option>`).join("");
  $("#eMes").value = new Date().getMonth();
  const lst = perfumes().slice().sort((a,b)=>(a.m+a.n).localeCompare(b.m+b.n)).map(p=>`<option value="${p.id}">${esc(p.m)} · ${esc(p.n)}</option>`).join("");
  $("#qGusta").innerHTML = `<option value="">Ninguno</option>` + lst;
  const kv = $("#kPerf").value; $("#kPerf").innerHTML = `<option value="">Escribir precios a mano</option>` + lst; $("#kPerf").value = kv;
}
function renderEstado(){
  const e = estadoById($("#eEstado").value), m = +$("#eMes").value;
  const cl = climaMes(e, m), ne = nivelEcon(e), cons = consejosClima(cl.t, e.hum);
  const ctx = {t:cl.t, hum:e.hum, econ:ne.n, tipo:$("#eTipo").value, g:$("#eGenero").value, extra:$("#eExtra").checked, linea:$("#eLinea").value};
  const recs = recomendar(ctx, 8);
  const pct = pobrezaPct(e);
  const lvl = `<div class="levelbar" aria-hidden="true">${[1,2,3,4,5].map(i=>`<i class="${i<=ne.n?"on":""}"></i>`).join("")}</div>`;
  const msgTxt = `¡Hola! Para ${e.n} en ${MESES[m].toLowerCase()} te recomiendo:\n` + recs.slice(0,5).map((r,i)=>`${i+1}. ${r.p.n} (${r.p.m})${precioTxt(r.p, ctx.tipo==="rev")?" – "+precioTxt(r.p, ctx.tipo==="rev"):""}: ${huele(r.p).toLowerCase()}.`).join("\n") +
    (ctx.tipo==="rev"? `\n\nSon de los que más rotan para esta zona y temporada.${e.id==="gto"?" Como te lo entrego en persona, si en 30 días alguno sellado no se te vende, te lo cambio por otro.":""} ¿Te armo un pedido con ganancia calculada?` : `\n\n¿Cuál te late más? Si quieres, primero pruébalo en decant.`);
  $("#estadoOut").innerHTML = `
  <div class="card hl">
    <div class="row between"><h3>${esc(e.n)}</h3><span class="pill">${esc(cl.s)}</span></div>
    <div class="facts">
      <div class="fact"><small>Clima en ${MESES[m].toLowerCase()}</small><strong>${TEMP[cl.t]}</strong></div>
      <div class="fact"><small>Humedad</small><strong>${e.hum[0].toUpperCase()+e.hum.slice(1)}</strong></div>
      <div class="fact"><small>Nivel económico</small><strong>${ne.t}</strong>${lvl}</div>
      <div class="fact"><small>Población</small><strong class="num">${e.pob.toLocaleString("es-MX",{maximumFractionDigits:1})} millones</strong></div>
    </div>
    <p>${esc(e.nota)}</p>
    <p class="meta">Ciudades clave: ${esc(e.ciudades)}</p>
    <p class="note">Personas en pobreza en 2024: ${(e.pobres/1000).toLocaleString("es-MX",{maximumFractionDigits:2})} millones (INEGI)${POBREZA_PUBLICADA[e.id]? `, ${pct}% de la población`:`, cerca de ${Math.round(pct)}% de la población (aproximado)`}.</p>
  </div>
  <div class="grid2">
    <div class="card"><h3>Qué funciona aquí</h3>
      <div class="tags">${cons.si.map(x=>`<span class="pill">${x}</span>`).join("")}</div>
      <p><strong>Evita:</strong> ${cons.no}</p><p class="meta">${cons.tip}</p></div>
    <div class="card"><h3>Precio y mezcla</h3><p>${consejoEcon(ne.n)}</p><p class="meta">${TEMPORADA[m]}</p></div>
  </div>
  <div class="card">
    <div class="row between"><h3>Los 8 que más te convienen</h3><span class="meta">${ctx.tipo==="rev"?"Para revender":"Para uso personal"} · ${{H:"solo hombre",M:"solo mujer",T:"hombre y mujer"}[ctx.g]} · ${{mix:"árabes y diseñador",A:"solo árabes",D:"solo diseñador"}[ctx.linea]}</span></div>
    ${recs.length? `<div class="list">${recs.map((r,i)=>perfCard(r,i,ctx.tipo==="rev")).join("")}</div>` : `<p class="empty">No hay perfumes con ese filtro.</p>`}
  </div>
  <div class="card">
    <h3>Mensaje para el cliente</h3>
    <div class="msg" id="eMsg">${esc(msgTxt)}</div>
    <div class="row"><button data-copy="eMsg">Copiar mensaje</button></div>
  </div>`;
}
function perfCard(r, i, rev){
  const p = r.p, inf = info(p), n = p.notas||[];
  const precio = precioDe(p,1);
  return `<div class="perf">
    <div class="row" style="align-items:flex-start;flex-wrap:nowrap"><span class="rank">${i+1}</span>${fotoHTML(p,"lg")}
    <div style="display:grid;gap:4px;flex:1;min-width:0">
      <div class="row between"><h4>${esc(p.n)} <span class="meta">· ${esc(p.m)}${p.ml?" · "+esc(p.ml):""}</span></h4>${precio?`<span class="num" style="text-align:right"><strong>${money(precio)}</strong><br><span class="meta">${money(precioDe(p,5))} desde 5 pz</span></span>`:""}</div>
      <div class="tags"><span class="pill ${p.t==="A"?"amber":p.t==="D"?"":"plain"}">${TIPO[p.t]||""}</span><span class="tag">${PR[p.pr]}</span>${p.fam.map(f=>`<span class="tag">${FAM[f]||f}</span>`).join("")}</div>
      ${n.length? `<p class="why"><strong>Salida:</strong> ${esc(n[0]||"—")} · <strong>Corazón:</strong> ${esc(n[1]||"—")} · <strong>Fondo:</strong> ${esc(n[2]||"—")}</p>` : `<p class="why">Huele a: ${esc(huele(p))}.</p>`}
      ${p.comp?`<p class="why">Se compara con ${esc(p.comp)}.</p>`:""}
      ${r.why.length?`<p class="why"><strong>Por qué:</strong> ${esc(r.why.slice(0,3).join("; "))}.</p>`:""}
      ${costoDe(p,1)&&precio?`<p class="why">Tu ganancia: ${money(precio-costoDe(p,1))} por pieza (1–4) · ${money(precioDe(p,5)-costoDe(p,5))} desde 5 piezas.</p>`:""}
    </div></div></div>`;
}

/* ===================== AROMA ===================== */
function renderAroma(){
  const e = estadoById($("#qEstado").value), cl = climaMes(e, new Date().getMonth());
  const ctx = {t:cl.t, hum:e.hum, tipo:"per", g:$("#qPara").value, estilo:$("#qEstilo").value, momento:$("#qMomento").value, pres:+$("#qPres").value, gusta:$("#qGusta").value};
  const recs = recomendar(ctx, 3);
  const nom = ($("#qNombre").value||"").trim();
  const txt = `¡Hola${nom?" "+nom:""}! Con lo que me contaste, estas son mis 3 recomendaciones para ti:\n\n` +
    recs.map((r,i)=>`${i+1}. ${r.p.n} (${r.p.m})${precioTxt(r.p)?" – "+precioTxt(r.p):""}\n   Huele a ${huele(r.p).toLowerCase()}.`).join("\n\n") +
    `\n\nSi no te decides, te puedo mandar las 3 en decant para que las pruebes, y si luego compras el frasco te descuento lo que pagaste por los decants. ¿Cuál te late más?`;
  $("#aromaOut").innerHTML = `
  <div class="card"><div class="row between"><h3>Mis 3 recomendaciones</h3><span class="meta">Clima actual en ${esc(e.n)}: ${TEMP[cl.t].toLowerCase()}</span></div>
  <div class="list">${recs.map((r,i)=>perfCard(r,i)).join("")}</div></div>
  <div class="card"><h3>Mensaje para mandar</h3><div class="msg" id="aMsg">${esc(txt)}</div><div class="row"><button data-copy="aMsg">Copiar mensaje</button></div></div>`;
}

/* ===================== CLIENTES ===================== */
let filtro = "todos", filtroPed = "todos";
function renderClientes(){
  const q = ($("#cBuscar").value||"").toLowerCase();
  const ej = !S.clientes.length;
  document.querySelectorAll("[data-yo]").forEach(b=>b.setAttribute("aria-pressed", b.dataset.yo===yo()?"true":"false"));
  let cs = clientesVista().filter(c=>filtro==="todos"||c.tipo===filtro).filter(c=>c.ejemplo||filtroVend==="todos"||vendCliente(c)===filtroVend);
  if(q) cs = cs.filter(c=>[c.nombre,c.ciudad,(estadoById(c.estado)||{}).n].join(" ").toLowerCase().includes(q));
  const pedOk = (c,p)=> filtroPed==="todos" || catPed(c,p)[filtroPed];
  if(filtroPed!=="todos") cs = cs.filter(c=>(c.pedidos||[]).some(p=>pedOk(c,p)));
  const hoy = hoyISO();
  const porPedir = lineasPorPedir(), pzPedir = porPedir.reduce((a,x)=>a+(+x.it.q||0),0);
  const atrasadas = todosPedidos().reduce((a,x)=>a+(x.p.items||[]).filter(it=>it&&it.sp&&diasPedidoIan(it)>7).length,0);
  if($("#cIanCuenta")) $("#cIanCuenta").innerHTML = (pzPedir? `${pzPedir} pieza${pzPedir===1?"":"s"} sobre pedido por pedirle a Ian.` : "Nada sobre pedido por pedirle a Ian.") + (atrasadas? ` <span class="pill bad">${atrasadas} línea${atrasadas===1?"":"s"} con más de 7 días en "Pedido a Ian"</span>` : "");
  $("#cLista").innerHTML = (ej? `<p class="pill amber" style="justify-self:start">Estos son ejemplos. Desaparecen cuando agregues tu primer cliente.</p>`:"") + (cs.length? cs.map(c=>{
    const nv = nivelSocio(c), pz = piezasTot(c), e = estadoById(c.estado);
    const total = (c.pedidos||[]).reduce((a,p)=>a+(+p.total||0),0), debe = (c.pedidos||[]).reduce((a,p)=>a+saldo(p),0);
    const falta = c.tipo==="rev"? (pz<30? `Le faltan ${30-pz} piezas para Plata` : pz<75? `Le faltan ${75-pz} piezas para Oro` : "Nivel máximo") : "";
    const peds = (c.pedidos||[]).filter(p=>pedOk(c,p)).slice().sort((a,b)=>b.fecha.localeCompare(a.fecha)).map(p=>{
      const g = p.garantia||{}, v = addDays(p.fecha,30), activa = garantiaAplica(c,p) && !g.usada && diffDays(v,hoy)>=0;
      const s = saldo(p), st = estadoPed(c,p), nid = "np_"+c.id+"_"+p.id, loc = entregaDe(c,p)==="local", pc = proxCobro(c,p);
      return `<div style="border-top:1px solid var(--line);padding-top:8px;display:grid;gap:6px">
        <div class="row between"><span class="meta"><strong style="color:var(--ink)">${fecha(p.fecha)}</strong> · ${esc(p.piezas)} pz · ${money(p.total)}${s>0?` · <strong style="color:var(--warn)">Resta ${money(s)}</strong>`:""}</span>
        <span class="row">${pillCanal(canalPed(p))}${pillPago(p.pago)}<span class="pill ${st.cls}">${st.t}</span>${activa?`<span class="pill good">Garantía hasta ${fecha(v)}</span>${c.ejemplo?"":`<button class="small quiet" data-garantia="${c.id}|${p.id}">Usar garantía</button>`}`: g.usada? `<span class="pill plain">Garantía usada</span>`:""}</span></div>
        ${p.items&&p.items.length? (p.items.some(it=>!it.sp)? `<div class="meta">${p.items.filter(it=>!it.sp).map(it=>`${it.q} × ${esc(it.n)} (${money(it.precio)})`).join(" · ")}</div>` : "") + lineasSP(c,p) : (p.perfumes?`<div class="meta">${esc(p.perfumes)}</div>`:"")}
        ${loc && +p.semanas? `<div class="meta">Paga en ${p.semanas} semana${+p.semanas===1?"":"s"} de ${money(pagoSemanal(p))} · lleva ${(p.abonos||[]).length} pago${(p.abonos||[]).length===1?"":"s"}${pc?` · próximo: ${fecha(pc)}`:""}</div>`:""}
        ${!loc && fueEnviado(p)? `<div class="meta">Enviado${p.fechaEnvio?" el "+fecha(p.fechaEnvio):""} por ${esc(p.paqueteria||"paquetería")}${p.guia?` · Guía: <strong style="color:var(--ink)">${esc(p.guia)}</strong>`:" · falta número de guía"}</div>`:""}
        ${(p.abonos||[]).length? `<div class="meta">Pagos: anticipo ${money(p.anticipo||0)} · ${p.abonos.map(a=>`${fecha(a.fecha)} ${money(a.monto)}`).join(" · ")}</div>`:""}
        ${p.ganancia!=null?(()=>{ const cm=(comisionPorPedido()[p.id]||{tot:0}).tot, ct=+p.comTerminal||0; return `<div class="meta">Tu ganancia: ${money((+p.ganancia||0)-cm-ct)}${cm? ` (ya sin ${money(cm)} de comisión del negocio)` : ""}${ct? ` (ya sin ${money(ct)} de terminal)` : ""}</div>`; })():""}
        ${!c.ejemplo && !canalPed(p)? `<label class="meta row" style="gap:6px;align-items:center">Asignar canal<select data-canalq="p|${c.id}|${p.id}" style="width:auto">${opcionesCanal("", true)}</select></label>` : ""}
        <div class="msg" id="${nid}" style="display:none">${esc(notaTabla(c,p).t)}</div>
        <div class="row"><button class="small ghost" data-copynota="${c.id}|${p.id}">Copiar nota</button><button class="small ghost" data-notapdf="${c.id}|${p.id}">Nota en PDF</button><button class="small ghost" data-notaxls="${c.id}|${p.id}">Nota en Excel</button>${c.ejemplo?"":`${s>0?`<button class="small" data-abono="${c.id}|${p.id}">Registrar pago</button>`:""}<button class="small quiet" data-editped="${c.id}|${p.id}">Editar</button><button class="small quiet" data-delped="${c.id}|${p.id}">Cancelar pedido</button>`}</div>
      </div>`;}).join("");
    return `<div class="item ${c.ejemplo?"example":""}">
      <div class="row between"><strong style="font-size:1.05rem">${esc(c.nombre)}</strong><span class="row" style="gap:6px">${c.ejemplo?"":`<span class="pill plain">Cliente de ${esc(vendCliente(c))}</span>`}<span class="pill ${nv.cls}">${nv.t}</span></span></div>
      <div class="meta">${c.tipo==="rev"?"Revendedor":"Uso personal"} · ${entregaDe(c)==="local"?"Local (entrega en persona)":"Fuera (paquetería)"} · ${esc(c.ciudad||"")}${c.ciudad&&e?", ":""}${e?esc(e.n):""}${c.tel?" · "+esc(c.tel):""}</div>
      <div class="meta num">${pz} piezas · ${money(total)} comprados${debe>0?` · <strong style="color:var(--warn)">debe ${money(debe)}</strong>`:""}${falta?" · "+falta:""}</div>
      ${c.notas?`<div class="meta">Notas: ${esc(c.notas)}</div>`:""}
      ${peds}
      ${histCancelados(c)}
      ${c.ejemplo?"":`<div class="row"><button class="small" data-pedido="${c.id}">Registrar pedido</button><button class="small ghost" data-recom="${c.id}">Recomendar para su estado</button><button class="small quiet" data-editc="${c.id}">Editar</button><button class="small danger" data-delcli="${c.id}">Borrar cliente</button></div>`}
    </div>`;}).join("") : `<p class="empty">No hay clientes con ese filtro.</p>`) + histBorrados(q);
}
// Líneas sobre pedido de un pedido: su estado se cambia con un toque (Por pedir → Pedido a Ian → Llegó → Entregado)
function lineasSP(c, p){
  const ls = (p.items||[]).map((it,ix)=>({it,ix})).filter(x=>x.it.sp); if(!ls.length) return "";
  return `<div style="display:grid;gap:6px">${ls.map(({it,ix})=>{
    const e = estadoSP(it), i = SP_ESTADOS.findIndex(x=>x[0]===e), sig = SP_ESTADOS[i+1], dias = diasPedidoIan(it), tarde = dias>7;
    const aviso = `¡Hola ${primerNombre(c)}! Ya llegó tu ${it.m? it.m+" ":""}${it.n}. ¿Cuándo te lo entrego?`;
    return `<div class="row" style="gap:6px;align-items:center;${tarde?"border-left:3px solid var(--bad);padding-left:8px":""}">
      <span class="meta">${it.q} × ${esc(it.n)} (${money(it.precio)}) · <strong style="color:var(--ink)">Sobre pedido</strong></span>
      ${sig && !c.ejemplo? `<button class="small ${tarde?"danger":"quiet"}" data-spest="${c.id}|${p.id}|${ix}" title="Toca para pasar a: ${esc(sig[1])}">${esc(textoSP(e))} → ${esc(sig[1])}</button>` : `<span class="pill ${e==="entregado"?"good":"plain"}">${esc(textoSP(e))}</span>`}
      ${tarde? `<span class="pill bad">${dias} días con Ian: atrasado</span>` : ""}
      ${e==="llego"? (c.tel? `<a class="btn small" href="${waLink(c.tel, aviso)}" target="_blank" rel="noopener">Avisar al cliente</a>` : `<span class="meta">Para avisarle, agrega su WhatsApp en sus datos.</span>`) : ""}
    </div>`; }).join("")}</div>`;
}
// Líneas sobre pedido que faltan por pedirle a Ian (tuyas y de tu socio)
function lineasPorPedir(){
  const out = [];
  const add = (clientes, mio, quien)=>(clientes||[]).forEach(c=>(c&&c.pedidos||[]).forEach(p=>(p&&p.items||[]).forEach((it,ix)=>{ if(it&&it.sp&&estadoSP(it)==="porPedir") out.push({c,p,it,ix,mio,quien}); })));
  add(S.clientes, true, yo());
  Object.values(OTROS).forEach(d=>{ if(d) add(d.clientes, false, d.persona||"Santiago"); });
  return out;
}
function formPedirIan(){
  const ls = lineasPorPedir(), g = {};
  ls.forEach(x=>{ const k=x.it.id; if(!g[k]) g[k]={id:k, n:x.it.n, m:x.it.m, q:0}; g[k].q += +x.it.q||0; });
  const filas = Object.values(g).sort((a,b)=>(a.m+" "+a.n).localeCompare(b.m+" "+b.n,"es"));
  const pz = filas.reduce((a,f)=>a+f.q,0), t = tierIdx(pz);
  const costo = filas.reduce((a,f)=>{ const p=perfById(f.id), it=p&&ianDe(p); f.c = it&&it.p1? it.p1*(1-IAN_DESC[t]) : (p? costoDe(p,pz) : 0); f.sinIan = !(it&&it.p1); return a+f.c*f.q; },0);
  const msg = filas.length? "Hola Ian, te encargo: " + filas.map(f=>`${f.q} ${f.m} ${f.n}`.replace(/\s+/g," ").trim()).join(", ") + "." : "";
  const mias = ls.filter(x=>x.mio).length, otras = ls.length - mias, socio = (ls.find(x=>!x.mio)||{}).quien || "tu socio";
  const desc = pz>=5? `Son ${pz} piezas: con 5 piezas obtienes 10% de descuento${t>1? ` (y con ${pz} ya es ${Math.round(IAN_DESC[t]*100)}%)` : ""}. Ya está en el costo.` : pz? `Con ${5-pz} pieza${5-pz===1?"":"s"} más llegas a 5: con 5 piezas obtienes 10% de descuento.` : "";
  abrir(`<h3 id="ovTitle">Lo que le debo pedir a Ian</h3>
    ${filas.length? `<p class="meta">Junta las líneas sobre pedido que están en "Por pedir"${otras? ` (incluye ${otras} de ${esc(socio)})`:""}.${IAN.fecha? ` Precios de Ian al ${fecha(IAN.fecha)}.`:""}</p>
    <div class="list">${filas.map(f=>`<div class="row between"><span><strong>${f.q} × ${esc(f.n)}</strong> <span class="meta">· ${esc(f.m)}</span>${f.sinIan?` <span class="pill plain">No está en el catálogo de Ian</span>`:""}</span><span class="num">${money(f.c*f.q)}</span></div>`).join("")}</div>
    <div class="res"><div><small>Piezas</small><b>${pz}</b></div><div><small>Costo con Ian (${esc(tierLabel(pz))})</small><b>${money(costo)}</b></div></div>
    ${desc? `<p class="note">${esc(desc)}</p>`:""}
    <label for="ianMsg">Mensaje para Ian<textarea id="ianMsg" rows="3" style="width:100%">${esc(msg)}</textarea></label>
    <div class="row" style="justify-content:flex-end;flex-wrap:wrap"><button type="button" class="ghost" data-copiarian>Copiar mensaje</button>${mias? `<button type="button" data-marcarian>Marcar como pedidos a Ian${otras?` (las ${mias} tuyas)`:""}</button>`:""}<button type="button" class="quiet" data-cerrar>Cerrar</button></div>
    ${otras? `<p class="meta">Las ${otras} línea${otras===1?"":"s"} de ${esc(socio)} las marca ${esc(socio)} desde su cuenta.</p>`:""}`
    : `<p class="empty">No hay perfumes sobre pedido por pedirle a Ian.</p><div class="row" style="justify-content:flex-end"><button type="button" class="quiet" data-cerrar>Cerrar</button></div>`}`);
}
document.addEventListener("click", e=>{
  let b;
  if(e.target.closest("#btnPedirIan")) formPedirIan();
  else if(e.target.closest("[data-copiarian]")){ copiar($("#ianMsg").value); }
  else if(e.target.closest("[data-marcarian]")){
    const hoy = hoyISO(); let n = 0;
    lineasPorPedir().filter(x=>x.mio).forEach(x=>{ x.it.spE = "pedido"; x.it.spF = Object.assign({}, x.it.spF, {pedido:hoy}); n++; });
    save(); cerrar(); renderAll(); toast(`${n} línea${n===1?"":"s"} marcada${n===1?"":"s"} como pedida${n===1?"":"s"} a Ian`);
  }
  else if((b=e.target.closest("[data-spest]"))){
    const [cid,pid,ix] = b.dataset.spest.split("|"); const c=S.clientes.find(x=>x.id===cid), p=c&&c.pedidos.find(x=>x.id===pid), it=p&&p.items[+ix];
    if(!it || !it.sp) return;
    const i = SP_ESTADOS.findIndex(x=>x[0]===estadoSP(it)), sig = SP_ESTADOS[i+1]; if(!sig) return;
    it.spE = sig[0]; it.spF = Object.assign({}, it.spF, {[sig[0]]: hoyISO()});
    save(); renderAll(); toast(`${it.n}: ${sig[1]}`);
  }
});
function histCancelados(c){
  const cs = c.cancelados||[]; if(!cs.length) return "";
  return `<div style="border-top:1px dashed var(--line);padding-top:8px;opacity:.65;display:grid;gap:4px"><span class="meta"><strong>Pedidos cancelados (historial)</strong></span>${cs.slice().sort((a,b)=>(b.cancelado||"").localeCompare(a.cancelado||"")).map(p=>`<span class="meta"><s>${p.fecha?fecha(p.fecha):""} · ${esc(p.piezas||"")} pz · ${money(p.total)}</s> · ${esc(p.perfumes||"")} · cancelado el ${p.cancelado?fecha(p.cancelado):""}${p.canceladoPor?" por "+esc(p.canceladoPor):""}</span>`).join("")}</div>`;
}
function histBorrados(q){
  let bs = (S.borrados||[]).slice(); if(q) bs = bs.filter(c=>[c.nombre,c.ciudad].join(" ").toLowerCase().includes(q));
  if(!bs.length) return "";
  bs.sort((a,b)=>(b.borrado||"").localeCompare(a.borrado||""));
  return `<details class="card" style="opacity:.85"><summary><strong>Clientes borrados (${bs.length})</strong> <span class="meta">· siguen en el historial</span></summary><div class="list" style="margin-top:10px">${bs.map(c=>{
    const total=(c.pedidos||[]).reduce((a,p)=>a+(+p.total||0),0), pz=(c.pedidos||[]).reduce((a,p)=>a+(+p.piezas||0),0);
    return `<div class="item" style="background:transparent;border-style:dashed"><div class="row between"><strong style="color:var(--muted)"><s>${esc(c.nombre)}</s></strong><span class="pill plain">Borrado el ${c.borrado?fecha(c.borrado):""}${c.borradoPor?" por "+esc(c.borradoPor):""}</span></div>
      <div class="meta"><strong>${c.sinEntregar? "No se le entregaron los perfumes: regresaron al stock y no cuentan como venta" : "Ya tenía sus perfumes: siguen descontados del stock"}</strong></div>
      <div class="meta">${esc(c.ciudad||"")}${c.tel?" · "+esc(c.tel):""} · ${(c.pedidos||[]).length} pedido${(c.pedidos||[]).length===1?"":"s"} · ${pz} piezas · ${money(total)}</div>
      ${(c.pedidos||[]).map(p=>`<div class="meta">${p.fecha?fecha(p.fecha):""} · ${esc(p.perfumes||"")} · ${money(p.total)}${saldo(p)>0?` · debía ${money(saldo(p))}`:""}</div>`).join("")}
      ${histCancelados(c)}
      <div class="row"><button class="small quiet" data-restc="${c.id}">Restaurar cliente</button></div></div>`; }).join("")}</div></details>`;
}
document.querySelectorAll("[data-f]").forEach(b=>b.addEventListener("click",()=>{
  filtro = b.dataset.f; document.querySelectorAll("[data-f]").forEach(x=>x.setAttribute("aria-pressed", x===b?"true":"false")); renderClientes();
}));
document.querySelectorAll("[data-fp]").forEach(b=>b.addEventListener("click",()=>{
  filtroPed = b.dataset.fp; document.querySelectorAll("[data-fp]").forEach(x=>x.setAttribute("aria-pressed", x===b?"true":"false")); renderClientes();
}));
function abrir(html){ $("#ovBody").innerHTML = html; $("#ov").classList.add("on"); const f=$("#ovBody").querySelector("input,select,textarea,button"); if(f) f.focus(); }
function cerrar(){ $("#ov").classList.remove("on"); setTimeout(aplicarRemoto, 0); }
function aplicarRemoto(){ if(!remotoPendiente || $("#ov").classList.contains("on") || saving || saveTimerVivo) return; const d = remotoPendiente; remotoPendiente = null; cargarS(d); lsSet(); renderAll(); }
$("#ov").addEventListener("click", e=>{ if(e.target.id==="ov" || e.target.closest("[data-cerrar]")) cerrar(); });
document.addEventListener("keydown", e=>{ if(e.key==="Escape") cerrar(); });

function formCliente(c){
  c = c || {nombre:"",tel:"",estado:"gto",ciudad:"",tipo:"rev",notas:""};
  abrir(`<h3 id="ovTitle">${c.id?"Editar cliente":"Nuevo cliente"}</h3>
  <form id="fCli" style="display:grid;gap:10px">
    <label for="fcVend">¿De quién es este cliente?<select id="fcVend">${SOCIOS_EQ.map(x=>`<option ${vendCliente(c)===x?"selected":""}>${x}</option>`).join("")}</select></label>
    <label for="fcNombre">Nombre<input id="fcNombre" required value="${esc(c.nombre)}"></label>
    <div class="fields">
      <label for="fcTel">WhatsApp (10 dígitos)<input id="fcTel" inputmode="tel" value="${esc(c.tel)}"></label>
      <label for="fcTipo">Tipo<select id="fcTipo"><option value="rev">Revendedor</option><option value="per">Uso personal</option></select></label>
      <label for="fcEstado">Estado<select id="fcEstado">${ESTADOS.map(e=>`<option value="${e.id}">${esc(e.n)}</option>`).join("")}</select></label>
      <label for="fcCiudad">Ciudad<input id="fcCiudad" value="${esc(c.ciudad)}"></label>
      <label for="fcEntrega">¿Cómo le entregas?<select id="fcEntrega"><option value="local">Local: en persona</option><option value="paqueteria">Fuera: por paquetería</option></select></label>
    </div>
    <label for="fcNotas">Notas<textarea id="fcNotas">${esc(c.notas)}</textarea></label>
    <div class="row between">${c.id?`<button type="button" class="danger small" id="fcDel">Borrar cliente</button>`:"<span></span>"}<span class="row"><button type="button" class="quiet" data-cerrar>Cancelar</button><button type="submit">Guardar</button></span></div>
  </form>`);
  $("#fcTipo").value = c.tipo; $("#fcEstado").value = c.estado; $("#fcEntrega").value = entregaDe(c);
  let tocado = !!c.entrega;
  $("#fcEntrega").addEventListener("change", ()=>{ tocado = true; });
  $("#fcEstado").addEventListener("change", ()=>{ if(!tocado) $("#fcEntrega").value = $("#fcEstado").value==="gto"? "local" : "paqueteria"; });
  $("#fCli").addEventListener("submit", ev=>{
    ev.preventDefault();
    const d = {vend:$("#fcVend").value, nombre:$("#fcNombre").value.trim(), tel:$("#fcTel").value.trim(), tipo:$("#fcTipo").value, estado:$("#fcEstado").value, ciudad:$("#fcCiudad").value.trim(), entrega:$("#fcEntrega").value, notas:$("#fcNotas").value.trim()};
    if(!d.nombre) return;
    if(c.id){ Object.assign(S.clientes.find(x=>x.id===c.id), d); }
    else S.clientes.push(Object.assign({id:uid(), creado:hoyISO(), pedidos:[]}, d));
    save(); cerrar(); renderAll(); toast("Cliente guardado");
  });
  const del = $("#fcDel");
  if(del) del.addEventListener("click", ()=>{
    preguntarBorrar(del, c, true);
  });
}
function formPedido(c, ped){
  const ed = !!ped, loc = entregaDe(c)==="local";
  ped = ped || {fecha:hoyISO(), items:[], anticipo:0, descuento:0, envioCobrado:0, envioCosto:0, notas:""};
  // Las líneas sobre pedido ya guardadas conservan su precio y su costo (fijo): la regla nueva solo aplica a lo nuevo
  let lines = (ped.items||[]).map(it=>({id:it.id, n:it.n, m:it.m, q:it.q, precio:it.precio, pm:it.pm, costo:it.costo, sp:it.sp, spE:it.spE, spF:it.spF, fijo:!!(ed && it.sp)}));
  let antTocado = ed; // en pedidos nuevos, el anticipo sugerido se llena solo hasta que lo cambies
  const semOpts = `<option value="0">Ya pagó todo / no aplica</option>` + [1,2,3,4,5,6,8,10,12].map(n=>`<option value="${n}">${n} semana${n===1?"":"s"}</option>`).join("");
  abrir(`<h3 id="ovTitle">${ed?"Editar pedido":"Nuevo pedido"} de ${esc(c.nombre)}</h3>
  <p class="meta">${loc? "Cliente local: entrega en persona." : "Cliente de fuera: envío por paquetería."} Lo cambias en los datos del cliente.</p>
  <form id="fPed" style="display:grid;gap:12px">
    <label for="fpVend">¿Quién hizo la venta?<select id="fpVend">${SOCIOS_EQ.map(x=>`<option ${(ped.vend||vendCliente(c))===x?"selected":""}>${x}</option>`).join("")}</select></label>
    <label for="fpFecha">Fecha del pedido<input id="fpFecha" type="date" value="${esc(ped.fecha)}" required></label>
    ${(()=>{ const ns=negociosActivos(), act=ped.negocioId && !ns.some(n=>n.id===ped.negocioId)? negocioPor(ped.negocioId) : null; const l=act? ns.concat([act]) : ns; return l.length? `<label for="fpNeg">Vino de:<select id="fpNeg"><option value="">Ninguno</option>${l.map(n=>`<option value="${n.id}" ${n.id===ped.negocioId?"selected":""}>${esc(n.nombre)}</option>`).join("")}</select></label>` : ""; })()}
    <div class="fields">
      <label for="fpCanal">Dónde se vendió<select id="fpCanal">${opcionesCanal(ed? canalPed(ped) : canalDefecto(ped.vend||vendCliente(c)), true)}</select></label>
      <label for="fpForma">Forma de pago<select id="fpForma">${opcionesPago(ed? (ped.pago||"") : pagoDefecto(ped.vend||vendCliente(c)))}</select></label>
    </div>
    <label for="fpBuscar">Tu catálogo (escribe para filtrar)<input id="fpBuscar" placeholder="Escribe nombre o marca, ej. Yara, Armaf, Hawas" autocomplete="off"></label>
    <p class="meta" id="fpCuenta" style="margin:4px 0 2px"></p><div class="results" id="fpRes" style="max-height:300px;overscroll-behavior:contain;border:1px solid var(--line,#ddd);border-radius:10px;padding:6px"></div>
    <div><strong>Perfumes del pedido</strong></div>
    <div class="lines" id="fpLines"></div>
    <div class="fields">
      <label for="fpDesc">Descuento ($)<input id="fpDesc" type="number" inputmode="decimal" min="0" value="${+ped.descuento||0}"></label>
      ${loc? "" : `<label for="fpEnvCob">Envío que cobras ($)<input id="fpEnvCob" type="number" inputmode="decimal" min="0" value="${+ped.envioCobrado||0}"></label>
      <label for="fpEnvCosto">Envío que pagas tú ($)<input id="fpEnvCosto" type="number" inputmode="decimal" min="0" value="${+ped.envioCosto||0}"></label>`}
    </div>
    <div class="fields">
      <label for="fpPago">¿Cómo va el pago?<select id="fpPago"><option value="liquido">Ya liquidó (pagó todo)</option><option value="anticipo">Dio anticipo</option><option value="nada">No ha pagado nada</option></select></label>
      <label for="fpAnt" id="fpAntL">Anticipo recibido ($)<input id="fpAnt" type="number" inputmode="decimal" min="0" value="${+ped.anticipo||0}"></label>
    </div>
    <p class="meta" id="fpSug" hidden></p>
    ${loc? `<div class="card" style="padding:12px">
      <label for="fpEntregado">¿Ya le entregaste el perfume?<select id="fpEntregado"><option value="no">No, todavía no</option><option value="si">Sí, ya se lo di</option></select></label>
      <div class="fields" id="fpEntBox">
        <label for="fpFechaEnt">Fecha en que se lo diste<input id="fpFechaEnt" type="date" value="${esc(ped.fechaEntrega||hoyISO())}"></label>
        <label for="fpSemanas">¿En cuántas semanas te lo paga?<select id="fpSemanas">${semOpts}</select></label>
      </div>
      <p class="meta" id="fpPlan"></p>
    </div>` : `<div class="card" style="padding:12px">
      <label for="fpEnviado">¿Ya lo enviaste?<select id="fpEnviado"><option value="no">No, todavía no</option><option value="si">Sí, ya lo envié</option></select></label>
      <div class="fields" id="fpEnvBox">
        <label for="fpPaq">Paquetería<select id="fpPaq">${PAQUETERIAS.map(x=>`<option>${x}</option>`).join("")}</select></label>
        <label for="fpGuia">Número de guía<input id="fpGuia" value="${esc(ped.guia||"")}" placeholder="Ej. 1234567890"></label>
        <label for="fpFechaEnv">Fecha de envío<input id="fpFechaEnv" type="date" value="${esc(ped.fechaEnvio||hoyISO())}"></label>
      </div>
    </div>`}
    ${nivelSocio(c).t==="Socio Oro"? `<label class="row" style="font-weight:500;color:var(--ink);flex-wrap:nowrap"><input type="checkbox" id="fpOro" style="width:auto" ${ped.oro===false?"":"checked"}> Aplicar precio de Socio Oro (precio de 15–24 piezas desde 5 piezas, solo en perfumes marcados como Oro)</label>` : ""}
    <label class="row" style="font-weight:500;color:var(--ink);flex-wrap:nowrap"><input type="checkbox" id="fpComprado" style="width:auto" ${(ped.comprado||!ed)?"checked":""}> Ya lo tengo en stock (desmárcalo solo si se lo tienes que pedir a Ian; así aparece en tu Día de compra)</label>
    <label for="fpNotas">Notas<input id="fpNotas" value="${esc(ped.notas||"")}" placeholder="Ej. Lo recoge el sábado"></label>
    <div class="res" id="fpSum"></div>
    <p class="note" id="fpNota"></p>
    <div class="row" style="justify-content:flex-end"><button type="button" class="quiet" data-cerrar>Cancelar</button><button type="submit">Guardar pedido</button></div>
  </form>`);
  const v = id=>{ const el=$(id); return el? el.value : 0; };
  const pzOro = ()=>{ const el=$("#fpOro"); const n=lines.reduce((a,l)=>a+(+l.q||0),0); return el&&el.checked&&n>=5? 15 : 0; };
  const pagAb = (ped.abonos||[]).reduce((a,x)=>a+(+x.monto||0),0);
  $("#fpPago").value = !ed? "anticipo" : (ped.total && pagado(ped)>=ped.total? "liquido" : (+ped.anticipo||pagAb)? "anticipo" : "nada");
  const antDe = r=>{ const m=$("#fpPago").value; return m==="liquido"? Math.max(0, r.total - pagAb) : m==="nada"? 0 : (+v("#fpAnt")||0); };
  if(loc){ $("#fpEntregado").value = fueEntregado(ped)? "si":"no"; $("#fpSemanas").value = String(+ped.semanas||0); }
  else { $("#fpEnviado").value = fueEnviado(ped)? "si":"no"; $("#fpPaq").value = ped.paqueteria || "Estafeta"; }
  const resumen = ()=>{
    const r = calcPedido(lines, v("#fpDesc"), v("#fpEnvCob"), v("#fpEnvCosto"), pzOro());
    $("#fpLines").innerHTML = lines.length? r.det.map((d,ix)=>`<div class="line">
      <div><strong>${esc(d.l.n)}</strong> <span class="meta">· ${esc(d.l.m)}</span>${d.l.sp?` <span class="pill plain">Sobre pedido · ${esc(textoSP(estadoSP(d.l)))}</span>`:""}${d.l.pm!=null&&d.l.pm!==""?` <span class="pill amber">Precio especial</span>`:(d.oro?` <span class="pill amber">Precio Oro</span>`:"")}<br><span class="meta num">${money(d.pr*d.l.q)} en total${!d.l.sp&&d.p&&d.p.stock!=null&&(d.p.stock-(ed?0:d.l.q))<0?` · <span style="color:var(--bad)">No te alcanza el stock</span>`:""}${d.l.sp&&d.p&&margenBajo(d.p)?` · <span style="color:var(--warn)">${esc(margenBajo(d.p))}</span>`:""}</span>
      <label class="meta" style="display:flex;align-items:center;gap:6px;margin-top:4px;flex-wrap:wrap">Precio c/u $<input type="number" min="0" step="5" inputmode="numeric" value="${d.pr}" data-lpi="${ix}" style="width:96px" aria-label="Precio por pieza de ${esc(d.l.n)}">${d.l.pm!=null&&d.l.pm!==""&&d.p?`<button type="button" class="small quiet" data-lpr="${ix}">Volver a ${money(d.l.sp? precioPedido(d.p, r.pz) : precioDe(d.p, d.oro? Math.max(r.pz,pzOro()) : r.pz))}</button>`:""}</label></div>
      <span class="qty"><button type="button" class="small quiet" data-lq="${ix}|-1" aria-label="Quitar una pieza">−</button><input type="number" min="0" value="${d.l.q}" data-lqi="${ix}" aria-label="Piezas de ${esc(d.l.n)}"><button type="button" class="small quiet" data-lq="${ix}|1" aria-label="Agregar una pieza">+</button></span>
    </div>`).join("") : `<p class="empty">Busca y agrega perfumes arriba.</p>`;
    // Anticipo sugerido: 50% de las líneas sobre pedido (se puede cambiar)
    const spVal = r.det.filter(d=>d.l.sp).reduce((a,d)=>a+d.pr*d.l.q,0), sug = Math.ceil(spVal*0.5/5)*5;
    if(sug>0 && !antTocado && $("#fpPago").value==="anticipo") $("#fpAnt").value = sug;
    $("#fpSug").hidden = !(sug>0);
    if(sug>0) $("#fpSug").innerHTML = `Lleva perfumes sobre pedido por ${money(spVal)}: te sugiero un anticipo de <strong>${money(sug)}</strong> (50%). <button type="button" class="small quiet" data-usarsug="${sug}">Usar ${money(sug)}</button>`;
    const modoPago = $("#fpPago").value, ant = antDe(r);
    $("#fpAntL").style.display = modoPago==="anticipo"? "" : "none";
    const resta = Math.max(0, r.total - ant - pagAb);
    $("#fpSum").innerHTML = `<div><small>Piezas</small><b>${r.pz}</b></div><div><small>Escala</small><b style="font-size:1rem">${r.pz?tierLabel(r.pz):"—"}${r.det.some(d=>d.oro)?" + Oro":""}</b></div>
      <div><small>Total a cobrar</small><b>${money(r.total)}</b></div><div><small>Resta por cobrar</small><b>${money(resta)}</b></div>
      <div><small>Lo que te costó</small><b>${money(r.costo)}</b></div><div><small>Tu ganancia${comTerminal(r.total, $("#fpForma").value)? " (sin terminal)" : ""}</small><b style="color:${r.gan-comTerminal(r.total, $("#fpForma").value)>=0?"var(--good)":"var(--bad)"}">${money(r.gan-comTerminal(r.total, $("#fpForma").value))}</b></div>`;
    // Con "Vino de" un negocio, el canal es Consignación
    if($("#fpNeg")){ const cons=!!$("#fpNeg").value; if(cons) $("#fpCanal").value="consig"; $("#fpCanal").disabled=cons; }
    if(loc){
      const ent = $("#fpEntregado").value==="si", n = modoPago==="liquido"? 0 : (+$("#fpSemanas").value||0);
      $("#fpEntBox").style.display = ent? "" : "none";
      $("#fpSemanas").closest("label").style.display = modoPago==="liquido"? "none" : "";
      const base = Math.max(0, r.total - ant);
      $("#fpPlan").textContent = ent && n && base>0 ? `Te paga ${money(Math.ceil(base/n))} por semana durante ${n} semana${n===1?"":"s"}. Primer pago: ${fecha(addDays($("#fpFechaEnt").value||hoyISO(),7))}.` : (ent && resta>0 && !n ? `Resta ${money(resta)}. Si te lo va a pagar en partes, elige las semanas.` : "");
    } else {
      $("#fpEnvBox").style.display = $("#fpEnviado").value==="si"? "" : "none";
    }
    const sig = r.pz<5 && r.pz>0 ? ` Con ${5-r.pz} pieza${5-r.pz===1?"":"s"} más baja a precio de ${pzOro()===0&&$("#fpOro")? "Socio Oro" : "5–14 piezas"}.` : (r.pz>=5 && r.pz<15 && !pzOro() ? ` Con ${15-r.pz} más baja a precio de 15–24 piezas.` : "");
    const nvl = nivelSocio(c).t, extra = nvl==="Socio Plata"? " Es Socio Plata: lleva 2 decants extra de regalo." : nvl==="Socio Oro"? " Es Socio Oro: lleva 2 decants extra de regalo." : "";
    $("#fpNota").textContent = extra.trim() + (extra?" ":"") + (c.tipo==="rev" ? (loc ? (r.pz>=5? "Lleva garantía de rotación de 30 días (entrega en persona, 5 piezas o más). " : "La garantía de rotación aplica desde 5 piezas con entrega en persona. ") : "Por paquetería no lleva garantía de rotación. ") + "Te recordaré escribirle a los 7 y a los 21 días." : "Te recordaré escribirle a los 3 meses.") + sig;
  };
  const buscar = ()=>{
    const q = ($("#fpBuscar").value||"").toLowerCase().trim();
    // Tu stock y todo el catálogo de Ian juntos: primero lo que tienes, luego sobre pedido y al final lo que Ian no tiene
    const orden = {stock:0, ultimas:0, pedido:1, sinprov:2};
    const ps = catalogoCompleto().filter(p=>!q || (p.n+" "+p.m).toLowerCase().includes(q)).map(p=>({p, mv:modoVenta(p)})).sort((a,b)=>(orden[a.mv.tipo]-orden[b.mv.tipo]) || (a.p.m+" "+a.p.n).localeCompare(b.p.m+" "+b.p.n,"es"));
    $("#fpCuenta").textContent = (q? `${ps.length} encontrados` : `${ps.length} perfumes (tu stock y el catálogo de Ian) · baja con la rueda del mouse`) + (IAN.fecha? ` · Precios de Ian al ${fecha(IAN.fecha)}` : "");
    $("#fpRes").innerHTML = ps.length? ps.map(({p,mv})=>{ const sp = mv.tipo==="pedido"||mv.tipo==="sinprov", mb = sp? margenBajo(p) : "";
      return `<div class="result"><span class="row" style="flex-wrap:nowrap;align-items:center">${fotoHTML(p,"sm")}<span><strong>${esc(p.n)}</strong> <span class="meta">· ${esc(p.m)}${p.ml?" · "+esc(p.ml):""}</span><br><span class="meta num">${money(precioVenta(p,1))} · ${money(precioVenta(p,5))} desde 5 pz</span> <span class="pill ${mv.cls}">${esc(mv.txt)}</span>${mb?` <span class="meta" style="color:var(--warn)">${esc(mb)}</span>`:""}</span></span>${mv.tipo==="sinprov"? `<button type="button" class="small quiet" disabled title="Ian no lo tiene ahora">Sin existencia</button>` : `<button type="button" class="small" data-addp="${p.id}">Agregar</button>`}</div>`; }).join("") : `<p class="empty">No encontré ese perfume en tu catálogo ni en el de Ian.</p>`;
  };
  $("#fpBuscar").addEventListener("input", buscar); buscar();
  $("#fPed").addEventListener("click", e=>{
    let b;
    if((b=e.target.closest("[data-addp]"))){ const p=perfById(b.dataset.addp); if(!p) return; const mv=modoVenta(p);
      if(mv.tipo==="sinprov"){ toast("Ian no lo tiene ahora: no se puede agregar"); return; }
      const sp = mv.tipo==="pedido"; // si no lo tienes en stock, la línea se marca sola como sobre pedido
      const l=lines.find(x=>x.id===p.id && !!x.sp===sp); if(l) l.q++; else lines.push(sp? {id:p.id,n:p.n,m:p.m,q:1,sp:true,spE:"porPedir"} : {id:p.id,n:p.n,m:p.m,q:1});
      resumen(); toast(`${p.n} agregado${sp?" · sobre pedido":""}`); }
    else if((b=e.target.closest("[data-usarsug]"))){ $("#fpPago").value="anticipo"; $("#fpAnt").value=b.dataset.usarsug; antTocado=true; resumen(); }
    else if((b=e.target.closest("[data-lpr]"))){ const ix=+b.dataset.lpr; if(lines[ix]) delete lines[ix].pm; resumen(); }
    else if((b=e.target.closest("[data-lq]"))){ const [ix,d]=b.dataset.lq.split("|").map(Number); lines[ix].q=Math.max(0,lines[ix].q+d); if(!lines[ix].q) lines.splice(ix,1); resumen(); }
  });
  $("#fPed").addEventListener("change", e=>{ const pi=e.target.closest("[data-lpi]"); if(pi){ const ix=+pi.dataset.lpi; if(lines[ix]) lines[ix].pm = Math.max(0, +pi.value||0); } const i=e.target.closest("[data-lqi]"); if(i){ const ix=+i.dataset.lqi; if(lines[ix]){ lines[ix].q=Math.max(0,+i.value||0); if(!lines[ix].q) lines.splice(ix,1); } } setTimeout(resumen,0); });
  $("#fPed").addEventListener("input", e=>{ if(e.target.matches("#fpAnt")) antTocado = true; if(e.target.matches("#fpDesc,#fpEnvCob,#fpEnvCosto,#fpAnt")) resumen(); });
  $("#fpPago").addEventListener("change", resumen);
  ["#fpForma","#fpNeg"].forEach(sel=>{ if($(sel)) $(sel).addEventListener("change", ()=>{ if(sel==="#fpNeg" && !$("#fpNeg").value && $("#fpCanal").value==="consig") $("#fpCanal").value=canalDefecto(v("#fpVend")); resumen(); }); });
  resumen();
  $("#fPed").addEventListener("submit", ev=>{
    ev.preventDefault();
    if(!lines.length){ toast("Agrega al menos un perfume"); return; }
    const r = calcPedido(lines, v("#fpDesc"), v("#fpEnvCob"), v("#fpEnvCosto"), pzOro());
    const data = {vend: $("#fpVend")? $("#fpVend").value : yo(), oro: $("#fpOro")? $("#fpOro").checked : undefined, comprado: $("#fpComprado").checked? (ped.comprado || hoyISO()) : null, fecha:$("#fpFecha").value, entrega: loc? "local":"paqueteria",
      items: r.det.map(d=>{ const o={id:d.l.id, n:d.l.n, m:d.l.m, q:d.l.q, precio:d.pr, costo:Math.round(d.c||0)}; if(d.l.pm!=null && d.l.pm!=="") o.pm=+d.l.pm;
        if(d.l.sp){ o.sp=true; o.spE=d.l.spE||"porPedir"; if(d.l.spF) o.spF=d.l.spF; } return o; }), piezas:r.pz, subtotal:r.sub, descuento:+v("#fpDesc")||0,
      envioCobrado:+v("#fpEnvCob")||0, envioCosto:+v("#fpEnvCosto")||0, total:r.total, costo:Math.round(r.costo), ganancia:Math.round(r.gan),
      anticipo:antDe(r), notas:$("#fpNotas").value.trim(), perfumes: r.det.map(d=>d.l.n+(d.l.q>1?" x"+d.l.q:"")).join(", ")};
    if(loc){ const ent=$("#fpEntregado").value==="si"; Object.assign(data,{entregado:ent, fechaEntrega: ent? $("#fpFechaEnt").value : null, semanas: ent && $("#fpPago").value!=="liquido"? (+$("#fpSemanas").value||0) : 0}); }
    else { const env=$("#fpEnviado").value==="si"; Object.assign(data,{enviado:env, paqueteria: env? $("#fpPaq").value : "", guia: env? $("#fpGuia").value.trim() : "", fechaEnvio: env? $("#fpFechaEnv").value : null}); }
    // si mientras llenabas el formulario llegaron datos nuevos, usa el cliente y pedido actuales
    const cAct = S.clientes.find(x=>x.id===c.id); if(cAct) c = cAct; else if(!S.clientes.includes(c)) S.clientes.push(c);
    if(ed){ const pAct = (c.pedidos||[]).find(x=>x.id===ped.id); if(pAct) ped = pAct; }
    delete ped.estado;
    c.pedidos = c.pedidos||[];
    const negSel=$("#fpNeg")? $("#fpNeg").value : (ped.negocioId||""); if(negSel) data.negocioId=negSel; else if(ed) delete ped.negocioId;
    data.canal = negSel? "consig" : $("#fpCanal").value; data.pago = $("#fpForma").value; data.comTerminal = comTerminal(r.total, data.pago);
    if(!data.canal){ delete data.canal; if(ed) delete ped.canal; } if(!data.pago){ delete data.pago; if(ed) delete ped.pago; } if(!data.comTerminal){ delete data.comTerminal; if(ed) delete ped.comTerminal; }
    recordarCanal(data.vend, data.canal, data.pago);
    if(ed){ Object.assign(ped, data); } else c.pedidos.push(Object.assign({id:uid(), seg:{}, garantia:{}, abonos:[]}, data));
    save(); cerrar(); renderAll(); toast("Pedido guardado");
  });
}
$("#btnNuevoCliente").addEventListener("click", ()=>formCliente());
document.addEventListener("click", e=>{
  let b;
  if((b = e.target.closest("[data-pedido]"))){ const c=S.clientes.find(x=>x.id===b.dataset.pedido); if(c) formPedido(c); }
  else if((b = e.target.closest("[data-editped]"))){ const [cid,pid]=b.dataset.editped.split("|"); const c=S.clientes.find(x=>x.id===cid); const p=c&&c.pedidos.find(x=>x.id===pid); if(c&&p) formPedido(c,p); }
  else if((b = e.target.closest("[data-abono]"))){ const [cid,pid]=b.dataset.abono.split("|"); const c=S.clientes.find(x=>x.id===cid); const p=c&&c.pedidos.find(x=>x.id===pid); if(c&&p) formAbono(c,p); }
  else if((b = e.target.closest("[data-delcli]"))){
    const c=S.clientes.find(x=>x.id===b.dataset.delcli); if(!c) return;
    preguntarBorrar(b, c);
  }
  else if((b = e.target.closest("[data-editc]"))){ const c=S.clientes.find(x=>x.id===b.dataset.editc); if(c) formCliente(c); }
  else if((b = e.target.closest("[data-recom]"))){ const c=S.clientes.find(x=>x.id===b.dataset.recom); if(c){ $("#eEstado").value=c.estado; $("#eTipo").value=c.tipo; location.hash="estados"; renderEstado(); } }
  else if((b = e.target.closest("[data-garantia]"))){
    if(!b.dataset.ok){ b.dataset.ok="1"; b.textContent="Confirmar cambio"; return; }
    const [cid,pid]=b.dataset.garantia.split("|"); const c=S.clientes.find(x=>x.id===cid); const p=c&&c.pedidos.find(x=>x.id===pid);
    if(p){ p.garantia={usada:hoyISO()}; save(); renderAll(); toast("Garantía registrada"); }
  }
  else if((b = e.target.closest("[data-delped]"))){
    if(!b.dataset.ok){ b.dataset.ok="1"; b.textContent="¿Cancelar? Toca otra vez"; return; }
    const [cid,pid]=b.dataset.delped.split("|"); const c=S.clientes.find(x=>x.id===cid);
    if(c){ const p=c.pedidos.find(x=>x.id===pid); if(p){ c.cancelados=c.cancelados||[]; c.cancelados.push(Object.assign({}, p, {cancelado:hoyISO(), canceladoPor:yo()})); } c.pedidos=c.pedidos.filter(x=>x.id!==pid); save(); renderAll(); toast("Pedido cancelado: quedó en el historial y las piezas regresan al stock"); }
  }
});

function borrarCliente(id, entregado){
  const c = S.clientes.find(x=>x.id===id); if(!c) return;
  S.clientes = S.clientes.filter(x=>x.id!==id);
  S.borrados = S.borrados||[]; S.borrados.push(Object.assign(c, {borrado:hoyISO(), borradoPor:yo(), sinEntregar: !entregado}));
  save(); renderAll(); toast(entregado? "Cliente borrado: sus perfumes siguen descontados del stock" : "Cliente borrado: sus perfumes regresaron al stock");
}
function preguntarBorrar(btn, c, enForm){
  const pz = (c.pedidos||[]).reduce((a,p)=>a+(+p.piezas||(p.items||[]).reduce((x,i)=>x+(+i.q||0),0)),0);
  const box = document.createElement("div");
  box.className = "item"; box.style.cssText = "border-color:var(--bad);display:grid;gap:8px;width:100%";
  box.innerHTML = pz? `<strong>¿Le diste los perfumes a ${esc(primerNombre(c))}?</strong><span class="meta">Tiene ${pz} pieza${pz===1?"":"s"} en sus pedidos. Si ya se los diste, siguen descontadas del stock; si no, regresan al stock para venderlas a alguien más.</span>
    <div class="row"><button type="button" class="small" data-bc="si">Sí, ya se los di</button><button type="button" class="small ghost" data-bc="no">No, regrésalos al stock</button><button type="button" class="small quiet" data-bc="x">No borrar</button></div>`
    : `<strong>¿Borrar a ${esc(primerNombre(c))}?</strong><span class="meta">No tiene perfumes en sus pedidos. Quedará en el historial de clientes borrados.</span><div class="row"><button type="button" class="small danger" data-bc="si">Sí, borrar</button><button type="button" class="small quiet" data-bc="x">No borrar</button></div>`;
  const row = btn.closest(".row") || btn.parentNode;
  row.style.display = "none"; row.insertAdjacentElement("afterend", box);
  box.addEventListener("click", e=>{
    const b = e.target.closest("[data-bc]"); if(!b) return;
    if(b.dataset.bc==="x"){ box.remove(); row.style.display = ""; return; }
    if(enForm) cerrar();
    borrarCliente(c.id, b.dataset.bc==="si");
  });
}
document.addEventListener("click", e=>{
  const b = e.target.closest("[data-restc]"); if(!b) return;
  const c = (S.borrados||[]).find(x=>x.id===b.dataset.restc); if(!c) return;
  S.borrados = S.borrados.filter(x=>x.id!==c.id); delete c.borrado; delete c.borradoPor; delete c.sinEntregar; S.clientes.push(c);
  save(); renderAll(); toast("Cliente restaurado");
});


/* ===================== GASTOS, PAGOS A IAN Y RESTOCK ===================== */
const CAT_GASTO = ["Envíos y paquetería","Empaque y etiquetas","Publicidad","Transporte y gasolina","Sueldos","Decants y frascos","Comisiones","Otro"];
const PAGADOR = ["Caja del negocio","Braulio","Santiago"];
const FIN_KEYS = ["gastos","pagosIan","restocks","prestamos","abonosPrestamo","abiertos","ventasDec","abonosDec","negocios","consignas","cortes"];
function finz(){ S.finanzas = S.finanzas || {}; FIN_KEYS.forEach(k=>{ if(!Array.isArray(S.finanzas[k])) S.finanzas[k]=[]; }); return S.finanzas; }
function todasFin(){ const out={borrados:[]}; FIN_KEYS.forEach(k=>out[k]=[]); const add=(f,quien,mio)=>{ if(!f) return; FIN_KEYS.forEach(k=>(f[k]||[]).forEach(x=>{ if(!x) return; const o=Object.assign({_quien:quien, _mio:mio, _tipo:k}, x); if(x.borrado) out.borrados.push(o); else out[k].push(o); })); }; add(finz(), yo(), true); Object.values(OTROS).forEach(d=>{ if(d) add(d.finanzas, d.persona||"Santiago", false); }); return ajustarGastosLocal(out); }
// Las piezas de un restock marcadas "para pedidos sobre pedido" (it.paraPedido) no se suman al stock: ya están vendidas
function restockPorPerfume(){ const m={}; const add=f=>((f&&f.restocks)||[]).filter(r=>r&&!r.yaEnStock&&!r.borrado).forEach(r=>(r.items||[]).forEach(it=>{ if(it&&it.id) m[it.id]=(m[it.id]||0)+Math.max(0,(+it.q||0)-(+it.paraPedido||0)); })); add(S.finanzas); Object.values(OTROS).forEach(d=>add(d&&d.finanzas)); return m; }
// Piezas sobre pedido que esperan llegar de Ian (Por pedir o Pedido a Ian), tuyas y de tu socio
function spPendientes(){ const m={}; const add=cl=>(cl||[]).forEach(c=>(c&&c.pedidos||[]).forEach(p=>(p&&p.items||[]).forEach(it=>{ if(it&&it.sp&&it.id&&["porPedir","pedido"].includes(estadoSP(it))) m[it.id]=(m[it.id]||0)+(+it.q||0); }))); add(S.clientes); Object.values(OTROS).forEach(d=>add(d&&d.clientes)); return m; }
function estadoPrestamo(pr, abonos){ const total=+pr.monto||0, pag=abonos.filter(a=>a.prestamo===pr.id).reduce((x,a)=>x+(+a.monto||0),0); return {total, pag, resta:Math.max(0,total-pag)}; }
function pagadoRestock(r, pagos){ return pagos.filter(p=>p.restock===r.id).reduce((a,p)=>a+(+p.monto||0),0); }
function estadoRestock(r, pagos){
  const total=+r.total||0, pag=pagadoRestock(r,pagos), resta=Math.max(0,total-pag), sem=+r.semanas||0;
  const semanal = sem? (+r.pagoSemanal || Math.ceil((total-(+r.anticipo||0))/sem)) : resta;
  const inicio = r.primerPago || addDays(r.fecha, 7);
  const pagadoPlan = Math.max(0, pag-(+r.anticipo||0));
  const n = semanal>0? Math.floor(pagadoPlan/semanal + 1e-6) : 0;
  const prox = resta<=0? null : (sem? addDays(inicio, 7*Math.min(n, sem-1)) : inicio);
  const proxMonto = resta<=0? 0 : Math.min(resta, semanal || resta);
  const atrasado = prox && diffDays(prox, hoyISO())<0;
  return {total, pag, resta, semanal, prox, proxMonto, atrasado, sem};
}
let gMesSel = null;
function renderGastos(){
  if(!$("#v-gastos")) return;
  const F = todasFin(), hoy = hoyISO(), mes = hoy.slice(0,7);
  if(!gMesSel) gMesSel = mes;
  const meses = [...new Set([mes].concat(F.gastos.map(g=>(g.fecha||"").slice(0,7)).filter(Boolean)))].sort().reverse();
  const nomMes = m=>{ const d=new Date(m+"-15T12:00:00"); return d.toLocaleDateString("es-MX",{month:"long",year:"numeric"}); };
  $("#gMes").innerHTML = meses.map(m=>`<option value="${m}" ${m===gMesSel?"selected":""}>${nomMes(m)}</option>`).join("");
  const gMes = F.gastos.filter(g=>(g.fecha||"").startsWith(gMesSel)).sort((a,b)=>(b.fecha||"").localeCompare(a.fecha||""));
  const deudas = F.restocks.map(r=>({r, e:estadoRestock(r, F.pagosIan)}));
  const deuda = deudas.reduce((a,x)=>a+x.e.resta,0);
  const proxs = deudas.filter(x=>x.e.prox).sort((a,b)=>a.e.prox.localeCompare(b.e.prox));
  const pagMes = F.pagosIan.filter(p=>(p.fecha||"").startsWith(mes)).reduce((a,p)=>a+(+p.monto||0),0);
  const pagTot = F.pagosIan.reduce((a,p)=>a+(+p.monto||0),0);
  // dinero que queda: lo cobrado de las ventas menos lo que salió de la caja del negocio
  const peds = todosPedidos();
  const cobrado = peds.reduce((a,x)=>a+(+pagado(x.p)||0),0);
  const porCobrar = peds.reduce((a,x)=>a+Math.max(0,+saldo(x.p)||0),0);
  const deCaja = x=>!x.pagadoPor || x.pagadoPor==="Caja del negocio";
  const pagIanCaja = F.pagosIan.filter(deCaja).reduce((a,p)=>a+(+p.monto||0),0);
  const gastCaja = F.gastos.filter(deCaja).reduce((a,g)=>a+(+g.monto||0),0);
  const prestado = F.prestamos.reduce((a,p)=>a+(+p.monto||0),0);
  const devuelto = F.abonosPrestamo.filter(a=>F.prestamos.some(p=>p.id===a.prestamo)).reduce((a,x)=>a+(+x.monto||0),0);
  const prestPend = Math.max(0, prestado - devuelto);
  const cobradoDec = F.ventasDec.filter(v=>!v.corte).reduce((a,v)=>a+(+v.pagado||0),0) + F.abonosDec.filter(x=>F.ventasDec.some(v=>v.id===x.venta)).reduce((a,x)=>a+(+x.monto||0),0) + F.cortes.reduce((a,x)=>a+(+x.entregado||0)-(+x.lePagas||0),0); // en negocios cuenta lo que entregaron en cada corte
  const queda = cobrado + cobradoDec - pagIanCaja - gastCaja - prestPend;
  const prox0 = proxs[0];
  $("#gCaja").innerHTML = `<div class="row between" style="flex-wrap:wrap;gap:8px"><h3>Dinero que nos queda</h3><span class="pill ${queda<0?"bad":"good"}">${queda<0? "Faltan "+money(-queda) : "Disponible"}</span></div>
    <div class="res">
      <div><small>Cobrado de las ventas</small><b>${money(cobrado)}</b></div>
      ${cobradoDec? `<div><small>${cobradoDec<0? "Decants: pagaste más a negocios" : "Más ventas de decants"}</small><b>${cobradoDec<0? "−"+money(-cobradoDec) : money(cobradoDec)}</b></div>`:""}
      <div><small>Menos pagos a Ian</small><b>−${money(pagIanCaja)}</b></div>
      <div><small>Menos gastos</small><b>−${money(gastCaja)}</b></div>
      ${prestado? `<div><small>Menos préstamos sin regresar</small><b>−${money(prestPend)}</b></div>`:""}
      <div style="border-color:var(--gold-2,#A88454)"><small>Nos queda</small><b>${money(queda)}</b></div>
    </div>
    <p class="meta">Cuenta lo que ya les pagaron los clientes (anticipos y abonos) de los dos, menos lo que salió de la caja del negocio. Los gastos o pagos que alguno pagó de su bolsa no se restan aquí.${prestado? ` Los préstamos a ustedes se restan mientras no los regresen; cada abono vuelve a sumar.`:""}${porCobrar? ` Todavía les deben ${money(porCobrar)} de clientes.`:""}${prox0? ` Para el próximo pago a Ian (${fecha(prox0.e.prox)}) se necesitan ${money(prox0.e.proxMonto)}${queda>=prox0.e.proxMonto? ": sí alcanza." : `: faltan ${money(prox0.e.proxMonto-Math.max(0,queda))}.`}` : ""}</p>`;
  $("#gTiles").innerHTML = [
    [money(F.gastos.filter(g=>(g.fecha||"").startsWith(mes)).reduce((a,g)=>a+(+g.monto||0),0)), "gastos este mes"],
    [money(pagMes), "pagado a Ian este mes"],
    [money(deuda), "le debemos a Ian"],
    [proxs[0]? money(proxs[0].e.proxMonto) : "—", proxs[0]? `próximo pago · ${fecha(proxs[0].e.prox)}${proxs[0].e.atrasado?" (atrasado)":""}` : "sin pagos pendientes"]
  ].map(([v,t])=>`<div class="tile"><b>${v}</b><span>${t}</span></div>`).join("");
  $("#gDeudaTxt").textContent = deuda? `Total pendiente ${money(deuda)}` : "";
  $("#gRestocks").innerHTML = deudas.length? deudas.sort((a,b)=>(b.r.fecha||"").localeCompare(a.r.fecha||"")).map(({r,e})=>{
    const pct = e.total? Math.min(100, Math.round(e.pag/e.total*100)) : 100;
    const pz = (r.items||[]).reduce((a,i)=>a+(+i.q||0),0);
    return `<div class="item ${e.resta<=0?"okk": e.atrasado?"due":"soon"}" style="display:grid;gap:6px">
      <div class="row between"><strong>Restock del ${fecha(r.fecha)} · ${pz} pieza${pz===1?"":"s"}</strong><span class="pill ${e.resta<=0?"good": e.atrasado?"bad":"warn"}">${e.resta<=0? "Pagado" : e.atrasado? "Pago atrasado" : "Debemos "+money(e.resta)}</span></div>
      <div class="meta">${r.yaEnStock? "Compra del stock inicial: estas piezas ya estaban en tu inventario. " : ""}${esc((r.items||[]).map(i=>i.q+" × "+i.n+(+i.paraPedido? ` (${i.paraPedido} para pedidos sobre pedido)` : "")).join(", "))}</div>
      <div class="prog"><i style="width:${pct}%"></i></div>
      <div class="row between" style="flex-wrap:wrap;gap:6px"><span class="num">Total ${money(e.total)} · pagado ${money(e.pag)} · resta <strong>${money(e.resta)}</strong></span>
        <span class="meta">${e.sem? `${e.sem} semana${e.sem===1?"":"s"} de ${money(e.semanal)}` : "De contado"}${e.prox? ` · próximo pago ${fecha(e.prox)} por ${money(e.proxMonto)}` : ""}</span></div>
      ${r.notas? `<div class="meta">${esc(r.notas)}</div>`:""}
      ${(r.archivos||[]).length? `<div class="row" style="gap:6px;flex-wrap:wrap">${r.archivos.map((a,i)=>`<button class="small ghost" data-vernota="${r.id}|${i}">${a.tipo==="application/pdf"? "Ver PDF de la nota" : "Ver foto de la nota"}${r.archivos.length>1? " "+(i+1):""}</button>`).join("")}</div>`:""}
      <div class="row" style="gap:6px">${r._mio? `<label class="small ghost" style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;border:1px solid rgba(242,230,216,.45);border-radius:999px;padding:6px 14px;font-size:.74rem;text-transform:uppercase;letter-spacing:.05em;color:var(--cream)">${(r.archivos||[]).length? "Agregar otra foto":"Subir foto de la nota"}<input type="file" accept="image/*,application/pdf" multiple data-subirnota="${r.id}" style="display:none"></label>`:""}${e.resta>0? `<button class="small" data-pagarr="${r.id}">Registrar pago</button>`:""}${r._mio? `<button class="small quiet" data-delr="${r.id}">Borrar restock</button>`:`<span class="meta">Registrado por ${esc(r._quien)}</span>`}</div>
    </div>`; }).join("") : `<p class="empty">Todavía no hay restocks. Cuando le compren a Ian, usen "Agregar restock": las piezas se suman a tu stock y aquí ves cuánto se le debe y cuándo pagar.</p>`;
  const prs = F.prestamos.map(pr=>({pr, e:estadoPrestamo(pr, F.abonosPrestamo)})).sort((a,b)=>(a.e.resta<=0)-(b.e.resta<=0) || (b.pr.fecha||"").localeCompare(a.pr.fecha||""));
  const debenSoc = {}; prs.forEach(x=>{ if(x.e.resta>0) debenSoc[x.pr.quien]=(debenSoc[x.pr.quien]||0)+x.e.resta; });
  $("#gPrestTxt").textContent = Object.keys(debenSoc).length? Object.entries(debenSoc).map(([k,v])=>`${k} debe ${money(v)}`).join(" · ") : (prs.length? "Todo regresado" : "");
  $("#gPrestamos").innerHTML = prs.length? prs.map(({pr,e})=>{
    const pct = e.total? Math.min(100, Math.round(e.pag/e.total*100)) : 100;
    const abs = F.abonosPrestamo.filter(a=>a.prestamo===pr.id).sort((a,b)=>(a.fecha||"").localeCompare(b.fecha||""));
    return `<div class="item ${e.resta<=0?"okk":"soon"}" style="display:grid;gap:6px">
      <div class="row between" style="flex-wrap:wrap;gap:6px"><strong>${esc(pr.quien)} tomó ${money(e.total)}</strong><span class="pill ${e.resta<=0?"good":"warn"}">${e.resta<=0? "Pagado" : "Debe "+money(e.resta)}</span></div>
      <div class="meta">${fecha(pr.fecha)}${pr.motivo? " · "+esc(pr.motivo):""}</div>
      <div class="prog"><i style="width:${pct}%"></i></div>
      <div class="num">Prestado ${money(e.total)} · regresado ${money(e.pag)} · resta <strong>${money(e.resta)}</strong></div>
      ${abs.length? `<div class="meta">Abonos: ${abs.map(a=>`${money(a.monto)} el ${fecha(a.fecha)}${a._mio? ` <button class="small quiet" data-delab="${a.id}" style="padding:2px 8px">Quitar</button>`:""}`).join(" · ")}</div>`:""}
      <div class="row" style="gap:6px;flex-wrap:wrap">${e.resta>0? `<button class="small" data-abonar="${pr.id}">Registrar abono</button><button class="small ghost" data-liquidar="${pr.id}">Ya lo pagó todo</button>`:""}${pr._mio? `<button class="small quiet" data-delpr="${pr.id}">Borrar préstamo</button>`:`<span class="meta">Registrado por ${esc(pr._quien)}</span>`}</div>
    </div>`; }).join("") : `<p class="empty">Nadie ha tomado dinero prestado del negocio.</p>`;
  const pagos = F.pagosIan.slice().sort((a,b)=>(b.fecha||"").localeCompare(a.fecha||""));
  $("#gPagosTxt").textContent = pagTot? `Total pagado ${money(pagTot)}` : "";
  $("#gPagos").innerHTML = pagos.length? pagos.slice(0,40).map(p=>{ const r=F.restocks.find(x=>x.id===p.restock);
    return `<div class="item"><div class="row between"><strong>${money(p.monto)}</strong><span class="meta">${fecha(p.fecha)}</span></div>
      <div class="meta">${r? `Restock del ${fecha(r.fecha)}` : "Pago suelto"} · pagó ${esc(p.pagadoPor||"Caja del negocio")}${p.notas? " · "+esc(p.notas):""}</div>
      ${p._mio? `<div class="row"><button class="small quiet" data-delpi="${p.id}">Borrar</button></div>` : `<div class="meta">Registrado por ${esc(p._quien)}</div>`}</div>`; }).join("") : `<p class="empty">Todavía no hay pagos a Ian registrados.</p>`;
  const TIPO = {gastos:"Gasto", pagosIan:"Pago a Ian", restocks:"Restock", prestamos:"Préstamo", abonosPrestamo:"Abono de préstamo"};
  const descB = x=>{ if(x._tipo==="gastos") return `${esc(x.concepto||x.categoria||"")} · ${esc(x.categoria||"")} · pagó ${esc(x.pagadoPor||"Caja del negocio")}`;
    if(x._tipo==="pagosIan") return `pagó ${esc(x.pagadoPor||"Caja del negocio")}${x.notas?" · "+esc(x.notas):""}`;
    if(x._tipo==="restocks"){ const pz=(x.items||[]).reduce((a,i)=>a+(+i.q||0),0); return `${pz} piezas${x.notas?" · "+esc(x.notas):""}`; }
    if(x._tipo==="prestamos") return `${esc(x.quien||"")} tomó prestado${x.motivo?" · "+esc(x.motivo):""}`;
    if(x._tipo==="abonosPrestamo"){ const pr=F.prestamos.concat(F.borrados).find(y=>y.id===x.prestamo); return `abono${pr? " de "+esc(pr.quien||""):""}${x.notas?" · "+esc(x.notas):""}`; } return ""; };
  const bs = F.borrados.filter(x=>TIPO[x._tipo] && !x.borradoCon).sort((a,b)=>(b.borrado||"").localeCompare(a.borrado||""));
  $("#gBorrados").innerHTML = bs.length? `<details class="card" style="opacity:.85"><summary><strong>Borrados (${bs.length})</strong> <span class="meta">· siguen en el historial, ya no cuentan en las cuentas</span></summary><div class="list" style="margin-top:10px">${bs.map(x=>{
      const ligados = F.borrados.filter(y=>y.borradoCon===x.id);
      return `<div class="item" style="background:transparent;border-style:dashed"><div class="row between" style="flex-wrap:wrap;gap:6px"><strong style="color:var(--muted)"><s>${TIPO[x._tipo]||""} · ${money(x._tipo==="restocks"? x.total : x.monto)}</s></strong><span class="pill plain">Borrado el ${x.borrado?fecha(x.borrado):""}${x.borradoPor?" por "+esc(x.borradoPor):""}</span></div>
      <div class="meta">${x.fecha?fecha(x.fecha)+" · ":""}${descB(x)}</div>
      ${ligados.length? `<div class="meta">Se borró junto con ${ligados.length} ${ligados.length===1?"pago/abono":"pagos/abonos"}: ${ligados.map(y=>money(y.monto)).join(", ")}</div>`:""}
      ${x._mio? `<div class="row"><button class="small quiet" data-restfin="${x._tipo}|${x.id}">Restaurar</button></div>` : `<div class="meta">Registrado por ${esc(x._quien)}</div>`}</div>`; }).join("")}</div></details>` : "";
  const totMes = gMes.reduce((a,g)=>a+(+g.monto||0),0), porCat = {};
  gMes.forEach(g=>porCat[g.categoria||"Otro"]=(porCat[g.categoria||"Otro"]||0)+(+g.monto||0));
  $("#gGastos").innerHTML = (gMes.length? `<div class="meta"><strong>Total ${money(totMes)}</strong> · ${Object.entries(porCat).sort((a,b)=>b[1]-a[1]).map(([k,v])=>esc(k)+" "+money(v)).join(" · ")}</div>` : "") +
    (gMes.length? gMes.map(g=>`<div class="item"><div class="row between"><strong>${esc(g.concepto||g.categoria)}</strong><span class="num">${money(g.monto)}</span></div>
      <div class="meta">${fecha(g.fecha)} · ${esc(g.categoria||"Otro")} · pagó ${esc(g.pagadoPor||"Caja del negocio")}${g.notas? " · "+esc(g.notas):""}</div>
      ${g.auto==="terminal"? `<div class="meta">Comisión de terminal: se registra sola con la venta con tarjeta.</div>` : g._tpl? `<div class="meta">Gasto mensual del local: se cambia en la pestaña Local.</div>` : g._mio? `<div class="row" style="gap:6px"><button class="small quiet" data-editg="${g.id}">Editar</button><button class="small quiet" data-delg="${g.id}">Borrar</button></div>` : `<div class="meta">Registrado por ${esc(g._quien)}</div>`}</div>`).join("")
    : `<p class="empty">No hay gastos registrados en este mes.</p>`);
}
function formGasto(g){
  g = g || {fecha:hoyISO(), categoria:CAT_GASTO[0], pagadoPor:PAGADOR[0]};
  abrir(`<h3 id="ovTitle">${g.id?"Editar gasto":"Registrar gasto"}</h3>
  <form id="fGasto" style="display:grid;gap:10px">
    <div class="fields">
      <label for="ggCon">¿En qué se gastó?<input id="ggCon" required placeholder="Ej. Guías de envío, bolsas, anuncio en Facebook" value="${esc(g.concepto||"")}"></label>
      <label for="ggMonto">¿Cuánto? ($)<input id="ggMonto" type="number" inputmode="decimal" min="1" step="any" required value="${g.monto||""}"></label>
      <label for="ggCat">Categoría<select id="ggCat">${CAT_GASTO.map(c=>`<option ${c===g.categoria?"selected":""}>${c}</option>`).join("")}</select></label>
      <label for="ggQuien">¿Con qué dinero?<select id="ggQuien">${PAGADOR.map(c=>`<option ${c===g.pagadoPor?"selected":""}>${c}</option>`).join("")}</select></label>
      <label for="ggFecha">Fecha<input id="ggFecha" type="date" required value="${g.fecha}"></label>
    </div>
    <label for="ggNotas">Notas (opcional)<input id="ggNotas" value="${esc(g.notas||"")}"></label>
    <div class="row" style="justify-content:flex-end"><button type="button" class="quiet" data-cerrar>Cancelar</button><button type="submit">Guardar gasto</button></div>
  </form>`);
  $("#fGasto").addEventListener("submit", ev=>{
    ev.preventDefault();
    const d = {concepto:$("#ggCon").value.trim(), monto:+$("#ggMonto").value||0, categoria:$("#ggCat").value, pagadoPor:$("#ggQuien").value, fecha:$("#ggFecha").value, notas:$("#ggNotas").value.trim()};
    if(d.monto<=0) return;
    const f = finz();
    if(g.id){ const x=f.gastos.find(y=>y.id===g.id); if(x) Object.assign(x,d); } else f.gastos.push(Object.assign({id:uid(), por:yo()}, d));
    saveFinanzas(); cerrar(); renderAll(); toast("Gasto guardado");
  });
}
function formPagoIan(rid){
  const F = todasFin(), pend = F.restocks.map(r=>({r, e:estadoRestock(r,F.pagosIan)})).filter(x=>x.e.resta>0);
  const sel = rid || (pend[0] && pend[0].r.id) || "";
  const sug = id=>{ const x=pend.find(y=>y.r.id===id); return x? x.e.proxMonto : ""; };
  abrir(`<h3 id="ovTitle">Registrar pago a Ian</h3>
  <form id="fPagoIan" style="display:grid;gap:10px">
    <div class="fields">
      <label for="piRes">¿De qué compra?<select id="piRes">${pend.map(x=>`<option value="${x.r.id}" ${x.r.id===sel?"selected":""}>Restock del ${fecha(x.r.fecha)} · debemos ${money(x.e.resta)}</option>`).join("")}<option value="" ${sel===""?"selected":""}>Pago suelto (sin restock)</option></select></label>
      <label for="piMonto">¿Cuánto le pagaron? ($)<input id="piMonto" type="number" inputmode="decimal" min="1" step="any" required value="${sug(sel)}"></label>
      <label for="piQuien">¿Con qué dinero?<select id="piQuien">${PAGADOR.map(c=>`<option>${c}</option>`).join("")}</select></label>
      <label for="piFecha">Fecha<input id="piFecha" type="date" required value="${hoyISO()}"></label>
    </div>
    <label for="piNotas">Notas (opcional)<input id="piNotas" placeholder="Ej. transferencia, efectivo"></label>
    <div class="row" style="justify-content:flex-end"><button type="button" class="quiet" data-cerrar>Cancelar</button><button type="submit">Guardar pago</button></div>
  </form>`);
  $("#piRes").addEventListener("change", ()=>{ const v=sug($("#piRes").value); if(v) $("#piMonto").value=v; });
  $("#fPagoIan").addEventListener("submit", ev=>{
    ev.preventDefault();
    const m=+$("#piMonto").value||0; if(m<=0) return;
    finz().pagosIan.push({id:uid(), restock:$("#piRes").value||null, monto:m, pagadoPor:$("#piQuien").value, fecha:$("#piFecha").value, notas:$("#piNotas").value.trim(), por:yo()});
    saveFinanzas(); cerrar(); renderAll(); toast("Pago a Ian guardado");
  });
}
function formPrestamo(){
  abrir(`<h3 id="ovTitle">Tomar dinero prestado del negocio</h3>
  <form id="fPrest" style="display:grid;gap:10px">
    <p class="meta">Anota el dinero que alguno saca de la caja del negocio para él. Se resta de lo que les queda hasta que lo regrese.</p>
    <div class="fields">
      <label for="prQuien">¿Quién lo tomó?<select id="prQuien">${["Braulio","Santiago"].map(c=>`<option ${c===yo()?"selected":""}>${c}</option>`).join("")}</select></label>
      <label for="prMonto">¿Cuánto? ($)<input id="prMonto" type="number" inputmode="decimal" min="1" step="any" required></label>
      <label for="prFecha">Fecha<input id="prFecha" type="date" required value="${hoyISO()}"></label>
    </div>
    <label for="prMotivo">¿Para qué? (opcional)<input id="prMotivo" placeholder="Ej. gasolina, algo personal"></label>
    <div class="row" style="justify-content:flex-end"><button type="button" class="quiet" data-cerrar>Cancelar</button><button type="submit">Guardar préstamo</button></div>
  </form>`);
  $("#fPrest").addEventListener("submit", ev=>{
    ev.preventDefault();
    const m=+$("#prMonto").value||0; if(m<=0) return;
    finz().prestamos.push({id:uid(), quien:$("#prQuien").value, monto:m, fecha:$("#prFecha").value, motivo:$("#prMotivo").value.trim(), por:yo()});
    saveFinanzas(); cerrar(); renderAll(); toast("Préstamo guardado");
  });
}
function formAbonoPrestamo(pid, todo){
  const F = todasFin(), pr = F.prestamos.find(x=>x.id===pid); if(!pr) return;
  const e = estadoPrestamo(pr, F.abonosPrestamo);
  if(todo){ finz().abonosPrestamo.push({id:uid(), prestamo:pid, monto:e.resta, fecha:hoyISO(), notas:"Pagó todo", por:yo()}); saveFinanzas(); renderAll(); toast(`${pr.quien} ya regresó todo`); return; }
  abrir(`<h3 id="ovTitle">Abono de ${esc(pr.quien)}</h3>
  <form id="fAbPr" style="display:grid;gap:10px">
    <p class="meta">Tomó ${money(e.total)} el ${fecha(pr.fecha)}. Ha regresado ${money(e.pag)} y debe <strong>${money(e.resta)}</strong>.</p>
    <div class="fields">
      <label for="apMonto">¿Cuánto regresó? ($)<input id="apMonto" type="number" inputmode="decimal" min="1" max="${e.resta}" step="any" required></label>
      <label for="apFecha">Fecha<input id="apFecha" type="date" required value="${hoyISO()}"></label>
    </div>
    <label for="apNotas">Notas (opcional)<input id="apNotas" placeholder="Ej. efectivo, transferencia"></label>
    <div class="row" style="justify-content:flex-end"><button type="button" class="quiet" data-cerrar>Cancelar</button><button type="submit">Guardar abono</button></div>
  </form>`);
  $("#fAbPr").addEventListener("submit", ev=>{
    ev.preventDefault();
    const m=Math.min(e.resta, +$("#apMonto").value||0); if(m<=0) return;
    finz().abonosPrestamo.push({id:uid(), prestamo:pid, monto:m, fecha:$("#apFecha").value, notas:$("#apNotas").value.trim(), por:yo()});
    saveFinanzas(); cerrar(); renderAll(); toast(m>=e.resta? `${pr.quien} ya regresó todo` : "Abono guardado");
  });
}
function formRestock(){
  let lines = [];
  // Tu stock y, si hay pedidos sobre pedido de perfumes que solo están en Ian, también esos
  const spPend = spPendientes();
  const lista = perfumes().concat(ianSolo().filter(p=>spPend[p.id])).sort((a,b)=>(a.m+a.n).localeCompare(b.m+b.n));
  const costoDe = p=>p.ian? (p.ianItem.p1||0) : Array.isArray(p.costo)? +p.costo[0]||0 : (+p.costo||0);
  // Cuántas piezas de este perfume son para pedidos sobre pedido (no se suman al stock)
  const paraPedidoDe = (id, q)=>{ const ya = lines.filter(l=>l.id===id).reduce((a,l)=>a+(+l.paraPedido||0),0); return Math.max(0, Math.min(q, (spPend[id]||0) - ya)); };
  abrir(`<h3 id="ovTitle">Agregar restock (compra a Ian)</h3>
  <form id="fRestock" style="display:grid;gap:12px">
    <p class="meta">Agrega los perfumes que compraron. Las piezas se suman a tu stock al guardar.</p>
    <div class="fields">
      <label for="rsPerf">Perfume<select id="rsPerf"><option value="">Elige un perfume…</option>${lista.map(p=>`<option value="${p.id}">${esc(p.m+" · "+p.n)}${spPend[p.id]? ` (${spPend[p.id]} sobre pedido)` : ""}</option>`).join("")}<option value="__nuevo">+ Perfume nuevo (no está en la lista)</option></select></label>
      <label for="rsQ">Piezas<input id="rsQ" type="number" inputmode="numeric" min="1" value="1"></label>
      <label for="rsC">Costo por pieza ($)<input id="rsC" type="number" inputmode="decimal" min="0" step="any"></label>
    </div>
    <div id="rsNuevo" class="fields" style="display:none">
      <label for="rsNn">Nombre del perfume<input id="rsNn" placeholder="Ej. Khamrah EDP"></label>
      <label for="rsNm">Marca<input id="rsNm" placeholder="Ej. Lattafa"></label>
      <label for="rsNg">Para<select id="rsNg"><option value="H">Hombre</option><option value="M">Mujer</option><option value="U">Unisex</option></select></label>
      <label for="rsNt">Tipo<select id="rsNt"><option value="A">Árabe</option><option value="D">Diseñador</option><option value="C">Cuba</option></select></label>
      <label for="rsNp">Precio de venta 1–4 pz ($)<input id="rsNp" type="number" inputmode="decimal" min="0"></label>
    </div>
    <div class="row"><button type="button" class="small ghost" id="rsAdd">Agregar a la lista</button></div>
    <div class="list" id="rsLines"></div>
    <div class="fields">
      <label for="rsFecha">Fecha de la compra<input id="rsFecha" type="date" required value="${hoyISO()}"></label>
      <label for="rsAnt">¿Cuánto le pagaron hoy? ($)<input id="rsAnt" type="number" inputmode="decimal" min="0" step="any" value="0"></label>
      <label for="rsQuien">¿Con qué dinero?<select id="rsQuien">${PAGADOR.map(c=>`<option>${c}</option>`).join("")}</select></label>
      <label for="rsSem">¿En cuántas semanas le pagamos el resto?<select id="rsSem"><option value="0">De contado (sin plazo)</option>${[1,2,3,4,5,6,8,10,12].map(n=>`<option value="${n}" ${n===4?"selected":""}>${n} semana${n===1?"":"s"}</option>`).join("")}</select></label>
      <label for="rsSemM">¿Cuánto cada semana? ($)<input id="rsSemM" type="number" inputmode="decimal" min="0" step="any"></label>
      <label for="rsPrimer">Primer pago<input id="rsPrimer" type="date" value="${addDays(hoyISO(),7)}"></label>
    </div>
    <label for="rsNotas">Notas (opcional)<input id="rsNotas" placeholder="Ej. nota NC-000130"></label>
    <label for="rsArch">Foto o archivo de la nota de Ian (opcional)<input id="rsArch" type="file" accept="image/*,application/pdf" multiple></label>
    <p class="meta" style="margin-top:-6px">En el celular puedes tomarle foto directo a la nota. También acepta PDF.</p>
    <div class="res" id="rsRes"></div>
    <div class="row" style="justify-content:flex-end"><button type="button" class="quiet" data-cerrar>Cancelar</button><button type="submit">Guardar restock</button></div>
  </form>`);
  let semManual = false;
  const total = ()=>lines.reduce((a,l)=>a+l.q*l.costo,0);
  const resumen = ()=>{
    $("#rsLines").innerHTML = lines.length? lines.map((l,i)=>`<div class="item row between" style="gap:8px"><span><strong>${l.q} × ${esc(l.n)}</strong> <span class="meta">${esc(l.m)}${l.nuevo?" · nuevo":""} · ${money(l.costo)} c/u</span>${spPend[l.id]? `<br><label class="meta" style="display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap">Para pedidos sobre pedido (no se suman a tu stock): <input type="number" min="0" max="${l.q}" value="${+l.paraPedido||0}" data-rspp="${i}" style="width:72px" aria-label="Piezas de ${esc(l.n)} para pedidos sobre pedido"></label>` : ""}</span><span class="row" style="gap:8px"><span class="num">${money(l.q*l.costo)}</span><button type="button" class="small quiet" data-rsdel="${i}">Quitar</button></span></div>`).join("") : `<p class="empty">Todavía no agregas perfumes.</p>`;
    const t = total(), ant = Math.min(t, +$("#rsAnt").value||0), sem = +$("#rsSem").value||0;
    if(!semManual) $("#rsSemM").value = sem? Math.ceil((t-ant)/sem) : "";
    $("#rsSemM").disabled = !sem; $("#rsPrimer").disabled = !sem;
    const pz = lines.reduce((a,l)=>a+l.q,0);
    $("#rsRes").innerHTML = `<div><small>Piezas</small><b>${pz}</b></div><div><small>Total de la compra</small><b>${money(t)}</b></div><div><small>Pagado hoy</small><b>${money(ant)}</b></div><div><small>Le quedaremos a deber</small><b>${money(t-ant)}</b></div>${sem? `<div><small>Plan</small><b>${sem} × ${money(+$("#rsSemM").value||0)}</b></div>`:""}`;
  };
  $("#rsPerf").addEventListener("change", ()=>{ const v=$("#rsPerf").value; $("#rsNuevo").style.display = v==="__nuevo"? "" : "none"; const p=lista.find(x=>x.id===v); if(p) $("#rsC").value = costoDe(p)||""; });
  $("#rsAdd").addEventListener("click", ()=>{
    const v=$("#rsPerf").value, q=Math.max(1,+$("#rsQ").value||1), c=+$("#rsC").value||0;
    if(!v){ toast("Elige un perfume"); return; }
    if(v==="__nuevo"){
      const n=$("#rsNn").value.trim(), m=$("#rsNm").value.trim(); if(!n){ toast("Escribe el nombre del perfume nuevo"); return; }
      lines.push({nuevo:true, id:"x"+uid(), n, m, q, costo:c, g:$("#rsNg").value, t:$("#rsNt").value, p1:+$("#rsNp").value||0});
    } else { const p=lista.find(x=>x.id===v); const ex=lines.find(l=>l.id===v); if(ex){ ex.paraPedido = (+ex.paraPedido||0) + paraPedidoDe(v, q); ex.q+=q; ex.costo=c; } else lines.push({id:v, n:p.n, m:p.m, q, costo:c, paraPedido:paraPedidoDe(v, q)}); }
    $("#rsPerf").value=""; $("#rsQ").value=1; $("#rsC").value=""; $("#rsNuevo").style.display="none"; ["#rsNn","#rsNm","#rsNp"].forEach(s=>$(s).value="");
    resumen();
  });
  $("#fRestock").addEventListener("click", e=>{ const b=e.target.closest("[data-rsdel]"); if(b){ lines.splice(+b.dataset.rsdel,1); resumen(); } });
  $("#fRestock").addEventListener("change", e=>{ const el=e.target.closest("[data-rspp]"); if(!el) return; const l=lines[+el.dataset.rspp]; if(l){ l.paraPedido = Math.max(0, Math.min(l.q, Math.floor(+el.value||0))); resumen(); } });
  $("#rsSemM").addEventListener("input", ()=>{ semManual=true; resumen(); });
  ["#rsAnt"].forEach(s=>$(s).addEventListener("input", resumen));
  $("#rsSem").addEventListener("change", ()=>{ semManual=false; resumen(); });
  resumen();
  $("#fRestock").addEventListener("submit", ev=>{
    ev.preventDefault();
    if(!lines.length){ toast("Agrega al menos un perfume"); return; }
    const t = total(), ant = Math.min(t, +$("#rsAnt").value||0), sem = +$("#rsSem").value||0, f = finz();
    S.extra = S.extra||[];
    lines.filter(l=>l.nuevo).forEach(l=>{ const p1 = l.p1 || Math.ceil(l.costo*1.25/50)*50; const p2 = Math.round(p1*0.94/50)*50 || p1;
      S.extra.push({id:l.id, n:l.n, m:l.m, t:l.t, g:l.g, fam:["amaderado"], int:2, cmin:1, cmax:3, dem:2, pr: p1<700?1: p1<1300?2:3, oc:["dia","cita"], huele:"—", comp:"", precios:[p1,p2,p2,p2,p2,p2], costo:[l.costo,l.costo,l.costo,l.costo,l.costo,l.costo], compra:0, img:0}); });
    const r = {id:uid(), fecha:$("#rsFecha").value, items:lines.map(l=>{ const o={id:l.id, n:l.n, m:l.m, q:l.q, costo:l.costo}; if(+l.paraPedido>0) o.paraPedido=Math.min(l.q, +l.paraPedido); return o; }), total:t, anticipo:ant, semanas:sem, pagoSemanal: sem? (+$("#rsSemM").value||Math.ceil((t-ant)/sem)) : 0, primerPago: sem? $("#rsPrimer").value : null, notas:$("#rsNotas").value.trim(), por:yo()};
    const archivos = [...($("#rsArch").files||[])];
    f.restocks.push(r);
    if(archivos.length) adjuntarNotas(r, archivos);
    if(ant>0) f.pagosIan.push({id:uid(), restock:r.id, monto:ant, pagadoPor:$("#rsQuien").value, fecha:r.fecha, notas:"Pago el día de la compra", por:yo()});
    const pzSP = lines.reduce((a,l)=>a+Math.min(l.q, +l.paraPedido||0),0);
    saveFinanzas(); cerrar(); renderAll(); toast(`Restock guardado: ${lines.reduce((a,l)=>a+l.q,0)-pzSP} piezas sumadas a tu stock${pzSP? ` · ${pzSP} para pedidos sobre pedido` : ""}`);
  });
}
document.addEventListener("click", e=>{
  let b;
  if(e.target.closest("#btnGasto")) formGasto();
  else if(e.target.closest("#btnPagoIan")) formPagoIan();
  else if(e.target.closest("#btnRestock")) formRestock();
  else if(e.target.closest("#btnPrestamo")) formPrestamo();
  else if((b=e.target.closest("[data-abonar]"))) formAbonoPrestamo(b.dataset.abonar);
  else if((b=e.target.closest("[data-liquidar]"))) formAbonoPrestamo(b.dataset.liquidar, true);
  else if((b=e.target.closest("[data-pagarr]"))) formPagoIan(b.dataset.pagarr);
  else if((b=e.target.closest("[data-editg]"))){ const g=finz().gastos.find(x=>x.id===b.dataset.editg); if(g) (g.local? formGastoLocal(g) : formGasto(g)); }
  else if((b=e.target.closest("[data-restfin]"))){
    const [k,id]=b.dataset.restfin.split("|"), f=finz(), x=(f[k]||[]).find(y=>y.id===id); if(!x) return;
    const limpiar=o=>{ delete o.borrado; delete o.borradoPor; delete o.borradoCon; };
    limpiar(x); FIN_KEYS.forEach(kk=>(f[kk]||[]).forEach(y=>{ if(y&&y.borradoCon===id) limpiar(y); }));
    saveFinanzas(); renderAll(); toast("Restaurado");
  }
  else if((b=e.target.closest("[data-delg],[data-delpi],[data-delr],[data-delpr],[data-delab]"))){
    if(!b.dataset.ok){ b.dataset.ok="1"; b.textContent="¿Seguro? Toca otra vez"; return; }
    const f=finz(), hoy=hoyISO(), quien=yo();
    const marcar=(lista,id,con)=>{ const x=lista.find(y=>y.id===id); if(x&&!x.borrado){ x.borrado=hoy; x.borradoPor=quien; if(con) x.borradoCon=con; } };
    if(b.dataset.delg) marcar(f.gastos, b.dataset.delg);
    if(b.dataset.delpi) marcar(f.pagosIan, b.dataset.delpi);
    if(b.dataset.delab) marcar(f.abonosPrestamo, b.dataset.delab);
    if(b.dataset.delpr){ marcar(f.prestamos, b.dataset.delpr); f.abonosPrestamo.filter(x=>x.prestamo===b.dataset.delpr).forEach(x=>marcar(f.abonosPrestamo, x.id, b.dataset.delpr)); }
    if(b.dataset.delr){ marcar(f.restocks, b.dataset.delr); f.pagosIan.filter(x=>x.restock===b.dataset.delr).forEach(x=>marcar(f.pagosIan, x.id, b.dataset.delr)); }
    saveFinanzas(); renderAll(); toast("Borrado: queda en el historial");
  }
});
document.addEventListener("change", e=>{ if(e.target.id==="gMes"){ gMesSel=e.target.value; renderGastos(); } });
/* ===================== DECANTS ===================== */
const DEC_CFG_DEF = {frasco5:2.38, frasco10:2.60, etiqueta:0.87, bolsa:1.09, merma:0, diaPaga:5, k5:2.2, k10:1.8, r10:1.6, min5:69, min10:119, extra5:10, extra10:20};
/* Precios de Goat Decants (goatdecantsmx.com, 24 nov 2026) para la regla de mercado: [5 ml, 10 ml] */
const GOAT = {"armaf-odyssey-mega":[70,100],"armaf-odyssey-mandarin-sky":[70,100],"afnan-9-am-dive-edp":[70,100],"afnan-9-pm-edp":[65,90],"armaf-odyssey-bahamas-tropical":[85,135],"maison-alhambra-jean-lowe-azure":[70,110],"lattafa-yara-candy-edp":[65,95],"lattafa-asad-elixir":[75,125],"rasasi-hawas-ice-edp":[75,135],"bharara-king":[70,120],"bharara-rome-pour-homme":[75,125],"emper-stallion-53-edp":[65,95],"ariana-grande-cloud-pink-edp":[85,150],"ariana-grande-sweet-like-candy-edp":[80,135],"jesus-del-pozo-halloween-man-x-edt":[75,125],"dolce-gabbana-light-blue-edt-tester":[100,155],"moschino-toy-2-pearl":[85,135],"versace-eros-flame-edp":[95,165],"ysl-y-edp-intense":[175,325]};
const r9 = x => Math.ceil((x-9)/10)*10+9;
function mlDe(p){ const m=/(\d+(?:\.\d+)?)/.exec((p&&p.ml)||""); return m? +m[1] : 100; }
/* Regla de mercado +$10: 5 ml = el más alto entre Goat, costo×2.2 y $69, redondeado a 9, +$10.
   10 ml = el más alto entre Goat 10 ml, costo10×1.8, (precio 5 ml sin el extra)×1.6 y $119, redondeado a 9, +$20. */
function reglaDec(perfumeId, costoFrasco, mlFrasco){
  const c=decCfg(), pm=(+costoFrasco||0)/Math.max(1,+mlFrasco||100), g=GOAT[perfumeId];
  const c5=pm*5+(+c.frasco5)+(+c.etiqueta)+(+c.bolsa||0), c10=pm*10+(+c.frasco10)+(+c.etiqueta)+(+c.bolsa||0);
  const b5=r9(Math.max(c5*c.k5, g?g[0]:0, c.min5)), b10=r9(Math.max(c10*c.k10, g?g[1]:0, b5*c.r10, c.min10));
  return {p5:b5+(+c.extra5||0), p10:b10+(+c.extra10||0), c5, c10, goat:g||null};
}
function decCfg(){ const f=finz(); if(f.decCfg) return Object.assign({}, DEC_CFG_DEF, f.decCfg); const o=Object.values(OTROS).map(d=>d&&d.finanzas&&d.finanzas.decCfg).find(Boolean); return Object.assign({}, DEC_CFG_DEF, o||{}); }
function proxPaga(){ const dp=+decCfg().diaPaga, d=new Date(hoyISO()+"T12:00:00"); let n=(dp-d.getDay()+7)%7; if(n===0) n=7; return addDays(hoyISO(), n); }
function precioDec(a, ml){ const ov = ml===5? a.precio5 : a.precio10; if(+ov) return +ov; const r=reglaDec(a.perfume, a.costo, a.ml); return ml===5? r.p5 : r.p10; }
function costoMlDec(a){ return (+a.costo||0) / Math.max(1, +a.ml||100); }
function costoDec(a, ml){ const c=decCfg(); return costoMlDec(a)*(ml+(+c.merma||0)) + (ml===5? +c.frasco5 : +c.frasco10) + (+c.etiqueta||0) + (+c.bolsa||0); }
function usadoAbierto(a, ventas){ const c=decCfg(); let ml=0; ventas.forEach(v=>(v.items||[]).forEach(it=>{ if(it.abierto===a.id) ml += (+it.q||0)*((+it.ml||0)+(+c.merma||0)); }));
  // decants que están en un negocio (consignación): ya salieron del frasco, pero todavía no son venta
  consigEnNegocio().forEach(x=>{ if(x.abiertoId===a.id) ml += (+x.ml||0)+(+c.merma||0); });
  return ml + (+a.ajuste||0); }
function pagadoDec(v, abonos){ return (+v.pagado||0) + abonos.filter(x=>x.venta===v.id).reduce((s,x)=>s+(+x.monto||0),0); }
function abiertosPorPerfume(){ const m={}; const add=f=>((f&&f.abiertos)||[]).forEach(a=>{ if(a&&!a.borrado&&a.perfume) m[a.perfume]=(m[a.perfume]||0)+1; }); add(S.finanzas); Object.values(OTROS).forEach(d=>add(d&&d.finanzas)); return m; }
let dMesSel = null;
function renderDecants(){
  if(!$("#v-decants")) return;
  const F=todasFin(), c=decCfg(), hoy=hoyISO(), mes=hoy.slice(0,7);
  if(!dMesSel) dMesSel=mes;
  const vent=F.ventasDec, abs=F.abonosDec;
  const piezas = v=>(v.items||[]).reduce((s,i)=>s+(+i.q||0),0);
  const ganV = v=>gananciaDec(v); // precio − costo − comisión del negocio − terminal
  const vMes=vent.filter(v=>(v.fecha||"").startsWith(mes)), vHoy=vent.filter(v=>v.fecha===hoy);
  const fiado = vent.filter(v=>!v.corte).map(v=>({v, saldo:Math.max(0,(+v.total||0)-pagadoDec(v,abs))})).filter(x=>x.saldo>0.5).sort((a,b)=>(a.v.cobrar||"").localeCompare(b.v.cobrar||""));
  const totFiado = fiado.reduce((s,x)=>s+x.saldo,0);
  $("#dTiles").innerHTML = [
    [vHoy.reduce((s,v)=>s+piezas(v),0), `decants vendidos hoy · ${money(vHoy.reduce((s,v)=>s+(+v.total||0),0))}`],
    [money(vMes.reduce((s,v)=>s+(+v.total||0),0)), `vendido este mes · ${vMes.reduce((s,v)=>s+piezas(v),0)} decants`],
    [money(vMes.reduce((s,v)=>s+ganV(v),0)), "ganancia estimada del mes"],
    [money(totFiado), fiado.length? `fiado por cobrar · ${fiado.length} persona${fiado.length===1?"":"s"}` : "nadie les debe"]
  ].map(([v,t])=>`<div class="tile"><b>${v}</b><span>${t}</span></div>`).join("");
  // fiado
  $("#dFiadoTxt").textContent = `Próximo día de paga: ${fecha(proxPaga())}`;
  $("#dFiado").innerHTML = fiado.length? fiado.map(({v,saldo})=>{ const venc = v.cobrar && v.cobrar<=hoy;
    return `<div class="item ${venc?"due":"soon"}" style="display:grid;gap:6px"><div class="row between" style="flex-wrap:wrap;gap:6px"><strong>${esc(v.cliente||"Sin nombre")}</strong><span class="pill ${venc?"bad":"warn"}">Debe ${money(saldo)}</span></div>
      <div class="meta">${fecha(v.fecha)}${v.lugar?" · "+esc(v.lugar):""} · ${(v.items||[]).map(i=>`${i.q} × ${esc(i.n)} ${i.ml} ml`).join(", ")} · total ${money(v.total)}</div>
      <div class="meta">${v.cobrar? (venc? `Ya toca cobrar (desde el ${fecha(v.cobrar)})` : `Cobrar el ${fecha(v.cobrar)}`) : ""}${v.tel?" · Tel. "+esc(v.tel):""}</div>
      <div class="row" style="gap:6px;flex-wrap:wrap"><button class="small" data-abdec="${v.id}">Registrar abono</button><button class="small ghost" data-liqdec="${v.id}">Ya pagó todo</button></div></div>`; }).join("") : `<p class="empty">Nadie les debe decants. Cuando vendan fiado, aquí aparece a quién cobrarle y cuándo.</p>`;
  // abiertos
  const ab = F.abiertos.map(a=>{ const usado=usadoAbierto(a, vent), resta=Math.max(0,(+a.ml||0)-usado); return {a, usado, resta}; }).sort((x,y)=>(!!x.a.terminado)-(!!y.a.terminado) || (y.a.fecha||"").localeCompare(x.a.fecha||""));
  const activos = ab.filter(x=>!x.a.terminado);
  $("#dAbTxt").textContent = activos.length? `${activos.length} abierto${activos.length===1?"":"s"} · ${Math.round(activos.reduce((s,x)=>s+x.resta,0))} ml en total` : "";
  $("#dAbiertos").innerHTML = ab.length? ab.map(({a,usado,resta})=>{
    const pct = a.ml? Math.max(0,Math.min(100, Math.round(resta/a.ml*100))) : 0, m=(+c.merma||0);
    const n5=Math.floor(resta/(5+m)), n10=Math.floor(resta/(10+m)), bajo = !a.terminado && resta < 10+m;
    const g5=precioDec(a,5)-costoDec(a,5), g10=precioDec(a,10)-costoDec(a,10);
    return `<div class="item ${a.terminado?"okk": bajo?"due":""}" style="display:grid;gap:6px;${a.terminado?"opacity:.6":""}">
      <div class="row between" style="flex-wrap:wrap;gap:6px"><strong>${esc(a.n)} <span class="meta">${esc(a.m||"")}</span></strong><span class="pill ${a.terminado?"good": bajo?"bad":"plain"}">${a.terminado? "Terminado" : `Quedan ${Math.round(resta)} ml`}</span></div>
      <div class="prog"><i style="width:${pct}%"></i></div>
      <div class="meta">Frasco de ${a.ml} ml abierto el ${fecha(a.fecha)} · usados ${Math.round(usado)} ml${a.terminado?"":` · alcanza para ${n5} de 5 ml o ${n10} de 10 ml`}</div>
      <div class="num">5 ml a ${money(precioDec(a,5))} (ganas ${money(g5)}) · 10 ml a ${money(precioDec(a,10))} (ganas ${money(g10)})</div>
      <div class="row" style="gap:6px;flex-wrap:wrap">${a._mio? `${a.terminado? `<button class="small ghost" data-reabdec="${a.id}">Volver a abrir</button>` : `<button class="small ghost" data-editab="${a.id}">Corregir ml o precio</button><button class="small ghost" data-termdec="${a.id}">Ya se acabó</button>`}<button class="small quiet" data-deldec="abiertos|${a.id}">Borrar</button>` : `<span class="meta">Abierto por ${esc(a._quien)}</span>`}</div></div>`; }).join("")
    : `<p class="empty">Todavía no abren frascos. Usa "Abrir frasco para decants": se descuenta 1 pieza de tu stock y aquí ves cuántos ml quedan.</p>`;
  // ventas
  const meses=[...new Set([mes].concat(vent.map(v=>(v.fecha||"").slice(0,7)).filter(Boolean)))].sort().reverse();
  const nomMes=m=>new Date(m+"-15T12:00:00").toLocaleDateString("es-MX",{month:"long",year:"numeric"});
  $("#dMes").innerHTML = meses.map(m=>`<option value="${m}" ${m===dMesSel?"selected":""}>${nomMes(m)}</option>`).join("");
  const vSel = vent.filter(v=>(v.fecha||"").startsWith(dMesSel)).sort((a,b)=>(b.fecha||"").localeCompare(a.fecha||"") || (b.hora||"").localeCompare(a.hora||""));
  const porDia={}; vSel.forEach(v=>{ (porDia[v.fecha]=porDia[v.fecha]||[]).push(v); });
  $("#dVentas").innerHTML = vSel.length? Object.entries(porDia).map(([d,vs])=>{
    const tot=vs.reduce((s,v)=>s+(+v.total||0),0), pz=vs.reduce((s,v)=>s+piezas(v),0), lug=[...new Set(vs.map(v=>v.lugar).filter(Boolean))];
    return `<div style="display:grid;gap:6px"><div class="meta"><strong>${fecha(d)}</strong> · ${pz} decants · ${money(tot)} · ganancia ${money(vs.reduce((s,v)=>s+ganV(v),0))}${lug.length?" · "+esc(lug.join(", ")):""}</div>
      ${vs.map(v=>{ const sal=Math.max(0,(+v.total||0)-pagadoDec(v,abs)); return `<div class="item"><div class="row between" style="gap:6px;flex-wrap:wrap"><strong>${(v.items||[]).map(i=>`${i.q} × ${esc(i.n)} ${i.ml} ml`).join(", ")}</strong><span class="row" style="gap:6px">${pillCanal(canalDec(v))}${pillPago(v.pago)}<span class="num">${money(v.total)}</span></span></div>
        ${!canalDec(v) && v._mio? `<label class="meta row" style="gap:6px;align-items:center">Asignar canal<select data-canalq="d|${v.id}" style="width:auto">${opcionesCanal("", true)}</select></label>` : ""}
        <div class="meta">${v.cliente? esc(v.cliente)+" · ":""}${v.lugar? esc(v.lugar)+" · ":""}${v.corte? `corte del negocio · comisión ${money((v.items||[]).reduce((s,i)=>s+(+i.q||0)*(+i.comision||0),0))}` : sal>0.5? `debe ${money(sal)}` : "pagado"} · vendió ${esc(v.vend||v._quien)}</div>
        ${v.corte? "" : v._mio? `<div class="row"><button class="small quiet" data-deldec="ventasDec|${v.id}">Borrar</button></div>`:""}</div>`; }).join("")}</div>`; }).join("")
    : `<p class="empty">No hay ventas de decants en este mes.</p>`;
  // lista de precios
  const enStock = perfumes().filter(p=>p.stock!=null && p.stock>0 || F.abiertos.some(a=>!a.terminado&&a.perfume===p.id)).map(p=>{ const ab=F.abiertos.find(a=>!a.terminado&&a.perfume===p.id); const r=reglaDec(p.id, ab? ab.costo : costoDe(p,1), ab? ab.ml : mlDe(p)); return {p,r,ab}; }).sort((x,y)=>x.r.p5-y.r.p5 || x.p.n.localeCompare(y.p.n));
  $("#dLista").innerHTML = `<thead><tr><th>Perfume</th><th class="num">5 ml</th><th class="num">Ganas</th><th class="num">10 ml</th><th class="num">Ganas</th><th class="num">Goat</th></tr></thead><tbody>${enStock.map(({p,r,ab})=>{ const p5=ab? precioDec(ab,5) : r.p5, p10=ab? precioDec(ab,10) : r.p10; return `<tr><td><strong>${esc(p.n)}</strong> <span class="meta">${esc(p.m)}${ab?" · abierto":""}</span></td><td class="num"><strong>${money(p5)}</strong></td><td class="num">${money(p5-r.c5)}</td><td class="num"><strong>${money(p10)}</strong></td><td class="num">${money(p10-r.c10)}</td><td class="num meta">${r.goat? money(r.goat[0])+" / "+money(r.goat[1]) : "—"}</td></tr>`; }).join("")}</tbody>`;
  // historial
  const TIPO={abiertos:"Frasco abierto", ventasDec:"Venta de decants", abonosDec:"Abono de decants"};
  const bs = F.borrados.filter(x=>TIPO[x._tipo] && !x.borradoCon).sort((a,b)=>(b.borrado||"").localeCompare(a.borrado||""));
  $("#dBorrados").innerHTML = bs.length? `<details class="card" style="opacity:.85"><summary><strong>Borrados (${bs.length})</strong> <span class="meta">· siguen en el historial, ya no cuentan</span></summary><div class="list" style="margin-top:10px">${bs.map(x=>`<div class="item" style="background:transparent;border-style:dashed"><div class="row between" style="flex-wrap:wrap;gap:6px"><strong style="color:var(--muted)"><s>${TIPO[x._tipo]} · ${x._tipo==="abiertos"? esc(x.n) : money(x._tipo==="ventasDec"? x.total : x.monto)}</s></strong><span class="pill plain">Borrado el ${x.borrado?fecha(x.borrado):""}${x.borradoPor?" por "+esc(x.borradoPor):""}</span></div>
    <div class="meta">${x.fecha?fecha(x.fecha):""}${x._tipo==="ventasDec"? " · "+(x.items||[]).map(i=>`${i.q} × ${esc(i.n)} ${i.ml} ml`).join(", ") : x._tipo==="abiertos"? ` · frasco de ${x.ml} ml (regresó al stock)` : ""}</div>
    ${x._mio? `<div class="row"><button class="small quiet" data-restfin="${x._tipo}|${x.id}">Restaurar</button></div>`:""}</div>`).join("")}</div></details>` : "";
}
function formCfgDec(){
  const c=decCfg(), dias=["Domingo","Lunes","Martes","Miércoles","Jueves","Viernes","Sábado"];
  abrir(`<h3 id="ovTitle">Precios y costos de los decants</h3>
  <form id="fCfgDec" style="display:grid;gap:10px">
    <p class="meta"><strong>Tu regla (mercado +$10):</strong> el de 5 ml toma lo más alto entre el precio de Goat, tu costo × 2.2 y $69; el de 10 ml lo más alto entre Goat, tu costo × 1.8, el de 5 ml × 1.6 y $119. Se redondea a terminación en 9 y se le suma lo de abajo.</p>
    <div class="fields">
      <label for="dcX5">Subir sobre mercado, 5 ml ($)<input id="dcX5" type="number" inputmode="decimal" min="0" step="any" value="${c.extra5}"></label>
      <label for="dcX10">Subir sobre mercado, 10 ml ($)<input id="dcX10" type="number" inputmode="decimal" min="0" step="any" value="${c.extra10}"></label>
      <label for="dcBo">Costo bolsa ($)<input id="dcBo" type="number" inputmode="decimal" min="0" step="any" value="${c.bolsa}"></label>
      <label for="dcF5">Costo frasco 5 ml ($)<input id="dcF5" type="number" inputmode="decimal" min="0" step="any" value="${c.frasco5}"></label>
      <label for="dcF10">Costo frasco 10 ml ($)<input id="dcF10" type="number" inputmode="decimal" min="0" step="any" value="${c.frasco10}"></label>
      <label for="dcEt">Costo etiqueta ($)<input id="dcEt" type="number" inputmode="decimal" min="0" step="any" value="${c.etiqueta}"></label>
      <label for="dcMe">ml que se pierden por decant<input id="dcMe" type="number" inputmode="decimal" min="0" step="any" value="${c.merma}"></label>
      <label for="dcDia">Día de paga en las fábricas<select id="dcDia">${dias.map((d,i)=>`<option value="${i}" ${i==c.diaPaga?"selected":""}>${d}</option>`).join("")}</select></label>
    </div>
    <p class="meta">El costo de cada decant = lo que costó el perfume por ml × ml + frasco + etiqueta + bolsa. Si a un frasco abierto le pones su propio precio, se usa ese en lugar de la regla.</p>
    <div class="row" style="justify-content:flex-end"><button type="button" class="quiet" data-cerrar>Cancelar</button><button type="submit">Guardar</button></div>
  </form>`);
  $("#fCfgDec").addEventListener("submit", ev=>{ ev.preventDefault();
    finz().decCfg = Object.assign({}, decCfg(), {extra5:+$("#dcX5").value||0, extra10:+$("#dcX10").value||0, bolsa:+$("#dcBo").value||0, frasco5:+$("#dcF5").value||0, frasco10:+$("#dcF10").value||0, etiqueta:+$("#dcEt").value||0, merma:+$("#dcMe").value||0, diaPaga:+$("#dcDia").value});
    saveFinanzas(); cerrar(); renderAll(); toast("Precios de decants guardados"); });
}
function formAbrirDec(a){
  const edit=!!a, lista=perfumes().filter(p=>edit || p.stock==null || p.stock>0).slice().sort((x,y)=>(x.m+x.n).localeCompare(y.m+y.n)), c=decCfg();
  a = a || {fecha:hoyISO(), ml:100};
  abrir(`<h3 id="ovTitle">${edit? "Corregir frasco abierto" : "Abrir frasco para decants"}</h3>
  <form id="fAbDec" style="display:grid;gap:10px">
    ${edit? `<p class="meta"><strong>${esc(a.n)}</strong> · ${esc(a.m||"")}</p>` : `<p class="meta">Se descuenta 1 pieza de este perfume del stock de frascos completos.</p>
    <label for="adPerf">Perfume<select id="adPerf" required><option value="">Elige un perfume…</option>${lista.map(p=>`<option value="${p.id}">${esc(p.m+" · "+p.n)}${p.stock!=null? " ("+p.stock+" en stock)":""}</option>`).join("")}</select></label>`}
    <div class="fields">
      <label for="adMl">Tamaño del frasco (ml)<input id="adMl" type="number" inputmode="decimal" min="1" step="any" required value="${a.ml}"></label>
      <label for="adCosto">Lo que nos costó el frasco ($)<input id="adCosto" type="number" inputmode="decimal" min="0" step="any" value="${a.costo!=null? a.costo : ""}"></label>
      ${edit? `<label for="adResta">ml que le quedan de verdad<input id="adResta" type="number" inputmode="decimal" min="0" step="any" value="${Math.round(Math.max(0,a.ml-usadoAbierto(a, todasFin().ventasDec)))}"></label>` : `<label for="adFecha">Fecha<input id="adFecha" type="date" required value="${a.fecha}"></label>`}
      <label for="adP5">Precio 5 ml ($)<input id="adP5" type="number" inputmode="decimal" min="0" step="any" placeholder="Con tu regla" value="${a.precio5||""}"></label>
      <label for="adP10">Precio 10 ml ($)<input id="adP10" type="number" inputmode="decimal" min="0" step="any" placeholder="Con tu regla" value="${a.precio10||""}"></label>
    </div>
    <p class="meta" id="adRegla">Deja los precios vacíos para usar tu regla de mercado. Escribe uno solo si quieres cobrar distinto ese perfume.</p>
    <div class="row" style="justify-content:flex-end"><button type="button" class="quiet" data-cerrar>Cancelar</button><button type="submit">${edit?"Guardar":"Abrir frasco"}</button></div>
  </form>`);
  const verRegla=()=>{ const pid= edit? a.perfume : $("#adPerf").value; if(!pid) return; const r=reglaDec(pid, +$("#adCosto").value||0, +$("#adMl").value||100);
    $("#adP5").placeholder=`${money(r.p5)} con tu regla`; $("#adP10").placeholder=`${money(r.p10)} con tu regla`;
    $("#adRegla").innerHTML=`Con tu regla: <strong>5 ml ${money(r.p5)}</strong> (ganas ${money(r.p5-r.c5)}) · <strong>10 ml ${money(r.p10)}</strong> (ganas ${money(r.p10-r.c10)})${r.goat?` · Goat: ${money(r.goat[0])} / ${money(r.goat[1])}`:""}. Deja los precios vacíos para usarla.`; };
  if(!edit) $("#adPerf").addEventListener("change", ()=>{ const p=lista.find(x=>x.id===$("#adPerf").value); if(p){ $("#adCosto").value = Math.round(costoDe(p,1))||""; $("#adMl").value = mlDe(p); } verRegla(); });
  ["#adCosto","#adMl"].forEach(sel=>$(sel).addEventListener("input", verRegla)); verRegla();
  $("#fAbDec").addEventListener("submit", ev=>{ ev.preventDefault();
    const ml=+$("#adMl").value||100, costo=+$("#adCosto").value||0, p5=+$("#adP5").value||0, p10=+$("#adP10").value||0;
    if(edit){ const x=finz().abiertos.find(y=>y.id===a.id); if(!x) return; Object.assign(x,{ml,costo,precio5:p5||null,precio10:p10||null});
      const sinAjuste=usadoAbierto(Object.assign({},x,{ajuste:0}), todasFin().ventasDec); x.ajuste = Math.max(0, ml - (+$("#adResta").value||0) - sinAjuste);
      saveFinanzas(); cerrar(); renderAll(); toast("Frasco actualizado"); return; }
    const p=lista.find(x=>x.id===$("#adPerf").value); if(!p){ toast("Elige un perfume"); return; }
    finz().abiertos.push({id:uid(), perfume:p.id, n:p.n, m:p.m, ml, costo, precio5:p5||null, precio10:p10||null, fecha:$("#adFecha").value, ajuste:0, por:yo()});
    saveFinanzas(); cerrar(); renderAll(); toast(`${p.n} abierto para decants: 1 pieza menos en stock`); });
}
function formVentaDec(){
  const F=todasFin(), vent=F.ventasDec, c=decCfg();
  const act=F.abiertos.filter(a=>!a.terminado).map(a=>({a, resta:Math.max(0,a.ml-usadoAbierto(a,vent))})).filter(x=>x.resta>0).sort((x,y)=>(x.a.n).localeCompare(y.a.n));
  if(!act.length){ toast("Primero abre un frasco para decants"); formAbrirDec(); return; }
  const lugares=[...new Set(vent.map(v=>v.lugar).filter(Boolean))].slice(0,20), q={};
  abrir(`<h3 id="ovTitle">Vender decants</h3>
  <form id="fVDec" style="display:grid;gap:10px">
    <div class="list" id="vdLines">${act.map(({a,resta})=>`<div class="item" style="display:grid;gap:6px"><div class="row between" style="gap:6px;flex-wrap:wrap"><strong>${esc(a.n)}</strong><span class="meta">quedan ${Math.round(resta)} ml</span></div>
      <div class="row" style="gap:14px;flex-wrap:wrap">${[5,10].map(ml=>`<span class="row" style="gap:6px;align-items:center"><span class="meta">${ml} ml · ${money(precioDec(a,ml))}</span><span class="qty"><button type="button" class="small ghost" data-vdq="${a.id}|${ml}|-1" aria-label="Quitar ${ml} ml de ${esc(a.n)}">−</button><input readonly id="vd_${a.id}_${ml}" value="0" aria-label="${ml} ml de ${esc(a.n)}"><button type="button" class="small ghost" data-vdq="${a.id}|${ml}|1" aria-label="Agregar ${ml} ml de ${esc(a.n)}">+</button></span></span>`).join("")}</div></div>`).join("")}</div>
    <div class="fields">
      <label for="vdLugar">¿Dónde?<input id="vdLugar" list="vdLugares" placeholder="Ej. Fábrica de calzado, Instagram" value="${esc(lugares[0]||"")}"><datalist id="vdLugares">${lugares.concat(["Instagram","Facebook","TikTok","WhatsApp"]).map(l=>`<option value="${esc(l)}">`).join("")}</datalist></label>
      <label for="vdPago">¿Cómo pagó?<select id="vdPago"><option value="todo">Pagó todo</option><option value="fiado">Fiado / dejó una parte</option></select></label>
      <label for="vdCanal">Dónde se vendió<select id="vdCanal">${opcionesCanal(canalDefecto(yo()), true)}</select></label>
      <label for="vdForma">Forma de pago<select id="vdForma">${opcionesPago(pagoDefecto(yo()))}</select></label>
    </div>
    <div class="fields" id="vdFiado" style="display:none">
      <label for="vdCli">Nombre<input id="vdCli" placeholder="Ej. Juan, línea 3"></label>
      <label for="vdTel">Teléfono (opcional)<input id="vdTel" type="tel" inputmode="tel"></label>
      <label for="vdAnt">¿Cuánto dejó hoy? ($)<input id="vdAnt" type="number" inputmode="decimal" min="0" step="any" value="0"></label>
      <label for="vdCobrar">Cobrar el<input id="vdCobrar" type="date" value="${proxPaga()}"></label>
    </div>
    <div class="res" id="vdRes"></div>
    <div class="row" style="justify-content:flex-end"><button type="button" class="quiet" data-cerrar>Cancelar</button><button type="submit">Guardar venta</button></div>
  </form>`);
  const items=()=>{ const out=[]; act.forEach(({a})=>[5,10].forEach(ml=>{ const n=q[a.id+"|"+ml]||0; if(n>0) out.push({abierto:a.id, perfume:a.perfume, n:a.n, ml, q:n, precio:precioDec(a,ml), costo:Math.round(costoDec(a,ml)*100)/100}); })); return out; };
  const res=()=>{ const it=items(), t=it.reduce((s,i)=>s+i.q*i.precio,0), g=it.reduce((s,i)=>s+i.q*(i.precio-i.costo),0)-comTerminal(t, $("#vdForma").value); $("#vdRes").innerHTML=`<div><small>Decants</small><b>${it.reduce((s,i)=>s+i.q,0)}</b></div><div><small>Total a cobrar</small><b>${money(t)}</b></div><div><small>Ganancia</small><b>${money(g)}</b></div>`; };
  $("#fVDec").addEventListener("click", e=>{ const b=e.target.closest("[data-vdq]"); if(!b) return; const [id,ml,d]=b.dataset.vdq.split("|"), k=id+"|"+ml, x=act.find(y=>y.a.id===id), m=(+c.merma||0);
    const usadoForm=[5,10].reduce((s,mm)=>s+(q[id+"|"+mm]||0)*(mm+m),0), nuevo=Math.max(0,(q[k]||0)+(+d));
    if(+d>0 && usadoForm+(+ml)+m > x.resta+0.01){ toast(`Ya no alcanza el ${x.a.n}`); return; }
    q[k]=nuevo; $(`#vd_${id}_${ml}`).value=nuevo; res(); });
  $("#vdPago").addEventListener("change", ()=>{ $("#vdFiado").style.display = $("#vdPago").value==="fiado"? "" : "none"; });
  $("#vdForma").addEventListener("change", ()=>res());
  res();
  $("#fVDec").addEventListener("submit", ev=>{ ev.preventDefault();
    const it=items(); if(!it.length){ toast("Agrega al menos un decant"); return; }
    const total=it.reduce((s,i)=>s+i.q*i.precio,0), fiado=$("#vdPago").value==="fiado";
    if(fiado && !$("#vdCli").value.trim()){ toast("Escribe el nombre de quien te debe"); return; }
    const pag = fiado? Math.min(total, +$("#vdAnt").value||0) : total, d=new Date();
    finz().ventasDec.push({id:uid(), fecha:hoyISO(), hora:d.toTimeString().slice(0,5), items:it, total, pagado:pag, lugar:$("#vdLugar").value.trim(), cliente:fiado? $("#vdCli").value.trim() : "", tel:fiado? $("#vdTel").value.trim() : "", cobrar:fiado? $("#vdCobrar").value : null, vend:yo(), por:yo()});
    { const nv=finz().ventasDec[finz().ventasDec.length-1], cn=$("#vdCanal").value, fp=$("#vdForma").value, ct=comTerminal(total, fp); if(cn) nv.canal=cn; if(fp) nv.pago=fp; if(ct) nv.comTerminal=ct; recordarCanal(yo(), cn, fp); }
    saveFinanzas(); cerrar(); renderAll(); toast(fiado? `Venta guardada: te deben ${money(total-pag)}` : `Venta guardada: ${money(total)}`); });
}
function formAbonoDec(vid, todo){
  const F=todasFin(), v=F.ventasDec.find(x=>x.id===vid); if(!v) return; const sal=Math.max(0,(+v.total||0)-pagadoDec(v,F.abonosDec));
  if(todo){ finz().abonosDec.push({id:uid(), venta:vid, monto:sal, fecha:hoyISO(), por:yo()}); saveFinanzas(); renderAll(); toast(`${v.cliente||"Cliente"} ya pagó todo`); return; }
  abrir(`<h3 id="ovTitle">Abono de ${esc(v.cliente||"cliente")}</h3>
  <form id="fAbDecP" style="display:grid;gap:10px"><p class="meta">Debe <strong>${money(sal)}</strong> de ${money(v.total)}.</p>
    <div class="fields"><label for="adm">¿Cuánto pagó? ($)<input id="adm" type="number" inputmode="decimal" min="1" max="${sal}" step="any" required></label><label for="adf">Fecha<input id="adf" type="date" value="${hoyISO()}"></label></div>
    <div class="row" style="justify-content:flex-end"><button type="button" class="quiet" data-cerrar>Cancelar</button><button type="submit">Guardar abono</button></div></form>`);
  $("#fAbDecP").addEventListener("submit", ev=>{ ev.preventDefault(); const m=Math.min(sal,+$("#adm").value||0); if(m<=0) return;
    finz().abonosDec.push({id:uid(), venta:vid, monto:m, fecha:$("#adf").value, por:yo()}); saveFinanzas(); cerrar(); renderAll(); toast("Abono guardado"); });
}
document.addEventListener("click", e=>{
  let b;
  if(e.target.closest("#btnVenderDec")) formVentaDec();
  else if(e.target.closest("#btnAbrirDec")) formAbrirDec();
  else if(e.target.closest("#btnCfgDec")) formCfgDec();
  else if((b=e.target.closest("[data-abdec]"))) formAbonoDec(b.dataset.abdec);
  else if((b=e.target.closest("[data-liqdec]"))) formAbonoDec(b.dataset.liqdec, true);
  else if((b=e.target.closest("[data-editab]"))){ const a=finz().abiertos.find(x=>x.id===b.dataset.editab); if(a) formAbrirDec(a); }
  else if((b=e.target.closest("[data-termdec],[data-reabdec]"))){ const id=b.dataset.termdec||b.dataset.reabdec, a=finz().abiertos.find(x=>x.id===id); if(!a) return; if(b.dataset.termdec) a.terminado=hoyISO(); else delete a.terminado; saveFinanzas(); renderAll(); toast(b.dataset.termdec? "Frasco marcado como terminado" : "Frasco abierto otra vez"); }
  else if((b=e.target.closest("[data-deldec]"))){
    if(!b.dataset.ok){ b.dataset.ok="1"; b.textContent="¿Seguro? Toca otra vez"; return; }
    const [k,id]=b.dataset.deldec.split("|"), f=finz(), x=(f[k]||[]).find(y=>y.id===id); if(!x) return;
    x.borrado=hoyISO(); x.borradoPor=yo();
    if(k==="ventasDec") f.abonosDec.filter(y=>y.venta===id&&!y.borrado).forEach(y=>{ y.borrado=hoyISO(); y.borradoPor=yo(); y.borradoCon=id; });
    saveFinanzas(); renderAll(); toast("Borrado: queda en el historial");
  }
});
document.addEventListener("change", e=>{ if(e.target.id==="dMes"){ dMesSel=e.target.value; renderDecants(); } });
/* ===================== DECANTS EN NEGOCIOS (consignación) ===================== */
const TIPOS_NEG = ["Barbería","Estética","Boutique","Gimnasio","Otro"];
const CONSIG_GRUPOS = [
  {k:"g1", nombre:"Odyssey Mandarin Sky, Odyssey Mega, Jean Lowe Azure, Yara EDP", p5:99, c5:30, p10:169, c10:50},
  {k:"g2", nombre:"L.12.12 Blanc EDT", p5:119, c5:35, p10:199, c10:60},
  {k:"g3", nombre:"Toy 2 Pearl", p5:149, c5:45, p10:249, c10:75},
  {k:"g4", nombre:"Eros Flame EDP", p5:179, c5:55, p10:299, c10:90}];
// Aromas de la tabla y de las plantillas: palabras que debe tener el nombre (y las que no)
const AROMAS_CONSIG = {
  mandarin:{g:"g1", n:"Mandarin Sky", t:["mandarin","sky"], no:["elixir"]},
  mega:{g:"g1", n:"Odyssey Mega", t:["odyssey","mega"]},
  azure:{g:"g1", n:"Jean Lowe Azure", t:["jean","lowe","azure"]},
  yara:{g:"g1", n:"Yara", t:["yara"], no:["candy","moi","tous","elixir"]},
  l1212:{g:"g2", n:"L.12.12 Blanc", t:["12","blanc"]},
  toy2:{g:"g3", n:"Toy 2 Pearl", t:["toy","2","pearl"]},
  eros:{g:"g4", n:"Eros Flame", t:["eros","flame"]}};
const PLANTILLAS_NEG = {"Barbería":["mandarin","mega","eros","l1212"], "Estética":["yara","toy2","azure","mandarin"], "Boutique":["mandarin","yara","eros","toy2"]};
const BONO_FRASCO = 50;
const EST_CONSIG = {enNegocio:"Sigue ahí", vendido:"Vendido", perdido:"Perdido/roto", devuelto:"Me lo llevo"};
function palabras(m, n){ return String(`${m||""} ${n||""}`).normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().split(/[^a-z0-9]+/).filter(Boolean); }
function aromaConsig(a){ const w=palabras(a.m, a.n); return Object.keys(AROMAS_CONSIG).find(k=>{ const x=AROMAS_CONSIG[k]; return x.t.every(t=>w.includes(t)) && !(x.no||[]).some(t=>w.includes(t)); }) || null; }
function consigCfg(){ const f=finz(); const o=f.consigCfg || Object.values(OTROS).map(d=>d&&d.finanzas&&d.finanzas.consigCfg).find(Boolean) || {}; const out={}; CONSIG_GRUPOS.forEach(g=>{ out[g.k]=Object.assign({p5:g.p5,c5:g.c5,p10:g.p10,c10:g.c10}, o[g.k]||{}); }); return out; }
function r5(x){ return Math.round(x/5)*5; }
// Precio y comisión de consignación para un frasco abierto
function precioConsig(a, ml){
  const ar=aromaConsig(a), cfg=consigCfg();
  if(ar){ const g=cfg[AROMAS_CONSIG[ar].g]; return {precio:+(ml===5? g.p5 : g.p10)||0, comision:+(ml===5? g.c5 : g.c10)||0, sugerido:false}; }
  const precio=Math.max(ml===5? 99 : 169, r9(precioDec(a, ml)));
  return {precio, comision:r5(precio*.30), sugerido:true};
}
function consigEnNegocio(){ return todasFin().consignas.filter(x=>x.estado==="enNegocio"); }
function negocioPor(id){ return todasFin().negocios.find(n=>n.id===id); }
function consigDe(negId, F){ return (F||todasFin()).consignas.filter(x=>x.negocioId===negId); }
function cortesDe(negId, F){ return (F||todasFin()).cortes.filter(x=>x.negocioId===negId).sort((a,b)=>(a.fecha||"").localeCompare(b.fecha||"") || (a.hora||"").localeCompare(b.hora||"")); }
function pendienteNeg(negId, F){ const cs=cortesDe(negId, F); return cs.length? (+cs[cs.length-1].pendiente||0) : 0; }
function proxCorteNeg(n){ return n.proxCorte || null; }
const DIAS_CORTE = [[1,"Lunes"],[2,"Martes"],[3,"Miércoles"],[4,"Jueves"],[5,"Viernes"],[6,"Sábado"],[0,"Domingo"]]; // mismo número que getDay()
function diaSem(iso){ return new Date(iso+"T12:00:00").getDay(); }
function fechaDia(iso){ return new Date(iso+"T12:00:00").toLocaleDateString("es-MX",{weekday:"long"})+" "+fecha(iso); } // "lunes 22 dic"
// Mueve la fecha hacia adelante hasta el día de la semana que prefiere el negocio (null = cualquier día)
function ajustarDiaCorte(fechaISO, diaCorte){ return diaCorte==null? fechaISO : addDays(fechaISO, (+diaCorte-diaSem(fechaISO)+7)%7); }
function siguienteCorte(n, desde){ return ajustarDiaCorte(addDays(desde, +n.diasCorte||15), n.diaCorte); }
function restaAbierto(a, F){ return Math.max(0, (+a.ml||0) - usadoAbierto(a, (F||todasFin()).ventasDec)); }
function abiertosActivos(F){ F=F||todasFin(); return F.abiertos.filter(a=>!a.terminado).map(a=>({a, resta:restaAbierto(a,F)})).sort((x,y)=>(x.a.n||"").localeCompare(y.a.n||"")); }
function lineaDec(x){ return `${esc(x.n)} ${x.ml} ml`; }
function agrupar(lista){ const m={}; lista.forEach(x=>{ const k=x.n+"|"+x.ml; (m[k]=m[k]||{n:x.n, ml:x.ml, q:0, precio:0, comision:0}); m[k].q++; m[k].precio+=(+x.precio||0); m[k].comision+=(+x.comision||0); }); return Object.values(m); }
function txtGrupo(lista){ return agrupar(lista).map(g=>`${g.q} × ${g.n} ${g.ml} ml`).join(", "); }
/* ---- Comisión por frascos completos que vienen de un negocio (niveles del mes) ---- */
const FRASCOS_DEF = {niveles:[{desde:1,monto:50},{desde:3,monto:75},{desde:6,monto:100}], sobrePedido:50, tope:0.5};
const NOM_NIVEL = ["Bronce","Plata","Oro"];
function consigCfgRaw(){ return finz().consigCfg || Object.values(OTROS).map(d=>d&&d.finanzas&&d.finanzas.consigCfg).find(Boolean) || {}; }
function frascosCfg(){ const f=consigCfgRaw().frascos||{}; return {niveles:(Array.isArray(f.niveles)&&f.niveles.length? f.niveles : FRASCOS_DEF.niveles).map(x=>({desde:+x.desde||1, monto:+x.monto||0})).sort((a,b)=>a.desde-b.desde), sobrePedido: f.sobrePedido!=null? +f.sobrePedido : FRASCOS_DEF.sobrePedido, tope: f.tope!=null? +f.tope : FRASCOS_DEF.tope}; }
function nivelFrascos(n, cfg){ cfg=cfg||frascosCfg(); let ix=-1; cfg.niveles.forEach((x,i)=>{ if(n>=x.desde) ix=i; }); return ix<0? null : {ix, nombre:NOM_NIVEL[ix]||("Nivel "+(ix+1)), monto:cfg.niveles[ix].monto, sig:cfg.niveles[ix+1]||null, sigNombre:NOM_NIVEL[ix+1]||("Nivel "+(ix+2))}; }
function negociosActivos(){ return todasFin().negocios.filter(n=>n.activo!==false).sort((a,b)=>(a.nombre||"").localeCompare(b.nombre||"")); }
// Cada línea de frascos de un pedido que vino de un negocio y ya cuenta: stock pagado y entregado, o sobre pedido entregado
function eventosFrascos(){
  const out=[];
  todosPedidos().forEach(({c,p})=>{ if(!p || !p.negocioId) return;
    const fin=estadoPed(c,p).fin, fechas=[p.fechaEntrega, p.fechaEnvio, p.fecha].concat((p.abonos||[]).map(a=>a&&a.fecha)).filter(Boolean).sort();
    const fStock=fechas[fechas.length-1]||p.fecha||hoyISO();
    (p.items||[]).forEach((it,ix)=>{ if(!it || !(+it.q>0)) return;
      if(it.sp){ if(estadoSP(it)!=="entregado") return; const perf=perfById(it.id), c1=perf&&ianDe(perf)? costoIan(perf,1) : (+it.costo||0);
        out.push({key:p.id+"|"+ix, negocioId:p.negocioId, c, p, it, tipo:"sp", q:+it.q, fecha:(it.spF&&it.spF.entregado)||p.fecha||hoyISO(), gan1:(+it.precio||0)-c1}); }
      else if(fin) out.push({key:p.id+"|"+ix, negocioId:p.negocioId, c, p, it, tipo:"stock", q:+it.q, fecha:fStock, gan1:(+it.precio||0)-(+it.costo||0)});
    }); });
  return out;
}
let _cfCache = null; // se recalcula en cada renderAll
function comisionesFrascos(){
  if(_cfCache) return _cfCache;
  const cfg=frascosCfg(), ev=eventosFrascos(), cnt={}, pag={};
  ev.forEach(e=>{ const k=e.negocioId+"|"+e.fecha.slice(0,7); cnt[k]=(cnt[k]||0)+e.q; });
  todasFin().cortes.forEach(x=>(x.frascos||[]).forEach(f=>{ pag[f.key]=(pag[f.key]||0)+(+f.comision||0); }));
  ev.forEach(e=>{ e.mesPz=cnt[e.negocioId+"|"+e.fecha.slice(0,7)]; e.nivel=nivelFrascos(e.mesPz, cfg);
    const base = e.tipo==="sp"? cfg.sobrePedido : (e.nivel? e.nivel.monto : 0), tope=Math.max(0, Math.floor(e.gan1*cfg.tope));
    e.base=base; e.c1=Math.min(base, tope); e.limitada=e.c1<base; e.comision=e.c1*e.q; e.pagado=pag[e.key]||0; e.dif=e.comision-e.pagado; });
  return (_cfCache = ev);
}
function frascosNeg(negId, ev){ return (ev||comisionesFrascos()).filter(e=>e.negocioId===negId); }
function comisionPorPedido(ev){ const m={}; (ev||comisionesFrascos()).forEach(e=>{ const x=m[e.p.id]=m[e.p.id]||{stock:0, sp:0, tot:0}; x[e.tipo]+=e.comision; x.tot+=e.comision; }); return m; }

/* ---- QR (se genera aquí, sin servicios externos): modo byte, corrección M ---- */
const QR_ECC_M = [-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28];
const QR_BLK_M = [-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49];
function qrMatriz(texto){
  const bytes=[...new TextEncoder().encode(texto)];
  const raw=v=>{ let r=(16*v+128)*v+64; if(v>=2){ const na=Math.floor(v/7)+2; r-=(25*na-10)*na-55; if(v>=7) r-=36; } return r; };
  const dataCw=v=>Math.floor(raw(v)/8)-QR_ECC_M[v]*QR_BLK_M[v];
  let ver=1; for(; ver<=40; ver++){ const bits=4+(ver<10?8:16)+bytes.length*8; if(bits<=dataCw(ver)*8) break; }
  if(ver>40) throw new Error("Texto muy largo para el QR");
  const bb=[]; const put=(val,len)=>{ for(let i=len-1;i>=0;i--) bb.push((val>>>i)&1); };
  put(4,4); put(bytes.length, ver<10?8:16); bytes.forEach(b=>put(b,8));
  const cap=dataCw(ver)*8; put(0, Math.min(4, cap-bb.length)); put(0, (8-bb.length%8)%8);
  for(let p=0xEC; bb.length<cap; p^=0xEC^0x11) put(p,8);
  const data=[]; for(let i=0;i<bb.length;i+=8){ let b=0; for(let j=0;j<8;j++) b=(b<<1)|bb[i+j]; data.push(b); }
  // Reed-Solomon
  const mul=(x,y)=>{ let z=0; for(let i=7;i>=0;i--){ z=(z<<1)^((z>>>7)*0x11D); z^=((y>>>i)&1)*x; } return z&255; };
  const divisor=d=>{ const r=new Array(d).fill(0); r[d-1]=1; let root=1; for(let i=0;i<d;i++){ for(let j=0;j<d;j++){ r[j]=mul(r[j],root); if(j+1<d) r[j]^=r[j+1]; } root=mul(root,2); } return r; };
  const resto=(dat,div)=>{ const r=new Array(div.length).fill(0); dat.forEach(b=>{ const f=b^r.shift(); r.push(0); div.forEach((c,i)=>r[i]^=mul(c,f)); }); return r; };
  const nb=QR_BLK_M[ver], eccLen=QR_ECC_M[ver], rawCw=Math.floor(raw(ver)/8), nShort=nb-rawCw%nb, shortLen=Math.floor(rawCw/nb), div=divisor(eccLen), blocks=[];
  for(let i=0,k=0;i<nb;i++){ const dat=data.slice(k, k+shortLen-eccLen+(i<nShort?0:1)); k+=dat.length; const ecc=resto(dat,div); if(i<nShort) dat.push(0); blocks.push(dat.concat(ecc)); }
  const cw=[]; for(let i=0;i<blocks[0].length;i++) blocks.forEach((b,j)=>{ if(i!==shortLen-eccLen || j>=nShort) cw.push(b[i]); });
  // Matriz
  const size=ver*4+17, M=[...Array(size)].map(()=>new Array(size).fill(false)), F=[...Array(size)].map(()=>new Array(size).fill(false));
  const setF=(x,y,d)=>{ M[y][x]=d; F[y][x]=true; };
  for(let i=0;i<size;i++){ setF(6,i,i%2===0); setF(i,6,i%2===0); }
  [[3,3],[size-4,3],[3,size-4]].forEach(([x,y])=>{ for(let dy=-4;dy<=4;dy++) for(let dx=-4;dx<=4;dx++){ const d=Math.max(Math.abs(dx),Math.abs(dy)), xx=x+dx, yy=y+dy; if(xx>=0&&xx<size&&yy>=0&&yy<size) setF(xx,yy, d!==2&&d!==4); } });
  if(ver>1){ const na=Math.floor(ver/7)+2, step=ver===32? 26 : Math.ceil((ver*4+4)/(na*2-2))*2, pos=[6]; for(let p=size-7; pos.length<na; p-=step) pos.splice(1,0,p);
    pos.forEach((a,i)=>pos.forEach((b,j)=>{ if((i===0&&j===0)||(i===0&&j===na-1)||(i===na-1&&j===0)) return; for(let dy=-2;dy<=2;dy++) for(let dx=-2;dx<=2;dx++) setF(a+dx,b+dy, Math.max(Math.abs(dx),Math.abs(dy))!==1); })); }
  const formato=mask=>{ const d=(0<<3)|mask; let r=d; for(let i=0;i<10;i++) r=(r<<1)^((r>>>9)*0x537); const bits=((d<<10)|r)^0x5412, g=i=>((bits>>>i)&1)!==0;
    for(let i=0;i<=5;i++) setF(8,i,g(i)); setF(8,7,g(6)); setF(8,8,g(7)); setF(7,8,g(8)); for(let i=9;i<15;i++) setF(14-i,8,g(i));
    for(let i=0;i<8;i++) setF(size-1-i,8,g(i)); for(let i=8;i<15;i++) setF(8,size-15+i,g(i)); setF(8,size-8,true); };
  formato(0);
  if(ver>=7){ let r=ver; for(let i=0;i<12;i++) r=(r<<1)^((r>>>11)*0x1F25); const bits=(ver<<12)|r; for(let i=0;i<18;i++){ const bit=((bits>>>i)&1)!==0, a=size-11+i%3, b=Math.floor(i/3); setF(a,b,bit); setF(b,a,bit); } }
  let i=0; for(let right=size-1; right>=1; right-=2){ if(right===6) right=5; for(let v=0; v<size; v++) for(let j=0;j<2;j++){ const x=right-j, up=((right+1)&2)===0, y=up? size-1-v : v; if(!F[y][x] && i<cw.length*8){ M[y][x]=((cw[i>>>3]>>>(7-(i&7)))&1)!==0; i++; } } }
  const enmascarar=(mask)=>{ for(let y=0;y<size;y++) for(let x=0;x<size;x++){ if(F[y][x]) continue; let inv;
    switch(mask){ case 0: inv=(x+y)%2===0; break; case 1: inv=y%2===0; break; case 2: inv=x%3===0; break; case 3: inv=(x+y)%3===0; break; case 4: inv=(Math.floor(x/3)+Math.floor(y/2))%2===0; break; case 5: inv=x*y%2+x*y%3===0; break; case 6: inv=(x*y%2+x*y%3)%2===0; break; default: inv=((x+y)%2+x*y%3)%2===0; }
    if(inv) M[y][x]=!M[y][x]; } };
  const castigo=()=>{ let s=0; const linea=get=>{ let run=1; for(let k=1;k<size;k++){ if(get(k)===get(k-1)){ run++; if(run===5) s+=3; else if(run>5) s++; } else run=1; }
      for(let k=0;k+6<size;k++){ if(get(k)&&!get(k+1)&&get(k+2)&&get(k+3)&&get(k+4)&&!get(k+5)&&get(k+6)){ const antes=[1,2,3,4].every(t=>k-t<0||!get(k-t)), despues=[1,2,3,4].every(t=>k+6+t>=size||!get(k+6+t)); if(antes||despues) s+=40; } } };
    for(let y=0;y<size;y++) linea(k=>M[y][k]); for(let x=0;x<size;x++) linea(k=>M[k][x]);
    let osc=0; for(let y=0;y<size;y++) for(let x=0;x<size;x++){ if(M[y][x]) osc++; if(x<size-1&&y<size-1&&M[y][x]===M[y][x+1]&&M[y][x]===M[y+1][x]&&M[y][x]===M[y+1][x+1]) s+=3; }
    const tot=size*size; s+=(Math.ceil(Math.abs(osc*20-tot*10)/tot)-1)*10; return s; };
  let mejor=0, min=Infinity; for(let m=0;m<8;m++){ enmascarar(m); formato(m); const s=castigo(); if(s<min){ min=s; mejor=m; } enmascarar(m); }
  enmascarar(mejor); formato(mejor);
  return M;
}
const WA_ESSENCE = "524761102899";
function urlQRNegocio(n){ return `https://wa.me/${WA_ESSENCE}?text=` + encodeURIComponent(`Hola Essence & Co, probé un decant en ${n.nombre} y quiero el frasco completo`); }
// Tarjeta de 9 × 5 cm (900 × 500 px) con el QR del negocio
function tarjetaQR(n){
  const M=qrMatriz(urlQRNegocio(n)), cv=document.createElement("canvas"), W=1080, H=600; cv.width=W; cv.height=H;
  const g=cv.getContext("2d"), cs=getComputedStyle(document.documentElement), disp=(cs.getPropertyValue("--display")||"Georgia, serif").trim(), body=getComputedStyle(document.body).fontFamily;
  g.fillStyle="#F4ECE2"; g.fillRect(0,0,W,H);
  g.strokeStyle="#A88454"; g.lineWidth=4; g.strokeRect(22,22,W-44,H-44);
  const lado=420, x0=70, y0=(H-lado)/2, cel=lado/(M.length+8);
  g.fillStyle="#FFFFFF"; g.fillRect(x0,y0,lado,lado); g.fillStyle="#1E1A16";
  M.forEach((fila,y)=>fila.forEach((d,x)=>{ if(d) g.fillRect(x0+(x+4)*cel, y0+(y+4)*cel, Math.ceil(cel), Math.ceil(cel)); }));
  const tx=x0+lado+60, ancho=W-tx-60;
  g.fillStyle="#8C6A3F"; g.font=`600 26px ${body}`; g.fillText("ESSENCE & CO", tx, 150);
  g.fillStyle="#1E1A16"; g.font=`400 64px ${disp}`; g.fillText("¿Te encantó?", tx, 240);
  g.font=`400 40px ${disp}`; partirTexto(g, "Pide el frasco completo", ancho).forEach((l,i)=>g.fillText(l, tx, 305+i*48));
  g.fillStyle="#8C6A3F"; g.font=`600 28px ${body}`; g.fillText("ESCANEA AQUÍ", tx, 400);
  g.fillStyle="#6B5E52"; g.font=`400 22px ${body}`; partirTexto(g, n.nombre, ancho).slice(0,2).forEach((l,i)=>g.fillText(l, tx, 470+i*28));
  return cv;
}
function partirTexto(g, t, ancho){ const out=[]; let l=""; String(t||"").split(" ").forEach(w=>{ const p=l? l+" "+w : w; if(g.measureText(p).width>ancho && l){ out.push(l); l=w; } else l=p; }); if(l) out.push(l); return out; }
function verQRNegocio(negId){
  const n=negocioPor(negId); if(!n) return;
  let cv; try{ cv=tarjetaQR(n); }catch(e){ toast("No se pudo hacer el QR"); return; }
  const url=cv.toDataURL("image/png");
  abrir(`<h3 id="ovTitle">QR de ${esc(n.nombre)}</h3>
  <div style="display:grid;gap:10px">
    <p class="meta">Al escanearlo, el cliente te escribe por WhatsApp: "Hola Essence & Co, probé un decant en ${esc(n.nombre)} y quiero el frasco completo". Cuando te compre, en el pedido elige "Vino de: ${esc(n.nombre)}".</p>
    <img src="${url}" alt="Tarjeta con el QR de ${esc(n.nombre)}" style="width:100%;max-width:540px;border-radius:10px;justify-self:center">
    <div class="row" style="justify-content:flex-end;gap:8px;flex-wrap:wrap"><button type="button" class="ghost" id="qrPng">Descargar PNG</button><button type="button" class="ghost" id="qrPrint">Imprimir tarjeta</button><button type="button" class="quiet" data-cerrar>Cerrar</button></div></div>`);
  const nombreArch="qr-"+String(n.nombre).normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")+".png";
  $("#qrPng").addEventListener("click", ()=>cv.toBlob(b=>{ if(b) entregarArchivo(b, nombreArch); }, "image/png"));
  $("#qrPrint").addEventListener("click", ()=>{
    const w=window.open("", "_blank"); if(!w){ toast("Permite las ventanas emergentes para imprimir"); return; }
    w.document.write(`<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>QR ${esc(n.nombre)}</title><style>@page{size:auto;margin:12mm}body{margin:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}img{width:90mm;height:50mm;display:block}</style></head><body><img src="${url}" alt="Tarjeta con QR"><script>document.querySelector("img").addEventListener("load",()=>{ setTimeout(()=>print(),150); });<\/script></body></html>`);
    w.document.close(); });
}
let dTab = "mostrador";
function renderNegocios(){
  if(!$("#dNeg")) return;
  document.querySelectorAll("[data-dtab]").forEach(b=>b.setAttribute("aria-pressed", b.dataset.dtab===dTab?"true":"false"));
  $("#dTabMost").hidden = dTab!=="mostrador"; $("#dNeg").hidden = dTab!=="negocios";
  const F=todasFin(), hoy=hoyISO(), mes=hoy.slice(0,7), EV=comisionesFrascos(), negs=F.negocios.slice().sort((a,b)=>(b.activo!==false)-(a.activo!==false) || (a.nombre||"").localeCompare(b.nombre||""));
  const en=F.consignas.filter(x=>x.estado==="enNegocio");
  const porCobrar=negs.reduce((s,n)=>s+pendienteNeg(n.id,F),0);
  const cMes=F.cortes.filter(x=>(x.fecha||"").startsWith(mes));
  const vMes=F.ventasDec.filter(v=>v.corte && (v.fecha||"").startsWith(mes));
  const ganMes=vMes.reduce((s,v)=>s+(v.items||[]).reduce((t,i)=>t+(+i.q||0)*((+i.precio||0)-(+i.costo||0)-(+i.comision||0)),0),0) - cMes.reduce((s,x)=>s+(+x.bono||0),0);
  $("#nTiles").innerHTML = [
    [en.length, `decants en negocios · ${money(en.reduce((s,x)=>s+(+x.precio||0),0))} a precio de venta`],
    [money(porCobrar), "por cobrar en cortes pendientes"],
    [money(cMes.reduce((s,x)=>s+(+x.totalVendido||0),0)), "vendido en negocios este mes"],
    [ganMes<0? "−"+money(-ganMes) : money(ganMes), "ganancia de negocios este mes · ya sin comisiones"]
  ].map(([v,t])=>`<div class="tile"><b>${v}</b><span>${t}</span></div>`).join("");
  $("#nLista").innerHTML = negs.length? negs.map(n=>{
    const tiene=en.filter(x=>x.negocioId===n.id), pc=proxCorteNeg(n), dd=pc? diffDays(pc, hoy) : null, pend=pendienteNeg(n.id,F), inactivo=n.activo===false;
    const fe=frascosNeg(n.id, EV), feMes=fe.filter(e=>e.fecha.startsWith(mes)), pzMes=feMes.reduce((s,e)=>s+e.q,0), niv=nivelFrascos(pzMes), frPend=fe.reduce((s,e)=>s+e.dif,0);
    const nivTxt = `Frascos este mes: ${pzMes}${niv? ` · Nivel ${niv.nombre}` : ""}${(()=>{ const fal = niv? (niv.sig? niv.sig.desde-pzMes : 0) : frascosCfg().niveles[0].desde-pzMes, a = niv? niv.sigNombre : NOM_NIVEL[0]; return fal>0? ` · le falta${fal===1?"":"n"} ${fal} para ${a}` : ""; })()}`;
    const cls = inactivo? "" : dd==null? "" : dd<0? "due" : dd<=2? "soon" : "";
    const corteTxt = pc? (dd<0? `Corte atrasado: era el ${fechaDia(pc)}` : dd===0? `Corte hoy, ${fechaDia(pc)}` : `Próximo corte: ${fechaDia(pc)}${dd<=2? (dd===1?" (mañana)":" (en 2 días)") : ""}`) : "Sin corte programado";
    const txtWa = `¡Hola${n.contacto? " "+n.contacto : ""}! Paso el ${fechaDia(pc || siguienteCorte(n, hoy))} a hacer el corte de los decants. ¿Te queda bien?`;
    const wa = waLink(n.tel, txtWa);
    return `<div class="item ${cls}" style="display:grid;gap:6px;${inactivo?"opacity:.6":""}">
      <div class="row between" style="flex-wrap:wrap;gap:6px"><strong>${esc(n.nombre)} <span class="meta">${esc(n.tipo||"")}${inactivo?" · inactivo":""}</span></strong><span class="pill ${tiene.length?"plain":"warn"}">${tiene.length} decant${tiene.length===1?"":"s"} · ${money(tiene.reduce((s,x)=>s+(+x.precio||0),0))}</span></div>
      <div class="meta row" style="gap:8px;flex-wrap:wrap;align-items:center">${inactivo? "Ya no se le dejan decants" : `<span style="${dd!=null&&dd<0?"color:var(--bad);font-weight:600": dd!=null&&dd<=2?"color:var(--warn);font-weight:600":""}">${corteTxt}</span>${n._mio? ` <button class="small quiet" data-negfecha="${n.id}">${pc? "Cambiar fecha" : "Programar corte"}</button>` : ""}`}</div>
      <div class="meta">Corte cada ${+n.diasCorte||15} días${n.diaCorte!=null? ", en "+DIAS_CORTE.find(d=>d[0]===+n.diaCorte)[1].toLowerCase() : ""}${pend? ` · <strong style="color:var(--bad)">te debe ${money(pend)} del corte anterior</strong>`:""}${tiene.length? " · "+esc(txtGrupo(tiene)) : ""}</div>
      <div class="meta">${nivTxt}${Math.abs(frPend)>=1? ` · <strong>comisión de frascos por liquidar: ${money(frPend)}</strong>` : ""}</div>
      ${n.contacto||n.tel||n.direccion? `<div class="meta">${[n.contacto, n.tel, n.direccion].filter(Boolean).map(esc).join(" · ")}</div>`:""}
      <div class="row" style="gap:6px;flex-wrap:wrap">${n._mio? `${inactivo? "" : `<button class="small" data-negdejar="${n.id}">Dejar decants</button>`}<button class="small${inactivo?" ghost":""}" data-negcorte="${n.id}" ${tiene.length||pend||Math.abs(frPend)>=1? "" : "disabled"}>Hacer corte</button>` : `<span class="meta">Lo lleva ${esc(n._quien)}</span>`}
        ${wa? `<a class="btn small ghost" href="${wa}" target="_blank" rel="noopener">WhatsApp</a>` : ""}<button class="small ghost" data-neghist="${n.id}">Ver historial</button><button class="small ghost" data-negqr="${n.id}">QR del negocio</button>${n._mio? `<button class="small quiet" data-negedit="${n.id}">Editar</button>` : ""}</div></div>`; }).join("")
    : `<p class="empty">Todavía no tienes negocios. Usa "Agregar negocio" para registrar una barbería, estética o boutique donde dejes decants.</p>`;
  // Ranking
  const vendidas=F.consignas.filter(x=>x.estado==="vendido"||x.estado==="perdido"), hace30=addDays(hoy,-30);
  const filas=negs.map(n=>{ const vs=vendidas.filter(x=>x.negocioId===n.id), cs=cortesDe(n.id,F), csMes=cs.filter(x=>(x.fecha||"").startsWith(mes));
    const v30=vs.filter(x=>x.estado==="vendido" && (x.fechaEstado||"")>=hace30).length, desde=n.fecha||(cs[0]&&cs[0].fecha)||hoy;
    const fe=frascosNeg(n.id, EV);
    return {n, frMes:fe.filter(e=>e.fecha.startsWith(mes)).reduce((s,e)=>s+e.q,0), frTot:fe.reduce((s,e)=>s+e.q,0), mesPz:csMes.reduce((s,x)=>s+(x.vendidos||[]).length,0), mes$:csMes.reduce((s,x)=>s+(+x.totalVendido||0),0), totPz:vs.length, tot$:cs.reduce((s,x)=>s+(+x.totalVendido||0),0), v30, revisar: n.activo!==false && diffDays(hoy, desde)>=30 && v30<3}; }).sort((a,b)=>b.tot$-a.tot$);
  const porTipo={}; vendidas.filter(x=>x.estado==="vendido").forEach(x=>{ const n=negs.find(y=>y.id===x.negocioId); const t=(n&&n.tipo)||"Otro"; porTipo[t]=porTipo[t]||{}; porTipo[t][x.n]=(porTipo[t][x.n]||0)+1; });
  $("#nRanking").innerHTML = negs.length? `<div style="overflow:auto"><table class="t"><thead><tr><th>Negocio</th><th class="num">Este mes</th><th class="num">Desde que empezó</th><th class="num">Últimos 30 días</th><th class="num">Frascos (mes · total)</th><th></th></tr></thead><tbody>${filas.map(f=>`<tr><td><strong>${esc(f.n.nombre)}</strong> <span class="meta">${esc(f.n.tipo||"")}</span></td><td class="num">${f.mesPz} · ${money(f.mes$)}</td><td class="num">${f.totPz} · ${money(f.tot$)}</td><td class="num">${f.v30} vendido${f.v30===1?"":"s"}</td><td class="num">${f.frMes} · ${f.frTot}</td><td>${f.revisar? `<span class="pill bad">Revisar si conviene seguir</span>` : ""}</td></tr>`).join("")}</tbody></table></div>
    ${Object.keys(porTipo).length? `<div class="list" style="margin-top:10px">${Object.entries(porTipo).map(([t,m])=>`<div class="meta"><strong>${esc(t)}:</strong> ${Object.entries(m).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([n,q])=>`${esc(n)} (${q})`).join(", ")}</div>`).join("")}</div>` : `<p class="meta" style="margin-top:8px">Cuando hagas cortes, aquí ves qué aromas se venden más en cada tipo de negocio.</p>`}
    <p class="meta" style="margin-top:8px">"Revisar si conviene seguir" sale cuando un negocio lleva 30 días o más y vendió menos de 3 decants en los últimos 30 días.</p>` : "";
}
function formNegocio(n){
  const edit=!!n; n=n||{tipo:"Barbería", diasCorte:15, diaCorte:1, activo:true};
  const tiene=edit? consigDe(n.id).filter(x=>x.estado==="enNegocio").length : 0;
  abrir(`<h3 id="ovTitle">${edit? "Editar negocio" : "Agregar negocio"}</h3>
  <form id="fNeg" style="display:grid;gap:10px">
    <div class="fields">
      <label for="ngNom">Nombre del negocio<input id="ngNom" required value="${esc(n.nombre||"")}" placeholder="Ej. Barbería El Patrón"></label>
      <label for="ngTipo">Tipo<select id="ngTipo">${TIPOS_NEG.map(t=>`<option ${t===n.tipo?"selected":""}>${t}</option>`).join("")}</select></label>
      <label for="ngCon">Contacto<input id="ngCon" value="${esc(n.contacto||"")}" placeholder="Ej. Toño"></label>
      <label for="ngTel">WhatsApp<input id="ngTel" type="tel" inputmode="tel" value="${esc(n.tel||"")}"></label>
      <label for="ngDir">Dirección<input id="ngDir" value="${esc(n.direccion||"")}"></label>
      <label for="ngDias">Corte cada (días)<input id="ngDias" type="number" inputmode="numeric" min="1" step="1" value="${+n.diasCorte||15}"></label>
      <label for="ngDia">Día para ir al corte<select id="ngDia"><option value="">Cualquier día</option>${DIAS_CORTE.map(([k,t])=>`<option value="${k}" ${n.diaCorte!=null&&+n.diaCorte===k?"selected":""}>${t}</option>`).join("")}</select></label>
      ${edit? `<label for="ngProx">Próximo corte<input id="ngProx" type="date" value="${n.proxCorte||""}"></label>` : ""}
    </div>
    <label for="ngNota">Nota<textarea id="ngNota" rows="2">${esc(n.nota||"")}</textarea></label>
    ${edit? `<label class="row" style="gap:8px;align-items:center;text-transform:none;letter-spacing:0"><input id="ngAct" type="checkbox" style="width:auto" ${n.activo!==false?"checked":""}> Activo (le sigo dejando decants)</label>` : ""}
    <div class="row between" style="flex-wrap:wrap;gap:8px">${edit? `<button type="button" class="quiet" id="ngBorrar" ${tiene? "disabled title=\"Primero haz el corte y recoge sus decants\"" : ""}>Borrar negocio</button>` : "<span></span>"}
      <span class="row" style="gap:8px"><button type="button" class="quiet" data-cerrar>Cancelar</button><button type="submit">Guardar</button></span></div>
    ${edit&&tiene? `<p class="meta">Para borrarlo, primero haz el corte y marca sus ${tiene} decants como vendidos o "Me lo llevo".</p>` : ""}
  </form>`);
  if(edit) $("#ngBorrar").addEventListener("click", ev=>{ const b=ev.currentTarget; if(!b.dataset.ok){ b.dataset.ok="1"; b.textContent="¿Seguro? Toca otra vez"; return; }
    const x=finz().negocios.find(y=>y.id===n.id); if(!x) return; x.borrado=hoyISO(); x.borradoPor=yo(); saveFinanzas(); cerrar(); renderAll(); toast("Negocio borrado: queda en el historial"); });
  $("#fNeg").addEventListener("submit", ev=>{ ev.preventDefault();
    const d={nombre:$("#ngNom").value.trim(), tipo:$("#ngTipo").value, contacto:$("#ngCon").value.trim(), tel:$("#ngTel").value.trim(), direccion:$("#ngDir").value.trim(), nota:$("#ngNota").value.trim(), diasCorte:Math.max(1,+$("#ngDias").value||15), diaCorte:$("#ngDia").value===""? null : +$("#ngDia").value};
    if(!d.nombre){ toast("Escribe el nombre del negocio"); return; }
    if(edit){ const x=finz().negocios.find(y=>y.id===n.id); if(!x) return; Object.assign(x, d, {activo:$("#ngAct").checked, proxCorte:$("#ngProx").value||null}); }
    else finz().negocios.push(Object.assign({id:uid(), activo:true, proxCorte:null, fecha:hoyISO(), por:yo()}, d));
    saveFinanzas(); cerrar(); renderAll(); toast(edit? "Negocio guardado" : `${d.nombre} agregado`); });
}
function formFechaCorte(negId){
  const n=finz().negocios.find(x=>x.id===negId); if(!n) return;
  const hoy=hoyISO(), act=proxCorteNeg(n) || siguienteCorte(n, hoy), base=act<hoy? hoy : act;
  const rap={lunes:ajustarDiaCorte(addDays(hoy,1),1), s1:addDays(base,7), s2:addDays(base,14)};
  abrir(`<h3 id="ovTitle">${n.proxCorte? "Cambiar fecha de corte" : "Programar corte"}: ${esc(n.nombre)}</h3>
  <form id="fFCorte" style="display:grid;gap:10px">
    <label for="fcFecha">Próximo corte<input id="fcFecha" type="date" required value="${act}"></label>
    <div class="row" style="gap:6px;flex-wrap:wrap"><button type="button" class="small ghost" data-fcr="lunes">Próximo lunes</button><button type="button" class="small ghost" data-fcr="s1">+1 semana</button><button type="button" class="small ghost" data-fcr="s2">+2 semanas</button></div>
    <p class="meta" id="fcDia" aria-live="polite"></p>
    <div class="row" style="justify-content:flex-end"><button type="button" class="quiet" data-cerrar>Cancelar</button><button type="submit">Guardar</button></div>
  </form>`);
  const ver=()=>{ const v=$("#fcFecha").value; $("#fcDia").innerHTML = !v? "" : `Cae en <strong>${fechaDia(v)}</strong>.${[5,6,0].includes(diaSem(v))? `<br><strong style="color:var(--warn)">Ese día el negocio vende más; ¿seguro que quieres ir ese día?</strong>` : ""}`; };
  $("#fcFecha").addEventListener("input", ver); ver();
  $("#fFCorte").addEventListener("click", e=>{ const b=e.target.closest("[data-fcr]"); if(b){ $("#fcFecha").value=rap[b.dataset.fcr]; ver(); } });
  $("#fFCorte").addEventListener("submit", ev=>{ ev.preventDefault(); const v=$("#fcFecha").value, x=finz().negocios.find(y=>y.id===negId); if(!v || !x) return;
    x.proxCorte=v; saveFinanzas(); cerrar(); renderAll(); toast("Fecha de corte cambiada"); });
}
function formConsigCfg(){
  const cfg=consigCfg();
  abrir(`<h3 id="ovTitle">Precios de consignación</h3>
  <form id="fConsig" style="display:grid;gap:10px">
    <p class="meta">Lo que paga el cliente en el negocio y la comisión que se queda el negocio por cada decant.</p>
    ${CONSIG_GRUPOS.map(g=>`<fieldset class="card" style="display:grid;gap:8px;padding:12px"><legend class="meta"><strong>${esc(g.nombre)}</strong></legend><div class="fields">
      ${[["p5","5 ml precio"],["c5","5 ml comisión"],["p10","10 ml precio"],["c10","10 ml comisión"]].map(([k,t])=>`<label for="cc_${g.k}_${k}">${t} ($)<input id="cc_${g.k}_${k}" type="number" inputmode="decimal" min="0" step="any" value="${cfg[g.k][k]}"></label>`).join("")}</div></fieldset>`).join("")}
    <p class="meta">Para un perfume que no está en la tabla: su precio normal de decant redondeado a terminación 9 (mínimo $99 / $169) y comisión del 30% redondeada a $5. Sale como "Precio de consignación sugerido, revísalo".</p>
    <fieldset class="card" style="display:grid;gap:8px;padding:12px"><legend class="meta"><strong>Comisión por frascos completos</strong></legend>
      <p class="meta">Por cada frasco que compra un cliente que viene del negocio. El nivel se cuenta con los frascos entregados en el mes y aplica a todos los frascos de stock de ese mes.</p>
      <div class="fields">${frascosCfg().niveles.map((x,i)=>`<label for="cf_d${i}">${NOM_NIVEL[i]||"Nivel "+(i+1)}: desde (frascos)<input id="cf_d${i}" type="number" inputmode="numeric" min="1" step="1" value="${x.desde}"></label><label for="cf_m${i}">${NOM_NIVEL[i]||"Nivel "+(i+1)}: comisión por frasco ($)<input id="cf_m${i}" type="number" inputmode="decimal" min="0" step="any" value="${x.monto}"></label>`).join("")}
        <label for="cf_sp">Sobre pedido: comisión fija ($)<input id="cf_sp" type="number" inputmode="decimal" min="0" step="any" value="${frascosCfg().sobrePedido}"></label>
        <label for="cf_tope">Tope: % de lo que ganas en el frasco<input id="cf_tope" type="number" inputmode="decimal" min="0" max="100" step="any" value="${Math.round(frascosCfg().tope*100)}"></label></div></fieldset>
    <div class="row" style="justify-content:flex-end"><button type="button" class="quiet" data-cerrar>Cancelar</button><button type="submit">Guardar</button></div>
  </form>`);
  $("#fConsig").addEventListener("submit", ev=>{ ev.preventDefault(); const o={};
    CONSIG_GRUPOS.forEach(g=>{ o[g.k]={}; ["p5","c5","p10","c10"].forEach(k=>o[g.k][k]=+$(`#cc_${g.k}_${k}`).value||0); });
    o.frascos={niveles:frascosCfg().niveles.map((x,i)=>({desde:Math.max(1,+$(`#cf_d${i}`).value||x.desde), monto:+$(`#cf_m${i}`).value||0})).sort((a,b)=>a.desde-b.desde), sobrePedido:+$("#cf_sp").value||0, tope:Math.max(0,+$("#cf_tope").value||0)/100};
    finz().consigCfg=o; saveFinanzas(); cerrar(); renderAll(); toast("Precios de consignación guardados"); });
}
// Selector de decants (dejar o resurtir): cantidades por frasco abierto y tamaño
function selectorConsig(act, q, prefijo){
  return `<div class="list">${act.map(({a,resta})=>{ const s5=precioConsig(a,5), s10=precioConsig(a,10);
    return `<div class="item" style="display:grid;gap:6px"><div class="row between" style="gap:6px;flex-wrap:wrap"><strong>${esc(a.n)}</strong><span class="meta" id="${prefijo}r_${a.id}">quedan ${Math.round(resta)} ml</span></div>
    <div class="row" style="gap:14px;flex-wrap:wrap">${[[5,s5],[10,s10]].map(([ml,s])=>`<span class="row" style="gap:6px;align-items:center"><span class="meta">${ml} ml · ${money(s.precio)} <span title="Comisión del negocio">(comisión ${money(s.comision)})</span></span><span class="qty"><button type="button" class="small ghost" data-cq="${a.id}|${ml}|-1" aria-label="Quitar ${ml} ml de ${esc(a.n)}">−</button><input readonly id="${prefijo}${a.id}_${ml}" value="${q[a.id+"|"+ml]||0}" aria-label="${ml} ml de ${esc(a.n)}"><button type="button" class="small ghost" data-cq="${a.id}|${ml}|1" aria-label="Agregar ${ml} ml de ${esc(a.n)}">+</button></span></span>`).join("")}</div>
    ${s5.sugerido? `<div class="meta" style="color:var(--warn)">Precio de consignación sugerido, revísalo.</div>` : ""}</div>`; }).join("")}</div>`;
}
function cabeConsig(act, q, id, ml){ const x=act.find(y=>y.a.id===id); if(!x) return false; const m=(+decCfg().merma||0); const usado=[5,10].reduce((s,mm)=>s+(q[id+"|"+mm]||0)*(mm+m),0); return usado+(+ml)+m <= x.resta+0.01; }
function nuevasConsignas(act, q, negId){
  const out=[], c=decCfg();
  act.forEach(({a})=>[5,10].forEach(ml=>{ const n=q[a.id+"|"+ml]||0; const s=precioConsig(a,ml);
    for(let i=0;i<n;i++) out.push({id:uid(), negocioId:negId, abiertoId:a.id, perfume:a.perfume, n:a.n, m:a.m||"", ml, precio:s.precio, comision:s.comision, sugerido:s.sugerido||undefined, costo:Math.round(costoDec(a,ml)*100)/100, estado:"enNegocio", fecha:hoyISO(), por:yo()}); }));
  return out;
}
function formDejar(negId){
  const n=finz().negocios.find(x=>x.id===negId); if(!n) return;
  const act=abiertosActivos().filter(x=>x.resta>0); if(!act.length){ toast("Primero abre un frasco para decants"); return; }
  const q={};
  abrir(`<h3 id="ovTitle">Dejar decants en ${esc(n.nombre)}</h3>
  <form id="fDejar" style="display:grid;gap:10px">
    <div class="row" style="gap:6px;flex-wrap:wrap;align-items:center"><span class="meta">Plantilla rápida (1 de 5 ml y 1 de 10 ml de cada aroma):</span>${Object.keys(PLANTILLAS_NEG).map(t=>`<button type="button" class="small ${t===n.tipo?"":"ghost"}" data-plant="${t}">${t}</button>`).join("")}</div>
    <p class="meta" id="djAviso"></p>
    <div id="djSel">${selectorConsig(act, q, "dj_")}</div>
    <div class="res" id="djRes"></div>
    <p class="meta">Los ml salen del frasco abierto, pero no cuenta como venta hasta que en el corte lo marques vendido.</p>
    <div class="row" style="justify-content:flex-end"><button type="button" class="quiet" data-cerrar>Cancelar</button><button type="submit">Dejar decants</button></div>
  </form>`);
  const res=()=>{ const l=nuevasConsignas(act,q,negId); $("#djRes").innerHTML=`<div><small>Decants</small><b>${l.length}</b></div><div><small>Valor a precio de venta</small><b>${money(l.reduce((s,x)=>s+x.precio,0))}</b></div><div><small>Comisión si vende todo</small><b>${money(l.reduce((s,x)=>s+x.comision,0))}</b></div>`;
    act.forEach(({a,resta})=>{ const m=(+decCfg().merma||0), u=[5,10].reduce((s,mm)=>s+(q[a.id+"|"+mm]||0)*(mm+m),0), el=$(`#dj_r_${a.id}`); if(el) el.textContent=`quedan ${Math.round(resta)} ml${u? ` · después ${Math.round(resta-u)} ml`:""}`; [5,10].forEach(ml=>{ const i=$(`#dj_${a.id}_${ml}`); if(i) i.value=q[a.id+"|"+ml]||0; }); }); };
  $("#fDejar").addEventListener("click", e=>{ let b;
    if((b=e.target.closest("[data-cq]"))){ const [id,ml,d]=b.dataset.cq.split("|"), k=id+"|"+ml, x=act.find(y=>y.a.id===id);
      if(+d>0 && !cabeConsig(act,q,id,ml)){ toast(`Ya no alcanza el ${x.a.n}`); return; }
      q[k]=Math.max(0,(q[k]||0)+(+d)); res(); }
    else if((b=e.target.closest("[data-plant]"))){ Object.keys(q).forEach(k=>delete q[k]); const faltan=[];
      PLANTILLAS_NEG[b.dataset.plant].forEach(ar=>{ const x=act.find(y=>aromaConsig(y.a)===ar); if(!x){ faltan.push(AROMAS_CONSIG[ar].n); return; }
        [5,10].forEach(ml=>{ if(cabeConsig(act,q,x.a.id,ml)) q[x.a.id+"|"+ml]=1; else faltan.push(`${AROMAS_CONSIG[ar].n} ${ml} ml (no alcanza)`); }); });
      $("#djAviso").innerHTML = faltan.length? `<span style="color:var(--warn)">No se agregó: ${esc(faltan.join(", "))}. Solo se usan los frascos abiertos que tienes.</span>` : "";
      res(); }
  });
  res();
  $("#fDejar").addEventListener("submit", ev=>{ ev.preventDefault();
    const l=nuevasConsignas(act,q,negId); if(!l.length){ toast("Agrega al menos un decant"); return; }
    const f=finz(); l.forEach(x=>f.consignas.push(x));
    const x=f.negocios.find(y=>y.id===negId); if(x && !x.proxCorte) x.proxCorte=siguienteCorte(x, hoyISO());
    saveFinanzas(); cerrar(); renderAll(); toast(`${l.length} decant${l.length===1?"":"s"} en ${n.nombre}`); });
}
function formCorte(negId){
  const f=finz(), n=f.negocios.find(x=>x.id===negId); if(!n) return;
  const items=f.consignas.filter(x=>x.negocioId===negId && x.estado==="enNegocio").sort((a,b)=>(a.n+a.ml).localeCompare(b.n+b.ml));
  const pendAnt=pendienteNeg(negId), est={}, resurt={}; let faltanRes=[];
  const fr=frascosNeg(negId).filter(e=>Math.abs(e.dif)>=1).sort((a,b)=>a.fecha.localeCompare(b.fecha)), frTot=fr.reduce((s,e)=>s+e.dif,0); items.forEach(x=>est[x.id]="enNegocio");
  let entregoTocado=false;
  const ult=cortesDe(negId).pop()||null; // el pendiente sale del último corte, así que no se registra uno anterior a ese
  abrir(`<h3 id="ovTitle">Corte de ${esc(n.nombre)}</h3>
  <form id="fCorte" style="display:grid;gap:10px">
    ${fr.length? `<div class="card" style="display:grid;gap:8px;padding:12px"><div class="row between" style="flex-wrap:wrap;gap:6px"><strong>Frascos completos</strong><span class="meta">comisión ${money(frTot)}</span></div>
      ${fr.map(e=>`<div class="row between" style="gap:6px;flex-wrap:wrap;align-items:baseline"><span>${esc(e.c.nombre||"Cliente")} · ${e.q>1? e.q+" × ":""}${esc(e.it.n)} <span class="pill plain">${e.tipo==="sp"? "Sobre pedido" : "Stock"}</span></span><span class="meta">${fecha(e.fecha)} · ${e.tipo==="sp"? "fija" : e.nivel? "Nivel "+e.nivel.nombre : ""} · <strong>${money(e.dif)}</strong>${e.pagado? ` (diferencia: ya se liquidaron ${money(e.pagado)})` : ""}${e.limitada? ` · <span style="color:var(--warn)">Comisión limitada por margen</span>` : ""}</span></div>`).join("")}
      <p class="meta">Se resta de lo que el negocio te entrega por los decants.</p></div>` : ""}
    ${items.length? `<p class="meta">Marca qué pasó con cada decant.</p><div class="list">${items.map(x=>`<div class="item" style="display:grid;gap:6px"><div class="row between" style="gap:6px;flex-wrap:wrap"><strong>${lineaDec(x)}</strong><span class="meta">${money(x.precio)} · comisión ${money(x.comision)} · desde el ${fecha(x.fecha)}</span></div>
      <div class="seg" role="group" aria-label="Qué pasó con ${esc(x.n)} ${x.ml} ml" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(118px,1fr));border-radius:14px">${Object.entries({vendido:"Vendido", enNegocio:"Sigue ahí", perdido:"Perdido/roto", devuelto:"Me lo llevo"}).map(([k,t])=>`<button type="button" data-cest="${x.id}|${k}" aria-pressed="${k==="enNegocio"}">${t}</button>`).join("")}</div></div>`).join("")}</div>` : `<p class="meta">No tiene decants ahora; solo registra lo que te entregó del corte anterior.</p>`}
    <div class="fields">
      <label for="ctFecha">Fecha del corte<input id="ctFecha" type="date" required max="${hoyISO()}" ${ult&&ult.fecha? `min="${ult.fecha}"` : ""} value="${hoyISO()}"></label>
      <label for="ctEnt" id="ctEntL">Me entregó ($)<input id="ctEnt" type="number" inputmode="decimal" min="0" step="any" value="0"></label>
    </div>
    <div class="res" id="ctRes"></div>
    <div class="card" style="display:grid;gap:8px;padding:12px" id="ctResurtCard" hidden><div class="row between" style="flex-wrap:wrap;gap:6px"><strong>Resurtir</strong><span class="meta">se le deja al guardar</span></div><div id="ctResurt"></div></div>
    <div class="row" style="gap:8px;flex-wrap:wrap" ${items.length? "" : "hidden"}><button type="button" class="ghost" id="ctBtnResurt">Resurtir lo vendido</button></div>
    <label for="ctNota">Nota<textarea id="ctNota" rows="2"></textarea></label>
    <div class="row" style="justify-content:flex-end"><button type="button" class="quiet" data-cerrar>Cancelar</button><button type="submit">Guardar corte</button></div>
  </form>`);
  const cuentas=()=>{ const vend=items.filter(x=>est[x.id]==="vendido"||est[x.id]==="perdido");
    const tv=vend.reduce((s,x)=>s+(+x.precio||0),0), tc=vend.reduce((s,x)=>s+(+x.comision||0),0), neto=tv-tc-frTot+pendAnt;
    return {vend, tv, tc, bono:0, neto, debe:Math.max(0, neto), lePagas:Math.max(0, -neto)}; };
  const res=()=>{ const k=cuentas(); if(!entregoTocado || k.lePagas) $("#ctEnt").value=Math.round(k.debe);
    $("#ctEntL").hidden=k.lePagas>0;
    const ent=k.lePagas? 0 : (+$("#ctEnt").value||0);
    $("#ctRes").innerHTML=`<div><small>Total vendido</small><b>${money(k.tv)}</b></div><div><small>Comisión del negocio</small><b>−${money(k.tc)}</b></div>${frTot? `<div><small>Comisión por frascos</small><b>${frTot<0? "+"+money(-frTot) : "−"+money(frTot)}</b></div>`:""}${pendAnt? `<div><small>Pendiente del corte anterior</small><b>+${money(pendAnt)}</b></div>`:""}${k.lePagas? `<div style="border-color:var(--gold-2,#A88454)"><small>Le pagas</small><b>${money(k.lePagas)}</b></div>` : `<div style="border-color:var(--gold-2,#A88454)"><small>Te tiene que entregar</small><b>${money(k.debe)}</b></div>`}${!k.lePagas && ent<k.debe-0.5? `<div><small>Queda pendiente</small><b style="color:var(--bad)">${money(k.debe-ent)}</b></div>`:""}`; };
  const verResurt=()=>{ const l=Object.entries(resurt).filter(([,v])=>v.q>0); $("#ctResurtCard").hidden=!l.length && !faltanRes.length;
    $("#ctResurt").innerHTML=l.map(([k,v])=>`<div class="row between" style="gap:6px;flex-wrap:wrap"><span>${v.q} × ${esc(v.a.n)} ${v.ml} ml</span><button type="button" class="small quiet" data-ctquita="${k}">Quitar</button></div>`).join("")+(faltanRes.length? `<p class="meta" style="color:var(--warn)">No alcanza para: ${esc(faltanRes.join(", "))}</p>`:""); };
  $("#fCorte").addEventListener("click", e=>{ let b;
    if((b=e.target.closest("[data-cest]"))){ const [id,k]=b.dataset.cest.split("|"); est[id]=k; b.parentNode.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed", x===b?"true":"false")); res(); }
    else if(e.target.closest("#ctBtnResurt")){
      const vend=items.filter(x=>est[x.id]==="vendido"||est[x.id]==="perdido"); if(!vend.length){ toast("Primero marca lo que se vendió"); return; }
      Object.keys(resurt).forEach(k=>delete resurt[k]); const faltan=[], F=todasFin(), m=(+decCfg().merma||0);
      // ml libres por frasco: lo que queda + lo que regresa con "Me lo llevo" en este corte
      const libre={}; F.abiertos.filter(a=>!a.terminado).forEach(a=>libre[a.id]=restaAbierto(a,F)); items.filter(x=>est[x.id]==="devuelto").forEach(x=>{ if(libre[x.abiertoId]!=null) libre[x.abiertoId]+=(+x.ml||0)+m; });
      vend.forEach(x=>{ let a=F.abiertos.find(y=>y.id===x.abiertoId && !y.terminado); if(!a || libre[a.id] < x.ml+m) a=F.abiertos.find(y=>!y.terminado && y.perfume===x.perfume && libre[y.id]>=x.ml+m);
        if(!a){ faltan.push(`${x.n} ${x.ml} ml`); return; } libre[a.id]-=x.ml+m; const k=a.id+"|"+x.ml; resurt[k]=resurt[k]||{a, ml:x.ml, q:0}; resurt[k].q++; });
      faltanRes=faltan; verResurt(); }
    else if((b=e.target.closest("[data-ctquita]"))){ delete resurt[b.dataset.ctquita]; verResurt(); }
  });
  $("#ctEnt").addEventListener("input", ()=>{ entregoTocado=true; res(); });
  res();
  $("#fCorte").addEventListener("submit", ev=>{ ev.preventDefault();
    const k=cuentas(), ent=k.lePagas? 0 : Math.max(0,+$("#ctEnt").value||0), fCorte=$("#ctFecha").value, d=new Date(), corteId=uid();
    if(!fCorte || fCorte>hoyISO()){ toast("La fecha del corte no puede ser futura"); return; }
    if(ult && fCorte<ult.fecha){ toast(`Ya hay un corte del ${fecha(ult.fecha)}; elige esa fecha o una después`); return; }
    let hora=d.toTimeString().slice(0,5); if(ult && ult.fecha===fCorte && (ult.hora||"")>hora) hora=ult.hora;
    const cambia=items.filter(x=>est[x.id]!=="enNegocio");
    if(!cambia.length && !ent && !Object.keys(resurt).length && !pendAnt && !fr.length){ toast("Marca al menos un decant o lo que te entregó"); return; }
    cambia.forEach(x=>{ x.estado=est[x.id]; x.fechaEstado=fCorte; x.corte=corteId; });
    let ventaId=null;
    if(k.vend.length){ const vi=k.vend.map(x=>({abierto:x.abiertoId, perfume:x.perfume, n:x.n, ml:x.ml, q:1, precio:+x.precio||0, costo:+x.costo||0, comision:+x.comision||0, consigna:x.id, perdido:x.estado==="perdido"||undefined}));
      ventaId=uid(); f.ventasDec.push({id:ventaId, fecha:fCorte, hora, items:vi, total:k.tv, pagado:k.tv-k.tc, lugar:n.nombre, negocio:negId, corte:corteId, canal:"consig", vend:yo(), por:yo()}); }
    const act=abiertosActivos().map(x=>x), q={}; Object.values(resurt).forEach(v=>{ if(v.q>0) q[v.a.id+"|"+v.ml]=(q[v.a.id+"|"+v.ml]||0)+v.q; });
    const nuevas=nuevasConsignas(act.filter(x=>[5,10].some(ml=>q[x.a.id+"|"+ml])), q, negId); nuevas.forEach(x=>{ x.corteOrigen=corteId; x.fecha=fCorte; f.consignas.push(x); });
    const corte={id:corteId, negocioId:negId, fecha:fCorte, hora, vendidos:k.vend.filter(x=>x.estado==="vendido").map(x=>x.id), perdidos:k.vend.filter(x=>x.estado==="perdido").map(x=>x.id), devueltos:cambia.filter(x=>x.estado==="devuelto").map(x=>x.id),
      totalVendido:k.tv, totalComision:k.tc, frascos:fr.map(e=>({key:e.key, pedido:e.p.id, n:e.it.n, q:e.q, cliente:e.c.nombre||"", tipo:e.tipo, comision:e.dif})), frascosComision:frTot, lePagas:k.lePagas, pendienteAnterior:pendAnt, debe:k.debe, entregado:ent, pendiente:Math.max(0, Math.round((k.debe-ent)*100)/100), resurtidos:nuevas.map(x=>x.id), venta:ventaId, nota:$("#ctNota").value.trim(), por:yo()};
    f.cortes.push(corte); n.proxCorte=siguienteCorte(n, fCorte);
    saveFinanzas(); renderAll(); resumenCorte(corte); });
}
function textoCorte(c){
  const F=todasFin(), n=negocioPor(c.negocioId)||{}, cs=F.consignas, by=ids=>(ids||[]).map(id=>cs.find(x=>x.id===id)).filter(Boolean);
  const vend=by(c.vendidos), perd=by(c.perdidos), dev=by(c.devueltos), res=by(c.resurtidos), sigue=cs.filter(x=>x.negocioId===c.negocioId && x.estado==="enNegocio" && !(c.resurtidos||[]).includes(x.id));
  const L=[`*Corte de decants · ${n.nombre||""}*`, `Fecha: ${fechaDia(c.fecha)}`, ""];
  L.push(vend.length? `Vendidos: ${txtGrupo(vend)}` : "Vendidos: ninguno");
  if(perd.length) L.push(`Perdidos o rotos (se cobran como vendidos): ${txtGrupo(perd)}`);
  L.push(`Total vendido: ${money(c.totalVendido)}`, `Tu comisión: ${money(c.totalComision)}`);
  if((c.frascos||[]).length) L.push(`Comisión por frascos completos (${c.frascos.reduce((s,f)=>s+(+f.q||0),0)}): ${money(c.frascosComision)}`);
  if(c.bono) L.push(`Bono por ${c.frascosBono} frasco${c.frascosBono===1?"":"s"} completo${c.frascosBono===1?"":"s"}: ${money(c.bono)}`);
  if(c.pendienteAnterior) L.push(`Pendiente del corte anterior: ${money(c.pendienteAnterior)}`);
  if(c.lePagas) L.push(`Te pago: ${money(c.lePagas)}`); else L.push(`Me entregaste: ${money(c.entregado)}`);
  if(c.pendiente>0.5) L.push(`Queda pendiente para el siguiente corte: ${money(c.pendiente)}`);
  if(dev.length) L.push("", `Me llevé: ${txtGrupo(dev)}`);
  if(res.length) L.push("", `Te dejé: ${txtGrupo(res)}`);
  if(sigue.length) L.push(`Siguen contigo: ${txtGrupo(sigue)}`);
  if(n.proxCorte) L.push("", `Próximo corte: ${fechaDia(n.proxCorte)}`);
  L.push("", "¡Gracias! Essence & Co");
  return L.join("\n");
}
function resumenCorte(c){
  const n=negocioPor(c.negocioId)||{}, t=textoCorte(c), wa=waLink(n.tel, t);
  abrir(`<h3 id="ovTitle">Corte guardado</h3>
  <div style="display:grid;gap:10px"><p class="meta">Resumen para mandarle a ${esc(n.nombre||"el negocio")}:</p>
    <pre style="white-space:pre-wrap;font:inherit;margin:0" class="card">${esc(t)}</pre>
    <div class="row" style="justify-content:flex-end;gap:8px;flex-wrap:wrap"><button type="button" class="ghost" data-copiarcorte="${c.id}">Copiar</button>${wa? `<a class="btn" href="${wa}" target="_blank" rel="noopener">Mandar por WhatsApp</a>` : ""}<button type="button" class="quiet" data-cerrar>Cerrar</button></div></div>`);
}
function historialNeg(negId){
  const F=todasFin(), n=F.negocios.find(x=>x.id===negId); if(!n) return;
  const cs=cortesDe(negId,F).slice().reverse(), en=consigDe(negId,F).filter(x=>x.estado==="enNegocio");
  abrir(`<h3 id="ovTitle">Historial de ${esc(n.nombre)}</h3>
  <div style="display:grid;gap:10px">
    <p class="meta">Tiene ahora: ${en.length? esc(txtGrupo(en)) : "nada"}. Le llevas desde el ${fecha(n.fecha||hoyISO())}.</p>
    ${cs.length? `<div class="list">${cs.map((c,i)=>`<div class="item" style="display:grid;gap:6px"><div class="row between" style="flex-wrap:wrap;gap:6px"><strong>Corte del ${fecha(c.fecha)}</strong><span class="pill ${c.pendiente>0.5?"bad":"good"}">${c.pendiente>0.5? "Quedó debiendo "+money(c.pendiente) : "Entregó todo"}</span></div>
      <div class="meta">Vendido ${money(c.totalVendido)} · comisión ${money(c.totalComision)}${c.bono? " · bono "+money(c.bono):""}${c.frascosComision? " · frascos "+money(c.frascosComision):""} · ${c.lePagas? "le pagaste "+money(c.lePagas) : `tenía que entregar ${money(c.debe)} · entregó ${money(c.entregado)}`}</div>
      <div class="meta">${(c.vendidos||[]).length} vendidos${(c.perdidos||[]).length? ` · ${c.perdidos.length} perdidos`:""}${(c.devueltos||[]).length? ` · ${c.devueltos.length} recogidos`:""}${(c.resurtidos||[]).length? ` · ${c.resurtidos.length} resurtidos`:""}${c.nota? " · "+esc(c.nota):""}</div>
      <div class="row" style="gap:6px;flex-wrap:wrap"><button class="small ghost" data-vercorte="${c.id}">Ver resumen</button>${i===0 && c._mio? `<button class="small quiet" data-deshcorte="${c.id}">Deshacer corte</button>`:""}</div></div>`).join("")}</div>` : `<p class="empty">Todavía no hay cortes.</p>`}
    <div class="row" style="justify-content:flex-end"><button type="button" class="quiet" data-cerrar>Cerrar</button></div></div>`);
}
function deshacerCorte(id){
  const f=finz(), c=f.cortes.find(x=>x.id===id); if(!c) return;
  const resUsados=(c.resurtidos||[]).map(r=>f.consignas.find(x=>x.id===r)).filter(x=>x && x.estado!=="enNegocio");
  if(resUsados.length){ toast("No se puede: lo que resurtiste ya tiene otro corte"); return; }
  f.consignas.forEach(x=>{ if(x.corte===id){ x.estado="enNegocio"; delete x.corte; delete x.fechaEstado; } });
  f.consignas=f.consignas.filter(x=>!(c.resurtidos||[]).includes(x.id));
  const v=f.ventasDec.find(x=>x.id===c.venta); if(v){ v.borrado=hoyISO(); v.borradoPor=yo(); v.borradoCon=id; }
  c.borrado=hoyISO(); c.borradoPor=yo();
  const n=f.negocios.find(x=>x.id===c.negocioId); if(n) n.proxCorte=c.fecha;
  saveFinanzas(); cerrar(); renderAll(); toast("Corte deshecho: los decants vuelven a estar en el negocio");
}
document.addEventListener("click", e=>{
  let b;
  if((b=e.target.closest("[data-dtab]"))){ dTab=b.dataset.dtab; renderNegocios(); }
  else if(e.target.closest("#btnNegNuevo")) formNegocio();
  else if(e.target.closest("#btnConsigCfg")) formConsigCfg();
  else if((b=e.target.closest("[data-negedit]"))){ const n=finz().negocios.find(x=>x.id===b.dataset.negedit); if(n) formNegocio(n); }
  else if((b=e.target.closest("[data-negfecha]"))) formFechaCorte(b.dataset.negfecha);
  else if((b=e.target.closest("[data-negdejar]"))) formDejar(b.dataset.negdejar);
  else if((b=e.target.closest("[data-negcorte]"))) formCorte(b.dataset.negcorte);
  else if((b=e.target.closest("[data-neghist]"))) historialNeg(b.dataset.neghist);
  else if((b=e.target.closest("[data-negqr]"))) verQRNegocio(b.dataset.negqr);
  else if((b=e.target.closest("[data-vercorte]"))){ const c=todasFin().cortes.find(x=>x.id===b.dataset.vercorte); if(c) resumenCorte(c); }
  else if((b=e.target.closest("[data-copiarcorte]"))){ const c=todasFin().cortes.find(x=>x.id===b.dataset.copiarcorte); if(c) copiar(textoCorte(c)); }
  else if((b=e.target.closest("[data-deshcorte]"))){ if(!b.dataset.ok){ b.dataset.ok="1"; b.textContent="¿Seguro? Toca otra vez"; return; } deshacerCorte(b.dataset.deshcorte); }
});
/* ---- Fotos / archivos de la nota de Ian ---- */
function leerDataURL(file){ return new Promise((res,rej)=>{ const fr=new FileReader(); fr.onload=()=>res(fr.result); fr.onerror=rej; fr.readAsDataURL(file); }); }
async function comprimirImagen(file, maxLargo){
  const url = await leerDataURL(file);
  const img = await new Promise((res,rej)=>{ const i=new Image(); i.onload=()=>res(i); i.onerror=rej; i.src=url; });
  let lado = maxLargo, q = .72, out = url;
  for(let k=0;k<6;k++){
    const esc_ = Math.min(1, lado/Math.max(img.width, img.height));
    const cv=document.createElement("canvas"); cv.width=Math.round(img.width*esc_); cv.height=Math.round(img.height*esc_);
    const cx=cv.getContext("2d"); cx.fillStyle="#fff"; cx.fillRect(0,0,cv.width,cv.height); cx.drawImage(img,0,0,cv.width,cv.height);
    out = cv.toDataURL("image/jpeg", q);
    if(out.length < (window.__SB__? 900000 : 230000)) break;
    lado = Math.round(lado*.8); q = Math.max(.45, q-.08);
  }
  return out;
}
async function dataURLaBlob(d){ return await (await fetch(d)).blob(); }
async function guardarArchivo(file){
  const id = uid(), esImg = (file.type||"").startsWith("image/"), tipo = esImg? "image/jpeg" : (file.type||"application/pdf");
  if(window.__SB__){
    const sb = window.__SB__, path = `${window.__UID__}/${id}.${esImg? "jpg" : "pdf"}`;
    const body = esImg? await dataURLaBlob(await comprimirImagen(file, 1800)) : file;
    if(!esImg && file.size > 10*1024*1024) throw new Error("El PDF pesa más de 10 MB");
    const {error} = await sb.storage.from("notas").upload(path, body, {contentType:tipo, upsert:false});
    if(error) throw error;
    return {ref:"sb:"+path, nombre:file.name, tipo, fecha:hoyISO()};
  }
  const db = await claude.use("db"); if(!db) throw new Error("sin conexión");
  let data;
  if(esImg) data = await comprimirImagen(file, 1300);
  else { if(file.size > 170000) throw new Error("En esta versión de prueba el PDF debe pesar menos de 170 KB; mejor súbelo como foto"); data = await leerDataURL(file); }
  await db.doc("notas/"+id).set({data, nombre:file.name, tipo, fecha:hoyISO()});
  return {ref:"db:"+id, nombre:file.name, tipo, fecha:hoyISO()};
}
async function adjuntarNotas(r, archivos){
  toast(`Subiendo ${archivos.length===1? "la nota" : archivos.length+" archivos"}…`);
  const ok=[];
  for(const f of archivos){ try{ ok.push(await guardarArchivo(f)); }catch(e){ toast("No se pudo subir "+(f.name||"el archivo")+": "+(e.message||"error")); } }
  if(!ok.length) return;
  const rr = finz().restocks.find(x=>x.id===r.id) || r;
  rr.archivos = (rr.archivos||[]).concat(ok);
  await saveFinanzas(); renderAll(); toast(ok.length===1? "Nota guardada" : ok.length+" archivos guardados");
}
async function verNota(a){
  try{
    let src;
    if(a.ref.startsWith("sb:")){ const {data, error} = await window.__SB__.storage.from("notas").createSignedUrl(a.ref.slice(3), 3600); if(error) throw error; src = data.signedUrl; }
    else { const db = await claude.use("db"); const d = await db.doc("notas/"+a.ref.slice(3)).get(); if(!d.exists) throw new Error("no encontrada"); src = d.data().data; }
    if(a.tipo==="application/pdf"){
      const url = src.startsWith("data:")? URL.createObjectURL(await dataURLaBlob(src)) : src;
      abrir(`<h3 id="ovTitle">Nota de Ian (PDF)</h3><p class="meta">${esc(a.nombre||"")} · ${a.fecha? fecha(a.fecha):""}</p><iframe src="${url}" style="width:100%;height:70vh;border:1px solid var(--line);border-radius:12px;background:#fff" title="Nota en PDF"></iframe><div class="row" style="justify-content:flex-end"><a class="btn small ghost" href="${url}" target="_blank" rel="noopener">Abrir en otra pestaña</a><button type="button" class="quiet" data-cerrar>Cerrar</button></div>`);
    } else {
      abrir(`<h3 id="ovTitle">Nota de Ian</h3><p class="meta">${esc(a.nombre||"")} · ${a.fecha? fecha(a.fecha):""}</p><img src="${src}" alt="Foto de la nota de Ian" style="width:100%;border-radius:12px;background:#fff"><div class="row" style="justify-content:flex-end">${src.startsWith("http")? `<a class="btn small ghost" href="${src}" target="_blank" rel="noopener">Abrir en otra pestaña</a>`:""}<button type="button" class="quiet" data-cerrar>Cerrar</button></div>`);
    }
  }catch(e){ toast("No se pudo abrir la nota"); }
}
document.addEventListener("click", e=>{ const b=e.target.closest("[data-vernota]"); if(!b) return; const [rid,i]=b.dataset.vernota.split("|"); const r=todasFin().restocks.find(x=>x.id===rid); const a=r&&(r.archivos||[])[+i]; if(a) verNota(a); });
document.addEventListener("change", e=>{ const inp=e.target.closest("[data-subirnota]"); if(!inp) return; const r=finz().restocks.find(x=>x.id===inp.dataset.subirnota); const fs=[...(inp.files||[])]; if(r&&fs.length) adjuntarNotas(r, fs); inp.value=""; });


/* ===================== SOCIOS ===================== */
const NIVELES = [{t:"Socio",min:1,ben:"Kit de inicio, asesoría por WhatsApp y garantía de rotación si es local"},{t:"Socio Plata",min:30,ben:"2 decants extra de regalo en cada pedido y prioridad en novedades"},{t:"Socio Oro",min:75,ben:"Precio de 15–24 piezas desde 5 piezas en los perfumes seleccionados"}];
function renderSocios(){
  const hoy = hoyISO(), ej = !S.clientes.length;
  const revs = clientesVista().filter(c=>c.tipo==="rev").map(c=>{
    const pz = piezasTot(c), peds = (c.pedidos||[]).slice().sort((a,b)=>b.fecha.localeCompare(a.fecha));
    const ult = peds[0], dias = ult? diffDays(hoy, ult.fecha) : null;
    let i = NIVELES.length-1; while(i>=0 && pz<NIVELES[i].min) i--;
    const sig = NIVELES[i+1] || null, ant = i>=0? NIVELES[i].min : 0;
    const pct = sig? Math.min(100, Math.round((pz-ant)/(sig.min-ant)*100)) : 100;
    return {c, pz, ult, dias, nivel: i>=0? NIVELES[i] : null, sig, pct, total: peds.reduce((a,p)=>a+(+p.total||0),0)};
  }).sort((a,b)=>b.pz-a.pz);
  const cuenta = t=>revs.filter(r=>r.nivel&&r.nivel.t===t).length;
  $("#sTiles").innerHTML = [[cuenta("Socio"),"Socios"],[cuenta("Socio Plata"),"Socios Plata"],[cuenta("Socio Oro"),"Socios Oro"],[revs.filter(r=>r.dias!=null&&r.dias>30).length,"sin comprar en 30 días"]]
    .map(([n,t])=>`<div class="tile ${ej?"example":""}"><b>${n}</b><span>${t}</span></div>`).join("");
  $("#sLista").innerHTML = (ej? `<p class="pill amber" style="justify-self:start">Ejemplo: aquí aparecerán tus revendedores cuando los registres en Clientes</p>`:"") + (revs.length? revs.map((r,ix)=>{
    const nom = primerNombre(r.c), id = "sm"+ix;
    const msg = !r.nivel? `¡Hola ${nom}! Con tu primer pedido ya eres Socio de Essence & Co: te armo tu kit de inicio y te asesoro para elegir qué vender.` :
      `¡Hola ${nom}! Ya llevas ${r.pz} piezas con Essence & Co y eres ${r.nivel.t}.` + (r.sig? ` Te faltan ${r.sig.min-r.pz} piezas para ser ${r.sig.t}, donde tendrás: ${r.sig.ben.toLowerCase()}.` : ` Ya estás en el nivel más alto: ${r.nivel.ben.toLowerCase()}.`) + ` ¿Te armo tu resurtido?`;
    const alerta = r.dias!=null && r.dias>30;
    return `<div class="item ${alerta?"soon":""} ${r.c.ejemplo?"example":""}">
      <div class="row between"><strong style="font-size:1.05rem">${esc(r.c.nombre)}</strong><span class="pill ${r.nivel? (r.nivel.t==="Socio Oro"?"amber":r.nivel.t==="Socio Plata"?"":"good") : "plain"}">${r.nivel? r.nivel.t : "Prospecto"}</span></div>
      <div class="meta num">${r.pz} piezas acumuladas · ${money(r.total)} comprados · ${(r.c.pedidos||[]).length} pedido${(r.c.pedidos||[]).length===1?"":"s"}${r.ult? ` · último hace ${r.dias} día${r.dias===1?"":"s"}`:""}</div>
      <div class="prog" role="progressbar" aria-valuenow="${r.pct}" aria-valuemin="0" aria-valuemax="100" aria-label="Avance al siguiente nivel"><i style="width:${r.pct}%"></i></div>
      <div class="meta">${r.sig? `Le faltan <strong style="color:var(--ink)">${r.sig.min-r.pz} piezas</strong> para ${r.sig.t} (${r.pct}%)` : "Nivel máximo"}${r.nivel? ` · Hoy tiene: ${esc(r.nivel.ben)}` : ""}</div>
      ${alerta? `<div class="meta" style="color:var(--warn)"><strong>Lleva ${r.dias} días sin comprar: escríbele.</strong></div>` : ""}
      <div class="msg" id="${id}">${esc(msg)}</div>
      <div class="row"><button class="small" data-copy="${id}">Copiar mensaje</button>${r.c.tel? `<a class="btn small ghost" href="${waLink(r.c.tel,msg)}" target="_blank" rel="noopener">Abrir WhatsApp</a>`:""}${r.c.ejemplo?"":`<button class="small quiet" data-pedido="${r.c.id}">Registrar pedido</button>`}</div>
    </div>`; }).join("") : `<p class="empty">Todavía no tienes revendedores registrados. Agrégalos en Clientes con tipo "Revendedor".</p>`);
}

/* ===================== DÍA DE COMPRA ===================== */
const DIAS = ["domingo","lunes","martes","miércoles","jueves","viernes","sábado"];
const TIER_MIN = [1,5,15,25,50,100];
let dcSel = null;
function porComprar(){
  const out = [];
  clientesVista().forEach(c=>(c.pedidos||[]).forEach(p=>{ if(!p.comprado && (p.items||[]).some(it=>it.id) && !(entregaDe(c,p)==="local"? fueEntregado(p) : fueEnviado(p))) out.push({c,p,key:c.id+"|"+p.id}); }));
  return out.sort((a,b)=>a.p.fecha.localeCompare(b.p.fecha));
}
function proxDiaCompra(){ const d = +((S.cfg||{}).diaCompra ?? 4), hoy = new Date(); const diff = (d - hoy.getDay() + 7) % 7; return {diff, iso: addDays(hoyISO(), diff), nombre: DIAS[d]}; }
function renderCompras(){
  $("#dcDia").value = String((S.cfg||{}).diaCompra ?? 4);
  const pd = proxDiaCompra();
  $("#dcProx").textContent = pd.diff===0? `Hoy es tu día de compra (${pd.nombre}).` : `Tu próximo día de compra es el ${pd.nombre} ${fecha(pd.iso)}, en ${pd.diff} día${pd.diff===1?"":"s"}.`;
  const pend = porComprar();
  if(!dcSel) dcSel = new Set(pend.map(x=>x.key));
  pend.forEach(x=>{ if(!dcSel.has(x.key) && !dcSel.has("!"+x.key)) dcSel.add(x.key); });
  const sel = pend.filter(x=>dcSel.has(x.key));
  const ej = !S.clientes.length;
  if(!pend.length){ $("#dcOut").innerHTML = `<div class="card"><p class="empty">No tienes pedidos pendientes por comprarle a Ian. Cuando registres pedidos que todavía no le compras, aparecen aquí.</p></div>`; return; }
  const agg = {};
  sel.forEach(({p})=>(p.items||[]).forEach(it=>{ if(!it.id) return; agg[it.id] = (agg[it.id]||0) + (+it.q||0); }));
  const ids = Object.keys(agg), tot = ids.reduce((a,id)=>a+agg[id],0);
  const costoJunto = ids.reduce((a,id)=>{ const p=perfById(id); return a + (p? agg[id]*costoDe(p,tot) : 0); },0);
  const costoSep = sel.reduce((a,{p})=>{ const pz=(p.items||[]).reduce((x,it)=>x+(+it.q||0),0); return a + (p.items||[]).reduce((x,it)=>{ const pp=perfById(it.id); return x + (pp? it.q*costoDe(pp,pz) : 0); },0); },0);
  const ti = tierIdx(tot), sigMin = TIER_MIN[ti+1];
  let extra = "";
  if(sigMin && tot>0){
    const falta = sigMin - tot;
    const ahorroSig = ids.reduce((a,id)=>{ const p=perfById(id); return a + (p? agg[id]*(costoDe(p,tot)-costoDe(p,sigMin)) : 0); },0);
    const sug = perfumes().filter(p=>p.t==="A" && p.dem===3 && !agotado(p) && costoDe(p,1)).sort((a,b)=>(b.stock||0)-(a.stock||0)).slice(0,4);
    extra = `<div class="card"><h3>Te faltan ${falta} pieza${falta===1?"":"s"} para el precio de ${tierLabel(sigMin)}</h3>
      <p>Si llegas a ${sigMin} piezas, todo el pedido te sale ${money(ahorroSig)} más barato, además de que las piezas extra te cuestan menos.${falta<=10? " Puedes completarlas con perfumes para tener en stock, de los que más se venden:" : ""}</p>
      ${falta<=10? `<ul class="clean">${sug.map(p=>`<li>${esc(p.n)} <span class="meta">· ${esc(p.m)} · te costaría ${money(costoDe(p,sigMin))} c/u · tienes ${p.stock}</span></li>`).join("")}</ul>` : `<p class="meta">Con tan pocas piezas no conviene comprar stock solo para llegar; espera a juntar más pedidos.</p>`}
    </div>`;
  }
  const lista = ids.map(id=>{ const p=perfById(id); return {p, q:agg[id]}; }).sort((a,b)=>b.q-a.q);
  const msgIan = `¡Hola Ian! Te encargo este pedido:\n` + lista.map(x=>`• ${x.q} × ${x.p? x.p.n : "?"} (${x.p? x.p.m : ""})`).join("\n") + `\n\nTotal: ${tot} piezas. ¿Me confirmas existencia y total? ¡Gracias!`;
  $("#dcOut").innerHTML = `
  <div class="card hl">
    <div class="row between"><h3>Pedidos por comprarle a Ian</h3><span class="meta">Desmarca los que no quieras incluir</span></div>
    ${ej? `<p class="pill amber" style="justify-self:start">Ejemplo con pedidos de prueba</p>`:""}
    <div class="list">${pend.map(({c,p,key})=>`<label class="result" style="font-weight:500;color:var(--ink);justify-content:flex-start;gap:10px"><input type="checkbox" style="width:auto" data-dc="${key}" ${dcSel.has(key)?"checked":""}><span><strong>${esc(c.nombre)}</strong> <span class="meta">· pedido del ${fecha(p.fecha)} · ${p.piezas} pz · ${esc(p.perfumes||"")}</span></span></label>`).join("")}</div>
  </div>
  ${tot? `<div class="card">
    <h3>Lo que vas a comprar: ${tot} piezas</h3>
    <ul class="clean">${lista.map(x=>`<li><strong>${x.q} ×</strong> ${esc(x.p? x.p.n : "?")} <span class="meta">· ${esc(x.p? x.p.m : "")} · ${money(x.p? costoDe(x.p,tot) : 0)} c/u</span>${x.p && x.p.stock!=null && x.p.stock<x.q? ` <span class="pill bad">Ian tiene ${Math.max(0,x.p.stock)}</span>`:""}</li>`).join("")}</ul>
    <div class="res">
      <div><small>Comprando todo junto</small><b>${money(costoJunto)}</b></div>
      <div><small>Comprando cada pedido por separado</small><b>${money(costoSep)}</b></div>
      <div><small>Te ahorras</small><b style="color:var(--good)">${money(costoSep-costoJunto)}</b></div>
      <div><small>Escala con Ian</small><b style="font-size:1rem">${tierLabel(tot)}</b></div>
    </div>
    <div class="msg" id="dcMsg">${esc(msgIan)}</div>
    <div class="row"><button data-copy="dcMsg">Copiar pedido para Ian</button>${ej?"":`<button class="ghost" id="dcHecho">Ya los compré</button>`}</div>
    <p class="note">Los costos son los precios de Ian guardados en tu catálogo; confirma con él el total antes de pagar.</p>
  </div>${extra}` : ""}`;
  const h = $("#dcHecho");
  if(h) h.addEventListener("click", ()=>{
    if(!h.dataset.ok){ h.dataset.ok="1"; h.textContent=`Confirmar: marcar ${sel.length} pedido${sel.length===1?"":"s"} como comprados`; return; }
    sel.forEach(({p})=>{ p.comprado = hoyISO(); }); dcSel = null; save(); renderAll(); toast("Pedidos marcados como comprados");
  });
}
document.addEventListener("change", e=>{
  const el = e.target.closest("[data-dc]"); if(!el) return;
  const k = el.dataset.dc;
  if(el.checked){ dcSel.add(k); dcSel.delete("!"+k); } else { dcSel.delete(k); dcSel.add("!"+k); }
  renderCompras();
});
$("#dcDia").addEventListener("change", ()=>{ S.cfg = S.cfg||{}; S.cfg.diaCompra = +$("#dcDia").value; save(); renderCompras(); renderHoy(); });

/* ===================== MENSAJES ===================== */
const GUION_UNO = [
 ["Saludo","¡Hola{n}! Soy Braulio de Essence & Co. ¿Buscas un perfume para ti o para regalar?"],
 ["Preguntas para encontrar su aroma","¡Con gusto te ayudo a encontrar tu aroma{n}! Cuéntame:\n1. ¿Es para ti o para regalo?\n2. ¿Te gustan más dulces, frescos o amaderados?\n3. ¿Lo usarías de día o de noche?\n4. ¿Qué perfume has usado y te ha gustado?\n5. ¿Más o menos cuánto quieres gastar?"],
 ["Si no sabe cuál elegir","Te puedo mandar 3 decants para que los pruebes. Si después compras el frasco completo, te descuento lo que pagaste por los decants."],
 ["Precio","Este perfume está en $____. Es original, en su caja sellada. ¿Te lo aparto?"],
 ["Entrega y envío","Si estás en León, San Francisco del Rincón o alrededores, te lo entrego en persona. Si estás en otra ciudad, te lo mando por paquetería: el costo depende de tu código postal y te lo paso antes de que pagues."],
 ["Cierre","¿Cuál te late más? Te lo aparto y te paso los datos de pago."],
 ["Si no contesta (24 horas después)","¡Hola{n}! Te dejo apartado tu perfume hasta mañana. ¿Lo cerramos?"],
 ["Confianza","Antes de enviarlo te mando video del perfume real en mano, y tu guía de paquetería en cuanto sale. Aquí sabes exactamente lo que compras."],
 ["Pago a semanas (solo local)","Si quieres, te lo entrego ya con un anticipo y lo terminas de pagar en pagos semanales. Por ejemplo: anticipo de $____ y ____ semanas de $____."],
 ["Ya va en camino","¡Hola{n}! Tu perfume ya va en camino por ____. Tu número de guía es ____. Con él puedes rastrearlo en la página de la paquetería."],
 ["Pedir testimonio","¡Hola{n}! ¿Ya te llegó tu perfume? Si me mandas una foto o video recibiéndolo, me ayudas muchísimo y te regalo un decant en tu próxima compra."],
 ["Recordatorio a los 3 meses","¡Hola{n}! ¿Cómo te ha ido con tu perfume? Seguro ya se te está acabando. ¿Te aparto otro o te recomiendo algo nuevo para la temporada?"]
];
const GUION_MAY = [
 ["Saludo","¡Hola{n}! Soy Braulio de Essence & Co. ¿Te interesa revender perfumes o surtir tu tienda?"],
 ["Preguntas","¡Qué bien{n}! Para armarte algo que sí se venda, cuéntame:\n1. ¿Ya vendes perfumes o vas empezando?\n2. ¿De qué ciudad eres?\n3. ¿Más o menos cuánto quieres invertir?\n4. ¿Tus clientes son más hombres, mujeres o de todo?"],
 ["Precios por cantidad","Mis precios bajan según el total de piezas de tu pedido, y puedes combinar modelos:\n• 1 a 4 piezas: precio normal\n• 5 a 14 piezas: 10% menos\n• 15 a 24 piezas: 15% menos\n• 25 a 49 piezas: 18% menos\n• 50 a 99 piezas: 20% menos\n• 100 o más: 22% menos"],
 ["Propuesta","Con eso te armo varias opciones con lo que más se vende en tu zona, con tu precio de compra y cuánto ganarías al revender cada una."],
 ["Kit de inicio","Tu primer pedido de 5 piezas o más incluye:\n• Lista de precios sugeridos con tu ganancia por pieza\n• Decants para que tus clientes huelan antes de comprar\n• Fotos y textos listos para tus estados\n• Asesoría por WhatsApp para elegir qué vender"],
 ["Garantía (solo entrega en persona)","Como te lo entrego en persona, si en 30 días algún perfume sellado no se te vende, te lo cambio por otro del mismo precio."],
 ["Entrega y envío","Si estás en León, San Francisco del Rincón o alrededores, te lo entrego en persona. Para otras ciudades lo mando por paquetería: el costo depende de tu código postal y del tamaño del pedido, y te lo paso antes de que pagues."],
 ["Apartado y pago","Para apartarte el pedido necesito un anticipo de $____, y el resto antes de la entrega o del envío."],
 ["Si no contesta (24 horas después)","¡Hola{n}! Te dejo apartadas las piezas hasta mañana, porque algunas tienen poca existencia. ¿Lo cerramos?"],
 ["Pago a semanas (solo local)","Como te lo entrego en persona, puedes llevarte el pedido con un anticipo y pagar el resto en pagos semanales. Por ejemplo: anticipo de $____ y ____ semanas de $____."],
 ["Ya va en camino","¡Hola{n}! Tu pedido ya va en camino por ____. Tu número de guía es ____. Con él puedes rastrearlo en la página de la paquetería."],
 ["Seguimiento a los 7 días","¡Hola{n}! ¿Cómo vas con los perfumes? ¿Qué te han preguntado tus clientes? Si necesitas fotos, textos o ayuda para cerrar una venta, aquí estoy."],
 ["Resurtido a los 21 días","¡Hola{n}! ¿Qué se te vendió más de tu pedido? Te armo el resurtido con lo que más se mueve."],
 ["Pedir testimonio","¡Hola{n}! ¿Ya te llegó tu pedido? Si me mandas una foto o video recibiéndolo, me ayudas muchísimo y te regalo un decant en tu próxima compra."]
];
const GUION_SOCIOS = [
 ["Cómo funciona el programa (completo)","¡Hola{n}! Te cuento cómo funciona el Programa de Socios de Essence & Co.\n\nEntre más piezas me compras en total, más beneficios tienes. Las piezas se suman de todos tus pedidos, así que no tienes que comprar todo de golpe.\n\n*Socio* (desde tu primer pedido):\n• Kit de inicio: lista de precios sugeridos con tu ganancia, decants de prueba para tus clientes, y fotos y textos listos para publicar\n• Asesoría por WhatsApp para elegir qué vender\n• Si te entrego en persona: garantía de rotación. Si en 30 días un perfume sellado no se te vende, te lo cambio por otro del mismo precio (en pedidos de 5 piezas o más)\n\n*Socio Plata* (al llegar a 30 piezas en total):\n• 2 decants extra de regalo en cada pedido\n• Prioridad cuando llegan novedades o hay poca existencia\n\n*Socio Oro* (al llegar a 75 piezas en total):\n• Precio de 15 a 24 piezas desde que tu pedido es de 5 piezas, en perfumes seleccionados\n\nLos beneficios aplican desde el pedido siguiente a que subes de nivel, y tu nivel no se pierde.\n\nEjemplo: si me compras 10 piezas en noviembre, 12 en diciembre y 8 en enero, ya llevas 30 y eres Socio Plata.\n\nTe acompaño hasta que vendas. ¿Te armo tu primer pedido?"],
 ["Versión corta","¡Hola{n}! En Essence & Co tengo un programa para revendedores: entre más piezas me compras en total, más beneficios tienes.\n• Socio (primer pedido): kit de inicio y asesoría\n• Plata (30 piezas): 2 decants de regalo en cada pedido y prioridad en novedades\n• Oro (75 piezas): precio de 15 a 24 piezas desde 5 piezas en perfumes seleccionados\nLas piezas se suman de todos tus pedidos. ¿Te cuento más?"],
 ["Cuando sube a Socio Plata","¡Felicidades{n}! Con tu último pedido llegaste a 30 piezas y ya eres *Socio Plata* de Essence & Co. Desde tu próximo pedido te llevas 2 decants extra de regalo y eres de los primeros en saber cuando llegan novedades. ¡Gracias por tu confianza!"],
 ["Cuando sube a Socio Oro","¡Felicidades{n}! Ya llevas 75 piezas y eres *Socio Oro* de Essence & Co, el nivel más alto. Desde tu próximo pedido tienes precio de 15 a 24 piezas desde 5 piezas en los perfumes seleccionados, además de tus decants de regalo. ¡Gracias por crecer conmigo!"],
 ["Para avisarle su avance","¡Hola{n}! Ya llevas ____ piezas con Essence & Co y eres ____. Te faltan ____ piezas para ser ____, donde tendrás ____. ¿Te armo tu resurtido?"],
 ["Si lleva tiempo sin comprar","¡Hola{n}! ¿Cómo vas con tus ventas? Ya llevas ____ piezas como socio de Essence & Co y te faltan ____ para subir de nivel. Llegaron perfumes que se están vendiendo mucho; ¿te mando opciones para tu resurtido?"]
];
let msgModo = "uno";
document.querySelectorAll("[data-mm]").forEach(b=>b.addEventListener("click",()=>{
  msgModo = b.dataset.mm; document.querySelectorAll("[data-mm]").forEach(x=>x.setAttribute("aria-pressed", x===b?"true":"false")); renderMensajes();
}));
function renderMensajes(){
  const n = ($("#mNombre").value||"").trim(), G = msgModo==="may"? GUION_MAY : GUION_UNO;
  $("#mSocios").style.display = msgModo==="may"? "grid" : "none";
  $("#mSociosLista").innerHTML = GUION_SOCIOS.map(([t,x],i)=>`<div class="item"><div class="row between"><strong>${i+1}. ${t}</strong><button class="small" data-copy="gs${i}">Copiar</button></div><div class="msg" id="gs${i}">${esc(x.replace(/\{n\}/g, n? " "+n : ""))}</div></div>`).join("");
  $("#mLista").innerHTML = G.map(([t,x],i)=>`<div class="item"><div class="row between"><strong>${i+1}. ${t}</strong><button class="small" data-copy="gm${i}">Copiar</button></div><div class="msg" id="gm${i}">${esc(x.replace(/\{n\}/g, n? " "+n : ""))}</div></div>`).join("");
}

/* ===================== MAYOREO ===================== */
let aromaModo = "uno";
document.querySelectorAll("[data-am]").forEach(b=>b.addEventListener("click",()=>{
  aromaModo = b.dataset.am;
  document.querySelectorAll("[data-am]").forEach(x=>x.setAttribute("aria-pressed", x===b?"true":"false"));
  $("#aromaUno").style.display = aromaModo==="uno"? "grid" : "none";
  $("#aromaMay").style.display = aromaModo==="may"? "grid" : "none";
  if(aromaModo==="may") renderMayoreo();
}));
function capDe(p, max){ return (p.stock!=null && p.stock>0)? Math.min(max, p.stock) : (p.pv>0? Math.min(max,p.pv) : max); }
function totalDe(items){
  const pz = items.reduce((a,i)=>a+i.q,0);
  return {pz, total: items.reduce((a,i)=>a+i.q*precioDe(i.p,pz),0), costo: items.reduce((a,i)=>a+i.q*costoDe(i.p,pz),0)};
}
function armar(orden, modo, obj, max, estilo){
  const items = [];
  const cnt = p=>{ const it=items.find(i=>i.p===p); return it? it.q : 0; };
  const add = p=>{ const it=items.find(i=>i.p===p); if(it) it.q++; else items.push({p,q:1}); };
  const undo = p=>{ const it=items.find(i=>i.p===p); it.q--; if(!it.q) items.splice(items.indexOf(it),1); };
  const lim = modo==="pz"? (()=>totalDe(items).pz<=obj) : (()=>totalDe(items).total<=obj);
  const done = ()=> modo==="pz" && totalDe(items).pz>=obj;
  if(estilo==="variedad"){
    for(let r=1; r<=max && !done(); r++) for(const p of orden){ if(done()) break; if(cnt(p)<r && cnt(p)<capDe(p,max)){ add(p); if(!lim()) undo(p); } }
  } else {
    for(const p of orden){ if(done()) break; for(let k=0; k<capDe(p,max) && !done(); k++){ add(p); if(!lim()){ undo(p); break; } } }
  }
  if(modo!=="pz" && totalDe(items).total < obj){
    for(const p of orden){ if(cnt(p)>=capDe(p,max)) continue; add(p); if(totalDe(items).total<=obj+200) break; undo(p); }
  }
  return items.sort((a,b)=>b.q-a.q || precioDe(b.p,1)-precioDe(a.p,1));
}
function intercalar(a, b){ const out=[]; for(let i=0;i<Math.max(a.length,b.length);i++){ if(a[i]) out.push(a[i]); if(b[i]) out.push(b[i]); } return out; }
function renderMayoreo(){
  const e = estadoById($("#wEstado").value), cl = climaMes(e, new Date().getMonth()), ne = nivelEcon(e);
  const modo = $("#wModo").value, obj = modo==="pz"? +$("#wPiezas").value : (+$("#wMonto").value||0);
  $("#wMontoL").style.display = modo==="pz"? "none":""; $("#wPiezasL").style.display = modo==="pz"? "":"none";
  const g = $("#wPara").value, linea = $("#wLinea").value, max = +$("#wMax").value, nuevo = $("#wNivel").value==="nuevo";
  const m = (+$("#wMargen").value||0)/100, nom = ($("#wNombre").value||"").trim();
  const ctx = {t:cl.t, hum:e.hum, econ:ne.n, tipo:"rev", g, linea};
  let base = perfumes().filter(p=>generoOk(p,g) && !agotado(p) && p.t!=="C" && p.t!=="B" && (p.precios||[])[0]);
  if(linea==="A"||linea==="D") base = base.filter(p=>p.t===linea);
  base = base.map(p=>{ const r=puntaje(p,ctx); let s=r.s; if(nuevo){ if(p.dem===3) s+=1.5; if(p.pr===1) s+=1; } return {p, s}; }).sort((a,b)=>b.s-a.s).map(x=>x.p);
  if(!base.length || obj<=0){ $("#mayOut").innerHTML = `<div class="card"><p class="empty">No hay perfumes con esos filtros o falta el presupuesto.</p></div>`; return; }
  const top = base.slice(0,40);
  const fit = p=> (cl.t>=p.cmin && cl.t<=p.cmax)? 2 : -Math.min(Math.abs(cl.t-p.cmin),Math.abs(cl.t-p.cmax));
  const fresco = p=>p.fam.some(f=>["fresco","acuatico","citrico","aromatico"].includes(f));
  const tope = modo==="pz"? Infinity : obj/4; // en presupuesto, que alcance para al menos 4 piezas
  const caro = p=> precioDe(p,5) <= tope;
  const est = [
    ["Los más vendidos", [...top].sort((a,b)=>b.dem-a.dem), "llenar"],
    ["Más variedad de aromas", top, "variedad"],
    [`Hechos para el clima de ${e.n}`, [...top].sort((a,b)=>fit(b)-fit(a)), "llenar"],
    ["Más piezas por tu dinero", top.slice(0,25).sort((a,b)=>precioDe(a,1)-precioDe(b,1)), "llenar"],
    ["Premium", [...top.slice(0,25)].filter(caro).sort((a,b)=>precioDe(b,1)-precioDe(a,1)), "variedad"],
    g==="T"? ["Mitad hombre, mitad mujer", intercalar(top.filter(p=>p.g!=="M"), top.filter(p=>p.g==="M")), "variedad"]
           : ["Para el día y para la noche", intercalar(top.filter(fresco), top.filter(p=>!fresco(p))), "variedad"],
    ["La que más ganancia te deja a ti", [...top.slice(0,30)].filter(caro).sort((a,b)=>(precioDe(b,5)-costoDe(b,5))-(precioDe(a,5)-costoDe(a,5))), "llenar"]
  ];
  const vistos = new Set(), props = [];
  est.forEach(([t,orden,estilo])=>{
    let items, sig, k=0;
    do { const o = k? orden.slice(k).concat(orden.slice(0,k)) : orden; items = armar(o, modo, obj, max, estilo); sig = items.map(i=>i.p.id+":"+i.q).sort().join(","); k++; } while(vistos.has(sig) && k<6);
    vistos.add(sig);
    if(items.length) props.push({t, items, ...totalDe(items)});
  });
  const r10 = x=>Math.round(x/10)*10;
  const gar = e.id==="gto";
  const bloques = props.map((pp,i)=>{
    const ganRev = pp.items.reduce((a,it)=>a+it.q*(r10(precioDe(it.p,pp.pz)*(1+m))-precioDe(it.p,pp.pz)),0);
    const cliente = `Opción ${i+1}: ${pp.t}\n` + pp.items.map(it=>`• ${it.q} × ${it.p.n} (${it.p.m}) – ${money(precioDe(it.p,pp.pz))} c/u`).join("\n") +
      `\nTotal: ${pp.pz} piezas por ${money(pp.total)} (precio de ${tierLabel(pp.pz)})` + (m? `\nSi los revendes con ${Math.round(m*100)}% de ganancia, ganarías aprox. ${money(ganRev)}.` : "");
    const interno = `Opción ${i+1}: ${pp.t} – ${pp.pz} pz – cobras ${money(pp.total)} – costo Ian ${money(pp.costo)} – tu ganancia ${money(pp.total-pp.costo)}\n` +
      pp.items.map(it=>`  ${it.q} × ${it.p.n}: ${money(precioDe(it.p,pp.pz))} (Ian ${money(costoDe(it.p,pp.pz))})`).join("\n");
    return {pp, ganRev, cliente, interno};
  });
  const intro = `¡Hola${nom?" "+nom:""}! Te armé ${bloques.length} opciones con lo que más se vende en ${e.n}. Los precios por pieza bajan según el total de piezas del pedido:\n\n`;
  const cierre = `\n\n${gar? "Como te lo entrego en persona, si en 30 días algún perfume sellado no se te vende, te lo cambio por otro del mismo precio.\n\n" : "El envío por paquetería se cotiza según tu código postal y te lo paso antes de pagar.\n\n"}¿Cuál te late más? Te la aparto con un anticipo.`;
  const todo = intro + bloques.map(b=>b.cliente).join("\n\n") + cierre;
  const internoTodo = `Propuestas para ${nom||"cliente"} (${e.n}) – ${modo==="pz"? obj+" piezas" : "presupuesto "+money(obj)}\n\n` + bloques.map(b=>b.interno).join("\n\n");
  $("#mayOut").innerHTML = `
    <div class="card hl"><div class="row between"><h3>${bloques.length} propuestas para ${esc(e.n)}</h3><span class="meta">Clima ${TEMP[cl.t].toLowerCase()} · nivel económico ${ne.t.toLowerCase()}</span></div>
      <div class="row"><button data-copy="wTodo">Copiar las ${bloques.length} para el cliente</button><button class="ghost" data-copy="wInt">Copiar versión interna</button></div>
      <div class="msg" id="wTodo" style="display:none">${esc(todo)}</div><div class="msg" id="wInt" style="display:none">${esc(internoTodo)}</div>
    </div>` + bloques.map((b,i)=>{ const pp=b.pp, gan=pp.total-pp.costo; return `<div class="card prop">
      <div class="row between"><h3>Opción ${i+1}: ${esc(pp.t)}</h3><span class="pill">${pp.pz} piezas · ${money(pp.total)}</span></div>
      <ul>${pp.items.map(it=>`<li><strong>${it.q} ×</strong> ${esc(it.p.n)} <span class="meta">· ${esc(it.p.m)} · ${TIPO[it.p.t]}</span> — <span class="num">${money(precioDe(it.p,pp.pz))} c/u</span></li>`).join("")}</ul>
      <p class="meta">Precio de ${tierLabel(pp.pz)}${modo!=="pz"? (pp.total>obj? ` · se pasa ${money(pp.total-obj)} del presupuesto` : ` · le sobran ${money(obj-pp.total)}`) : ""}. Si revende con ${Math.round(m*100)}% de ganancia, gana aprox. <strong>${money(b.ganRev)}</strong>.</p>
      <div class="internal"><strong>Solo para ti</strong><span>Costo con Ian: ${money(pp.costo)} · Tu ganancia: ${money(gan)} (${pp.total? Math.round(gan/pp.total*100):0}% de lo que cobras)</span></div>
      <div class="msg" id="wm${i}">${esc(b.cliente)}</div>
      <div class="row"><button class="small" data-copy="wm${i}">Copiar esta opción</button></div>
    </div>`; }).join("");
}
["#wModo","#wMonto","#wPiezas","#wEstado","#wPara","#wLinea","#wMax","#wNivel","#wMargen","#wNombre"].forEach(s=>{ const el=$(s); el.addEventListener(el.tagName==="INPUT"?"input":"change", renderMayoreo); });


/* ===================== CALCULADORA ===================== */
function descuento(p){ return p>=100?22: p>=50?20: p>=25?18: p>=15?15: p>=5?10: 0; }
function calcPerfume(){
  const p = perfumes().find(x=>x.id===$("#kPerf").value); if(!p) return;
  const pz = Math.max(1,+$("#kPiezas").value||1);
  $("#kVenta").value = precioDe(p, pz);
  const c = costoDe(p,1); if(c) $("#kLista").value = Math.round(c);
}
function renderCalc(){
  const lista=+$("#kLista").value||0, pz=Math.max(1,+$("#kPiezas").value||1), venta=+$("#kVenta").value||0, envio=+$("#kEnvio").value||0;
  const dec=+$("#kDecants").value||0, decC=+$("#kDecCosto").value||0, rev=+$("#kRev").value||0;
  const d = descuento(pz), costo = lista*(1-d/100);
  const ingreso = venta*pz, gasto = costo*pz + envio + dec*decC, gan = ingreso-gasto;
  const margen = ingreso? gan/ingreso*100 : 0;
  const ganRev = (rev-venta)*pz;
  $("#kOut").innerHTML = `
    <div><small>Descuento del proveedor</small><b>${d}%</b></div>
    <div><small>Te cuesta cada pieza</small><b>${money(costo)}</b></div>
    <div><small>Cobras en total</small><b>${money(ingreso)}</b></div>
    <div><small>Tu ganancia del pedido</small><b style="color:${gan>=0?"var(--good)":"var(--bad)"}">${money(gan)}</b></div>
    <div><small>Tu margen</small><b>${margen.toFixed(0)}%</b></div>
    <div><small>Ganancia de tu revendedor</small><b>${money(ganRev)}</b></div>`;
}

/* ===================== CATALOGO ===================== */
let filtroDisp = "todos";
function renderCatalogo(){
  const q = ($("#pBuscar").value||"").toLowerCase(), g = $("#pGenero").value, t = $("#pTipo").value;
  const soloOro = $("#pOro").checked;
  const enDisp = p=>{ if(filtroDisp==="todos") return true; const sp=esSobrePedido(p); return filtroDisp==="pedido"? sp : !sp; };
  const ps = catalogoCompleto().filter(p=>(p.n+" "+p.m).toLowerCase().includes(q) && (!g || p.g===g) && (!t || p.t===t) && (!soloOro || (!p.ian && oroElegible(p))) && enDisp(p))
    .sort((a,b)=>(esSobrePedido(a)-esSobrePedido(b)) || (!!a.ian - !!b.ian) || (a.m+" "+a.n).localeCompare(b.m+" "+b.n,"es"));
  const tuyos = perfumes(), todos = catalogoCompleto();
  const sinCosto = tuyos.filter(p=>!costoDe(p,1)).length, enStock = todos.filter(p=>!esSobrePedido(p)).length, sobrePed = todos.length - enStock;
  const conMk = tuyos.filter(p=>(info(p).mercado||p.fra)), arriba = conMk.filter(p=>precioDe(p,1)>(info(p).mercado||p.fra)).length;
  $("#pIan").textContent = IAN.fecha? `Precios de Ian al ${fecha(IAN.fecha)} · ${IAN.items.length} perfumes en su catálogo` : (navigator.onLine? "Cargando el catálogo de Ian…" : "Sin internet: el catálogo de Ian se carga cuando haya señal");
  $("#pResumen").textContent = `${ps.length} de ${todos.length} perfumes · ${enStock} en stock · ${sobrePed} sobre pedido · ${sinCosto} de tu stock sin costo del proveedor · ${conMk.length} con precio de mercado, ${arriba} arriba del mercado`;
  const ei = +$("#pEscala").value, EL = ["1–4","5–14","15–24","25–49","50–99","100+"][ei] + " pz", pzE = TIER_MIN[ei];
  const G = {H:"Hombre",M:"Mujer",U:"Unisex"};
  // Fila de un perfume que solo está en Ian: precio de sobre pedido y costo de Ian, sin campos para editar
  const filaIan = p=>{ const mv=modoVenta(p), it=p.ianItem, pE=precioPedido(p,pzE), cE=it.p1*(1-IAN_DESC[ei]), gE=pE-cE, mb=margenBajo(p);
    return `<tr><td><div class="row" style="flex-wrap:nowrap;align-items:flex-start;min-width:220px">${fotoHTML(p)}<div><strong>${esc(p.n)}</strong><br><span class="meta">${esc(p.m)}${p.ml?" · "+esc(p.ml):""} · ${G[p.g]||""}</span><br><span class="pill ${mv.cls}">${esc(mv.txt)}</span>${mb?`<br><span class="pill warn">${esc(mb)}</span>`:""}</div></div></td>
      <td class="meta">De Ian</td><td class="meta">—</td><td class="num"><strong>${pE?money(pE):"—"}</strong></td><td class="num">${money(cE)} <span class="meta">con Ian</span></td>
      <td class="num"><span style="color:${gE>=0?"var(--good)":"var(--bad)"}">${money(gE)}</span></td><td class="num"><span class="pill plain">${Math.round(gE/cE*100)}%</span></td>
      ${ei===0? `<td class="num">${money(precioRegla5(it.p1))}</td><td class="meta">—</td>` : ""}<td class="meta">0</td><td class="meta">—</td><td class="meta">—</td></tr>`; };
  $("#pTabla").innerHTML = `<thead><tr><th>Perfume</th><th>Tipo</th><th>Estilo</th><th>Tu precio ${esc(EL)}</th><th>Lo que pagaste</th><th>Ganancia ${esc(EL)}</th><th>% sobre costo</th>${ei===0?"<th>Precio con tu regla</th><th>Precio de mercado</th>":""}<th>Tienes</th><th>Agotado</th><th>Precio Oro</th></tr></thead><tbody>` +
    ps.map(p=>{ if(p.ian) return filaIan(p);
      const mv=modoVenta(p), spP=mv.tipo==="pedido"||mv.tipo==="sinprov", mb=margenBajo(p);
      const i=info(p), pr=p.precios||[], c1=costoDe(p,1), cE=spP? costoIan(p,pzE) : costoDe(p,pzE), pE=spP? precioPedido(p,pzE) : precioDe(p,pzE);
      const mk = i.mercado || p.fra || 0, gE = (cE&&pE)? pE-cE : null, mg = gE!=null? Math.round(gE/cE*100) : null, pR = c1? precioRegla(c1) : null, dif = (pR&&pr[0])? pr[0]-pR : 0;
      const st = p.stock==null? `<span class="meta">0</span>` : p.stock<=0? (p.pv>0? `` : `<span class="pill bad">Se acabó</span>`) : `<span class="pill good">${p.stock}</span>`;
      return `<tr><td><div class="row" style="flex-wrap:nowrap;align-items:flex-start;min-width:220px">${fotoHTML(p)}<div><strong>${esc(p.n)}</strong>${p.nuevo?` <span class="pill good">Nuevo</span>`:""}<br><span class="meta">${esc(p.m)}${p.ml?" · "+esc(p.ml):""} · ${{H:"Hombre",M:"Mujer",U:"Unisex"}[p.g]}</span>${p.comp?`<br><span class="meta">Se compara con ${esc(p.comp)}</span>`:""}<br><span class="pill ${mv.cls}">${esc(mv.txt)}</span>${mb?`<br><span class="pill warn">${esc(mb)}</span>`:""}</div></div></td>
      <td>${TIPO[p.t]||""}</td><td class="meta">${p.fam.map(f=>FAM[f]||f).join(", ")}</td>
      <td class="num"><strong>${pE?money(pE):"—"}</strong></td>
      <td>${ei===0? `<input type="number" inputmode="decimal" aria-label="Costo ${esc(p.n)}" data-cat="${p.id}" data-k="costo" value="${i.costo||""}" placeholder="${p.costo?p.costo[0]:""}">` : `<span class="num">${cE?money(cE):"—"}</span>`}</td>
      <td class="num">${gE!=null? `<span style="color:${gE>=0?"var(--good)":"var(--bad)"}">${money(gE)}</span>`:"<span class='meta'>—</span>"}</td>
      <td class="num">${mg!=null? `<span class="pill ${ei===0&&dif<-15?"bad":"plain"}">${mg}%</span>`:"—"}</td>
      ${ei===0? `<td class="num">${pR? (dif<-15? `<strong>${money(pR)}</strong><br><span class="pill warn">Sube ${money(-dif)}</span>` : money(pR)) : "—"}</td>
      <td>${p.fra? `<span class="meta">Framora: <strong style="color:var(--ink)">${money(p.fra)}</strong></span><br>`:""}<input type="number" inputmode="decimal" aria-label="Precio de mercado ${esc(p.n)}" data-cat="${p.id}" data-k="mercado" value="${i.mercado||""}" placeholder="${p.fra? "Otra tienda" : "ML / Walmart / Framora"}">${mk&&pr[0]? (pr[0]>mk? `<br><span class="pill bad">Estás ${money(pr[0]-mk)} arriba</span>` : `<br><span class="pill good">Estás ${money(mk-pr[0])} abajo</span>`) : ""}${mk&&c1&&mk<c1? `<br><span class="pill warn">El mercado está abajo de tu costo</span>`:""}</td>` : ""}
      <td>${st}</td>
      <td><input type="checkbox" style="width:auto" aria-label="Agotado ${esc(p.n)}" data-cat="${p.id}" data-k="agotado" ${agotado(p)?"checked":""}></td>
      <td><input type="checkbox" style="width:auto" aria-label="Precio Oro ${esc(p.n)}" data-cat="${p.id}" data-k="oro" ${oroElegible(p)?"checked":""}></td></tr>`; }).join("") + `</tbody>`;
}
$("#pTabla").addEventListener("change", e=>{
  const el = e.target.closest("[data-cat]"); if(!el) return;
  const id = el.dataset.cat, k = el.dataset.k;
  S.cat[id] = S.cat[id]||{};
  S.cat[id][k] = (k==="agotado"||k==="oro")? el.checked : (+el.value||0);
  if((k==="costo"||k==="mercado") && !S.cat[id][k]) delete S.cat[id][k];
  save(); renderCatalogo(); renderCalc();
});
$("#btnNuevoPerf").addEventListener("click", ()=>{
  abrir(`<h3 id="ovTitle">Agregar perfume</h3>
  <form id="fPerf" style="display:grid;gap:10px">
    <div class="fields">
      <label for="fnN">Nombre<input id="fnN" required></label>
      <label for="fnM">Marca<input id="fnM" required></label>
      <label for="fnT">Tipo<select id="fnT"><option value="A">Árabe</option><option value="D">Diseñador</option><option value="C">Cuba</option><option value="B">Body mist</option></select></label>
      <label for="fnG">Para<select id="fnG"><option value="H">Hombre</option><option value="M">Mujer</option><option value="U">Unisex</option></select></label>
      <label for="fnF">Estilo principal<select id="fnF"><option value="fresco">Fresco</option><option value="acuatico">Acuático</option><option value="citrico">Cítrico</option><option value="dulce">Dulce</option><option value="gourmand">Gourmand</option><option value="especiado">Especiado</option><option value="amaderado">Amaderado</option><option value="floral">Floral</option><option value="frutal">Frutal</option></select></label>
      <label for="fnI">Intensidad<select id="fnI"><option value="1">Ligero</option><option value="2" selected>Medio</option><option value="3">Intenso</option></select></label>
      <label for="fnP1">Precio 1–4 piezas<input id="fnP1" type="number" inputmode="decimal" required></label>
      <label for="fnP2">Precio 5–14 piezas<input id="fnP2" type="number" inputmode="decimal"></label>
      <label for="fnD">¿Qué tanto se vende?<select id="fnD"><option value="1">Poco</option><option value="2" selected>Normal</option><option value="3">Mucho</option></select></label>
    </div>
    <label for="fnH">¿A qué huele?<input id="fnH" placeholder="Ej. Vainilla, canela y ámbar"></label>
    <div class="row" style="justify-content:flex-end"><button type="button" class="quiet" data-cerrar>Cancelar</button><button type="submit">Agregar</button></div>
  </form>`);
  $("#fPerf").addEventListener("submit", ev=>{
    ev.preventDefault();
    const f = $("#fnF").value, i = +$("#fnI").value, p1=+$("#fnP1").value||0, p2=+$("#fnP2").value||Math.round(p1*0.9);
    const fresh = ["fresco","acuatico","citrico"].includes(f), warm = ["dulce","gourmand","especiado"].includes(f);
    S.extra.push({id:"x"+uid(), n:$("#fnN").value.trim(), m:$("#fnM").value.trim(), t:$("#fnT").value, g:$("#fnG").value, fam:[f], int:i,
      cmin: fresh?2: warm?0:1, cmax: fresh?4: warm?2:3, dem:+$("#fnD").value, pr: p1<700?1: p1<1300?2:3, oc: fresh?["dia","oficina"]: warm?["noche","cita"]:["dia","cita"],
      huele:$("#fnH").value.trim()||"—", comp:"", precios:[p1,p2,p2,p2,p2,p2]});
    save(); cerrar(); fillSelects(); renderAll(); toast("Perfume agregado");
  });
});

/* ===================== NAVEGACIÓN ===================== */
const VIEWS = ["hoy","estados","aroma","clientes","ventas","gastos","decants","socios","compras","mensajes","calculadora","catalogo","local"];
function route(){
  let v = (location.hash||"").slice(1); if(!VIEWS.includes(v)) v = "hoy";
  VIEWS.forEach(x=>{ document.getElementById("v-"+x).classList.toggle("on", x===v); });
  document.querySelectorAll("nav.tabs a").forEach(a=>{ if(a.dataset.v===v) a.setAttribute("aria-current","page"); else a.removeAttribute("aria-current"); });
  const cur = document.querySelector('nav.tabs a[aria-current="page"]'); if(cur && cur.scrollIntoView) cur.scrollIntoView({block:"nearest",inline:"nearest"});
}
window.addEventListener("hashchange", ()=>{ route(); window.scrollTo(0,0); });
["#eEstado","#eMes","#eGenero","#eTipo","#eExtra","#eLinea"].forEach(s=>$(s).addEventListener("change", renderEstado));
["#qPara","#qEstilo","#qMomento","#qEstado","#qPres","#qGusta"].forEach(s=>$(s).addEventListener("change", renderAroma));
$("#qNombre").addEventListener("input", renderAroma);
$("#mNombre").addEventListener("input", renderMensajes);
$("#cBuscar").addEventListener("input", renderClientes);
$("#pBuscar").addEventListener("input", renderCatalogo);
$("#pGenero").addEventListener("change", renderCatalogo);
$("#pTipo").addEventListener("change", renderCatalogo);
$("#pOro").addEventListener("change", renderCatalogo);
$("#pEscala").addEventListener("change", renderCatalogo);
document.querySelectorAll("[data-pdisp]").forEach(b=>b.addEventListener("click", ()=>{ filtroDisp = b.dataset.pdisp; document.querySelectorAll("[data-pdisp]").forEach(x=>x.setAttribute("aria-pressed", x===b?"true":"false")); renderCatalogo(); }));
document.querySelectorAll("#v-calculadora input").forEach(i=>i.addEventListener("input", ()=>{ if(i.id==="kPiezas") calcPerfume(); renderCalc(); }));
$("#kPerf").addEventListener("change", ()=>{ calcPerfume(); renderCalc(); });

function normalizar(){
  S.clientes = Array.isArray(S.clientes)? S.clientes.filter(c=>c&&typeof c==="object") : [];
  S.clientes.forEach(c=>{ c.nombre = String(c.nombre||"Sin nombre"); c.pedidos = Array.isArray(c.pedidos)? c.pedidos.filter(p=>p&&typeof p==="object") : []; c.pedidos.forEach(p=>{ if(!p.id) p.id=uid(); if(typeof p.fecha!=="string"||!p.fecha) p.fecha=hoyISO(); if(!Array.isArray(p.items)) p.items=[]; if(!Array.isArray(p.abonos)) p.abonos=[]; p.seg=p.seg||{}; p.garantia=p.garantia||{}; }); });
  if(!Array.isArray(S.borrados)) S.borrados=[]; S.clientes.forEach(c=>{ if(!c.vend) c.vend = vendCliente(c); }); S.clientes.concat(S.borrados).forEach(c=>{ if(!Array.isArray(c.cancelados)) c.cancelados=[]; }); if(!S.cat||typeof S.cat!=="object") S.cat={}; if(!Array.isArray(S.extra)) S.extra=[]; if(!S.cfg||typeof S.cfg!=="object") S.cfg={diaCompra:4};
}
function seguro(fn){ try{ fn(); }catch(e){ console.error(e); } }
function todosPedidos(){ const out=[]; const add=(cl,dueno,mio)=>(cl||[]).forEach(c=>(c&&c.pedidos||[]).forEach(pd=>{ if(pd) out.push({c, p:pd, vend: pd.vend || c.vend || dueno, mio}); })); add((S.clientes||[]).concat((S.borrados||[]).filter(c=>!c.sinEntregar)), yo(), true); Object.values(OTROS).forEach(d=>{ if(d) add((d.clientes||[]).concat((d.borrados||[]).filter(c=>c&&!c.sinEntregar)), d.persona||"Santiago", false); }); return out; }
// Las líneas sobre pedido (it.sp) no descuentan del stock ni se publican en stock_publico
function existencias(){ const v={}; Object.values(OTROS).forEach(d=>((d&&d.clientes)||[]).concat(((d&&d.borrados)||[]).filter(c=>c&&!c.sinEntregar)).forEach(c=>(c&&c.pedidos||[]).forEach(pd=>(pd&&pd.items||[]).forEach(it=>{ if(it&&it.id&&!it.sp) v[it.id]=(v[it.id]||0)+(+it.q||0); })))); (S.clientes||[]).concat((S.borrados||[]).filter(c=>!c.sinEntregar)).forEach(c=>(c.pedidos||[]).forEach(pd=>(pd.items||[]).forEach(it=>{ if(it.id&&!it.sp) v[it.id]=(v[it.id]||0)+(+it.q||0); }))); const rq = restockPorPerfume(), ab = abiertosPorPerfume(); perfumes().forEach(p=>{ if(p.compra!=null || rq[p.id]) p.stock=(+p.compra||0)+(rq[p.id]||0)-(v[p.id]||0)-(ab[p.id]||0); }); }
/* ===================== META DE VENTAS POR SOCIO ===================== */
const META_DEF = {Braulio:{anual:96000, inicio:"2026-12-01", frascosMes:7, decantsMes:17}};
const PROM_DEF = {frasco:850, decant:120};
// Se guarda con los datos del equipo (finanzas.metas). Se leen las de los dos; las tuyas ganan.
function metas(){ const out=JSON.parse(JSON.stringify(META_DEF)); Object.values(OTROS).forEach(d=>Object.assign(out, (d&&d.finanzas&&d.finanzas.metas)||{})); Object.assign(out, finz().metas||{}); return out; }
function metaDe(socio){ const m=metas()[socio]; return m && +m.anual? {anual:+m.anual, inicio:m.inicio||hoyISO(), frascosMes:+m.frascosMes||0, decantsMes:+m.decantsMes||0} : null; }
function lunesDe(iso){ const d=new Date(iso+"T12:00:00"); return addDays(iso, -((d.getDay()+6)%7)); }
function diasMes(iso){ const d=new Date(iso+"T12:00:00"); return new Date(d.getFullYear(), d.getMonth()+1, 0).getDate(); }
function addMeses(iso, n){ const d=new Date(iso+"T12:00:00"); d.setMonth(d.getMonth()+n); return d.toISOString().slice(0,10); }
// Ventas del socio por fecha del pedido o de la venta: pedidos de frascos (total) y decants (mostrador y cortes de negocios, precio completo)
function ventasSocio(socio){
  const out=[], CP=comisionPorPedido();
  todosPedidos().forEach(({p,vend})=>{ if(!p || vend!==socio) return; const pz=(p.items||[]).reduce((a,i)=>a+(+i.q||0),0) || (+p.piezas||0);
    out.push({tipo:"frasco", fecha:p.fecha||"", monto:+p.total||0, gan:gananciaPedido(p, CP), pz, local:canalPed(p)==="local"}); });
  todasFin().ventasDec.forEach(v=>{ if((v.vend||v._quien)!==socio) return; const it=v.items||[];
    out.push({tipo:"decant", fecha:v.fecha||"", monto:+v.total||0, gan:gananciaDec(v), pz:it.reduce((s,i)=>s+(+i.q||0),0), local:canalDec(v)==="local"}); });
  return out.filter(x=>x.fecha);
}
function estadoMeta(vendido, esperado){ const r = esperado>0? vendido/esperado : 1; return r>=1? {cls:"good", t:"Vas arriba"} : r>=0.8? {cls:"warn", t:"Vas cerca"} : {cls:"bad", t:"Vas abajo"}; }
function calcMeta(socio){
  const m=metaDe(socio); if(!m) return null;
  const hoy=hoyISO(), vs=ventasSocio(socio), suma=(a,b)=>vs.filter(x=>x.fecha>=a && x.fecha<=b), tot=l=>l.reduce((s,x)=>s+x.monto,0);
  const semMeta=m.anual/52, mesMeta=m.anual/12, fin=addMeses(m.inicio,12);
  const lun=lunesDe(hoy), sem=suma(lun, hoy), dSem=diffDays(hoy, lun)+1;
  const ini=hoy.slice(0,8)+"01", mes=suma(ini, hoy), dMes=+hoy.slice(8,10), nMes=diasMes(hoy);
  const anio=suma(m.inicio, hoy), dAnio=Math.max(0, Math.min(diffDays(hoy, m.inicio)+1, diffDays(fin, m.inicio))), totAnio=diffDays(fin, m.inicio);
  const ult4=suma(addDays(hoy,-27), hoy);
  const r={m, semMeta, mesMeta, hoy, lun,
    sem:{v:tot(sem), gan:sem.reduce((s,x)=>s+x.gan,0), esp:semMeta*dSem/7, loc:tot(sem.filter(x=>x.local))},
    mes:{v:tot(mes), gan:mes.reduce((s,x)=>s+x.gan,0), esp:mesMeta*dMes/nMes, loc:tot(mes.filter(x=>x.local)), frascos:mes.filter(x=>x.tipo==="frasco").reduce((s,x)=>s+x.pz,0), decants:mes.filter(x=>x.tipo==="decant").reduce((s,x)=>s+x.pz,0)},
    anio:{v:tot(anio), gan:anio.reduce((s,x)=>s+x.gan,0), loc:tot(anio.filter(x=>x.local)), esp:m.anual*dAnio/Math.max(1,totAnio), empezo: hoy>=m.inicio},
    ritmo:tot(ult4)*13};
  ["sem","mes","anio"].forEach(k=>r[k].est=estadoMeta(r[k].v, r[k].esp));
  r.ritmoEst=estadoMeta(r.ritmo, m.anual);
  // precio promedio real: frascos de los últimos 60 días; decants si hay al menos 3 ventas
  const f60=vs.filter(x=>x.tipo==="frasco" && x.fecha>=addDays(hoy,-59) && x.fecha<=hoy), pzF=f60.reduce((s,x)=>s+x.pz,0);
  const dv=vs.filter(x=>x.tipo==="decant"), pzD=dv.reduce((s,x)=>s+x.pz,0);
  r.promF = pzF? tot(f60)/pzF : PROM_DEF.frasco; r.promFreal=!!pzF;
  r.promD = dv.length>=3 && pzD? tot(dv)/pzD : PROM_DEF.decant; r.promDreal=dv.length>=3 && !!pzD;
  r.falta=Math.max(0, mesMeta-r.mes.v);
  // últimas 12 semanas
  r.semanas=[...Array(12)].map((_,i)=>{ const a=addDays(lun, -7*(11-i)), b=addDays(a,6); return {a, v:tot(suma(a,b))}; });
  return r;
}
function barraMeta(v, meta, est){ const pct=meta>0? Math.max(0,Math.min(100, Math.round(v/meta*100))) : 0; return `<div class="prog" role="img" aria-label="${pct}% de la meta"><i style="width:${pct}%;background:var(--${est.cls})"></i></div>`; }
function graficaSemanas(r){
  const W=640, H=180, pad=28, max=Math.max(r.semMeta*1.25, ...r.semanas.map(s=>s.v)), bw=(W-pad*2)/12, y=v=>H-pad-(v/max)*(H-pad*2), yl=y(r.semMeta);
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Ventas de las últimas 12 semanas contra la meta semanal" style="display:block;max-width:100%">
    ${r.semanas.map((s,i)=>{ const x=pad+i*bw+bw*.15, h=Math.max(0,H-pad-y(s.v)), ok=s.v>=r.semMeta; return `<rect x="${x.toFixed(1)}" y="${y(s.v).toFixed(1)}" width="${(bw*.7).toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${ok?"var(--good)":"var(--accent, var(--gold))"}" opacity="${i===11?1:.75}"><title>Semana del ${fecha(s.a)}: ${money(s.v)}</title></rect>${i%2===1||i===11? `<text x="${(x+bw*.35).toFixed(1)}" y="${H-8}" text-anchor="middle" font-size="11" fill="var(--muted)">${fecha(s.a)}</text>`:""}`; }).join("")}
    <line x1="${pad}" x2="${W-pad}" y1="${yl.toFixed(1)}" y2="${yl.toFixed(1)}" stroke="var(--bad)" stroke-dasharray="5 4" stroke-width="1.5"/>
    <text x="${W-pad}" y="${(yl-6).toFixed(1)}" text-anchor="end" font-size="11" fill="var(--bad)">Meta ${money(r.semMeta)}</text></svg>`;
}
function renderMeta(){
  const socio="Braulio", r=calcMeta(socio), box=$("#vMeta"), hoyEl=$("#hoyMeta");
  if(!r){ if(box) box.innerHTML=`<div class="row between" style="flex-wrap:wrap;gap:8px"><h3>Meta de ${socio}</h3><button class="small ghost" data-editmeta="${socio}">Editar meta</button></div><p class="meta">Sin meta todavía.</p>`; if(hoyEl) hoyEl.innerHTML=""; return; }
  const pctSem=r.semMeta? Math.round(r.sem.v/r.semMeta*100) : 0;
  if(hoyEl) hoyEl.innerHTML=`<a href="#ventas" style="color:inherit;text-decoration:none"><span class="pill ${r.sem.est.cls}">${r.sem.est.t}</span> Meta de ${socio}: esta semana <strong>${money(r.sem.v)}</strong> de ${money(r.semMeta)} (${pctSem}%) <span style="color:var(--accent,var(--gold));text-decoration:underline">Ver meta</span></a>`;
  if(!box) return;
  const tile=(titulo, v, meta, est, abajo)=>`<div class="tile" style="display:grid;gap:8px"><span>${titulo}</span><b>${money(v)}</b><span class="meta" style="text-transform:none;letter-spacing:0">de ${money(meta)}</span>${barraMeta(v, meta, est)}<span class="pill ${est.cls}" style="justify-self:start">${est.t}</span>${abajo? `<span class="meta" style="text-transform:none;letter-spacing:0">${abajo}</span>` : ""}</div>`;
  const nF=Math.ceil(r.falta/r.promF), nD=Math.ceil(r.falta/r.promD);
  box.innerHTML = `<div class="row between" style="flex-wrap:wrap;gap:8px"><h3>Meta de ${socio}</h3><button class="small ghost" data-editmeta="${socio}">Editar meta</button></div>
    <p class="meta">Meta del ${fecha(r.m.inicio)} al ${fecha(addMeses(r.m.inicio,12))}: ${money(r.m.anual)} al año · ${money(r.mesMeta)} al mes · ${money(r.semMeta)} a la semana. Cuenta pedidos de frascos y decants (también los de negocios) por la fecha del pedido o de la venta.</p>
    <div class="tiles">
      ${tile("Esta semana (lun a dom)", r.sem.v, r.semMeta, r.sem.est, `Deberías llevar ${money(r.sem.esp)} a hoy · del local ${money(r.sem.loc)} · ganancia ${money(r.sem.gan)}`)}
      ${tile("Este mes", r.mes.v, r.mesMeta, r.mes.est, `Frascos ${r.mes.frascos} / ${r.m.frascosMes} · decants ${r.mes.decants} / ${r.m.decantsMes} · del local ${money(r.mes.loc)} · ganancia ${money(r.mes.gan)}`)}
      ${tile("En el año de la meta", r.anio.v, r.m.anual, r.anio.est, r.anio.empezo? `Deberías llevar ${money(r.anio.esp)} a hoy · del local ${money(r.anio.loc)} · ganancia ${money(r.anio.gan)}` : `Empieza el ${fecha(r.m.inicio)}`)}
      <div class="tile" style="display:grid;gap:8px"><span>Ritmo</span><b>${money(r.ritmo)}</b><span class="meta" style="text-transform:none;letter-spacing:0">A este paso cerrarías el año en ${money(r.ritmo)} · meta ${money(r.m.anual)} (últimas 4 semanas × 13)</span>${barraMeta(r.ritmo, r.m.anual, r.ritmoEst)}<span class="pill ${r.ritmoEst.cls}" style="justify-self:start">${r.ritmoEst.t}</span></div>
    </div>
    <p>${r.falta>0? `Para llegar este mes te faltan <strong>${money(r.falta)}</strong>: unos <strong>${nF} frasco${nF===1?"":"s"}</strong> o <strong>${nD} decants</strong>.` : `<strong>Ya llegaste a la meta del mes.</strong>`} <span class="meta">Promedio ${r.promFreal? "real" : "estimado"} de ${money(r.promF)} por frasco${r.promFreal? " (últimos 60 días)" : ""} y ${r.promDreal? "real" : "estimado"} de ${money(r.promD)} por decant.</span></p>
    <div><div class="meta" style="margin-bottom:4px">Ventas por semana (últimas 12)</div>${graficaSemanas(r)}</div>
    <p class="meta">La ganancia es solo un dato (ya sin comisiones): la meta es de ventas.</p>`;
}
function formMeta(socio){
  const m=metaDe(socio)||{anual:0, inicio:hoyISO(), frascosMes:0, decantsMes:0};
  abrir(`<h3 id="ovTitle">Meta de ${esc(socio)}</h3>
  <form id="fMeta" style="display:grid;gap:10px">
    <div class="fields">
      <label for="mtA">Meta de ventas al año ($)<input id="mtA" type="number" inputmode="decimal" min="0" step="any" required value="${m.anual}"></label>
      <label for="mtI">Empieza el<input id="mtI" type="date" required value="${m.inicio}"></label>
      <label for="mtF">Frascos al mes<input id="mtF" type="number" inputmode="numeric" min="0" step="1" value="${m.frascosMes}"></label>
      <label for="mtD">Decants al mes<input id="mtD" type="number" inputmode="numeric" min="0" step="1" value="${m.decantsMes}"></label>
    </div>
    <p class="meta" id="mtRes"></p>
    <div class="row" style="justify-content:flex-end"><button type="button" class="quiet" data-cerrar>Cancelar</button><button type="submit">Guardar</button></div>
  </form>`);
  const ver=()=>{ const a=+$("#mtA").value||0; $("#mtRes").textContent=`Al mes ${money(a/12)} · a la semana ${money(a/52)}. El año de la meta va del inicio a 12 meses después.`; };
  $("#mtA").addEventListener("input", ver); ver();
  $("#fMeta").addEventListener("submit", ev=>{ ev.preventDefault(); const f=finz(); f.metas=Object.assign({}, f.metas||{});
    f.metas[socio]={anual:+$("#mtA").value||0, inicio:$("#mtI").value||hoyISO(), frascosMes:+$("#mtF").value||0, decantsMes:+$("#mtD").value||0};
    saveFinanzas(); cerrar(); renderAll(); toast("Meta guardada"); });
}
document.addEventListener("click", e=>{ const b=e.target.closest("[data-editmeta]"); if(b) formMeta(b.dataset.editmeta); });
/* ===================== LOCAL: canal de venta, forma de pago y gastos del local ===================== */
const CANALES = {local:{t:"Local", cls:"good"}, linea:{t:"En línea / WhatsApp", cls:"plain"}, persona:{t:"Entrega en persona", cls:"amber"}, consig:{t:"Consignación", cls:"warn"}};
const PAGOS = {efectivo:"Efectivo", transferencia:"Transferencia", tarjeta:"Tarjeta"};
const CAT_LOCAL = ["Mantenimiento","Mobiliario / arreglo del mostrador","Iluminación","Letrero / publicidad","Internet / datos","Terminal","Bolsas y empaque","Limpieza","Inauguración / promociones","Otro"];
const TIPO_GL = {arranque:"Arranque", mensual:"Mensual", una:"Una vez"};
const LS_LOCAL_HOY = "ms_local_hoy", LS_CANAL = "ms_canal_", LS_PAGO = "ms_pago_";
function lsLeer(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }
function lsPoner(k,v){ try{ if(v==null) localStorage.removeItem(k); else localStorage.setItem(k,v); }catch(e){} }
function localHoy(){ return lsLeer(LS_LOCAL_HOY)===hoyISO(); }
function canalDefecto(vend){ return localHoy()? "local" : (lsLeer(LS_CANAL+(vend||yo()))||""); }
function pagoDefecto(vend){ return lsLeer(LS_PAGO+(vend||yo()))||""; }
function recordarCanal(vend, canal, pago){ if(canal && canal!=="consig") lsPoner(LS_CANAL+(vend||yo()), canal); if(pago) lsPoner(LS_PAGO+(vend||yo()), pago); }
function canalPed(p){ return (p && p.canal) || (p && p.negocioId? "consig" : ""); }
function canalDec(v){ return (v && v.canal) || (v && v.corte? "consig" : ""); }
function pillCanal(c){ const x=CANALES[c]; return x? `<span class="pill ${x.cls}">${x.t}</span>` : `<span class="pill plain" style="border:1px dashed var(--line);opacity:.8">Sin marcar</span>`; }
function pillPago(p){ return PAGOS[p]? `<span class="pill plain">${PAGOS[p]}</span>` : ""; }
function opcionesCanal(sel, conVacio){ return (conVacio? `<option value="">Sin marcar</option>` : "") + Object.entries(CANALES).map(([k,x])=>`<option value="${k}" ${k===sel?"selected":""}>${x.t}</option>`).join(""); }
function opcionesPago(sel){ return `<option value="">Sin marcar</option>` + Object.entries(PAGOS).map(([k,t])=>`<option value="${k}" ${k===sel?"selected":""}>${t}</option>`).join(""); }
function localCfg(){ const o=Object.values(OTROS).map(d=>d&&d.finanzas&&d.finanzas.localCfg).find(Boolean)||{}; return Object.assign({}, o, finz().localCfg||{}); }
// Comisión de la terminal para una venta con tarjeta (vacía mientras no se configure)
function comTerminal(total, pago){ if(pago!=="tarjeta") return 0; const c=localCfg(), pct=+c.terminalPct||0, fija=+c.terminalFija||0; if(!pct && !fija) return 0; return Math.round(((+total||0)*pct/100 + fija)*100)/100; }
function gananciaPedido(p, CP){ return (+p.ganancia||0) - (((CP||comisionPorPedido())[p.id]||{}).tot||0) - (+p.comTerminal||0); }
function gananciaDec(v){ return (v.items||[]).reduce((s,i)=>s+(+i.q||0)*((+i.precio||0)-(+i.costo||0)-(+i.comision||0)),0) - (+v.comTerminal||0); }
function sigMes(ym){ let [y,m]=ym.split("-").map(Number); m++; if(m>12){ m=1; y++; } return y+"-"+String(m).padStart(2,"0"); }
// Un gasto mensual del local se repite el mismo día de cada mes hasta que se marque terminado; se puede saltar o cambiar un mes
function ocurrenciasMensual(g, hoy){
  const out=[], ini=g.fecha||hoy, dia=+ini.slice(8,10), fin=hoy.slice(0,7); let ym=ini.slice(0,7), n=0;
  while(ym<=fin && n++<240){ if(g.terminado && ym>g.terminado) break;
    const f=ym+"-"+String(Math.min(dia, diasMes(ym+"-01"))).padStart(2,"0"), mm=(g.montos||{})[ym];
    if(f<=hoy && !(g.saltados||[]).includes(ym)) out.push(Object.assign({}, g, {id:g.id+"@"+ym, fecha:f, monto: mm!=null? +mm : (+g.monto||0), _tpl:g.id, _ym:ym}));
    ym=sigMes(ym); }
  return out;
}
// Se llama desde todasFin(): los gastos mensuales se vuelven uno por mes y la comisión de terminal se agrega sola (ligada a su venta)
function ajustarGastosLocal(out){
  const hoy=hoyISO(), gs=[];
  out.gastos.forEach(g=>{ if(g.local && g.tipo==="mensual") ocurrenciasMensual(g, hoy).forEach(o=>gs.push(o)); else gs.push(g); });
  const term=(id, fecha, monto, quien, txt)=>gs.push({id:"term-"+id, fecha, concepto:"Comisión de terminal · "+txt, monto, categoria:"Terminal", pagadoPor:"Caja del negocio", local:true, tipo:"una", auto:"terminal", venta:id, _quien:quien, _mio:false, _tipo:"gastos"});
  todosPedidos().forEach(({c,p,vend})=>{ if(p && +p.comTerminal>0) term(p.id, p.fecha, +p.comTerminal, vend, "pedido de "+(c.nombre||"cliente")); });
  out.ventasDec.forEach(v=>{ if(+v.comTerminal>0) term(v.id, v.fecha, +v.comTerminal, v.vend||v._quien, "venta de decants"); });
  out.gastos=gs;
  return out;
}
// Todas las ventas (frascos y decants) con su canal, ya con la ganancia neta
function ventasCanal(){
  const out=[], CP=comisionPorPedido();
  todosPedidos().forEach(({c,p,vend,mio})=>{ if(!p || !p.fecha) return; out.push({tipo:"frasco", id:p.id, c, p, fecha:p.fecha, monto:+p.total||0, gan:gananciaPedido(p,CP), pz:(p.items||[]).reduce((a,i)=>a+(+i.q||0),0)||(+p.piezas||0), canal:canalPed(p), pago:p.pago||"", vend, mio}); });
  todasFin().ventasDec.forEach(v=>{ if(!v.fecha) return; out.push({tipo:"decant", id:v.id, v, fecha:v.fecha, monto:+v.total||0, gan:gananciaDec(v), pz:(v.items||[]).reduce((s,i)=>s+(+i.q||0),0), canal:canalDec(v), pago:v.pago||"", vend:v.vend||v._quien, mio:v._mio}); });
  return out;
}
function gastosLocal(F){ return (F||todasFin()).gastos.filter(g=>g.local); }
function aperturaLocal(){ const c=localCfg(); if(c.apertura) return c.apertura; const f=ventasCanal().filter(x=>x.canal==="local").map(x=>x.fecha).concat(gastosLocal().map(g=>g.fecha)).filter(Boolean).sort(); return f[0]||hoyISO(); }
let lPer = "mes";
function rangoLocal(per){ const hoy=hoyISO(); return per==="hoy"? [hoy,hoy] : per==="semana"? [lunesDe(hoy),hoy] : per==="mes"? [hoy.slice(0,8)+"01",hoy] : [aperturaLocal(),hoy]; }
// Utilidad del local en un rango: ganancia de ventas del local (ya sin terminal) − gastos del local sin arranque (la terminal automática ya está restada en la ganancia)
function resumenLocal(a, b, V, G){
  V=V||ventasCanal(); G=G||gastosLocal();
  const vl=V.filter(x=>x.canal==="local" && x.fecha>=a && x.fecha<=b), gl=G.filter(g=>g.fecha>=a && g.fecha<=b);
  const gastos=gl.filter(g=>g.tipo!=="arranque" && g.auto!=="terminal").reduce((s,g)=>s+(+g.monto||0),0);
  const ventas=vl.reduce((s,x)=>s+x.monto,0), gan=vl.reduce((s,x)=>s+x.gan,0);
  return {vl, gl, ventas, gan, gastos, util:gan-gastos, frascos:vl.filter(x=>x.tipo==="frasco").reduce((s,x)=>s+x.pz,0), decants:vl.filter(x=>x.tipo==="decant").reduce((s,x)=>s+x.pz,0)};
}
function barrasH(filas, total){ return `<div style="display:grid;gap:8px">${filas.map(([t,v,extra])=>{ const pct=total>0? Math.round(v/total*100) : 0; return `<div style="display:grid;gap:4px"><div class="row between" style="gap:6px"><span>${t}</span><span class="num meta">${money(v)} · ${pct}%${extra||""}</span></div><div class="prog"><i style="width:${pct}%"></i></div></div>`; }).join("")}</div>`; }
function renderLocal(){
  const hl=$("#hoyLocal"), V=ventasCanal(), G=gastosLocal(), hoy=hoyISO();
  if(hl){ const r=resumenLocal(hoy,hoy,V,G); hl.innerHTML = `<a href="#local" style="color:inherit;text-decoration:none">Local hoy: vendido <strong>${money(r.ventas)}</strong> · utilidad <strong style="color:var(--${r.util>=0?"good":"bad"})">${r.util<0?"−":""}${money(Math.abs(r.util))}</strong> <span style="color:var(--accent,var(--gold));text-decoration:underline">Ver local</span></a>`; }
  const chk=$("#localHoy"); if(chk) chk.checked=localHoy();
  if(!$("#v-local")) return;
  document.querySelectorAll("[data-lp]").forEach(b=>b.setAttribute("aria-pressed", b.dataset.lp===lPer?"true":"false"));
  const [a,b]=rangoLocal(lPer), r=resumenLocal(a,b,V,G);
  $("#lRango").textContent = a===b? fecha(a) : `${fecha(a)} al ${fecha(b)}`;
  $("#lTiles").innerHTML = [
    [money(r.ventas), "ventas del local"],
    [money(r.gan), "ganancia de esas ventas · ya sin terminal"],
    [money(r.gastos), "gastos del local · sin arranque"],
    [`<span style="color:var(--${r.util>=0?"good":"bad"})">${r.util<0?"−":""}${money(Math.abs(r.util))}</span>`, "utilidad del local"],
    [`${r.frascos} · ${r.decants}`, "frascos · decants vendidos en el local"]
  ].map(([v,t])=>`<div class="tile"><b>${v}</b><span>${t}</span></div>`).join("");
  // Borrador del letrero
  const cfg=localCfg(), hayLetrero=G.some(g=>/letrero/i.test(g.concepto||""));
  $("#lBorrador").innerHTML = (!hayLetrero && cfg.borradorLetrero!=="descartado")? `<div class="item soon" style="display:grid;gap:6px"><div class="row between" style="flex-wrap:wrap;gap:6px"><strong>Borrador: Letrero — $300</strong><span class="pill warn">Sin guardar</span></div><div class="meta">Letrero / publicidad · Arranque. No cuenta hasta que confirmes el monto.</div><div class="row" style="gap:6px;flex-wrap:wrap"><button class="small" data-lborr="ok">Confirmar monto</button><button class="small quiet" data-lborr="no">Descartar</button></div></div>` : "";
  // Recuperación de la inversión
  const ap=aperturaLocal(), tot=resumenLocal(ap,hoy,V,G), arranque=G.filter(g=>g.tipo==="arranque").reduce((s,g)=>s+(+g.monto||0),0);
  const recuperado=Math.max(0, Math.min(arranque, tot.util)), meses=Math.max(1, diffDays(hoy, ap)/30.4), prom=tot.util/meses, falta=arranque-recuperado;
  $("#lRec").innerHTML = arranque? `<div class="row between" style="flex-wrap:wrap;gap:6px"><span>Inversión de arranque <strong>${money(arranque)}</strong></span><span class="num">recuperado ${money(recuperado)} (${Math.round(recuperado/arranque*100)}%)</span></div><div class="prog"><i style="width:${Math.round(recuperado/arranque*100)}%"></i></div>
    <p class="meta">${falta<=0? "Ya se recuperó la inversión del local." : prom>0? `A este ritmo (${money(prom)} de utilidad al mes) faltan unos <strong>${Math.ceil(falta/prom)} mes${Math.ceil(falta/prom)===1?"":"es"}</strong> para recuperarla.` : "Todavía no hay utilidad para estimar cuándo se recupera."} Abrieron el ${fecha(ap)}.</p>`
    : `<p class="meta">Todavía no hay gastos de arranque. Regístralos con tipo "Arranque" para ver cuándo se recupera la inversión.</p>`;
  // Canales
  const vp=V.filter(x=>x.fecha>=a && x.fecha<=b), totV=vp.reduce((s,x)=>s+x.monto,0);
  $("#lCanales").innerHTML = totV? barrasH(Object.keys(CANALES).map(k=>[CANALES[k].t, vp.filter(x=>x.canal===k).reduce((s,x)=>s+x.monto,0)]).concat([["Sin marcar", vp.filter(x=>!CANALES[x.canal]).reduce((s,x)=>s+x.monto,0)]]), totV) : `<p class="empty">No hay ventas en este periodo.</p>`;
  // Por vendedor y por día de la semana (solo ventas del local)
  $("#lVend").innerHTML = r.ventas? barrasH(SOCIOS_EQ.map(s=>[s, r.vl.filter(x=>x.vend===s).reduce((t,x)=>t+x.monto,0)]), r.ventas) : `<p class="empty">No hay ventas del local en este periodo.</p>`;
  const DSEM=["Lunes","Martes","Miércoles","Jueves","Viernes","Sábado","Domingo"], porDia=DSEM.map(()=>0);
  r.vl.forEach(x=>{ porDia[(new Date(x.fecha+"T12:00:00").getDay()+6)%7]+=x.monto; });
  $("#lDias").innerHTML = r.ventas? barrasH(DSEM.map((d,i)=>[d, porDia[i]]), r.ventas) : `<p class="empty">No hay ventas del local en este periodo.</p>`;
  // Gastos del periodo
  const gp=r.gl.slice().sort((x,y)=>(y.fecha||"").localeCompare(x.fecha||"")), porCat={};
  gp.forEach(g=>porCat[g.categoria||"Otro"]=(porCat[g.categoria||"Otro"]||0)+(+g.monto||0));
  $("#lGastos").innerHTML = gp.length? `<div class="meta"><strong>Total ${money(gp.reduce((s,g)=>s+(+g.monto||0),0))}</strong> · ${Object.entries(porCat).sort((x,y)=>y[1]-x[1]).map(([k,v])=>esc(k)+" "+money(v)).join(" · ")}</div>` + gp.map(g=>`<div class="item"><div class="row between" style="gap:6px;flex-wrap:wrap"><strong>${esc(g.concepto||g.categoria)}</strong><span class="num">${money(g.monto)}</span></div>
      <div class="meta">${fecha(g.fecha)} · ${esc(g.categoria||"Otro")} · ${TIPO_GL[g.tipo]||"Una vez"} · pagó ${esc(g.pagadoPor||"Caja del negocio")}${g.notas? " · "+esc(g.notas):""}</div>
      ${g.auto==="terminal"? `<div class="meta">Se registra sola con la venta con tarjeta (ya va restada en su ganancia).</div>` : g._tpl? (g._mio? `<div class="row" style="gap:6px;flex-wrap:wrap"><button class="small quiet" data-lmes="${g._tpl}|${g._ym}">Editar o saltar este mes</button><button class="small quiet" data-ledit="${g._tpl}">Editar el gasto mensual</button></div>` : `<div class="meta">Registrado por ${esc(g._quien)}</div>`)
        : g._mio? `<div class="row" style="gap:6px"><button class="small quiet" data-ledit="${g.id}">Editar</button><button class="small quiet" data-delg="${g.id}">Borrar</button></div>` : `<div class="meta">Registrado por ${esc(g._quien)}</div>`}</div>`).join("")
    : `<p class="empty">No hay gastos del local en este periodo.</p>`;
  // Balance entre socios (todo lo del local; lo de la caja del negocio no cuenta)
  const puso={}; SOCIOS_EQ.forEach(s=>puso[s]=0); G.forEach(g=>{ if(puso[g.pagadoPor]!=null) puso[g.pagadoPor]+=(+g.monto||0); });
  const [s1,s2]=SOCIOS_EQ, dif=(puso[s1]-puso[s2])/2;
  $("#lBalance").innerHTML = `<div class="res">${SOCIOS_EQ.map(s=>`<div><small>Puso ${esc(s)}</small><b>${money(puso[s])}</b></div>`).join("")}</div>
    <p>${Math.abs(dif)<1? "Van parejos (50/50)." : `<strong>${esc(dif>0? s2 : s1)} le debe ${money(Math.abs(dif))} a ${esc(dif>0? s1 : s2)}</strong> para quedar parejos.`} <span class="meta">No cuenta lo que se pagó con la caja del negocio.</span></p>`;
}
function formGastoLocal(g, borrador){
  const ed=!!(g && g.id);
  g = g || {};
  const d = Object.assign({fecha:hoyISO(), categoria:"Mantenimiento", tipo:"una", pagadoPor:PAGADOR[0]}, g);
  abrir(`<h3 id="ovTitle">${ed? "Editar gasto del local" : "Agregar gasto del local"}</h3>
  <form id="fGLocal" style="display:grid;gap:10px">
    ${borrador? `<p class="meta">Es un borrador: revisa el monto antes de guardar.</p>` : ""}
    <div class="fields">
      <label for="glFecha">Fecha${d.tipo==="mensual"? " (se repite este día cada mes)" : ""}<input id="glFecha" type="date" required value="${d.fecha}"></label>
      <label for="glCon">Concepto<input id="glCon" required placeholder="Ej. Foco del mostrador" value="${esc(d.concepto||"")}"></label>
      <label for="glMonto">Monto ($)<input id="glMonto" type="number" inputmode="decimal" min="1" step="any" required value="${d.monto||""}"></label>
      <label for="glCat">Categoría<select id="glCat">${CAT_LOCAL.map(c=>`<option ${c===d.categoria?"selected":""}>${c}</option>`).join("")}</select></label>
      <label for="glTipo">Tipo<select id="glTipo">${Object.entries(TIPO_GL).map(([k,t])=>`<option value="${k}" ${k===d.tipo?"selected":""}>${t}</option>`).join("")}</select></label>
      <label for="glQuien">Pagó<select id="glQuien">${PAGADOR.map(c=>`<option ${c===d.pagadoPor?"selected":""}>${c}</option>`).join("")}</select></label>
    </div>
    <p class="meta" id="glAyuda"></p>
    ${ed && d.tipo==="mensual"? `<label class="row" style="gap:8px;align-items:center;text-transform:none;letter-spacing:0"><input id="glTerm" type="checkbox" style="width:auto" ${d.terminado?"checked":""}> Ya terminó (no se repite después de ${d.terminado? fecha(d.terminado+"-01").replace(/^\d+ /,"") : "este mes"})</label>` : ""}
    <label for="glNotas">Notas (opcional)<input id="glNotas" value="${esc(d.notas||"")}"></label>
    <div class="row" style="justify-content:flex-end"><button type="button" class="quiet" data-cerrar>Cancelar</button><button type="submit">Guardar gasto</button></div>
  </form>`);
  const ayuda=()=>{ const t=$("#glTipo").value; $("#glAyuda").textContent = t==="arranque"? "Arranque: inversión de una sola vez para abrir el local. No se resta de la utilidad del mes; cuenta para la recuperación de la inversión." : t==="mensual"? "Mensual: se agrega solo el mismo día de cada mes hasta que lo marques terminado. Cada mes se puede cambiar o saltar." : "Una vez: gasto normal de un día."; };
  $("#glTipo").addEventListener("change", ayuda); ayuda();
  $("#fGLocal").addEventListener("submit", ev=>{ ev.preventDefault();
    const x={concepto:$("#glCon").value.trim(), monto:+$("#glMonto").value||0, categoria:$("#glCat").value, tipo:$("#glTipo").value, pagadoPor:$("#glQuien").value, fecha:$("#glFecha").value, notas:$("#glNotas").value.trim(), local:true};
    if(x.monto<=0 || !x.concepto) return;
    const f=finz();
    if(ed){ const y=f.gastos.find(z=>z.id===g.id); if(!y) return; Object.assign(y, x); if($("#glTerm")){ if($("#glTerm").checked) y.terminado = y.terminado || hoyISO().slice(0,7); else delete y.terminado; } if(y.tipo!=="mensual"){ delete y.terminado; delete y.saltados; delete y.montos; } }
    else f.gastos.push(Object.assign({id:uid(), por:yo()}, x));
    saveFinanzas(); cerrar(); renderAll(); toast("Gasto del local guardado"); });
}
function formMesLocal(tplId, ym){
  const f=finz(), g=f.gastos.find(x=>x.id===tplId); if(!g) return;
  const actual=(g.montos||{})[ym]!=null? +g.montos[ym] : +g.monto||0, nom=new Date(ym+"-15T12:00:00").toLocaleDateString("es-MX",{month:"long",year:"numeric"});
  abrir(`<h3 id="ovTitle">${esc(g.concepto)} · ${nom}</h3>
  <form id="fMesL" style="display:grid;gap:10px">
    <label for="mlMonto">Monto de este mes ($)<input id="mlMonto" type="number" inputmode="decimal" min="0" step="any" value="${actual}"></label>
    <p class="meta">Solo cambia ${nom}. Para cambiar todos los meses usa "Editar el gasto mensual".</p>
    <div class="row between" style="flex-wrap:wrap;gap:8px"><span class="row" style="gap:8px;flex-wrap:wrap"><button type="button" class="ghost" id="mlSaltar">Saltar este mes</button><button type="button" class="quiet" id="mlTerm">Ya terminó</button></span>
      <span class="row" style="gap:8px"><button type="button" class="quiet" data-cerrar>Cancelar</button><button type="submit">Guardar</button></span></div>
  </form>`);
  const listo=t=>{ saveFinanzas(); cerrar(); renderAll(); toast(t); };
  $("#mlSaltar").addEventListener("click", ()=>{ g.saltados=(g.saltados||[]).filter(x=>x!==ym).concat([ym]); listo("Se saltó "+nom); });
  $("#mlTerm").addEventListener("click", ()=>{ g.terminado=ym; listo("Ya no se repite después de "+nom); });
  $("#fMesL").addEventListener("submit", ev=>{ ev.preventDefault(); g.montos=Object.assign({}, g.montos||{}, {[ym]:+$("#mlMonto").value||0}); listo("Monto de "+nom+" guardado"); });
}
function formCfgLocal(){
  const c=localCfg();
  abrir(`<h3 id="ovTitle">Configuración del local</h3>
  <form id="fCfgL" style="display:grid;gap:10px">
    <div class="fields">
      <label for="clPct">Comisión de terminal (%)<input id="clPct" type="number" inputmode="decimal" min="0" step="any" placeholder="Sin terminal todavía" value="${c.terminalPct!=null&&c.terminalPct!==""? c.terminalPct : ""}"></label>
      <label for="clFija">Cuota fija por cobro ($, opcional)<input id="clFija" type="number" inputmode="decimal" min="0" step="any" value="${c.terminalFija||""}"></label>
      <label for="clAp">Abrimos el local el<input id="clAp" type="date" value="${c.apertura||""}"></label>
    </div>
    <p class="meta">Con comisión configurada, cada venta pagada con tarjeta registra sola su comisión como gasto del local (categoría Terminal) y su ganancia se muestra ya con la comisión restada. Si dejas la fecha vacía, se toma la primera venta o gasto del local.</p>
    <div class="row" style="justify-content:flex-end"><button type="button" class="quiet" data-cerrar>Cancelar</button><button type="submit">Guardar</button></div>
  </form>`);
  $("#fCfgL").addEventListener("submit", ev=>{ ev.preventDefault(); const f=finz();
    f.localCfg=Object.assign({}, localCfg(), {terminalPct:$("#clPct").value===""? "" : +$("#clPct").value, terminalFija:+$("#clFija").value||0, apertura:$("#clAp").value||""});
    saveFinanzas(); cerrar(); renderAll(); toast("Configuración del local guardada"); });
}
document.addEventListener("click", e=>{
  let b;
  if((b=e.target.closest("[data-lp]"))){ lPer=b.dataset.lp; renderLocal(); }
  else if(e.target.closest("#btnGLocal")) formGastoLocal();
  else if(e.target.closest("#btnCfgLocal")) formCfgLocal();
  else if((b=e.target.closest("[data-ledit]"))){ const g=finz().gastos.find(x=>x.id===b.dataset.ledit); if(g) formGastoLocal(g); }
  else if((b=e.target.closest("[data-lmes]"))){ const [id,ym]=b.dataset.lmes.split("|"); formMesLocal(id, ym); }
  else if((b=e.target.closest("[data-lborr]"))){
    if(b.dataset.lborr==="ok") formGastoLocal({concepto:"Letrero", monto:300, categoria:"Letrero / publicidad", tipo:"arranque"}, true);
    else { const f=finz(); f.localCfg=Object.assign({}, localCfg(), {borradorLetrero:"descartado"}); saveFinanzas(); renderAll(); toast("Borrador descartado"); } }
});
document.addEventListener("change", e=>{
  const t=e.target;
  if(t.id==="localHoy"){ lsPoner(LS_LOCAL_HOY, t.checked? hoyISO() : null); toast(t.checked? "Hoy las ventas nuevas quedan como Local" : "Ya no estás en el local"); renderLocal(); }
  else if(t.matches("[data-canalq]")){ // asignar canal rápido a ventas viejas
    const [k,id,id2]=t.dataset.canalq.split("|");
    if(k==="p"){ const c=S.clientes.find(x=>x.id===id), p=c&&(c.pedidos||[]).find(x=>x.id===id2); if(p && t.value){ p.canal=t.value; save(); renderAll(); toast("Canal asignado"); } }
    else if(k==="d"){ const v=finz().ventasDec.find(x=>x.id===id); if(v && t.value){ v.canal=t.value; saveFinanzas(); renderAll(); toast("Canal asignado"); } }
  }
});
let vSocio = null;
function renderVentas(){
  if(!vSocio) vSocio = yo();
  document.querySelectorAll("[data-yo]").forEach(b=>b.setAttribute("aria-pressed", b.dataset.yo===yo()?"true":"false"));
  document.querySelectorAll("[data-vs]").forEach(b=>b.setAttribute("aria-pressed", b.dataset.vs===vSocio?"true":"false"));
  const n = Object.keys(OTROS).length;
  $("#vSync").textContent = saveMode!=="db"? "Sin conexión a la cuenta: solo ves lo de este navegador, así que el stock de tu socio no se está sumando." : (n? "Conectado: el stock incluye las ventas de los dos." : "Conectado. Cuando tu socio abra este artefacto con su cuenta y registre ventas, aparecerán aquí y se descontarán del stock.");
  const ps = todosPedidos().filter(x=>vSocio==="todos" || x.vend===vSocio).sort((a,b)=>(b.p.fecha||"").localeCompare(a.p.fecha||""));
  const sum = f=>ps.reduce((a,x)=>a+(+f(x)||0),0);
  // Sobre pedido: cuenta como venta hasta que la línea se marca Entregado
  const sp = p=>{ let pend=0, pzPend=0, ganSP=0, ganSPpend=0; (p.items||[]).forEach(it=>{ if(!it||!it.sp) return; const g=((+it.precio||0)-(+it.costo||0))*(+it.q||0); if(estadoSP(it)==="entregado") ganSP+=g; else { pend+=(+it.precio||0)*(+it.q||0); pzPend+=(+it.q||0); ganSPpend+=g; } }); return {pend, pzPend, ganSP, ganSPpend}; };
  const pz = sum(x=>(x.p.piezas || (x.p.items||[]).reduce((a,i)=>a+(+i.q||0),0)) - sp(x.p).pzPend), tot = sum(x=>(+x.p.total||0) - sp(x.p).pend), deb = sum(x=>saldo(x.p));
  const CP = comisionPorPedido(), cp = p=>CP[p.id]||{stock:0, sp:0, tot:0};
  const ganSP = sum(x=>sp(x.p).ganSP - cp(x.p).sp), ganStock = sum(x=>(+x.p.ganancia||0) - sp(x.p).ganSP - sp(x.p).ganSPpend - cp(x.p).stock - (+x.p.comTerminal||0)), porEntregar = sum(x=>sp(x.p).pend);
  const mes = hoyISO().slice(0,7), pm = ps.filter(x=>(x.p.fecha||"").startsWith(mes));
  $("#vTiles").innerHTML = [[ps.length,"pedidos"],[pz,"piezas vendidas"],[money(tot),"vendido"],[money(ganStock),"ganancia · stock"],[money(ganSP),"ganancia · sobre pedido"],[money(deb),"por cobrar"],[money(pm.reduce((a,x)=>a+(+x.p.total||0)-sp(x.p).pend,0)),"vendido este mes"]].concat(porEntregar? [[money(porEntregar),"sobre pedido por entregar (aún no cuenta)"]] : []).map(([v,t])=>`<div class="tile"><b>${v}</b><span>${t}</span></div>`).join("");
  $("#vLista").innerHTML = ps.length? ps.map(x=>{ const p=x.p, d=saldo(p); return `<div class="item"><div class="row between"><strong>${esc(x.c.nombre||"Cliente")}${x.c.borrado?` <span class="pill plain">Cliente borrado el ${fecha(x.c.borrado)}</span>`:""}</strong><span class="meta">${p.fecha? fecha(p.fecha):""}${vSocio==="todos"? " · "+esc(x.vend):""}</span></div><div class="meta">${esc(p.perfumes || (p.items||[]).map(i=>i.n+(i.q>1?" x"+i.q:"")).join(", "))}</div><div class="row between"><span class="num">${money(p.total)} · ganancia ${money((+p.ganancia||0)-cp(p).tot-(+p.comTerminal||0))}${cp(p).tot? ` <span class="meta">(ya sin ${money(cp(p).tot)} de comisión del negocio)</span>` : ""}${+p.comTerminal? ` <span class="meta">(ya sin ${money(p.comTerminal)} de terminal)</span>` : ""} ${pillCanal(canalPed(p))}${pillPago(p.pago)}</span>${d>0? `<span class="pill amber">Debe ${money(d)}</span>` : `<span class="pill good">Pagado</span>`}</div>${x.mio? "" : `<p class="meta">Registrado desde la cuenta de ${esc(x.vend)}</p>`}</div>`; }).join("") : `<p class="empty">${vSocio==="todos"? "Todavía no hay ventas registradas." : "Todavía no hay ventas de "+esc(vSocio)+"."}</p>`;
}
document.addEventListener("click", e=>{
  let b;
  if((b=e.target.closest("[data-vs]"))){ vSocio = b.dataset.vs; renderVentas(); }
  else if((b=e.target.closest("[data-yo]"))){ S.cfg = S.cfg||{}; S.cfg.persona = b.dataset.yo; vSocio = b.dataset.yo; save(); renderAll(); toast("Ahora registras como "+b.dataset.yo); }
});
function renderAll(){ _cfCache = null; normalizar(); existencias(); [renderHoy, renderSocios, renderCompras, renderEstado, renderAroma].forEach(seguro); if(aromaModo==="may") seguro(renderMayoreo); [renderClientes, renderVentas, renderMeta, renderLocal, renderGastos, renderDecants, renderNegocios, renderMensajes, renderCalc, renderCatalogo].forEach(seguro); }
seguro(fillSelects); seguro(route); cargarSitio(); cargarIan(); initStore().catch(e=>console.error(e));

/* parallax: el titular se mueve más lento que el fondo; las nubes siguen ligeramente el mouse */
(function(){ if(matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const os=[...document.querySelectorAll("#aura i")], k=[22,-30,14], brand=document.querySelector(".brand"); let mx=0,my=0,raf=0;
  const pinta=()=>{ raf=0; const y=scrollY; if(brand) brand.style.transform=`translate3d(0,${Math.min(y,400)*0.45}px,0)`;
    os.forEach((o,i)=>o.style.transform=`translate3d(${mx*k[i]}px,${my*k[i] - y*(0.12+i*0.06)}px,0)`); };
  const pide=()=>{ if(!raf) raf=requestAnimationFrame(pinta); };
  addEventListener("scroll", pide, {passive:true});
  addEventListener("pointermove", e=>{ mx=e.clientX/innerWidth-.5; my=e.clientY/innerHeight-.5; pide(); }, {passive:true}); pinta(); })();

/* listas desplegables personalizadas: la <select> real sigue funcionando por debajo */
(function(){
  const P = HTMLSelectElement.prototype;
  ["value","selectedIndex"].forEach(k=>{ const d=Object.getOwnPropertyDescriptor(P,k); if(!d||!d.set) return;
    Object.defineProperty(P,k,{configurable:true,enumerable:d.enumerable,get(){return d.get.call(this);},set(v){d.set.call(this,v); if(this._dd) this._dd.sync();}}); });
  let abierto = null;
  function cerrarDD(){ if(!abierto) return; const a=abierto; abierto=null; a.panel.remove(); a.btn.setAttribute("aria-expanded","false"); }
  function enhance(sel){
    if(sel._dd || sel.multiple || sel.size>1) return;
    const btn=document.createElement("button"); btn.type="button"; btn.className="dd-btn"; btn.setAttribute("aria-haspopup","listbox"); btn.setAttribute("aria-expanded","false");
    const txt=document.createElement("span"); btn.appendChild(txt);
    sel.classList.add("dd-native"); sel.tabIndex=-1; sel.setAttribute("aria-hidden","true"); sel.insertAdjacentElement("afterend",btn);
    if(sel.style.width) btn.style.width=sel.style.width;
    const sync=()=>{ const o=sel.options[sel.selectedIndex]; txt.textContent = o? o.textContent : ""; btn.disabled = sel.disabled; };
    const elegir=(i)=>{ if(sel.options[i].disabled) return; const cambia = sel.selectedIndex!==i; sel.selectedIndex=i; cerrarDD(); btn.focus(); if(cambia){ sel.dispatchEvent(new Event("input",{bubbles:true})); sel.dispatchEvent(new Event("change",{bubbles:true})); } };
    const abrir=()=>{
      if(abierto && abierto.sel===sel){ cerrarDD(); return; } cerrarDD(); sync();
      const panel=document.createElement("div"); panel.className="dd-panel"; panel.setAttribute("role","listbox");
      let act = sel.selectedIndex;
      [...sel.children].forEach(ch=>{
        const add=(o)=>{ const i=[...sel.options].indexOf(o); const d=document.createElement("div"); d.className="dd-opt"; d.setAttribute("role","option"); d.dataset.i=i; d.textContent=o.textContent; d.setAttribute("aria-selected", i===sel.selectedIndex?"true":"false"); if(o.disabled) d.setAttribute("aria-disabled","true"); panel.appendChild(d); };
        if(ch.tagName==="OPTGROUP"){ const g=document.createElement("div"); g.className="dd-grp"; g.textContent=ch.label; panel.appendChild(g); [...ch.children].forEach(add); } else if(ch.tagName==="OPTION") add(ch);
      });
      document.body.appendChild(panel);
      let haciaArriba = null;
      const pos=()=>{ const r=btn.getBoundingClientRect(), vh=innerHeight, abajo=vh-r.bottom-8, arriba=r.top-8;
        if(r.bottom<0 || r.top>vh){ cerrarDD(); return; }
        panel.style.minWidth=r.width+"px"; panel.style.maxWidth=Math.max(r.width, Math.min(420, innerWidth-16))+"px"; panel.style.left=Math.max(8, Math.min(r.left, innerWidth-panel.offsetWidth-8))+"px";
        if(haciaArriba===null) haciaArriba = abajo<220 && arriba>abajo;
        if(haciaArriba){ panel.style.maxHeight=Math.min(300,arriba)+"px"; panel.style.top=(r.top-6-panel.offsetHeight)+"px"; } else { panel.style.maxHeight=Math.max(120,Math.min(300,abajo))+"px"; panel.style.top=(r.bottom+6)+"px"; } };
      pos();
      const sel0=panel.querySelector('[aria-selected="true"]'); if(sel0) sel0.scrollIntoView({block:"nearest"});
      const marcar=(i)=>{ act=i; panel.querySelectorAll(".dd-opt").forEach(d=>d.classList.toggle("act", +d.dataset.i===i)); const d=panel.querySelector(`.dd-opt[data-i="${i}"]`); if(d) d.scrollIntoView({block:"nearest"}); };
      panel.addEventListener("mousedown", e=>e.preventDefault());
      panel.addEventListener("click", e=>{ const d=e.target.closest(".dd-opt"); if(d) elegir(+d.dataset.i); });
      btn.setAttribute("aria-expanded","true");
      abierto={sel,btn,panel,marcar,pos,get act(){return act;},elegir};
    };
    btn.addEventListener("click", abrir);
    btn.addEventListener("keydown", e=>{
      const n=sel.options.length;
      if(!abierto || abierto.sel!==sel){ if(["ArrowDown","ArrowUp","Enter"," "].includes(e.key)){ e.preventDefault(); abrir(); } return; }
      if(e.key==="Escape"){ e.preventDefault(); cerrarDD(); }
      else if(e.key==="ArrowDown"){ e.preventDefault(); abierto.marcar(Math.min(n-1, abierto.act+1)); }
      else if(e.key==="ArrowUp"){ e.preventDefault(); abierto.marcar(Math.max(0, abierto.act-1)); }
      else if(e.key==="Enter"||e.key===" "){ e.preventDefault(); abierto.elegir(abierto.act); }
      else if(e.key==="Tab"){ cerrarDD(); }
      else if(e.key.length===1){ const k=e.key.toLowerCase(); const i=[...sel.options].findIndex((o,j)=>j>abierto.act && o.textContent.trim().toLowerCase().startsWith(k)); const i2 = i>=0? i : [...sel.options].findIndex(o=>o.textContent.trim().toLowerCase().startsWith(k)); if(i2>=0) abierto.marcar(i2); }
    });
    sel.addEventListener("change", sync);
    new MutationObserver(sync).observe(sel,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:["disabled"]});
    sel._dd={sync}; sync();
    // la etiqueta abre la lista
    const lab = sel.closest("label") || (sel.id && document.querySelector(`label[for="${sel.id}"]`));
    if(lab && !lab._dd){ lab._dd=1; lab.addEventListener("click", e=>{ if(e.target===lab){ e.preventDefault(); btn.focus(); } }); }
  }
  const scan=(root)=>{ if(root.tagName==="SELECT") enhance(root); else if(root.querySelectorAll) root.querySelectorAll("select").forEach(enhance); };
  scan(document);
  new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{ if(n.nodeType===1) scan(n); }))).observe(document.body,{childList:true,subtree:true});
  document.addEventListener("mousedown", e=>{ if(abierto && !abierto.panel.contains(e.target) && e.target!==abierto.btn && !abierto.btn.contains(e.target)) cerrarDD(); });
  addEventListener("resize", cerrarDD);
  document.addEventListener("scroll", e=>{ if(abierto && !abierto.panel.contains(e.target)) abierto.pos(); }, true);
})();

/* calendarios personalizados: el <input type="date"> real sigue funcionando por debajo */
(function(){
  const P = HTMLInputElement.prototype, d0 = Object.getOwnPropertyDescriptor(P,"value");
  Object.defineProperty(P,"value",{configurable:true,enumerable:d0.enumerable,get(){return d0.get.call(this);},set(v){d0.set.call(this,v); if(this._dp) this._dp.sync();}});
  const MES=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"], SEM=["L","M","M","J","V","S","D"];
  const iso=(y,m,d)=>`${y}-${String(m+1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
  const hoyS=()=>{ const t=new Date(); return iso(t.getFullYear(),t.getMonth(),t.getDate()); };
  const parse=s=>{ const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(s||""); return m? {y:+m[1],m:+m[2]-1,d:+m[3]} : null; };
  const bonito=s=>{ const p=parse(s); if(!p) return ""; const f=new Date(p.y,p.m,p.d); return f.toLocaleDateString("es-MX",{weekday:"short",day:"numeric",month:"short",year:"numeric"}).replace(/\./g,""); };
  const ICON='<svg class="dp-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>';
  let abierto=null;
  function cerrar(foco){ if(!abierto) return; const a=abierto; abierto=null; a.panel.remove(); a.btn.setAttribute("aria-expanded","false"); if(foco) a.btn.focus(); }
  function enhance(inp){
    if(inp._dp || inp.type!=="date") return;
    const btn=document.createElement("button"); btn.type="button"; btn.className="dd-btn dp-btn"; btn.setAttribute("aria-haspopup","dialog"); btn.setAttribute("aria-expanded","false");
    btn.innerHTML=ICON+'<span></span>'; const txt=btn.querySelector("span");
    inp.classList.add("dp-native"); inp.tabIndex=-1; inp.setAttribute("aria-hidden","true"); inp.insertAdjacentElement("afterend",btn);
    const lab=inp.closest("label") || (inp.id && document.querySelector(`label[for="${inp.id}"]`));
    if(lab){ const t=(lab.childNodes[0]&&lab.childNodes[0].textContent||"").trim(); if(t) btn.setAttribute("aria-label", t); }
    const sync=()=>{ const v=inp.value; txt.className=v?"":"dp-ph"; txt.textContent = v? bonito(v) : "Elige una fecha"; btn.disabled=inp.disabled; };
    const fijar=(v)=>{ const cambia=inp.value!==v; inp.value=v; cerrar(true); if(cambia){ inp.dispatchEvent(new Event("input",{bubbles:true})); inp.dispatchEvent(new Event("change",{bubbles:true})); } };
    const fuera=(s)=> (inp.min && s<inp.min) || (inp.max && s>inp.max);
    const abrir=()=>{
      if(abierto && abierto.inp===inp){ cerrar(); return; } cerrar();
      const sel=parse(inp.value) || parse(hoyS()); let vy=sel.y, vm=sel.m, act=inp.value || hoyS();
      const panel=document.createElement("div"); panel.className="dd-panel dp-panel"; panel.setAttribute("role","dialog"); panel.setAttribute("aria-label","Elegir fecha");
      document.body.appendChild(panel);
      const pinta=()=>{
        const primero=(new Date(vy,vm,1).getDay()+6)%7, dias=new Date(vy,vm+1,0).getDate(), prev=new Date(vy,vm,0).getDate(), hoy=hoyS();
        let celdas=""; for(let i=0;i<42;i++){ let y=vy,m=vm,d=i-primero+1, cls="dp-dia";
          if(d<1){ m=vm-1; d=prev+d; cls+=" fuera"; } else if(d>dias){ m=vm+1; d=d-dias; cls+=" fuera"; }
          const f=new Date(y,m,d), s=iso(f.getFullYear(),f.getMonth(),f.getDate());
          if(s===hoy) cls+=" hoy"; if(s===act) cls+=" act";
          celdas+=`<button type="button" class="${cls}" data-d="${s}" tabindex="${s===act?0:-1}" aria-selected="${s===inp.value}" ${fuera(s)?'aria-disabled="true"':""} aria-label="${f.toLocaleDateString("es-MX",{weekday:"long",day:"numeric",month:"long",year:"numeric"})}">${f.getDate()}</button>`;
          if(i===34 && new Date(vy,vm,1).getDay()!==0 && primero+dias<=35) break; }
        panel.innerHTML=`<div class="dp-head"><button type="button" class="dp-nav" data-nav="-1" aria-label="Mes anterior">‹</button><span class="dp-mes" aria-live="polite">${MES[vm]} ${vy}</span><button type="button" class="dp-nav" data-nav="1" aria-label="Mes siguiente">›</button></div>
          <div class="dp-sem" aria-hidden="true">${SEM.map(s=>`<span>${s}</span>`).join("")}</div><div class="dp-grid">${celdas}</div>
          <div class="dp-pie"><button type="button" data-hoy>Hoy</button>${inp.required?"":`<button type="button" data-borrar>Borrar</button>`}</div>`;
        pos();
      };
      const pos=()=>{ const r=btn.getBoundingClientRect(), vh=innerHeight; if(r.bottom<0||r.top>vh){ cerrar(); return; }
        panel.style.left=Math.max(8, Math.min(r.left, innerWidth-panel.offsetWidth-8))+"px";
        const abajo=vh-r.bottom-8; panel.style.top = (abajo<panel.offsetHeight+6 && r.top-8>abajo)? Math.max(8, r.top-6-panel.offsetHeight)+"px" : (r.bottom+6)+"px"; };
      const mover=(s)=>{ act=s; const p=parse(s); if(p.y!==vy||p.m!==vm){ vy=p.y; vm=p.m; } pinta(); const b=panel.querySelector(`[data-d="${s}"]`); if(b) b.focus(); };
      const suma=(s,n)=>{ const p=parse(s), f=new Date(p.y,p.m,p.d+n); return iso(f.getFullYear(),f.getMonth(),f.getDate()); };
      panel.addEventListener("mousedown", e=>{ if(!e.target.closest("button")) e.preventDefault(); });
      panel.addEventListener("click", e=>{ const b=e.target.closest("button"); if(!b) return;
        if(b.dataset.nav){ vm+=+b.dataset.nav; if(vm<0){vm=11;vy--;} if(vm>11){vm=0;vy++;} pinta(); return; }
        if(b.hasAttribute("data-hoy")){ fijar(hoyS()); return; }
        if(b.hasAttribute("data-borrar")){ fijar(""); return; }
        if(b.dataset.d && b.getAttribute("aria-disabled")!=="true") fijar(b.dataset.d); });
      panel.addEventListener("keydown", e=>{
        if(e.key==="Escape"){ e.preventDefault(); cerrar(true); return; }
        if(!e.target.classList.contains("dp-dia")) return;
        const m={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[e.key];
        if(m){ e.preventDefault(); mover(suma(act,m)); }
        else if(e.key==="PageUp"||e.key==="PageDown"){ e.preventDefault(); const p=parse(act), f=new Date(p.y,p.m+(e.key==="PageUp"?-1:1),Math.min(p.d,28)); mover(iso(f.getFullYear(),f.getMonth(),f.getDate())); }
        else if(e.key==="Enter"||e.key===" "){ e.preventDefault(); if(e.target.getAttribute("aria-disabled")!=="true") fijar(e.target.dataset.d); }
      });
      btn.setAttribute("aria-expanded","true");
      abierto={inp,btn,panel,pos};
      pinta(); const b=panel.querySelector(`[data-d="${act}"]`); if(b) b.focus({preventScroll:true});
    };
    btn.addEventListener("click", abrir);
    btn.addEventListener("keydown", e=>{ if(["ArrowDown","Enter"," "].includes(e.key) && !(abierto&&abierto.inp===inp)){ e.preventDefault(); abrir(); } });
    inp.addEventListener("change", sync); inp.addEventListener("input", sync);
    new MutationObserver(sync).observe(inp,{attributes:true,attributeFilter:["disabled","value"]});
    inp._dp={sync}; sync();
    if(lab && !lab._dp){ lab._dp=1; lab.addEventListener("click", e=>{ if(e.target===lab){ e.preventDefault(); btn.focus(); } }); }
  }
  const scan=(root)=>{ if(root.tagName==="INPUT") enhance(root); else if(root.querySelectorAll) root.querySelectorAll('input[type="date"]').forEach(enhance); };
  scan(document);
  new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{ if(n.nodeType===1) scan(n); }))).observe(document.body,{childList:true,subtree:true});
  document.addEventListener("mousedown", e=>{ if(abierto && !abierto.panel.contains(e.target) && !abierto.btn.contains(e.target)) cerrar(); });
  addEventListener("resize", ()=>cerrar());
  document.addEventListener("scroll", e=>{ if(abierto && !abierto.panel.contains(e.target)) abierto.pos(); }, true);
})();
