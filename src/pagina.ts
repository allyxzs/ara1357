export const PAGINA = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Craft Archive</title>
<style>
*{box-sizing:border-box}
body{margin:0;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;background:radial-gradient(1000px 600px at 15% -10%,#3d4420,transparent),linear-gradient(160deg,#1a1d10,#0f1109 60%,#171a0f);color:#f7f2ea;min-height:100vh}
.wrap{max-width:1180px;margin:0 auto;padding:28px 20px 48px}

.top{display:flex;flex-wrap:wrap;gap:16px;align-items:center;justify-content:space-between}
.brand{display:flex;gap:14px;align-items:center;flex-wrap:wrap}
.badge{background:linear-gradient(135deg,#b7c26a,#e6d88a);color:#1c1008;font-weight:800;border-radius:999px;padding:8px 16px;letter-spacing:.06em}
h1{font-size:clamp(28px,5vw,52px);margin:0;line-height:1.05}
.sub{color:#e8dccb;opacity:.85;max-width:720px;font-size:17px;line-height:1.5}
.langs{display:flex;gap:8px;flex-wrap:wrap}
.langs button,.pill{border:1px solid rgba(255,255,255,.35);background:rgba(255,255,255,.08);color:#fff;border-radius:999px;padding:9px 18px;font-weight:700;cursor:pointer;backdrop-filter:blur(8px)}
.langs button.on{background:#b7c26a;color:#1c1008;border-color:#b7c26a}
.hero{margin:26px 0;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.16);border-radius:28px;padding:26px;backdrop-filter:blur(14px);box-shadow:0 24px 60px rgba(0,0,0,.35);position:relative;overflow:hidden}
.hero h2{margin:0 0 18px;font-size:20px;letter-spacing:.04em;text-transform:uppercase;color:#b7c26a}
.metrics{display:flex;flex-wrap:wrap;gap:16px}
.metric{flex:1 1 180px;background:rgba(0,0,0,.28);border:1px solid rgba(255,255,255,.14);border-radius:20px;padding:18px}
.metric b{display:block;font-size:clamp(34px,6vw,56px);line-height:1;color:#fff}
.metric span{color:#e8dccb;opacity:.85;font-size:14px}
.panel{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.15);border-radius:24px;padding:22px;backdrop-filter:blur(12px)}
textarea{width:100%;min-height:150px;border-radius:16px;border:1px solid rgba(255,255,255,.25);background:rgba(0,0,0,.35);color:#fff;padding:14px;font-family:ui-monospace,monospace;font-size:13px}
.actions{display:flex;flex-wrap:wrap;gap:12px;margin:14px 0}
.actions button{border:0;border-radius:999px;padding:12px 26px;font-weight:800;cursor:pointer;font-size:15px}
#btnDemo{background:linear-gradient(135deg,#b7c26a,#e6d88a);color:#1c1008}
#btnRun{background:rgba(255,255,255,.12);color:#fff;border:1px solid rgba(255,255,255,.35)}
h2.results{margin:30px 0 6px}
.note{color:#e8dccb;opacity:.8;line-height:1.5}
.items{margin-top:16px}
.card{background:linear-gradient(160deg,rgba(255,255,255,.11),rgba(255,255,255,.04));border:1px solid rgba(255,255,255,.17);border-radius:20px;padding:18px;backdrop-filter:blur(10px)}
.card h3{margin:0 0 6px;font-size:19px;overflow-wrap:anywhere}
.card .meta{color:#e8dccb;opacity:.85;font-size:14px;overflow-wrap:anywhere}
.card .val{font-size:40px;font-weight:800;color:#b7c26a;margin:10px 0 2px}
.card .vlab{font-size:13px;text-transform:uppercase;letter-spacing:.08em;opacity:.75}
.card .cnote{margin-top:10px;color:#fff;opacity:.92}
footer{margin-top:36px;opacity:.7;font-size:14px;line-height:1.6}
.drawers{display:flex;flex-direction:column;gap:14px;max-width:900px}
.drawers .card{border-radius:12px;padding-top:30px;position:relative;background:linear-gradient(180deg,rgba(230,216,138,.13),rgba(255,255,255,.04))}
.drawers .card::before{content:'';position:absolute;top:12px;left:50%;transform:translateX(-50%);width:110px;height:12px;border-radius:99px;border:2px solid rgba(230,216,138,.7);background:rgba(0,0,0,.3)}
.drawers .card h3{display:inline-block;border:1px solid rgba(230,216,138,.55);border-radius:6px;padding:3px 12px;background:rgba(0,0,0,.3)}
@media(max-width:640px){.wrap{padding:18px 14px 36px}.hero,.panel{padding:18px}}
</style>
</head>
<body>

<div class="wrap">
<header class="top">
<div class="brand"><span class="badge">ARA 1357</span><h1 data-i18n="title"></h1></div>
<nav class="langs" aria-label="Language">
<button type="button" data-lang="en">EN</button>
<button type="button" data-lang="pt">PT</button>
<button type="button" data-lang="es">ES</button>
</nav>
</header>
<p class="sub" data-i18n="subtitle"></p>
<section class="hero">
<h2 data-i18n="hero"></h2>
<div class="cabinet"><span></span><span></span><span></span><span></span></div><style>.cabinet{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:12px;margin-bottom:18px}.cabinet span{height:52px;border-radius:10px;border:1px solid rgba(230,216,138,.45);background:rgba(0,0,0,.28);position:relative}.cabinet span::after{content:"";position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:56px;height:10px;border-radius:99px;border:2px solid rgba(230,216,138,.75)}</style>
<div class="metrics">
<div class="metric"><b id="m1">–</b><span data-i18n="metric1"></span></div>
<div class="metric"><b id="m2">–</b><span data-i18n="metric2"></span></div>
<div class="metric"><b id="m3">–</b><span data-i18n="metric3"></span></div>
</div>
</section>
<section class="panel">
<label for="input" data-i18n="input"></label>
<textarea id="input" spellcheck="false"></textarea>
<div class="actions">
<button type="button" id="btnDemo" data-i18n="demo"></button>
<button type="button" id="btnRun" data-i18n="run"></button>
</div>
<p class="note" data-i18n="note"></p>
</section>
<h2 class="results" data-i18n="results"></h2>
<p class="note" id="status" data-i18n="empty"></p>
<div class="items drawers" id="items"></div>
<footer data-i18n="footer"></footer>
</div>
<script>
var I18N={en:{"title":"Craft Archive","subtitle":"Preserves craft records and metadata — auditing completeness, spotting duplicates and ranking preservation risk drawer by drawer.","demo":"Load demo records","run":"Audit archive","input":"Records JSON (id, title, technique, material, region, year, photos, copies, condition, description)","results":"Archive drawers, riskiest first","empty":"Load the demo or paste records to audit.","metric1":"records audited","metric2":"average completeness %","metric3":"high-risk records","value":"preservation risk","note":"Completeness counts eight metadata fields; risk weighs condition, age, copies and missing photos. Everything runs locally; nothing leaves this machine.","footer":"ARA 1357 · Local and private · 127.0.0.1:13570 · A metadata aid — it does not replace archival standards, conservators or a collection policy.","loading":"Opening drawers…","error":"Could not audit those records","hero":"Piece drawers","note_a":"High risk — photograph, copy and stabilize first.","note_b":"Watch this drawer — gaps or fragility remain.","note_c":"Well preserved record — keep the routine."},pt:{"title":"Arquivo de Artesanato","subtitle":"Preserva registros e metadados de artesanato — auditando completude, achando duplicatas e ordenando o risco de preservação gaveta por gaveta.","demo":"Carregar registros de demonstração","run":"Auditar arquivo","input":"JSON de registros (id, title, technique, material, region, year, photos, copies, condition, description)","results":"Gavetas do arquivo, maior risco primeiro","empty":"Carregue a demonstração ou cole registros para auditar.","metric1":"registros auditados","metric2":"completude média %","metric3":"registros de alto risco","value":"risco de preservação","note":"A completude conta oito campos de metadados; o risco pesa conservação, idade, cópias e falta de fotos. Tudo roda localmente; nada sai desta máquina.","footer":"ARA 1357 · Local e privado · 127.0.0.1:13570 · Apoio de metadados — não substitui normas arquivísticas, conservadores nem política de acervo.","loading":"Abrindo gavetas…","error":"Não foi possível auditar esses registros","hero":"Gavetas de peças","note_a":"Alto risco — fotografe, copie e estabilize primeiro.","note_b":"Fique de olho nesta gaveta — restam lacunas ou fragilidade.","note_c":"Registro bem preservado — mantenha a rotina."},es:{"title":"Archivo de Artesanía","subtitle":"Preserva registros y metadatos de artesanía — auditando completitud, hallando duplicados y ordenando el riesgo de preservación cajón por cajón.","demo":"Cargar registros de demostración","run":"Auditar archivo","input":"JSON de registros (id, title, technique, material, region, year, photos, copies, condition, description)","results":"Cajones del archivo, mayor riesgo primero","empty":"Carga la demostración o pega registros para auditar.","metric1":"registros auditados","metric2":"completitud media %","metric3":"registros de alto riesgo","value":"riesgo de preservación","note":"La completitud cuenta ocho campos de metadatos; el riesgo pesa conservación, edad, copias y falta de fotos. Todo corre localmente; nada sale de esta máquina.","footer":"ARA 1357 · Local y privado · 127.0.0.1:13570 · Apoyo de metadatos — no sustituye normas archivísticas, conservadores ni política de colección.","loading":"Abriendo cajones…","error":"No se pudieron auditar esos registros","hero":"Cajones de piezas","note_a":"Alto riesgo — fotografía, copia y estabiliza primero.","note_b":"Vigila este cajón — quedan huecos o fragilidad.","note_c":"Registro bien preservado — mantén la rutina."}};
var LANG='en';
function t(k){return I18N[LANG][k]||k;}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function applyLang(lang){
  LANG=I18N[lang]?lang:'en';
  document.documentElement.lang=LANG==='pt'?'pt-BR':LANG;
  document.title=t('title');
  var nodes=document.querySelectorAll('[data-i18n]');
  for(var i=0;i<nodes.length;i++){nodes[i].textContent=t(nodes[i].getAttribute('data-i18n'));}
  var btns=document.querySelectorAll('[data-lang]');
  for(var j=0;j<btns.length;j++){btns[j].className=btns[j].getAttribute('data-lang')===LANG?'on':'';}
  try{localStorage.setItem('ara1357-lang',LANG);}catch(e){}
  if(window.__last)render(window.__last);
}
function render(data){
  window.__last=data;
  document.getElementById('m1').textContent=data.metrics[0];
  document.getElementById('m2').textContent=data.metrics[1];
  document.getElementById('m3').textContent=data.metrics[2];
  document.getElementById('status').textContent='';
  var html='';
  for(var i=0;i<data.items.length;i++){
    var it=data.items[i];
    html+='<article class="card"><h3>'+esc(it.title)+'</h3><div class="meta">'+esc(it.meta)+'</div>'
      +'<div class="val">'+esc(it.value)+'</div><div class="vlab">'+esc(t('value'))+'</div>'
      +'<p class="cnote">'+esc(t(it.note))+'</p></article>';
  }
  document.getElementById('items').innerHTML=html;
}
function loadDemo(){
  document.getElementById('status').textContent=t('loading');
  fetch('/api/demo').then(function(r){return r.json();}).then(function(d){
    render(d);
    document.getElementById('input').value=JSON.stringify(d.input,null,2);
  }).catch(function(){document.getElementById('status').textContent=t('error');});
}
function run(){
  var payload;
  try{payload=JSON.parse(document.getElementById('input').value);}
  catch(e){document.getElementById('status').textContent=t('error');return;}
  document.getElementById('status').textContent=t('loading');
  fetch('/api/audit',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)})
    .then(function(r){return r.json();}).then(function(d){
      if(d.error){document.getElementById('status').textContent=t('error')+': '+d.error;return;}
      render(d);
    }).catch(function(){document.getElementById('status').textContent=t('error');});
}
var btns=document.querySelectorAll('[data-lang]');
for(var i=0;i<btns.length;i++){(function(b){b.addEventListener('click',function(){applyLang(b.getAttribute('data-lang'));});})(btns[i]);}
document.getElementById('btnDemo').addEventListener('click',loadDemo);
document.getElementById('btnRun').addEventListener('click',run);
var saved=null;
try{saved=localStorage.getItem('ara1357-lang');}catch(e){}
applyLang(saved||'en');
loadDemo();
</script>
</body>
</html>
`;
