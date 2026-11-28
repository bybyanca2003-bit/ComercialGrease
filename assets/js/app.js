
const CATS=["Graxa","Spray técnico","Desmoldante","Limpeza","Aditivo e acessório","Fluido de usinagem","Óleo hidráulico","Óleo de engrenagens","Óleo de compressor","Óleo para corrente","Outro"];
const EQS=["Sistema hidráulico","Rolamento","Redutor","Corrente","Compressor","Usinagem","Molde de injeção","Alimentício","Eletroeletrônico","Outra aplicação"];
const COLS=["id","nome","codigo","categoria","iso","nlgi","aplicacoes","equipamentos","especificacoes","embalagens","ficha_tecnica","fds","exemplo"];
const KEY="cg_catalogo_v2";
const OLD=[
{id:"ex1",nome:"Óleo Hidráulico Exemplo HLP 46",codigo:"EX-HID-046",categoria:"Óleo hidráulico",iso:"46",nlgi:"",aplicacoes:"Prensas, injetoras e sistemas hidráulicos industriais em geral (dados fictícios)",equipamentos:["Sistema hidráulico"],especificacoes:"ISO 6743-4 HM; DIN 51524-2 HLP (exemplo)",embalagens:"Balde 20 L, Tambor 200 L",ficha_tecnica:"",fds:"",exemplo:true},
{id:"ex2",nome:"Graxa Exemplo Lítio Complexo EP 2",codigo:"EX-GRX-002",categoria:"Graxa",iso:"",nlgi:"2",aplicacoes:"Rolamentos e mancais de motores e máquinas (dados fictícios)",equipamentos:["Rolamento"],especificacoes:"NLGI 2; sabão de lítio complexo; EP (exemplo)",embalagens:"Cartucho 400 g, Balde 18 kg, Tambor 170 kg",ficha_tecnica:"https://example.com/ficha-tecnica-exemplo.pdf",fds:"",exemplo:true},
{id:"ex3",nome:"Óleo Exemplo Engrenagens EP 220",codigo:"EX-ENG-220",categoria:"Óleo de engrenagens",iso:"220",nlgi:"",aplicacoes:"Redutores e correntes de transportadores (dados fictícios)",equipamentos:["Redutor","Corrente"],especificacoes:"ISO 12925-1 CKD (exemplo)",embalagens:"Balde 20 L, Tambor 200 L, IBC 1000 L",ficha_tecnica:"",fds:"",exemplo:true}];
const SP="Spray 400 ml / 230 g",M="Molde de injeção",AL="Alimentício",O="Outra aplicação",EL="Eletroeletrônico",ST="Spray técnico",GX="Graxa",LM="Limpeza",AD="Aditivo e acessório";let N=0;
const mk=(nome,categoria,aplicacoes,eq,embalagens,iso)=>({id:"r"+(++N),nome,codigo:"",categoria,iso:iso||"",nlgi:"",aplicacoes,equipamentos:eq,especificacoes:"",embalagens,ficha_tecnica:"",fds:"",exemplo:false});
const EX=[
mk("Grease Lub Molde",ST,"Desmoldante com silicone.",[M],SP),
mk("Grease Lub Molde SS",ST,"Desmoldante sem silicone.",[M],SP),
mk("Grease Lub Molde SS não inflamável",ST,"Desmoldante sem silicone, não inflamável.",[M],SP),
mk("Grease Lub Molde 880",ST,"Desmoldante com silicone, não inflamável.",[M],SP),
mk("Grease Rust Free",ST,"Protetivo para moldes de injeção de plástico.",[M],SP),
mk("Grease Rust Free Incolor",ST,"Protetivo para moldes de injeção de plástico; incolor e não inflamável.",[M],SP),
mk("Desengripante Super",ST,"Desengripante não inflamável: desengripa, lubrifica e protege.",[O],SP),
mk("Foodlub Oil M 27/19",ST,"Desengripante atóxico.",[AL],"Spray 400 ml / 230 g"),
mk("Limpa Contatos Não Inflamável",LM,"Limpador instantâneo para componentes elétricos e eletrônicos.",[EL],SP),
mk("Limpa Contatos",LM,"Limpador instantâneo para componentes elétricos e eletrônicos.",[EL],SP),
mk("Clean Eco Citrus",LM,"Desengraxante (há versão desodorizada).",[O],SP),
mk("Clean Decarbonize Net",LM,"Descarbonizante.",[O],"Spray 400 ml"),
mk("Purge Clean ATK",LM,"Solução para purga de cilindros, para injetoras e extrusoras.",[M],"Frasco 1 L"),
mk("Foodlub Grease Paste White CM-Spray",GX,"Graxa atóxica em spray para colunas de molde de injeção, à seco.",[AL,M],SP),
mk("Grease Paste White",GX,"Lubrificante para montagem.",[O],SP),
mk("Foodlub Grease Teflonada",GX,"Graxa atóxica à base de teflon, não inflamável.",[AL],SP),
mk("Foodlub Grease",GX,"Graxa atóxica, não inflamável, para lubrificação em geral.",[AL],SP),
mk("Foodlub Grease Paste Spray",GX,"Lubrificante atóxico em spray para montagem de vedações.",[AL],SP),
mk("Grease Paste Color",GX,"Pasta cobreada, não inflamável.",[O],SP),
mk("Graxa Branca",GX,"Graxa multiviscosa de alta performance.",[O],"Spray 400 ml / 250 g"),
mk("Grease Paste 1833 EP",GX,"Pasta lubrificante.",[O],"Pote 1 kg"),
mk("Vaselina Sólida Atóxica",GX,"Vaselina sólida atóxica.",[AL],"Pote 1 kg"),
mk("Grease Teflon 7892",ST,"Lubrificante à base de teflon, não inflamável.",[O],SP),
mk("Grease Sil 200",ST,"Lubrificante à seco.",[O],SP),
mk("Ultra SMV",ST,"Lubrificante à seco.",[O],"Spray 400 ml / 250 g"),
mk("USI CUT-MAN","Fluido de usinagem","Óleo para rosqueamento, furação e alargamento.",["Usinagem"],"Lata"),
mk("Oil POE 68 EP","Óleo de compressor","Lubrificante POE; aplicação a confirmar na ficha técnica.",["Compressor"],"Frasco 1 L","68"),
mk("Oil Vac M 46","Outro","Lubrificante para bomba de vácuo.",[O],"Frasco 1 L","46"),
mk("Aditivo RM 137",AD,"Aditivo de tratamento bactericida.",[O],"Frasco 1 L"),
mk("Acessório 1965 (detector de vazamento UV)",AD,"Detector de vazamento ultravioleta para sistemas de ar condicionado.",[O],"Frasco 250 ml, Frasco 1 L"),
mk("Acessório 1965 Contraste UV (kit)",AD,"Detector de vazamento UV para ar condicionado, em caixa com frascos.",[O],"Caixa com frascos"),
mk("Pretinho de Pneu","Outro","Pretinho de pneu.",[O],"Lata")];
const CAT=[],have=new Set(EX.map(p=>p.nome.toLowerCase()));
const DM="Desmoldante",UT="Fluido de usinagem",OC="Óleo para corrente",OE="Óleo de engrenagens",OK="Óleo de compressor",X="Outro",RO="Rolamento",CO="Corrente",US="Usinagem";
const sec=(seg,rows)=>rows.forEach(r=>{if(have.has(r[0].toLowerCase()))return;have.add(r[0].toLowerCase());CAT.push(mk(r[0],r[1],(r[2]?r[2]+" ":"")+"(Setor: "+seg+")",r[3]||[O],""))});
sec("Todas as indústrias",[["Grease Steel",X,"Lubrificação de cabos de aço."],["Grease To Splash",X,"Antirrespingo para soldas, isento de silicone."],["Grease Belt Protect",X,"Protetor de correias."],["Grease Oil Chain",OC,"Lubrificante para corrente à base de MoS2.",[CO]],["Oil Synt Hi Bar",OK,"Lubrificante sintético para compressores. Não carboniza e proporciona lubrificação isenta de resíduos por períodos de 8.000 horas de trabalho.",["Compressor"]],["Grease Paste Coloidal",GX,"Pasta à base de cobre para impedir a corrosão e o emperramento de parafusos e fixações submetidas a altas temperaturas (também para canhão de injetoras).",[O,M]]]);
sec("Siderúrgica",[["Grease EP Synt KV-155",GX,"Graxa sintética para mancais dos rolos transportadores; temperatura de trabalho aproximada de 300 °C.",[RO]],["Oil EP Synt HT KV-246",OE,"Óleo sintético para redutores expostos a temperaturas elevadas.",["Redutor"]],["Oil EP Synt Chain KV-19",OC,"Óleo sintético para lubrificação de correntes.",[CO]],["Grease EP OB 54",GX,"Graxa à base de cobre para lubrificação de válvulas."]]);
sec("Têxtil",[["Oil Synt Chain R",OC,"Óleo sintético para correntes de ramas têxteis, expostas a elevadas temperaturas.",[CO]],["Grease EP A’Qua SS",GX,"Graxa semissintética resistente à lavagem de água dos rolamentos das barcas de lavagem.",[RO]],["Grease HR-F",ST,"Lubrificante seco em aerossol à base de MoS2, indicado para fusos."],["Grease EP Speed SS",GX,"Graxa semissintética para temperaturas elevadas. Indicada para ventiladores."]]);
sec("Papel",[["Grease EP A’Qua SS RT",GX,"Graxa semissintética para altas temperaturas e elevadas cargas, usada em secadoras de papéis."],["Oil Synt RT 124",X,"Óleo sintético para mancais de rolamentos das partes seca e úmida das secadoras de papéis.",[RO]]]);
sec("Borracha",[["Grease Lub BR",DM,"Desmoldante isento de silicone, possibilitando o reaproveitamento das aparas."]]);
sec("Embalagens",[["Oil Synt FLT",OC,"Óleo sintético para correntes das estufas de secagem de litografia de latas.",[CO]],["Grease EP GK",GX,"Graxa semissintética para as severas condições de trabalho das onduladeiras."]]);
sec("Forjaria",[["Fund Flo ALW",DM,"Desmoldante solúvel para fundições sob pressão em ligas de alumínio, sem grafite; diluição 1:60 conforme a geometria da peça."],["Fund Flo GW",DM,"Desmoldante solúvel em água para lubrificação de matrizes de metais ferrosos, resistente a alta temperatura."],["Fund Flo OC",DM,"Desmoldante totalmente isento de grafite. Para forja a quente em metais ferrosos, fácil desengraxe."]]);
sec("Cimento",[["Grease EP CIP",GX,"Graxa semissintética para fornos de calcinação."],["Grease EP TQW",GX,"Graxa sintética para resfriadores de grelha."]]);
sec("Alimentícia e farmacêutica (produtos atóxicos)",[["Foodlub Oil",OC,"Óleo sintético recomendado para lubrificação de correntes expostas a temperaturas elevadas.",[AL,CO]],["Foodlub Oil AR",X,"Óleo sintético recomendado para linha de ar, insolúvel em água e hidrorrepelente.",[AL]],["Foodlub Oil FG",ST,"Óleo sintético em aerossol para correntes, partes móveis e engrenagens.",[AL,CO]],["Foodlub Oil HB",OE,"Óleo sintético de diversas viscosidades indicado para redutores.",[AL,"Redutor"]],["Foodlub Oil HT",OK,"Óleo sintético de diversas viscosidades indicado para compressores.",[AL,"Compressor"]],["Foodlub Grease HL",GX,"Graxa atóxica para altas cargas.",[AL]],["Foodlub Grease Temp",GX,"Graxa atóxica para altas temperaturas.",[AL]],["Foodlub Grease Speed",GX,"Graxa atóxica para altas rotações.",[AL]],["Foodlub Grease Past",GX,"Graxa atóxica para montagens.",[AL]],["Clean Eco 97",LM,"Desengraxante atóxico e biodegradável para limpeza pesada em todos os materiais.",[AL]],["Clean Eco Duty",LM,"Desengraxante/limpador de múltiplas aplicações, alto rendimento, solúvel em água.",[AL]],["Clean Eco 27",LM,"Desengraxante evaporativo atóxico para limpeza pesada de peças e equipamentos.",[AL]]]);
sec("Plásticos",[["Grease Lub Molde PET",DM,"Desmoldante sem silicone.",[M]],["Grease Lub Molde PTFE",DM,"Desmoldante à base de teflon.",[M]]]);
sec("Usinagem, corte e retífica",[["USI CUT SS",UT,"Óleo solúvel semissintético para usinagem.",[US]],["USI CUT S",UT,"Óleo solúvel sintético, biodegradável.",[US]],["USI CUT FAR-ECO",UT,"Fluido para rosqueamento, furação e alargamento (ecológico).",[US]],["USI CUT FAR",UT,"Fluido para rosqueamento, furação e alargamento.",[US]],["Grease TM",GX,"Graxa para placa de torno e mandris.",[US]],["Oil GB",X,"Óleo para guias de barramentos.",[US]],["Oil Hidro","Óleo hidráulico","Óleo para sistemas hidráulicos.",["Sistema hidráulico"]],["USI CUT DE",UT,"Óleo altamente refinado para eletroerosão.",[US]]]);
sec("Eletroeletrônica",[["Grease Synt PTFE",GX,"Graxa sintética de silicone, resistente a altas temperaturas, contém teflon.",["Eletroeletrônico"]],["Grease Past DC",GX,"Pasta para montagem de transistor e diodos, acoplamento de conjuntos geradores de calor.",["Eletroeletrônico"]]]);
sec("Vidros",[["Grease Lub TR",DM,"Desmoldante totalmente sintético. Auxilia na produção de artefatos de vidro."],["Grease Lub PR",DM,"Na produção de garrafas térmicas, lubrifica as lâminas de centrifugação dos bulbos internos sem carbonizar."]]);
sec("Manutenção mecânica em geral",[["Grease EP",GX,"Graxa de múltiplas aplicações."],["Grease Flex KTS",GX,""],["Grease Flex KTRS",GX,"Graxa para alta rotação."],["Grease Flex K-TM21",GX,"Graxa de múltiplas aplicações."],["Grease Flex KTA",GX,"Graxa resistente à lavagem por água."],["Grease Flex KTTB",GX,"Graxa resistente a alta temperatura e carga."],["Grease Oil HT",OE,"Óleo semissintético para redutor.",["Redutor"]],["Grease Oil HB",OK,"Óleo semissintético para compressor.",["Compressor"]],["Grease Synt 330",GX,"Graxa siliconada."],["Grease Past Black",GX,"Pasta para montagem contendo alto teor de MoS2."],["Grease Adit EP","Aditivo e acessório","Aditivo."],["Grease Gear",GX,"Graxa para engrenagem aberta."]]);
sec("Estampagem, repuxo e dobra",[["DRA Oil 93",UT,"Óleo para estampagem de lâminas e chapas finas (motores elétricos, terminais e transformadores); evapora minutos após a estampagem, deixando filme protetor."],["DRA Oil 100 W",UT,"Óleo para operações severas de estampagem e repuxo."],["DRA Oil SP",UT,"Óleo evaporativo para estampagem de chapas finas de alumínio e dobra de tubos de cobre; serve para todos os metais, não deixa resíduos nem mancha, dispensa desengraxe."]]);
sec("Tratamento de superfície",[["Grease Detect Clean 1",LM,"Solvente para limpeza das peças."],["Grease Detect Red 2",X,"Líquido penetrante vermelho."],["Grease Detect White 3",X,"Revelador branco."]]);
const S={tab:"cat",q:"",cat:"",iso:"",nlgi:"",open:"",eq:{tipo:"",spec:"",temp:"",carga:"",agua:""},orc:[],cliente:"",prazo:"",edit:null,del:"",prods:null,nosave:false};

if(!Array.isArray(S.prods))S.prods=JSON.parse(JSON.stringify(EX.concat(CAT)));else try{if(!localStorage.getItem("cg_m3")){const ids=new Set(S.prods.map(p=>p.id));CAT.forEach(p=>ids.has(p.id)||S.prods.push(p));save();localStorage.setItem("cg_m3","1")}}catch(e){}
function save(){}
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const NI='<span class="ni">Não informado</span>';
const val=x=>(x&&String(x).trim())?esc(x):NI;
const safeUrl=u=>/^https?:\/\//i.test((u||"").trim())?esc(u.trim()):"";
const link=(u,t)=>safeUrl(u)?`<a class="btn sec" href="${safeUrl(u)}" target="_blank" rel="noopener">${t}</a>`:`<span class="btn off">${t}: ${NI}</span>`;
const embs=p=>(p.embalagens||"").split(",").map(x=>x.trim()).filter(Boolean);
const prod=id=>S.prods.find(p=>p.id===id);
const brl=n=>n.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
const num=x=>{const n=parseFloat(String(x).replace(",","."));return isNaN(n)?null:n};
function toast(t){const e=$("#toast");e.textContent=t;e.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove("on"),2200)}
function copy(text){const done=()=>toast("Copiado");try{navigator.clipboard.writeText(text).then(done,fb)}catch(e){fb()}
function fb(){const t=document.createElement("textarea");t.value=text;document.body.appendChild(t);t.select();try{document.execCommand("copy");done()}catch(e){toast("Selecione o texto e copie manualmente")}t.remove()}}
function tags(p){return `<span class="tag">${esc(p.categoria||"Outro")}</span>`+(p.iso?`<span class="tag">ISO VG ${esc(p.iso)}</span>`:"")+(p.nlgi?`<span class="tag">NLGI ${esc(p.nlgi)}</span>`:"")+(p.exemplo?`<span class="tag ex">EXEMPLO</span>`:"")}

/* NAV */
function nav(){const t=[["cat","Catálogo"],["eq","Equipamento"],["orc","Orçamento"+(S.orc.length?" ("+S.orc.length+")":"")],["cad","Cadastro"]];
$("#nav").innerHTML=t.map(x=>`<button class="${S.tab===x[0]?"on":""}" data-a="tab" data-i="${x[0]}">${x[1]}</button>`).join("")}
function go(t){S.tab=t;nav();({cat:vCat,eq:vEq,orc:vOrc,cad:vCad,conta:vConta})[t]();window.scrollTo(0,0)}

/* CATÁLOGO */
function uniq(k,numeric){const a=[...new Set(S.prods.map(p=>p[k]).filter(Boolean))];return a.sort((x,y)=>numeric?parseFloat(x)-parseFloat(y):x.localeCompare(y,"pt-BR"))}
function opts(a,sel,ph){return `<option value="">${ph}</option>`+a.map(x=>`<option ${x===sel?"selected":""}>${esc(x)}</option>`).join("")}
function vCat(){
const g=S.cat==="Graxa";
$("#app").innerHTML=`<input class="in" id="q" type="search" data-f="q" placeholder="Buscar por nome, código, equipamento ou aplicação" value="${esc(S.q)}">
<div class="row"><select data-s="cat">${opts(CATS,S.cat,"Todas as categorias")}</select>
${g?"":`<select data-s="iso">${opts(uniq("iso",1),S.iso,"Viscosidade ISO VG")}</select>`}
${S.cat&&!g?"":`<select data-s="nlgi">${opts(uniq("nlgi",1),S.nlgi,"Consistência NLGI")}</select>`}</div><div id="res"></div>`;list()}
function list(){
const q=S.q.toLowerCase().trim();
const r=S.prods.filter(p=>{
if(S.cat&&p.categoria!==S.cat)return false;
if(S.iso&&p.iso!==S.iso)return false;
if(S.nlgi&&p.nlgi!==S.nlgi)return false;
if(!q)return true;
return [p.nome,p.codigo,p.aplicacoes,p.especificacoes,(p.equipamentos||[]).join(" ")].join(" ").toLowerCase().includes(q)});
$("#res").innerHTML=`<p class="mu">${r.length} produto(s)</p>`+(r.map(p=>{
const o=S.open===p.id;
return `<div class="card"><div data-a="open" data-i="${p.id}" style="cursor:pointer"><h3>${esc(p.nome)}</h3><div class="mu">Código: ${val(p.codigo)}</div>${tags(p)}</div>`+(o?`<dl><dt>Aplicações</dt><dd>${val(p.aplicacoes)}</dd><dt>Equipamentos</dt><dd>${(p.equipamentos||[]).length?esc(p.equipamentos.join(", ")):NI}</dd><dt>Especificações</dt><dd>${val(p.especificacoes)}</dd><dt>Embalagens</dt><dd>${embs(p).length?esc(embs(p).join(" · ")):NI}</dd></dl>${link(p.ficha_tecnica,"Ficha técnica")}${link(p.fds,"FDS")}<button class="btn" data-a="addq" data-i="${p.id}">+ Adicionar ao orçamento</button>`:`<div class="mu">Toque para ver a ficha</div>`)+`</div>`}).join("")||`<div class="card ni">Nenhum produto encontrado.</div>`)}

/* EQUIPAMENTO */
function vEq(){const e=S.eq;
$("#app").innerHTML=`<label>Equipamento ou aplicação</label><div class="chips">${EQS.map(x=>`<button class="chip ${e.tipo===x?"on":""}" data-a="eqt" data-i="${x}">${x}</button>`).join("")}</div>
<label>Especificação exigida pelo fabricante</label><input class="in" data-e="spec" placeholder="Ex.: ISO 6743-4 HM (ou “nenhuma”, se não exige)" value="${esc(e.spec)}">
<label>Temperatura de trabalho (°C)</label><input class="in" type="number" inputmode="decimal" data-e="temp" placeholder="Ex.: 80" value="${esc(e.temp)}">
<label>Carga</label><div class="chips">${["Baixa","Média","Alta"].map(x=>`<button class="chip ${e.carga===x?"on":""}" data-a="eqc" data-i="${x}">${x}</button>`).join("")}</div>
<label>Contato com água</label><div class="chips">${["Não","Sim"].map(x=>`<button class="chip ${e.agua===x?"on":""}" data-a="eqa" data-i="${x}">${x}</button>`).join("")}</div><div id="eqres"></div>`;eqRes()}
function eqRes(){const e=S.eq,m=[];
if(!e.tipo)m.push("Equipamento ou aplicação");
if(!e.spec.trim())m.push("Especificação exigida pelo fabricante (ou “nenhuma”)");
if(e.temp==="")m.push("Temperatura de trabalho");
if(!e.carga)m.push("Carga");
if(!e.agua)m.push("Contato com água");
if(m.length){$("#eqres").innerHTML=`<div class="warn"><b>Antes de sugerir um produto, confirme:</b><ul>${m.map(x=>`<li>${x}</li>`).join("")}</ul></div>`;return}
const sp=e.spec.trim().toLowerCase(),sem=["nenhuma","nenhum","não","sem"].includes(sp);
const r=S.prods.filter(p=>(p.equipamentos||[]).includes(e.tipo));
const pts=["Confirmar na ficha técnica a faixa de temperatura e a compatibilidade com "+e.temp+" °C."];
if(e.carga==="Alta")pts.push("Carga alta: confirmar aditivação (EP/AW) na ficha técnica.");
if(e.agua==="Sim")pts.push("Contato com água: confirmar resistência à lavagem/demulsibilidade na ficha técnica.");
$("#eqres").innerHTML=`<h3>Produtos para avaliação (${r.length})</h3><div class="warn">Lista com base nos dados cadastrados. Isto não é recomendação nem equivalência: valide com a ficha técnica ou com a engenharia.<ul>${pts.map(x=>`<li>${x}</li>`).join("")}</ul></div>`+(r.map(p=>{
const hit=!sem&&(p.especificacoes+" "+p.aplicacoes).toLowerCase().includes(sp);
return `<div class="card"><h3>${esc(p.nome)}</h3><div class="mu">Código: ${val(p.codigo)}</div>${tags(p)}<p>${sem?"Fabricante não exige especificação.":hit?"A especificação informada aparece nos dados cadastrados. Confirmar na ficha técnica.":"A especificação informada <b>não aparece</b> nos dados cadastrados: confirmar com a ficha técnica ou a engenharia antes de indicar."}</p>${link(p.ficha_tecnica,"Ficha técnica")}<button class="btn" data-a="addq" data-i="${p.id}">+ Orçamento</button></div>`}).join("")||`<div class="card ni">Nenhum produto cadastrado para esta aplicação.</div>`)}

/* ORÇAMENTO */
function msg(){
if(!S.orc.length)return "";
let all=true,tot=0;
const L=S.orc.map((it,i)=>{const p=prod(it.pid)||{nome:"?",codigo:""};const pr=num(it.preco);
let s=`${i+1}) ${p.nome}${p.codigo?" ("+p.codigo+")":""} – ${it.emb||"embalagem a definir"} – Qtd: ${it.qtd}`;
if(pr!==null){s+=` – ${brl(pr)} cada = ${brl(pr*it.qtd)}`;tot+=pr*it.qtd}else all=false;return s});
return `Olá${S.cliente.trim()?", "+S.cliente.trim():""}! Segue o pré-orçamento da Comercial Grease:\n\n${L.join("\n")}`+(all?`\n\nTotal: ${brl(tot)}`:"")+(S.prazo.trim()?`\n\nPrazo: ${S.prazo.trim()}`:"")+"\n\nFico à disposição para qualquer dúvida técnica."}
function vOrc(){
$("#app").innerHTML=`<label>Cliente (opcional)</label><input class="in" data-f="cliente" value="${esc(S.cliente)}" placeholder="Nome do cliente">
<label>Adicionar produto</label><div class="row"><select id="np">${S.prods.map(p=>`<option value="${p.id}">${esc(p.nome)}</option>`).join("")}</select><button class="btn" data-a="qadd">+ Adicionar</button></div>
${S.orc.map((it,i)=>{const p=prod(it.pid);if(!p)return "";const em=embs(p);return `<div class="card"><h3>${esc(p.nome)}</h3><div class="q"><div class="full"><label>Embalagem</label><select data-o="${i}" data-k="emb">${em.length?em.map(x=>`<option ${x===it.emb?"selected":""}>${esc(x)}</option>`).join(""):`<option value="">Não informado</option>`}</select></div>
<div><label>Quantidade</label><div style="display:flex;gap:6px"><button class="btn sec" data-a="qm" data-i="${i}">−</button><b style="align-self:center;min-width:28px;text-align:center">${it.qtd}</b><button class="btn sec" data-a="qp" data-i="${i}">+</button></div></div>
<div><label>Preço unitário (R$, opcional)</label><input class="in" inputmode="decimal" data-o="${i}" data-k="preco" value="${esc(it.preco)}" placeholder="Em branco = omitir"></div></div><button class="btn dg" data-a="qd" data-i="${i}">Remover</button></div>`}).join("")||`<div class="card ni">Nenhum item. Adicione acima ou pelo catálogo.</div>`}
<label>Prazo (opcional)</label><input class="in" data-f="prazo" value="${esc(S.prazo)}" placeholder="Ex.: entrega em 5 dias úteis">
<label>Mensagem para o WhatsApp</label><textarea id="msg" style="min-height:220px" readonly>${esc(msg())}</textarea>
<button class="btn" data-a="cmsg">Copiar mensagem</button>`}

/* CADASTRO */
function vCad(){const p=S.edit;
$("#app").innerHTML=`<div class="warn"><b>Onde ficam os dados?</b> Só neste navegador e neste aparelho (armazenamento local). Não vão para servidor e <b>não aparecem em outro celular, iPad ou computador</b>; limpar os dados do navegador apaga o catálogo. Para levar a outro aparelho ou fazer backup, exporte o CSV e importe lá.${S.nosave?" <b>Atenção: o armazenamento está indisponível aqui; as alterações se perdem ao fechar.</b>":""}</div>`+(p?form(p):`<button class="btn" data-a="new">+ Novo produto</button>
${S.prods.map(x=>`<div class="card"><h3>${esc(x.nome)}</h3><div class="mu">${val(x.codigo)}</div>${tags(x)}<div><button class="btn sec" data-a="edit" data-i="${x.id}">Editar</button><button class="btn ${S.del===x.id?"dg":"sec"}" data-a="del" data-i="${x.id}">${S.del===x.id?"Confirmar exclusão":"Excluir"}</button></div></div>`).join("")}
<h3>Backup em CSV</h3><p class="mu">Separador “;”. Importar atualiza produtos com o mesmo id e adiciona os novos.</p>
<textarea id="csv" placeholder="O CSV aparece aqui. Cole um CSV para importar."></textarea>
<button class="btn" data-a="gen">Gerar CSV</button><button class="btn sec" data-a="ccsv">Copiar</button><button class="btn sec" data-a="imp">Importar do texto</button>
<label>Ou escolha um arquivo .csv</label><input class="in" type="file" accept=".csv,text/csv,text/plain" id="file">`)}
function form(p){const f=(id,l,v,ph)=>`<label>${l}</label><input class="in" id="f_${id}" value="${esc(v)}" placeholder="${ph||""}">`;
return `<h3>${p.nome?"Editar":"Novo"} produto</h3>${f("nome","Nome *",p.nome)}${f("codigo","Código",p.codigo)}
<label>Categoria</label><select id="f_categoria">${CATS.map(c=>`<option ${c===p.categoria?"selected":""}>${c}</option>`).join("")}</select>
<div class="row"><div>${f("iso","ISO VG (óleos)",p.iso,"Ex.: 46")}</div><div>${f("nlgi","NLGI (graxas)",p.nlgi,"Ex.: 2")}</div></div>
<label>Aplicações</label><textarea id="f_aplicacoes">${esc(p.aplicacoes)}</textarea>
<label>Equipamentos</label><div>${EQS.map(e=>`<label class="cb"><input type="checkbox" name="eqs" value="${e}" ${(p.equipamentos||[]).includes(e)?"checked":""}>${e}</label>`).join("")}</div>
<label>Especificações</label><textarea id="f_especificacoes">${esc(p.especificacoes)}</textarea>
${f("embalagens","Embalagens (separe por vírgula)",p.embalagens,"Balde 20 L, Tambor 200 L")}${f("ficha_tecnica","Link da ficha técnica",p.ficha_tecnica,"https://")}${f("fds","Link da FDS",p.fds,"https://")}
<label class="cb"><input type="checkbox" id="f_exemplo" ${p.exemplo?"checked":""}>Marcar como exemplo</label><div><button class="btn" data-a="save">Salvar</button><button class="btn sec" data-a="cancel">Cancelar</button></div>`}
function toCSV(){const q=x=>'"'+String(x==null?"":x).replace(/"/g,'""')+'"';
return [COLS.join(";")].concat(S.prods.map(p=>COLS.map(c=>q(c==="equipamentos"?(p[c]||[]).join("|"):c==="ficha_tecnica"?p.ficha_tecnica:c==="exemplo"?(p.exemplo?"sim":""):p[c])).join(";"))).join("\n")}
function parseCSV(t){t=t.replace(/^\uFEFF/,"");const d=t.split("\n")[0].includes(";")?";":",";const r=[];let row=[],c="",q=false;
for(let i=0;i<t.length;i++){const h=t[i];if(q){if(h=='"'){if(t[i+1]=='"'){c+='"';i++}else q=false}else c+=h}
else if(h=='"')q=true;else if(h===d){row.push(c);c=""}else if(h=="\n"||h=="\r"){if(h=="\r"&&t[i+1]=="\n")i++;row.push(c);c="";r.push(row);row=[]}else c+=h}
if(c||row.length){row.push(c);r.push(row)}return r.filter(x=>x.some(y=>y.trim()))}
function importCSV(t){const r=parseCSV(t);if(r.length<2){toast("CSV vazio ou inválido");return}
const h=r[0].map(x=>x.trim().toLowerCase());if(!h.includes("nome")){toast("Coluna “nome” não encontrada");return}
let n=0;r.slice(1).forEach(row=>{const o={};h.forEach((k,i)=>o[k]=(row[i]||"").trim());if(!o.nome)return;
const p={id:o.id||"p"+Date.now()+n,nome:o.nome,codigo:o.codigo||"",categoria:CATS.includes(o.categoria)?o.categoria:"Outro",iso:o.iso||"",nlgi:o.nlgi||"",aplicacoes:o.aplicacoes||"",equipamentos:(o.equipamentos||"").split("|").map(x=>x.trim()).filter(x=>EQS.includes(x)),especificacoes:o.especificacoes||"",embalagens:o.embalagens||"",ficha_tecnica:o.ficha_tecnica||"",fds:o.fds||"",exemplo:/^(sim|true|1)$/i.test(o.exemplo||"")};
const i=S.prods.findIndex(x=>x.id===p.id);if(i>=0)S.prods[i]=p;else S.prods.push(p);n++});
save();toast(n+" produto(s) importado(s)");vCad()}

/* EVENTOS */
const A={
tab:i=>go(i),
open:i=>{S.open=S.open===i?"":i;list()},
addq:i=>{const p=prod(i);S.orc.push({pid:i,emb:embs(p)[0]||"",qtd:1,preco:""});nav();toast("Adicionado ao orçamento")},
eqt:i=>{S.eq.tipo=i;vEq()},eqc:i=>{S.eq.carga=i;vEq()},eqa:i=>{S.eq.agua=i;vEq()},
qadd:()=>{const i=$("#np").value;if(i){S.orc.push({pid:i,emb:embs(prod(i))[0]||"",qtd:1,preco:""});nav();vOrc()}},
qp:i=>{S.orc[i].qtd++;vOrc()},qm:i=>{if(S.orc[i].qtd>1)S.orc[i].qtd--;vOrc()},qd:i=>{S.orc.splice(i,1);nav();vOrc()},
cmsg:()=>S.orc.length?copy(msg()):toast("Adicione itens primeiro"),
new:()=>{S.edit={id:"p"+Date.now(),nome:"",codigo:"",categoria:CATS[0],iso:"",nlgi:"",aplicacoes:"",equipamentos:[],especificacoes:"",embalagens:"",ficha_tecnica:"",fds:"",exemplo:false};vCad()},
edit:i=>{S.edit=JSON.parse(JSON.stringify(prod(i)));vCad()},
cancel:()=>{S.edit=null;vCad()},
del:i=>{if(S.del===i){S.prods=S.prods.filter(p=>p.id!==i);S.orc=S.orc.filter(o=>o.pid!==i);S.del="";save();nav();toast("Produto excluído")}else S.del=i;vCad()},
save:()=>{const g=k=>$("#f_"+k).value.trim();if(!g("nome")){toast("Informe o nome do produto");return}
const p={id:S.edit.id,exemplo:$("#f_exemplo").checked,equipamentos:[...document.querySelectorAll('[name=eqs]:checked')].map(x=>x.value)};
["nome","codigo","categoria","iso","nlgi","aplicacoes","especificacoes","embalagens","ficha_tecnica","fds"].forEach(k=>p[k]=g(k));
const i=S.prods.findIndex(x=>x.id===p.id);if(i>=0)S.prods[i]=p;else S.prods.push(p);save();S.edit=null;toast("Produto salvo");vCad()},
gen:()=>{$("#csv").value=toCSV()},
ccsv:()=>{const t=$("#csv").value||toCSV();$("#csv").value=t;copy(t)},
imp:()=>importCSV($("#csv").value)};
document.addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(b&&A[b.dataset.a])A[b.dataset.a](b.dataset.i)});
document.addEventListener("input",e=>{const t=e.target,d=t.dataset;
if(d.f){S[d.f]=t.value;if(d.f==="q")list();else{const m=$("#msg");if(m)m.value=msg()}}
if(d.e){S.eq[d.e]=t.value;eqRes()}
if(d.o!==undefined){S.orc[d.o][d.k]=t.value;const m=$("#msg");if(m)m.value=msg()}});
document.addEventListener("change",e=>{const t=e.target,d=t.dataset;
if(d.s){S[d.s]=t.value;d.s==="cat"?vCat():list()}
if(d.o!==undefined){S.orc[d.o][d.k]=t.value;const m=$("#msg");if(m)m.value=msg()}
if(t.id==="file"&&t.files[0]){const r=new FileReader();r.onload=()=>importCSV(String(r.result));r.readAsText(t.files[0],"utf-8")}});
/* setores, fotos, carrinho */
const IMG={"Grease Rust Free Incolor": "assets/img/produtos/grease-rust-free-incolor.webp", "Desengripante Super": "assets/img/produtos/desengripante-super.webp", "Foodlub Oil M 27/19": "assets/img/produtos/foodlub-oil-m-27-19.webp", "Limpa Contatos Não Inflamável": "assets/img/produtos/limpa-contatos-nao-inflamavel.webp", "Limpa Contatos": "assets/img/produtos/limpa-contatos.jpg", "Grease Lub Molde": "assets/img/produtos/grease-lub-molde.webp", "Grease Lub Molde SS": "assets/img/produtos/grease-lub-molde-ss.webp", "Grease Lub Molde SS não inflamável": "assets/img/produtos/grease-lub-molde-ss-nao-inflamavel.webp", "Grease Rust Free": "assets/img/produtos/grease-rust-free.webp", "Grease Lub Molde 880": "assets/img/produtos/grease-lub-molde-880.webp", "Clean Eco Citrus": "assets/img/produtos/clean-eco-citrus.webp", "Foodlub Grease Paste White CM-Spray": "assets/img/produtos/foodlub-grease-paste-white-cm-spray.webp", "Grease Paste White": "assets/img/produtos/grease-paste-white.webp", "Foodlub Grease Teflonada": "assets/img/produtos/foodlub-grease-teflonada.webp", "Foodlub Grease": "assets/img/produtos/foodlub-grease.webp", "Grease Sil 200": "assets/img/produtos/grease-sil-200.webp", "Graxa Branca": "assets/img/produtos/graxa-branca.webp", "Grease Teflon 7892": "assets/img/produtos/grease-teflon-7892.webp", "Grease Paste Color": "assets/img/produtos/grease-paste-color.webp", "Ultra SMV": "assets/img/produtos/ultra-smv.webp", "Foodlub Grease Paste Spray": "assets/img/produtos/foodlub-grease-paste-spray.webp", "Clean Decarbonize Net": "assets/img/produtos/clean-decarbonize-net.webp", "Acessório 1965 (detector de vazamento UV)": "assets/img/produtos/acessorio-1965-detector-de-vazamento-uv.jpg", "Acessório 1965 Contraste UV (kit)": "assets/img/produtos/acessorio-1965-contraste-uv-kit.jpg", "Purge Clean ATK": "assets/img/produtos/purge-clean-atk.jpg", "Oil POE 68 EP": "assets/img/produtos/oil-poe-68-ep.jpg", "Oil Vac M 46": "assets/img/produtos/oil-vac-m-46.jpg", "Aditivo RM 137": "assets/img/produtos/aditivo-rm-137.jpg", "Pretinho de Pneu": "assets/img/produtos/pretinho-de-pneu.jpg", "USI CUT-MAN": "assets/img/produtos/usi-cut-man.jpg", "Grease Paste 1833 EP": "assets/img/produtos/grease-paste-1833-ep.jpg", "Vaselina Sólida Atóxica": "assets/img/produtos/vaselina-solida-atoxica.jpg"};S.set="";
const SET=["Todas as indústrias","Siderúrgica","Têxtil","Papel","Borracha","Embalagens","Cimento","Alimentícia e farmacêutica","Plásticos","Usinagem, corte e retífica","Eletroeletrônica","Vidros","Forjaria","Manutenção mecânica em geral","Estampagem, repuxo e dobra","Tratamento de superfície","Desengraxantes industriais"];
const PL="Plásticos",AF="Alimentícia e farmacêutica",MM="Manutenção mecânica em geral",DI="Desengraxantes industriais",EE="Eletroeletrônica";
const XS={"Grease Lub Molde":[PL],"Grease Lub Molde SS":[PL],"Grease Lub Molde SS não inflamável":[PL],"Grease Lub Molde 880":[PL],"Grease Rust Free":[PL],"Grease Rust Free Incolor":[PL],"Purge Clean ATK":[PL],"Grease Paste White":[PL],"Grease Paste Coloidal":[PL],"Foodlub Grease Paste White CM-Spray":[AF,PL],"Desengripante Super":[MM],"Foodlub Oil M 27/19":[AF],"Limpa Contatos Não Inflamável":[EE],"Limpa Contatos":[EE],"Clean Eco Citrus":[DI],"Clean Decarbonize Net":[DI],"Clean Eco 97":[DI],"Clean Eco Duty":[DI],"Clean Eco 27":[DI],"Foodlub Grease Teflonada":[AF],"Foodlub Grease":[AF],"Foodlub Grease Paste Spray":[AF],"Vaselina Sólida Atóxica":[AF],"Grease Paste Color":[SET[0]],"Graxa Branca":[MM],"Grease Teflon 7892":[MM],"Grease Sil 200":[MM],"Ultra SMV":[MM],"USI CUT-MAN":[SET[9]]};
function derive(p){const s=new Set(),m=(p.aplicacoes||"").match(/\(Setor: (.*)\)\s*$/);SET.forEach(x=>{if(m&&m[1].startsWith(x))s.add(x)});(XS[p.nome]||[]).forEach(x=>s.add(x));return [...s]}
S.prods.forEach(p=>{if(!Array.isArray(p.setores))p.setores=derive(p)});save();
const cartN=()=>S.orc.reduce((a,o)=>a+o.qtd,0);
function nav(){const t=[["cat","Catálogo"],["eq","Equipamento"],["orc","Carrinho"+(S.orc.length?" ("+cartN()+")":"")],["cad","Cadastro"]];
$("#nav").innerHTML=t.map(x=>`<button class="${S.tab===x[0]?"on":""}" data-a="tab" data-i="${x[0]}">${x[1]}</button>`).join("")}
function drawSet(){const c=k=>S.prods.filter(p=>k==="Outros"?!(p.setores||[]).length:(p.setores||[]).includes(k)).length;
$("#sc").innerHTML=["",...SET,"Outros"].map(k=>`<button class="chip ${S.set===k?"on":""}" data-a="setor" data-i="${k}">${k||"Todos"} (${k?c(k):S.prods.length})</button>`).join("")}
function vCat(){const g=S.cat==="Graxa";
$("#app").innerHTML=`<input class="in" type="search" data-f="q" placeholder="Buscar por nome, código, equipamento ou aplicação" value="${esc(S.q)}"><label>Escolha o seu setor</label><div class="chips sc" id="sc"></div><div class="row"><select data-s="cat">${opts(CATS,S.cat,"Todas as categorias")}</select>${g?"":`<select data-s="iso">${opts(uniq("iso",1),S.iso,"Viscosidade ISO VG")}</select>`}${S.cat&&!g?"":`<select data-s="nlgi">${opts(uniq("nlgi",1),S.nlgi,"Consistência NLGI")}</select>`}</div><div id="res"></div>`;drawSet();list()}
function list(){const q=S.q.toLowerCase().trim();
const r=S.prods.filter(p=>{const st=p.setores||[];if(S.set&&(S.set==="Outros"?st.length:!st.includes(S.set)))return false;
if(S.cat&&p.categoria!==S.cat||S.iso&&p.iso!==S.iso||S.nlgi&&p.nlgi!==S.nlgi)return false;
return !q||[p.nome,p.codigo,p.aplicacoes,p.especificacoes,(p.equipamentos||[]).join(" ")].join(" ").toLowerCase().includes(q)});
if(!(S.set||S.cat||S.iso||S.nlgi||q)){$("#res").innerHTML='<div class="hint">Escolha um segmento acima ou use a busca para ver os produtos.</div>';return}$("#res").innerHTML=`<p class="mu">${r.length} produto(s). Toque na foto para adicionar ao carrinho.</p><div class="grid">`+r.slice(0,S.pl).map(p=>{const o=S.open===p.id,n=(S.orc.find(x=>x.pid===p.id)||{}).qtd||0;
return `<div class="pc" ${o?'style="grid-column:1/-1"':""}><div class="ph" data-a="addq" data-i="${p.id}">${IMG[p.nome]?`<img loading="lazy" src="${IMG[p.nome]}" alt="${esc(p.nome)}">`:`<div class="noimg">${esc(p.nome.slice(0,2).toUpperCase())}</div>`}</div><div class="pn">${esc(p.nome)}</div><div class="pd">${esc((p.aplicacoes||"").replace(/\s*\(Setor: .*\)\s*$/,""))}</div><div>${tags(p)}</div>${n?`<div class="st"><button class="sb" data-a="cq" data-i="${p.id}:-1">−</button><b>${n}</b><button class="sb" data-a="cq" data-i="${p.id}:1">+</button></div>`:`<button class="btn" data-a="addq" data-i="${p.id}">+ Carrinho</button>`}<button class="btn sec" data-a="open" data-i="${p.id}">${o?"Fechar ficha":"Ficha"}</button>`+(o?`<dl><dt>Código</dt><dd>${val(p.codigo)}</dd><dt>Aplicações</dt><dd>${val(p.aplicacoes)}</dd><dt>Setores</dt><dd>${(p.setores||[]).length?esc(p.setores.join(", ")):NI}</dd><dt>Equipamentos</dt><dd>${(p.equipamentos||[]).length?esc(p.equipamentos.join(", ")):NI}</dd><dt>Especificações</dt><dd>${val(p.especificacoes)}</dd><dt>Embalagens</dt><dd>${embs(p).length?esc(embs(p).join(" · ")):NI}</dd></dl>${link(p.ficha_tecnica,"Ficha técnica")}${link(p.fds,"FDS")}`:"")+`</div>`}).join("")+`</div>`+(r.length>S.pl?`<button class="btn sec" data-a="maisp">Ver mais produtos (${r.length-S.pl})</button>`:"")}
A.addq=i=>{const p=prod(i),x=S.orc.find(o=>o.pid===i);if(x)x.qtd++;else S.orc.push({pid:i,emb:embs(p)[0]||"",qtd:1,preco:""});nav();toast(p.nome+" no carrinho ("+cartN()+")");if(S.tab==="cat")list()};
A.setor=i=>{S.set=i;drawSet();list()};
const _f=form;form=p=>_f(p).replace('<label class="cb"><input type="checkbox" id="f_exemplo"',`<label>Setores (cliente indústria)</label><div>${SET.map(e=>`<label class="cb"><input type="checkbox" name="sets" value="${e}" ${(p.setores||[]).includes(e)?"checked":""}>${e}</label>`).join("")}</div><label class="cb"><input type="checkbox" id="f_exemplo"`);
const _sv=A.save;A.save=()=>{const sel=[...document.querySelectorAll("[name=sets]:checked")].map(x=>x.value),id=S.edit&&S.edit.id;_sv();const p=prod(id);if(p){p.setores=sel;save()}};
const _ic=importCSV;importCSV=t=>{_ic(t);S.prods.forEach(p=>{if(!Array.isArray(p.setores))p.setores=derive(p)});save()};

/* loja do cliente: carrinho com +/-, dados do cliente e pedido por WhatsApp */
const ZAP="5535988632564";/* DDI+DDD+número, ex.: 5511999999999 */
S.cli={nome:"",emp:"",doc:"",tel:"",mail:"",end:"",obs:""};
function nav(){const n=cartN();$("#nav").innerHTML=[["cat","Catálogo"],["orc","Carrinho"+(n?" ("+n+")":"")]].map(x=>`<button class="${S.tab===x[0]?"on":""}" data-a="tab" data-i="${x[0]}">${x[1]}</button>`).join("")}
function thumb(p){return IMG[p.nome]?`<img loading="lazy" src="${IMG[p.nome]}" alt="">`:`<div class="noimg" style="width:56px;height:56px;font-size:18px">${esc(p.nome.slice(0,2).toUpperCase())}</div>`}
const okCli=()=>S.cli.nome.trim()&&S.cli.tel.trim();
function msg(){if(!S.orc.length)return "";const c=S.cli;
return "*Novo pedido – Comercial Grease*\n\n"+S.orc.map((it,i)=>{const p=prod(it.pid)||{nome:"?"};return `${i+1}) ${p.nome}${it.emb?" – "+it.emb:""} – Qtd: ${it.qtd}`}).join("\n")+`\n\n*Cliente:* ${c.nome}${c.emp?" ("+c.emp+")":""}\n${c.doc?"CNPJ/CPF: "+c.doc+"\n":""}Contato: ${c.tel}${c.mail?"\nE-mail: "+c.mail:""}${c.end?"\nEntrega: "+c.end:""}${c.obs?"\nObs.: "+c.obs:""}`}
function zapUp(){const a=$("#zap");if(a){a.href="https://wa.me/"+ZAP+"?text="+encodeURIComponent(msg());a.style.opacity=okCli()?1:.5;const e=$("#eml");if(e)e.href=ml("Novo pedido – Comercial Grease",msg().replace(/\*/g,""))}}
function vOrc(){const c=S.cli;
$("#app").innerHTML=`<h2 style="margin:4px 0 10px">Seu carrinho</h2>`+(S.orc.map((it,i)=>{const p=prod(it.pid);if(!p)return "";const em=embs(p);
return `<div class="card ci"><div class="ct">${thumb(p)}</div><div style="flex:1"><b>${esc(p.nome)}</b>${em.length>1?`<select data-o="${i}" data-k="emb">${em.map(x=>`<option ${x===it.emb?"selected":""}>${esc(x)}</option>`).join("")}</select>`:(em[0]?`<div class="mu">${esc(em[0])}</div>`:"")}<div class="st"><button class="sb" data-a="qm" data-i="${i}">−</button><b>${it.qtd}</b><button class="sb" data-a="qp" data-i="${i}">+</button><button class="btn sec" data-a="qd" data-i="${i}">Remover</button></div></div></div>`}).join("")||`<div class="card">Seu carrinho está vazio. Volte ao catálogo e toque nos produtos.</div>`)+
(S.orc.length?`<h3>Seus dados</h3>`+[["nome","Nome *"],["emp","Empresa"],["doc","CNPJ/CPF"],["tel","WhatsApp / telefone *"],["mail","E-mail"],["end","Cidade/UF e endereço de entrega"]].map(([k,l])=>`<label>${l}</label><input class="in" data-c="${k}" value="${esc(c[k])}">`).join("")+`<label>Observações</label><textarea data-c="obs">${esc(c.obs)}</textarea><a id="zap" class="btn" target="_blank" rel="noopener" href="#">Enviar pedido pelo WhatsApp</a><a id="eml" class="btn sec" href="#">Enviar por e-mail</a><button class="btn sec" data-a="cmsg">Copiar pedido</button><p class="mu">Preços, prazo e forma de pagamento são confirmados pela nossa equipe após o recebimento do pedido.</p>`:"");zapUp()}
A.qp=i=>{S.orc[i].qtd++;nav();vOrc()};
A.qm=i=>{if(S.orc[i].qtd>1)S.orc[i].qtd--;else S.orc.splice(i,1);nav();vOrc()};
A.cq=i=>{const[id,d]=i.split(":"),k=S.orc.findIndex(o=>o.pid===id);if(k<0)return;S.orc[k].qtd+=+d;if(S.orc[k].qtd<1)S.orc.splice(k,1);nav();list()};
A.cmsg=()=>okCli()?copy(msg()):toast("Preencha nome e telefone");
document.addEventListener("input",e=>{const k=e.target.dataset.c;if(k){S.cli[k]=e.target.value;zapUp()}});
document.addEventListener("click",e=>{if(e.target.closest("#zap,#eml")&&!okCli()){e.preventDefault();toast("Preencha nome e telefone")}});

/* site estilo vitrine: hero, segmentos, produtos, quem somos, contato */
const TEL="(35) 3713-3534",TELH="tel:+553537133534";
const cnt=k=>S.prods.filter(p=>(p.setores||[]).includes(k)).length;
function nav(){const n=cartN(),t=[["top","Início"],["seg","Segmentos"],["prod","Produtos"],["ved","Vedações"],["sobre","Quem somos"],["cont","Contato"],["duv","Dúvidas"],["conta",logged()?"Minha conta":"Entrar"]];
$("#nav").innerHTML=t.map(x=>`<button data-a="go" data-i="${x[0]}">${x[1]}</button>`).join("")+`<button class="cart ${S.tab==="orc"?"on":""}" data-a="go" data-i="cart">Carrinho${n?" ("+n+")":""}</button>`}
A.go=i=>{if(i==="cart"){go("orc");return}if(i==="conta"){go("conta");return}if(S.tab!=="cat")go("cat");const m={top:"#hero",seg:"#seg",prod:"#prod",sobre:"#sobre",cont:"#cont",duv:"#duv",ved:"#ved"};setTimeout(()=>{const e=$(m[i]);e&&e.scrollIntoView({behavior:"smooth"})},40)};
A.setor=i=>{S.set=S.set===i?"":i;S.pl=8;vCat();setTimeout(()=>$("#prod").scrollIntoView({behavior:"smooth"}),40)};
function vCat(){const g=S.cat==="Graxa";
$("#app").innerHTML=`<section id="hero" class="hero bl" data-a="drip"><div class="hbg"><span class="b1 spin">${BRG()}</span><span class="b2 spin r">${BRG()}</span></div><div class="hc"><div class="lw" id="lw"><img class="lg" src="${$("header img").src}" alt="Comercial Grease"><i class="dr"></i><i class="sp"></i></div><h1>Soluções em lubrificantes para a sua indústria</h1><p>Mais de 20 anos de mercado · Atendimento técnico e comercial especializado</p><button class="btn" data-a="go" data-i="prod">Ver produtos</button><a class="btn sec w" href="${TELH}">Ligar ${TEL}</a></div></section>
<div class="band bl"><div><b>+<u id="n20">20</u> anos</b><span>de mercado</span></div><div><b>Equipe técnica e comercial</b><span>especializada</span></div><div><b>Sob medida</b><span>desenvolvimento de novos produtos</span></div></div>
<h2 class="sh" id="lab">Laboratório <b>técnico</b></h2><div class="labx"><div class="tabs"><button class="tb on" data-a="lt" data-i="0">Rolamento</button><button class="tb" data-a="lt" data-i="1">Assistente de escolha</button></div>
<div class="tp on" id="t0"><div class="bw"><div id="bs" class="spin">${BRG()}</div></div><div><label>Rotação: <b id="rv">50</b>%</label><input type="range" id="rpm" min="0" max="100" value="50"><label>Carga: <b id="lv">40</b>%</label><input type="range" id="ld" min="0" max="100" value="40">
<svg class="gauge" viewBox="0 0 120 74"><path d="M10 60A50 50 0 0 1 44.55 12.45" stroke="#2e9b5b"/><path d="M44.55 12.45A50 50 0 0 1 89.39 19.55" stroke="#f2a900"/><path d="M89.39 19.55A50 50 0 0 1 110 60" stroke="#d71920"/><g id="nd"><line x1="60" y1="60" x2="60" y2="20" stroke="currentColor" stroke-width="3"/></g><circle cx="60" cy="60" r="5" fill="currentColor"/></svg>
<div class="mu">Índice de atrito e calor: <b id="tv">0</b></div><label>Atrito</label><div class="meter"><span id="fm"></span></div><label>Desgaste acumulado</label><div class="meter"><span id="wr"></span></div><span id="st" class="badge ok2">Operação estável</span>
<div><button class="btn" data-a="lub" id="lb">Lubrificar</button><button class="btn sec" data-a="rst">Reiniciar</button></div><p id="ft" class="mu"></p><p class="mu">Simulação ilustrativa.</p></div></div>
<div class="tp" id="t2"><div><label>Equipamento ou aplicação</label><select id="a_e" data-as><option>Todos</option>${EQS.map(x=>`<option>${x}</option>`).join("")}</select><label>Ambiente</label><select id="a_a" data-as><option value="Normal">Seco ou normal</option><option value="Água">Com água ou umidade</option><option value="Alimentícia">Indústria alimentícia</option></select><label>Temperatura de trabalho</label><select id="a_t" data-as><option>Normal</option><option>Alta</option></select></div><div id="as"></div></div></div>
<h2 class="sh" id="seg">Navegue pelos <b>segmentos</b></h2><div class="segs">${SET.slice(0,S.sn).map(k=>`<button class="seg ${S.set===k?"on":""}" data-a="setor" data-i="${k}">${segArt(k)}<b>${k}</b><span>${cnt(k)} produto(s)</span></button>`).join("")}</div>
${S.sn<SET.length?`<button class="btn sec" data-a="segmais">Ver todos os segmentos (${SET.length-S.sn} restantes)</button>`:""}<h2 class="sh" id="prod">Nossos <b>produtos</b></h2>
${S.set?`<div class="pill">Segmento: <b>${esc(S.set)}</b> <button class="btn sec" data-a="setor" data-i="">Limpar</button></div>`:""}
<input class="in" type="search" data-f="q" placeholder="Buscar produto ou aplicação" value="${esc(S.q)}">
<div class="row"><select data-s="cat">${opts(CATS,S.cat,"Todas as categorias")}</select>${g?"":`<select data-s="iso">${opts(uniq("iso",1),S.iso,"Viscosidade ISO VG")}</select>`}${S.cat&&!g?"":`<select data-s="nlgi">${opts(uniq("nlgi",1),S.nlgi,"Consistência NLGI")}</select>`}</div><div id="res"></div>
<h2 class="sh">Como <b>comprar</b></h2><div class="steps"><div><i>1</i><b>Escolha</b><span>Navegue por segmento ou busque o produto.</span></div><div><i>2</i><b>Monte o carrinho</b><span>Ajuste quantidades e embalagens.</span></div><div><i>3</i><b>Envie o pedido</b><span>Nossa equipe confirma preço, prazo e pagamento.</span></div></div>
<h2 class="sh" id="ved">Vedações e <b>anéis</b></h2><p class="abt">Fabricamos anéis O’Ring e demais vedações sob medida, de acordo com o que o cliente deseja e com o que cada máquina exige: medidas, material, dureza e condições de trabalho, como pressão, temperatura e fluido.</p><div class="vt"><div><svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="32" r="20"/><circle cx="32" cy="32" r="12"/></svg><b>Anéis O’Ring</b><span>Vedação estática ou dinâmica em canais, para fluidos e gases.</span></div><div><svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="32" r="22"/><circle cx="32" cy="32" r="10"/><path d="M32 10v12"/></svg><b>Retentores</b><span>Vedam eixos rotativos, retendo o lubrificante e barrando contaminantes.</span></div><div><svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 44h40M12 20h40M20 20v24M44 20v24"/></svg><b>Vedadores</b><span>Perfis e gaxetas para hastes, êmbolos e flanges.</span></div><div><svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M8 32c8-16 16-16 24 0s16 16 24 0M8 50h48M8 14h48"/></svg><b>Membranas</b><span>Vedação flexível para válvulas e bombas de diafragma.</span></div><div><svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="22" y="8" width="20" height="30" rx="2"/><path d="M14 38h36v8H14zM32 46v12"/></svg><b>Êmbolos</b><span>Conjuntos de êmbolo para cilindros e sistemas hidráulicos.</span></div></div><div class="labx"><div class="tabs"><button class="vtb on" data-a="vt" data-i="0">Simulador de vedação</button><button class="vtb" data-a="vt" data-i="1">Orçamento sob medida</button></div>
<div class="vp on"><svg id="vsv" viewBox="0 0 360 200"><defs><pattern id="ht" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 8L8 0" stroke="#5d6772" stroke-width="1"/></pattern></defs><rect x="20" y="130" width="320" height="56" fill="#8b96a0"/><rect x="20" y="130" width="320" height="56" fill="url(#ht)"/><rect id="vtp" x="20" y="48" width="320" height="50" fill="#a3adb6"/><rect id="vfl" x="190" y="98" width="150" height="32" fill="#2f7fd1" opacity=".4"/><ellipse id="vo" cx="180" cy="114" rx="25" ry="16" fill="#d71920" stroke="#7a0b10" stroke-width="2"/><g class="lk" fill="#e08a00"><circle cx="150" cy="122" r="3.5"/><circle cx="150" cy="118" r="3"/><circle cx="150" cy="124" r="3"/></g><text x="265" y="196" font-size="11" fill="currentColor" text-anchor="middle">Lado pressurizado</text><text x="75" y="196" font-size="11" fill="currentColor" text-anchor="middle">Lado externo</text></svg>
<div><label>Compressão do anel: <b id="vcv">20</b>%</label><input type="range" id="vc" min="0" max="45" value="20"><div class="zb"><i style="width:22.2%;background:#d71920"></i><i style="width:11.1%;background:#f2a900"></i><i style="width:22.2%;background:#2e9b5b"></i><i style="width:11.1%;background:#f2a900"></i><i style="width:33.4%;background:#d71920"></i><u id="vmk"></u></div>
<label>Pressão do fluido: <b id="vpv">30</b> bar</label><input type="range" id="vpr" min="0" max="100" value="30"><label>Material</label><select id="vm"><option>NBR</option><option>FKM</option><option>EPDM</option><option>Silicone</option></select><label>Dureza (Shore A)</label><select id="vh"><option>70</option><option>90</option></select><span id="vst" class="badge ok2">Compressão dentro da faixa ideal</span><p id="vmt" class="mu"></p><p class="mu">Simulação ilustrativa; faixas e valores dependem do projeto de cada aplicação.</p></div></div>
<div class="vp"><div><label>Tipo de vedação</label><select class="pill" id="v_t"><option>Anel O’Ring</option><option>Retentor</option><option>Vedador / gaxeta</option><option>Membrana</option><option>Êmbolo</option><option>Outro</option></select><input class="pill" id="v_q" placeholder="Quantidade"></div><div><textarea class="pill" id="v_a" placeholder="Onde será usado? (equipamento, fluido, temperatura...)"></textarea><div class="g2"><input class="pill" id="v_n" placeholder="Seu nome"><input class="pill" id="v_f" placeholder="Telefone"></div><a id="vw" class="btn" target="_blank" rel="noopener" href="#">Enviar pelo WhatsApp</a><a id="ve" class="btn sec" href="#">Enviar por e-mail</a><p class="mu">Nossa equipe técnica define medidas e material com você. Se puder, envie uma foto ou a peça antiga.</p></div></div></div>
<h2 class="sh" id="sobre">Quem <b>somos</b></h2><p class="abt">A Comercial Grease tem mais de 20 anos de mercado e conta com departamentos técnico e comercial especializados para atender às diversas exigências do setor industrial. Nossa política é voltada ao desenvolvimento de novos produtos sob medida para a condição específica de trabalho de cada cliente.</p><div class="steps"><div><b>+20 anos</b><span>de mercado</span></div><div><b>Poços de Caldas – MG</b><span>Rua Pindorama, 287 · Jardim Paraíso</span></div><div><b>Equipe técnica e comercial</b><span>para as exigências do setor industrial</span></div></div>
<h2 class="sh" id="duv">Tire suas <b>dúvidas</b></h2><div class="faq"><details open><summary>Como saber qual produto serve para o meu equipamento?</summary><p>Cada equipamento possui uma necessidade própria de lubrificação, definida pelo fabricante: tipo de lubrificante (óleo ou graxa), viscosidade (ISO VG/SAE), consistência (NLGI), tipo de espessante, aditivação e faixa de temperatura. Aplicar uma graxa ou um óleo que não foi desenvolvido para a sua máquina é perigoso: o filme lubrificante pode ser insuficiente, o atrito e o calor aumentam, vedações podem ser atacadas e rolamentos, engrenagens e outras peças podem ser danificados.</p><p>Antes de comprar, informe à nossa equipe o equipamento, a especificação do fabricante, a temperatura, a carga, a rotação e o ambiente de trabalho (água, poeira, contato com alimentos). Nossos técnicos analisam cada caso e indicam o produto adequado.</p></details>
<details><summary>Por que a viscosidade e a consistência são tão importantes?</summary><p>A viscosidade nos óleos e a consistência NLGI nas graxas definem a espessura e a permanência do filme protetor em função da velocidade, da carga e da temperatura. Valores inadequados elevam o desgaste. O excesso de graxa também é prejudicial: gera aquecimento, pode levar rolamentos à falha e contaminar os enrolamentos de motores. A quantidade e o intervalo corretos são tão importantes quanto o produto.</p></details>
<details><summary>Posso misturar graxas ou trocar de produto sem limpar?</summary><p>Nem sempre. Graxas de espessantes diferentes podem ser incompatíveis: a mistura pode endurecer ou amolecer em excesso, perder a capacidade de lubrificar e danificar os componentes. Quando a compatibilidade é desconhecida, o recomendado é remover a graxa anterior antes da nova aplicação. Consulte nossa equipe técnica antes de trocar de produto.</p></details>
<details><summary>Qual a diferença entre óleo e graxa?</summary><p>O óleo flui, circula e dissipa calor com facilidade, sendo indicado para sistemas como redutores, circuitos hidráulicos e compressores. A graxa é um óleo base disperso em um espessante: permanece no ponto de aplicação, ajuda na vedação e protege contra contaminantes, sendo comum em rolamentos e mancais. A escolha depende do equipamento e das condições de operação.</p></details>
<details><summary>Vocês fazem produtos sob medida para cada equipamento?</summary><p>Sim. Desenvolvemos produtos sob medida para o equipamento e para a condição específica de trabalho de cada cliente. Consulte nossa equipe técnica, inclusive para itens que não constam no catálogo.</p></details>
<details><summary>Trabalham com vedações e anéis?</summary><p>Sim. Trabalhamos com anéis O’Ring, retentores, vedadores, membranas e êmbolos, e fabricamos de acordo com o que cada máquina exige: medidas, material, dureza e condições de operação (pressão, temperatura e fluido). Veja a seção Vedações e anéis.</p></details>
<details><summary>Como solicito a ficha técnica e a FDS?</summary><p>Basta entrar em contato com a nossa equipe. Daremos todo o suporte necessário para a compra do seu produto, incluindo as informações técnicas de que você precisar.</p></details>
<details><summary>Há técnicos para esclarecer dúvidas de aplicação?</summary><p>Sim. Temos técnicos à disposição, que dedicam atenção a cada caso, avaliando o equipamento, as condições de operação e as recomendações do fabricante antes de indicar o lubrificante ou a vedação.</p></details>
<details><summary>Preciso me cadastrar para comprar?</summary><p>Não é obrigatório. O cadastro apenas agiliza o preenchimento dos seus dados no carrinho.</p></details></div><button class="btn" data-a="ask">Perguntar à nossa equipe</button>
<div id="cont" class="ct2 bl"><div class="cinfo"><h3>Entre em contato agora conosco e conheça nossas soluções para a sua empresa!</h3><p><b>Comercial Grease</b><br>CNPJ 04.172.988/0001-27</p><p>${ADDR}<br><a href="${MAP}" target="_blank" rel="noopener">Ver no mapa</a></p><p>Telefone / Fax: <a href="${TELH}">(35) 3713-3534</a><br>WhatsApp: <a href="https://wa.me/${ZAP}" target="_blank" rel="noopener">(35) 98863-2564</a> · <a href="https://wa.me/${Z2}" target="_blank" rel="noopener">(35) 98863-2026</a></p><p>${MAILS.map(m=>`<a href="mailto:${m}">${m}</a>`).join("<br>")}</p></div><div class="cform"><h3>Conheça nossas soluções</h3><div class="g2"><input class="pill" id="c_n" placeholder="Nome"><input class="pill" id="c_t" placeholder="Telefone"><input class="pill" id="c_e" placeholder="E-mail"><input class="pill" id="c_c" placeholder="CNPJ"></div><input class="pill" id="c_m" placeholder="Empresa"><select class="pill" id="c_a"><option>Orçamento / pedido</option><option>Dúvida técnica</option><option>Produto sob medida</option><option>Vedações</option><option>Outro assunto</option></select><textarea class="pill" id="c_x" placeholder="Mensagem"></textarea><a id="cw" class="btn" target="_blank" rel="noopener" href="#">Enviar pelo WhatsApp</a><a id="ce" class="btn sec" href="#">Enviar por e-mail</a><p class="mu">Ao tocar, o WhatsApp ou seu e-mail abre com a mensagem pronta para envio.</p></div></div>
<footer class="ft bl"><b>COMERCIAL GREASE</b><span>Lubrificantes industriais · mais de 20 anos de mercado</span><small>© Comercial Grease. Todos os direitos reservados. · <a href="privacidade.html" style="color:#fff">Política de privacidade</a></small></footer>`;list();labUp();vedUp()}

/* interatividade: rolamento, lubrificação, vedações */
const BRG=()=>`<svg viewBox="-100 -100 200 200" fill="none" stroke="currentColor"><circle r="92" stroke-width="10"/><circle r="52" stroke-width="8"/>${[...Array(8)].map((_,i)=>`<circle cx="${(72*Math.cos(i*Math.PI/4)).toFixed(1)}" cy="${(72*Math.sin(i*Math.PI/4)).toFixed(1)}" r="11" fill="currentColor" stroke="none"/>`).join("")}</svg>`;
S.lub=false;
function labUp(){const b=$("#bs");if(!b)return;const r=+$("#rpm").value,f=Math.round(r*(S.lub?.25:1)),w=b.parentNode;
b.style.animationDuration=(6-r*.058)+"s";b.style.animationPlayState=r?"running":"paused";
$("#rv").textContent=r;$("#fm").style.width=f+"%";$("#fm").style.background=f>60?"#d71920":f>30?"#f2a900":"#2e9b5b";
w.classList.toggle("hot",f>60);w.classList.toggle("oil",S.lub);
$("#lb").textContent=S.lub?"Lubrificado ✓ (toque para remover)":"Lubrificar";
$("#ft").textContent=S.lub?"Com filme de lubrificante, o atrito e o desgaste caem e o rolamento trabalha mais frio.":"Sem lubrificação, o atrito e o calor crescem com a rotação. Toque em Lubrificar."}
function vedUp(){const o=$("#orn");if(!o)return;const a=+$("#apt").value,g=40*(1-a/100)+.01,ry=g/2,rx=Math.min(58,400/ry);
$("#av").textContent=a;o.setAttribute("rx",rx);o.setAttribute("ry",ry);o.setAttribute("cy",100-ry);$("#tp").setAttribute("y",80-g);
$("#vz").href="https://wa.me/"+ZAP+"?text="+encodeURIComponent("Olá! Gostaria de um orçamento de vedações sob medida (anéis O’Ring, retentores, vedadores, membranas, êmbolos).")}
A.lub=()=>{S.lub=!S.lub;labUp()};
A.drip=()=>{const d=$(".dr"),s=$(".sp");if(!d)return;[d,s].forEach(x=>{x.style.animation="none";x.offsetWidth;x.style.animation=""})};
document.addEventListener("input",e=>{if(e.target.id==="rpm")labUp();if(e.target.id==="apt")vedUp()});
document.addEventListener("pointermove",e=>{const h=$("#hero"),l=$("#lw");if(!h||!l||!h.contains(e.target))return;const r=h.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;l.style.transform=`perspective(700px) rotateY(${x*20}deg) rotateX(${-y*14}deg)`});
document.addEventListener("pointerleave",()=>{const l=$("#lw");if(l)l.style.transform=""},true);
const _aq=A.addq;A.addq=i=>{_aq(i);const c=document.querySelector("nav .cart");if(c)c.classList.add("bump")};

/* v7: vista rápida, voo ao carrinho, carrinho flutuante, WhatsApp, revelação ao rolar */
let LC=null;
function closeQV(){const m=$("#qv");if(m)m.classList.remove("on")}
document.addEventListener("click",e=>{LC=e.target.closest(".pc,.qv");if(e.target.id==="qv")closeQV()},true);
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeQV()});
A.qx=closeQV;A.qgo=()=>{closeQV();A.go("cart")};
A.open=i=>{const p=prod(i);if(!p)return;const n=(S.orc.find(x=>x.pid===i)||{}).qtd||0;
if(!$("#qv"))document.body.insertAdjacentHTML("beforeend",'<div id="qv" class="qvo"><div class="qv" id="qvb"></div></div>');
$("#qvb").innerHTML=`<button class="qx" data-a="qx">×</button><div class="qi">${IMG[p.nome]?`<img loading="lazy" src="${IMG[p.nome]}" alt="">`:`<div class="noimg">${esc(p.nome.slice(0,2).toUpperCase())}</div>`}</div><div><h3>${esc(p.nome)}</h3>${tags(p)}<dl><dt>O que faz</dt><dd>${val((p.aplicacoes||"").replace(/\s*\(Setor: .*\)\s*$/,""))}</dd><dt>Onde é utilizado</dt><dd>${esc([...(p.setores||[]),...(p.equipamentos||[]).filter(x=>x!=="Outra aplicação")].join(", "))||NI}</dd><dt>Especificações</dt><dd>${val(p.especificacoes)}</dd><dt>Embalagens</dt><dd>${embs(p).length?esc(embs(p).join(" · ")):NI}</dd></dl>${link(p.ficha_tecnica,"Ficha técnica")}${link(p.fds,"FDS")}${n?`<p class="ok">No carrinho: ${n}</p>`:""}<div><button class="btn" data-a="addq" data-i="${p.id}">+ Adicionar ao carrinho</button>${n?`<button class="btn sec" data-a="qgo">Ver carrinho</button>`:""}</div></div>`;$("#qv").classList.add("on")};
function fly(src){const c=document.querySelector("nav .cart");if(!src||!c||!src.animate)return;const a=src.getBoundingClientRect(),b=c.getBoundingClientRect(),g=document.createElement("img");g.src=src.src;g.className="fly";g.style.cssText=`left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`;document.body.appendChild(g);g.animate([{transform:"none",opacity:1},{transform:`translate(${b.left-a.left}px,${b.top-a.top}px) scale(.15)`,opacity:.3}],{duration:700,easing:"cubic-bezier(.5,0,.8,.4)"}).onfinish=()=>g.remove()}
const _aq2=A.addq;A.addq=i=>{fly(LC&&LC.querySelector("img"));_aq2(i);const q=$("#qv");if(q&&q.classList.contains("on"))A.open(i)};
document.body.insertAdjacentHTML("beforeend",`<button id="cp" data-a="go" data-i="cart"></button><a id="wa" href="https://wa.me/${ZAP}?text=${encodeURIComponent("Olá! Vim pelo site da Comercial Grease.")}" target="_blank" rel="noopener" aria-label="WhatsApp"><svg viewBox="0 0 24 24" width="30" height="30" fill="#fff"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 2a8 8 0 1 1-4.3 14.7l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 0 1 12 4zM9 8c-.3 0-.7.4-.8 1-.2 1 .3 2.4 1.6 3.9 1.5 1.7 3.2 2.5 4.2 2.4.7 0 1.3-.7 1.4-1.3 0-.3 0-.5-.2-.6l-1.7-.8c-.2-.1-.4 0-.6.2l-.5.6c-.1.1-.3.1-.4.1-.7-.3-1.7-1-2.2-1.9-.1-.2 0-.3.1-.4l.4-.5c.1-.2.1-.3 0-.5l-.7-1.6C9.4 8 9.2 8 9 8z"/></svg></a><div id="pg"></div>`);
function upCP(){const n=cartN(),c=$("#cp");c.textContent="Ver carrinho · "+n+" item(ns)";c.classList.toggle("on",n>0&&S.tab!=="orc")}
const _nv=nav;nav=()=>{_nv();upCP()};
addEventListener("scroll",()=>{const d=document.documentElement;$("#pg").style.width=(scrollY/Math.max(1,d.scrollHeight-innerHeight)*100)+"%"},{passive:true});
function rv(){const els=document.querySelectorAll(".sh,.band>div,.labx,.abt,.cta,.steps>div");if(!("IntersectionObserver" in window))return;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.15});els.forEach(x=>{x.classList.add("rv");io.observe(x)});
const n=$("#n20");if(n)new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){let v=0;const t=setInterval(()=>{n.textContent=++v;if(v>=20)clearInterval(t)},60);o.disconnect()}}).observe(n)}
const _vc=vCat;vCat=()=>{_vc();rv()};

/* v8: contato, dúvidas, conta do cliente */
const MAILS=["comercialgrease@comercialgrease.com.br","vip@comercialgrease.com.br"],MAIL=MAILS.join(","),Z2="5535988632026",ADDR="Rua Pindorama, 287 – Jardim Paraíso, Poços de Caldas – MG",MAP="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(ADDR);
const wa=t=>"https://wa.me/"+ZAP+"?text="+encodeURIComponent(t),ml=(s,t)=>"mailto:"+MAIL+"?subject="+encodeURIComponent(s)+"&body="+encodeURIComponent(t);
const logged=()=>{try{return sessionStorage.getItem("cg_in")==="1"&&S.user}catch(e){return false}};
S.user=null;try{S.user=JSON.parse(localStorage.getItem("cg_user")||"null")}catch(e){}
S.f={};S.mode="";
const FD=[["nome","Nome *"],["emp","Empresa"],["doc","CNPJ/CPF"],["tel","WhatsApp / telefone *"],["mail","E-mail *"],["end","Cidade/UF e endereço"]];
if(logged())FD.forEach(([k])=>S.cli[k]=S.user[k]||"");
const cmsg=()=>{const v=k=>(($("#c_"+k)||{}).value||"").trim();return `*Contato pelo site – Comercial Grease*\nAssunto: ${v("a")}\nNome: ${v("n")}\nTelefone: ${v("t")}\nE-mail: ${v("e")}\nCNPJ: ${v("c")}\nEmpresa: ${v("m")}\nMensagem: ${v("x")}`};
const okC=()=>$("#c_n")&&$("#c_n").value.trim()&&$("#c_t").value.trim();
function cUp(){const w=$("#cw"),e=$("#ce");if(!w)return;const t=cmsg();w.href=wa(t);e.href=ml($("#c_a").value+" – site Comercial Grease",t.replace(/\*/g,""));w.style.opacity=e.style.opacity=okC()?1:.55}
if(logged())S.pre=1;
const _vc2=vCat;vCat=()=>{_vc2();if(logged()){[["n","nome"],["t","tel"],["e","mail"],["c","doc"],["m","emp"]].forEach(([a,b])=>{const i=$("#c_"+a);if(i)i.value=S.user[b]||""})}cUp()};
A.ask=()=>{const s=$("#c_a");if(s)s.value="Dúvida técnica";A.go("cont")};
document.addEventListener("input",e=>{const t=e.target;if(t.id&&t.id.startsWith("c_"))cUp();if(t.dataset.u)S.f[t.dataset.u]=t.value});
document.addEventListener("click",e=>{if(e.target.closest("#cw,#ce")&&!okC()){e.preventDefault();toast("Preencha nome e telefone")}},true);
async function hash(s){const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s+"|cg"));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")}
const inp=(k,l,t)=>`<input class="pill" ${t?`type="${t}"`:""} data-u="${k}" placeholder="${l}" value="${esc(S.f[k]||"")}">`;
const cad=()=>"*Novo cadastro de cliente – Comercial Grease*\n"+FD.map(([k,l])=>l.replace(" *","")+": "+(S.user[k]||"")).join("\n");
function vConta(){const lg=logged(),md=S.mode||(S.user?"log":"cad");let b;
if(lg)b=`<h3>Olá, ${esc(S.user.nome)}</h3>${FD.map(([k,l])=>inp(k,l)).join("")}<button class="btn" data-a="upd">Salvar alterações</button><a class="btn sec" target="_blank" rel="noopener" href="${wa(cad())}">Enviar cadastro por WhatsApp</a><a class="btn sec" href="${ml("Novo cadastro de cliente",cad().replace(/\*/g,""))}">Enviar cadastro por e-mail</a><button class="btn sec" data-a="out">Sair</button>`;
else if(md==="log")b=`<h3>Entrar na sua conta</h3>${inp("mail","E-mail")}${inp("s1","Senha","password")}<button class="btn" data-a="log">Entrar</button><button class="btn sec" data-a="mode" data-i="cad">Criar nova conta</button>`;
else b=`<h3>Cadastro de cliente</h3>${FD.map(([k,l])=>inp(k,l)).join("")}${inp("s1","Senha (mín. 6 caracteres) *","password")}${inp("s2","Confirmar senha *","password")}<button class="btn" data-a="reg">Criar conta</button>${S.user?`<button class="btn sec" data-a="mode" data-i="log">Já tenho conta</button>`:""}`;
$("#app").innerHTML=`<h2 class="sh">Área do <b>cliente</b></h2><div class="cform" style="max-width:520px;margin:0 auto 30px">${b}<p class="mu">Sua conta fica salva apenas neste aparelho e agiliza o preenchimento dos dados no carrinho. Nada é enviado à empresa até você tocar em enviar.</p></div>`}
A.mode=i=>{S.mode=i;S.f={};vConta()};
A.reg=async()=>{const f=S.f;if(!f.nome||!f.tel||!f.mail||!f.s1){toast("Preencha os campos obrigatórios");return}if(f.s1.length<6){toast("A senha precisa de 6 caracteres ou mais");return}if(f.s1!==f.s2){toast("As senhas não conferem");return}
const u={};FD.forEach(([k])=>u[k]=f[k]||"");u.h=await hash(f.mail.toLowerCase()+f.s1);
try{localStorage.setItem("cg_user",JSON.stringify(u));sessionStorage.setItem("cg_in","1")}catch(e){toast("Este navegador não permite salvar o cadastro");return}
S.user=u;S.f=Object.assign({},u);FD.forEach(([k])=>S.cli[k]=u[k]);nav();toast("Cadastro criado");vConta()};
A.log=async()=>{const f=S.f;if(!S.user||await hash((f.mail||"").toLowerCase()+(f.s1||""))!==S.user.h){toast("E-mail ou senha incorretos");return}
try{sessionStorage.setItem("cg_in","1")}catch(e){}S.f=Object.assign({},S.user);FD.forEach(([k])=>S.cli[k]=S.user[k]);nav();vConta()};
A.upd=()=>{FD.forEach(([k])=>S.user[k]=S.f[k]||"");try{localStorage.setItem("cg_user",JSON.stringify(S.user))}catch(e){}FD.forEach(([k])=>S.cli[k]=S.user[k]);toast("Dados salvos");vConta()};
A.out=()=>{try{sessionStorage.removeItem("cg_in")}catch(e){}S.f={};S.mode="log";nav();vConta()};

/* v9: imagens nos segmentos, laboratório técnico com abas */
const ICO=['<path d="M6 54V28l14 8V28l14 8V20h8v34z"/><path d="M42 20V10h8v10"/>','<path d="M10 14h44M10 50h44M32 14v36"/><path d="M48 28l4-7 2 9"/>','<rect x="18" y="12" width="28" height="6"/><rect x="18" y="46" width="28" height="6"/><path d="M22 18v28M42 18v28M22 24l20 4M22 32l20 4M22 40l20 4"/>','<ellipse cx="22" cy="32" rx="8" ry="16"/><path d="M22 16h28v32H22"/><path d="M50 16c-4 0-8 7-8 16s4 16 8 16"/>','<circle cx="32" cy="32" r="20"/><circle cx="32" cy="32" r="9"/><path d="M32 12v8M32 44v8M12 32h8M44 32h8"/>','<path d="M10 22l22-10 22 10v26L32 58 10 48zM10 22l22 10 22-10M32 32v26"/>','<path d="M20 12h24v34H20zM20 46l6 8h12l6-8M20 24h24M20 34h24"/>','<path d="M12 42c-4-11 4-24 20-24s24 13 20 24z"/><path d="M24 28l4 8M34 26l4 8M42 30l3 6"/>','<path d="M27 8h10v8l6 8v30H21V24l6-8z"/><path d="M21 34h22M21 44h22"/>','<path d="M32 6v30M26 36h12l-6 16zM14 56h36"/>','<rect x="18" y="18" width="28" height="28" rx="3"/><rect x="26" y="26" width="12" height="12"/><path d="M24 18v-8M32 18v-8M40 18v-8M24 46v8M32 46v8M40 46v8M18 24h-8M18 32h-8M18 40h-8M46 24h8M46 32h8M46 40h8"/>','<path d="M20 10h24l-2 20a10 10 0 0 1-20 0zM32 40v14M22 54h20"/>','<path d="M10 24h40c0 8-6 12-14 12v8h8v8H20v-8h8v-8c-8 0-14-4-18-12z"/>','<circle cx="32" cy="32" r="10"/><path d="M32 8v8M32 48v8M8 32h8M48 32h8M15 15l6 6M43 43l6 6M49 15l-6 6M21 43l-6 6"/>','<path d="M14 8h36v12H14zM28 20v16h8V20M10 36h44v6H10zM8 50h48v6H8z"/>','<rect x="22" y="20" width="18" height="34" rx="3"/><path d="M26 20v-6h10v6M44 18l6-3M44 24h8M44 30l6 3"/>','<path d="M32 8c10 14 16 22 16 32a16 16 0 0 1-32 0c0-10 6-18 16-32z"/><path d="M26 42a7 7 0 0 0 6 6"/>'];
function segArt(k){const i=SET.indexOf(k),ps=S.prods.filter(p=>(p.setores||[]).includes(k)&&IMG[p.nome]).sort((a,b)=>(IMG[b.nome].includes("webp")?1:0)-(IMG[a.nome].includes("webp")?1:0)).slice(0,2);
return `<svg class="si" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${ICO[i]||""}</svg>`+ps.map((p,j)=>`<img class="sc${j+1}" src="${IMG[p.nome]}" alt="">`).join("")}
S.wear=0;S.fr=0;
function labUp(){const b=$("#bs");if(!b)return;const r=+$("#rpm").value,l=+$("#ld").value,f=Math.round((r*.6+l*.4)*(S.lub?.25:1)),w=b.parentNode;S.fr=f;
b.style.animationDuration=(6-r*.058)+"s";b.style.animationPlayState=r?"running":"paused";
$("#rv").textContent=r;$("#lv").textContent=l;$("#fm").style.width=f+"%";$("#fm").style.background=f>60?"#d71920":f>30?"#f2a900":"#2e9b5b";
$("#nd").setAttribute("transform",`rotate(${-90+f*1.8} 60 60)`);$("#tv").textContent=f;
w.classList.toggle("hot",f>60);w.classList.toggle("oil",S.lub);$("#lb").textContent=S.lub?"Lubrificado ✓ (remover)":"Lubrificar";
const s=$("#st");s.className="badge "+(f>60?"bad":f>30?"mid":"ok2");s.textContent=f>60?"Risco: atrito elevado":f>30?"Atenção":"Operação estável";
$("#ft").textContent=S.lub?"Com filme de lubrificante, atrito e desgaste caem e o rolamento trabalha mais frio.":"Sem lubrificação, atrito e calor crescem com rotação e carga. Toque em Lubrificar."}
setInterval(()=>{const m=$("#wr");if(!m||!S.fr||document.hidden||!+$("#rpm").value)return;S.wear=Math.min(100,S.wear+S.fr*.004);m.style.width=S.wear+"%";m.style.background=S.wear>66?"#d71920":S.wear>33?"#f2a900":"#2e9b5b"},200);
A.rst=()=>{S.wear=0;S.lub=false;$("#wr").style.width="0";labUp()};
A.lt=i=>{document.querySelectorAll(".tb").forEach((b,k)=>b.classList.toggle("on",k==i));document.querySelectorAll(".tp").forEach((b,k)=>b.classList.toggle("on",k==i));if(i==1)asUp()};
function asUp(){const e=$("#a_e");if(!e)return;const eq=e.value,am=$("#a_a").value,tp=$("#a_t").value;
let r=S.prods.filter(p=>eq==="Todos"||(p.equipamentos||[]).includes(eq));
if(am==="Alimentícia")r=r.filter(p=>(p.equipamentos||[]).includes("Alimentício")||(p.setores||[]).includes(SET[7]));
const n=[];if(tp==="Alta")n.push("Temperatura alta: confirme com a equipe a faixa de trabalho do produto.");if(am==="Água")n.push("Contato com água: pergunte sobre resistência à lavagem.");
$("#as").innerHTML=(n.length?`<div class="warn">${n.join("<br>")}</div>`:"")+(r.length?`<div class="mini">${r.slice(0,8).map(p=>`<div class="mc">${IMG[p.nome]?`<img loading="lazy" src="${IMG[p.nome]}" alt="">`:""}<b>${esc(p.nome)}</b><button class="btn" data-a="addq" data-i="${p.id}">+</button></div>`).join("")}</div>`:`<p class="mu">Nenhum produto cadastrado para essa combinação. Fale com a nossa equipe.</p>`)+`<a class="btn sec" target="_blank" rel="noopener" href="${wa(`Olá! Preciso de ajuda para escolher um lubrificante. Equipamento: ${eq}. Ambiente: ${am}. Temperatura: ${tp}.`)}">Falar com a equipe técnica</a><p class="mu">Sugestões para avaliação. Confirme com a nossa equipe antes de comprar.</p>`}
document.addEventListener("input",e=>{if(e.target.id==="ld")labUp()});
document.addEventListener("change",e=>{if(e.target.dataset.as!==undefined)asUp()});

/* v10: fotos nos segmentos, vedações e anéis */
const SEGIMG={"Todas as indústrias": "assets/img/segmentos/todas-as-industrias.jpg", "Siderúrgica": "assets/img/segmentos/siderurgica.jpg", "Têxtil": "assets/img/segmentos/textil.jpg", "Papel": "assets/img/segmentos/papel.jpg", "Borracha": "assets/img/segmentos/borracha.jpg", "Embalagens": "assets/img/segmentos/embalagens.jpg", "Cimento": "assets/img/segmentos/cimento.jpg", "Alimentícia e farmacêutica": "assets/img/segmentos/alimenticia-e-farmaceutica.jpg", "Plásticos": "assets/img/segmentos/plasticos.jpg", "Usinagem, corte e retífica": "assets/img/segmentos/usinagem-corte-e-retifica.jpg", "Eletroeletrônica": "assets/img/segmentos/eletroeletronica.jpg", "Vidros": "assets/img/segmentos/vidros.jpg", "Forjaria": "assets/img/segmentos/forjaria.jpg", "Manutenção mecânica em geral": "assets/img/segmentos/manutencao-mecanica-em-geral.jpg", "Estampagem, repuxo e dobra": "assets/img/segmentos/estampagem-repuxo-e-dobra.jpg", "Tratamento de superfície": "assets/img/segmentos/tratamento-de-superficie.jpg", "Desengraxantes industriais": "assets/img/segmentos/desengraxantes-industriais.jpg"};
const _sa=segArt;segArt=k=>SEGIMG[k]?`<img class="sbg" loading="lazy" src="${SEGIMG[k]}" alt="${esc(k)}"><i class="sov"></i>`+_sa(k).match(/<svg.*?<\/svg>/s)[0]:_sa(k);
A.vt=i=>{document.querySelectorAll(".vtb").forEach((b,k)=>b.classList.toggle("on",k==i));document.querySelectorAll(".vp").forEach((b,k)=>b.classList.toggle("on",k==i))};
function vsUp(){const s=$("#vsv");if(!s)return;const c=+$("#vc").value,p=+$("#vpr").value,m=$("#vm").value,hd=+$("#vh").value,g=40*(1-c/100),ry=g/2,rx=Math.min(64,400/ry);
$("#vcv").textContent=c;$("#vpv").textContent=p;const o=$("#vo");o.setAttribute("rx",rx);o.setAttribute("ry",ry);o.setAttribute("cy",130-ry);
$("#vtp").setAttribute("y",130-g-50);$("#vfl").setAttribute("y",130-g);$("#vfl").setAttribute("height",g);$("#vfl").setAttribute("opacity",.15+p/140);
let lk=c<10,msg,cls;
if(c<10){msg="Compressão insuficiente: risco de vazamento";cls="bad"}else if(c>30){msg="Compressão excessiva: desgaste e deformação permanente";cls="bad"}else if(c<15||c>25){msg="Compressão aceitável, fora da faixa ideal";cls="mid"}else{msg="Compressão dentro da faixa ideal";cls="ok2"}
if(p>60&&hd<80&&cls!=="bad"){msg+=" · pressão alta com dureza baixa: risco de extrusão";cls="bad";lk=true}
s.classList.toggle("leak",lk);const b=$("#vst");b.className="badge "+cls;b.textContent=msg;$("#vmk").style.left=Math.min(100,c/45*100)+"%";
$("#vmt").textContent=({NBR:"NBR: uso geral com óleos minerais, graxas e água; limitado em temperaturas elevadas.",FKM:"FKM: temperaturas elevadas e boa resistência a óleos e combustíveis.",EPDM:"EPDM: água, vapor e fluidos à base de éster fosfórico; não indicado para óleo mineral.",Silicone:"Silicone: ampla faixa de temperatura, mais usado em vedação estática; não indicado para muitos óleos."})[m]+" Orientação geral: confirme a compatibilidade com a nossa equipe."}
const vmsg=()=>{const v=k=>(($("#v_"+k)||{}).value||"").trim();return `*Pedido de vedação sob medida – Comercial Grease*\nTipo: ${v("t")}\nQuantidade: ${v("q")}\nAplicação: ${v("a")}\nNome: ${v("n")}\nTelefone: ${v("f")}`};
const okV=()=>$("#v_n")&&$("#v_n").value.trim()&&$("#v_f").value.trim();
function vqUp(){const w=$("#vw");if(!w)return;const t=vmsg();w.href=wa(t);$("#ve").href=ml("Vedação sob medida – site Comercial Grease",t.replace(/\*/g,""));w.style.opacity=$("#ve").style.opacity=okV()?1:.55}
document.addEventListener("input",e=>{const i=e.target.id||"";if(["vc","vpr","vm","vh"].includes(i))vsUp();if(i.startsWith("v_"))vqUp()});
document.addEventListener("click",e=>{if(e.target.closest("#vw,#ve")&&!okV()){e.preventDefault();toast("Preencha nome e telefone")}},true);
const _vc3=vCat;vCat=()=>{_vc3();vsUp();vqUp()};

/* v13: abrir aos poucos */
S.sn=6;S.pl=8;
A.segmais=()=>{S.sn=SET.length;vCat()};
A.maisp=()=>{S.pl+=8;list()};
["input","change"].forEach(t=>document.addEventListener(t,e=>{if(e.target.dataset.f==="q"||e.target.dataset.s)S.pl=8},true));

/* ===== versão site real ===== */
const CONFIG={FORM_URL:""};/* Cole aqui o endereço do formulário (ex.: Formspree) para os pedidos também chegarem por e-mail. Veja o LEIAME. */
function sendForm(o){if(!CONFIG.FORM_URL)return;fetch(CONFIG.FORM_URL,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(o)}).then(r=>{if(r.ok)toast("Mensagem registrada. Nossa equipe retornará em breve.")}).catch(()=>{})}
document.addEventListener("click",e=>{const a=e.target.closest("#cw,#ce,#zap,#eml,#vw,#ve");if(!a||e.defaultPrevented)return;
const k={cw:["Contato pelo site",cmsg],ce:["Contato pelo site",cmsg],zap:["Novo pedido",msg],eml:["Novo pedido",msg],vw:["Vedação sob medida",vmsg],ve:["Vedação sob medida",vmsg]}[a.id];
sendForm({assunto:k[0]+" – Comercial Grease",mensagem:k[1]().replace(/\*/g,"")})});
try{const c=JSON.parse(localStorage.getItem("cg_cart")||"[]");if(Array.isArray(c))S.orc=c.filter(x=>x&&x.pid&&x.qtd>0)}catch(e){}
const _nv9=nav;nav=()=>{_nv9();try{localStorage.setItem("cg_cart",JSON.stringify(S.orc))}catch(e){}};
async function loadCSV(){try{const r=await fetch("produtos.csv",{cache:"no-cache"});if(!r.ok)return;const rows=parseCSV(await r.text());const hd=rows[0].map(x=>x.trim().toLowerCase()),out=[],sp=x=>(x||"").split("|").map(y=>y.trim()).filter(Boolean);
rows.slice(1).forEach((row,n)=>{const o={};hd.forEach((k,i)=>o[k]=(row[i]||"").trim());if(!o.nome)return;
out.push({id:o.id||"p"+n,nome:o.nome,codigo:o.codigo,categoria:CATS.includes(o.categoria)?o.categoria:"Outro",iso:o.iso,nlgi:o.nlgi,aplicacoes:o.aplicacoes,equipamentos:sp(o.equipamentos).filter(x=>EQS.includes(x)),especificacoes:o.especificacoes,embalagens:o.embalagens,ficha_tecnica:o.ficha_tecnica,fds:o.fds,exemplo:false,setores:sp(o.setores).filter(x=>SET.includes(x))});if(o.imagem)IMG[o.nome]=o.imagem});
if(!out.length)return;S.prods=out;S.orc=S.orc.filter(x=>prod(x.pid));S.open="";nav();go(S.tab)}catch(e){}}

go("cat");loadCSV();
