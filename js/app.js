const TODAY=(()=>{const d=new Date(),p=n=>String(n).padStart(2,"0");return d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate())})();
const PM=["Pix","Dinheiro","Débito","Crédito"],NP=n=>n>1?" "+n+"x":"";
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const brl=n=>"R$ "+Number(n).toFixed(2).replace(".",",").replace(/\B(?=(\d{3})+(?!\d))/g,".");
const fd=d=>d?d.split("-").reverse().join("/"):"—";
const fh=h=>{if(!h)return"";const[hh,mm]=h.split(":");return hh&&mm?`${hh}h:${mm}m`:h};
const pad=n=>String(n).padStart(2,"0");
const add=(d,n)=>{const x=new Date(d+"T12:00:00");x.setDate(x.getDate()+n);return x.toISOString().slice(0,10)};
const isSun=d=>new Date(d+"T12:00:00").getDay()===0;
const nextBiz=d=>{let x=add(d,1);while(isSun(x))x=add(x,1);return x};
const prevBiz=d=>{let x=add(d,-1);while(isSun(x))x=add(x,-1);return x};
const maskCPF=v=>{v=v.replace(/\D/g,"").slice(0,11);return v.replace(/(\d{3})(\d)/,"$1.$2").replace(/(\d{3})(\d)/,"$1.$2").replace(/(\d{3})(\d{1,2})$/,"$1-$2")};
const maskTel=v=>{v=v.replace(/\D/g,"").slice(0,11);if(!v)return"";if(v.length<=2)return"("+v;if(v.length<=6)return`(${v.slice(0,2)}) ${v.slice(2)}`;if(v.length<=10)return`(${v.slice(0,2)}) ${v.slice(2,6)}-${v.slice(6)}`;return`(${v.slice(0,2)}) ${v.slice(2,7)}-${v.slice(7)}`};
const maskCEP=v=>{v=v.replace(/\D/g,"").slice(0,8);return v.replace(/^(\d{5})(\d)/,"$1-$2")};
const maskRG=v=>v.replace(/[^0-9A-Za-z\s./-]/g,"").toUpperCase();
const maskDT=v=>{v=v.replace(/\D/g,"").slice(0,8);return v.replace(/(\d{2})(\d)/,"$1/$2").replace(/(\d{2}\/\d{2})(\d)/,"$1/$2")};
const brToIso=v=>{const m=/^(\d{2})\/(\d{2})\/(\d{4})$/.exec(String(v||"").trim());if(!m)return"";const d=+m[1],mo=+m[2],y=+m[3];if(y<1900||y>2100||mo<1||mo>12||d<1||d>31)return"";const dt=new Date(y,mo-1,d);return(dt.getFullYear()===y&&dt.getMonth()===mo-1&&dt.getDate()===d)?`${y}-${pad(mo)}-${pad(d)}`:""};
const maskHM=v=>{v=v.replace(/\D/g,"").slice(0,4);return v.replace(/(\d{2})(\d)/,"$1:$2")};
const validHM=v=>{const m=/^(\d{2}):(\d{2})$/.exec(String(v||"").trim());if(!m)return"";const h=+m[1],mi=+m[2];return(h>=0&&h<=23&&mi>=0&&mi<=59)?`${pad(h)}:${pad(mi)}`:""};
const fullEnd=c=>[c&&c.end,c&&c.numero?"nº "+c.numero:""].filter(Boolean).join(", ");
let lastCep="";
async function buscaCEP(cepVal,onFill,focusEl){const d=(cepVal||"").replace(/\D/g,"");if(d.length!==8){lastCep="";return}if(d===lastCep)return;lastCep=d;try{const r=await fetch("https://viacep.com.br/ws/"+d+"/json/");const j=await r.json();if(j.erro)return show("CEP não encontrado");const cid=j.localidade?(j.uf?j.localidade+" - "+j.uf:j.localidade):"";onFill({end:j.logradouro||"",bairro:j.bairro||"",cidade:cid});if(focusEl)setTimeout(()=>focusEl.focus(),40)}catch(_){}}
const DOW=["Dom","Seg","Ter","Qua","Qui","Sex","Sáb"];
const MES=["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];
const KL={r:"Retirada",e:"Evento",d:"Devolução",v:"Venda",a:"Ajuste",p:"Passagem",l:"Lavagem",x:"Manut. externa"},SK={ajuste:"a",passagem:"p",lavagem:"l",externo:"x"};
let CLIENTS=[];
const COLORS={"Cinza claro":"#b9bcc0","Preto":"#1b1b1d","Azul marinho":"#1c2b4a","Branca":"#f4f4f2","Azul":"#9db8d9","Vinho":"#6d1f2d","Marrom":"#5a3b27"};
const FORN=["Confecções Aurora","Moda Fortaleza Atacado","Casa do Alfaiate"];
let STOCK=[];
let RENT=[];
async function busyRun(el,fn){const b=typeof el==="string"?$(el):el;if(b&&b.disabled)return;const old=b?b.textContent:"";if(b){b.disabled=true;b.textContent="Salvando…"}try{return await fn()}catch(e){show(e&&e.message?(window.API&&API.ptErr?API.ptErr(e).message:e.message):"Erro ao comunicar com o servidor")}finally{if(b){b.disabled=false;b.textContent=old}}}
let toastU=null,toastCls="",tt,pay=null,ajView=null,editView=null,itemsView=null,qaReq=null,cEdit=null,rentView=null,rentTab="cli",rentExp=new Set(),rentScrId=null,rentScrTab="",hback={v:"clients"},ex=new Set(),sf="",pt="ajuste",NID=430210,view="home",back="home",D,tab="Terno",q="",sz="",corF="",toast="",cq="",wcq="",kq="",kf="",menu=null,del=null,hid=null,cal={y:+TODAY.slice(0,4),m:+TODAY.slice(5,7)-1},calSel=TODAY,calK=new Set(["r","e","d"]);
let LF="",LK_DATE="",LK_Q="",LK_COR="",LK_FOCUS=null;
const normTxt=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const hasCliReq=x=>!!(x&&(x.nome||"").trim().split(/\s+/).length>=2&&(x.cpf||"").replace(/\D/g,"").length===11&&(x.tel||"").replace(/\D/g,"").length>=10&&(x.end||"").trim());
const findDupCli=(nome,cpfd,teld,exId)=>CLIENTS.find(x=>{if(exId!=null&&x.id===exId)return false;const xCpf=(x.cpf||"").replace(/\D/g,"");if(cpfd&&xCpf&&xCpf===cpfd)return true;const xTel=(x.tel||"").replace(/\D/g,"");return !!(nome&&teld&&xTel===teld&&normTxt(x.nome).trim()===normTxt(nome).trim())});
const C=id=>CLIENTS.find(x=>x.id===id),nm=r=>esc((C(r.cid)||{}).nome||"Cliente removido"),fn=r=>esc(((C(r.cid)||{}).nome||"—").split(" ")[0]);
const nowHM=()=>{const d=new Date();return pad(d.getHours())+":"+pad(d.getMinutes())};
const blank=()=>({edit:null,cli:null,cliOk:false,novo:false,nc:{},ncDup:null,ncErr:"",criada:TODAY,criadaHora:nowHM(),evento:"",retirada:"",retHora:"17:00",devolucao:"",devHora:"10:00",itens:[],keepSnaps:[],pgs:[{m:"Pix",v:"",d:TODAY,pago:true}],tm:"",aj:{},atd:"",atdNome:"",atdTs:"",reqIds:[],suitLinks:[],lkOpen:false,lkQ:"",lkCid:0,lkRid:0,lkSwap:null});
D=blank();
const usedN=id=>D.retirada?RENT.filter(r=>r.id!==D.edit&&r.st!=="devolvido"&&r.st!=="cancelado"&&r.itens.includes(id)&&r.retirada<=D.devolucao&&r.devolucao>=D.retirada).length:0;
const busy=id=>{const p=STOCK.find(x=>x.id===id);return !p||usedN(id)>=p.qty};
const rv=()=>D.itens.filter(i=>busy(i)).length;
const soma=ids=>ids.reduce((s,i)=>{const p=STOCK.find(x=>x.id===i);return s+(p?p.preco:0)},0);
const total=()=>D.tm!==""&&D.tm!=null?+D.tm:soma(D.itens);
const pgv=()=>{const f=D.pgs.reduce((s,p)=>s+(p.v!==""?+p.v:0),0);let used=false;return D.pgs.map(p=>p.v!==""?+p.v:(!used?(used=true,Math.max(0,total()-f)):0))};
const evs=d=>RENT.filter(r=>r.st!=="cancelado").flatMap(r=>[["r",r.retirada],["e",r.evento],["d",r.devolucao],[SK[r.st],r.retirada],["v",r.criada]].filter(x=>x[0]&&x[1]===d&&calK.has(x[0])).map(x=>({k:x[0],r})));
const wa=(c,msg)=>{let n=(c&&c.tel?c.tel:"").replace(/\D/g,"");if(n.length<10)return"#semtel";if(n.length<=11)n="55"+n;return `https://wa.me/${n}?text=${encodeURIComponent(msg)}`};
const act=id=>`<button class="btn ghost act" data-a="${id}">Ações ▾</button>`;
const ST=[["prep","Locado e ajustes"],["lavagem","Lavagem e passagem"],["pronto","Pronto para retirada"],["retirado","Retirado"],["devolvido","Devolvido"]];
const late=r=>["retirado"].includes(r.st)&&TODAY>r.devolucao;
const lateR=r=>["prep","lavagem","pronto"].includes(r.st)&&TODAY>r.retirada;
const urg=r=>["prep","lavagem"].includes(r.st)&&r.retirada<=add(TODAY,1);
const num=id=>{const s=STOCK.find(x=>x.id===id);return s&&s.cod!=null?s.cod:""};
const cr=s=>s.cor+(s.est&&s.est!=="Liso"?" "+s.est.toLowerCase():"");
const BASE_CATS=["Terno","Blazer","Calça","Colete","Camisa social","Gravata","Sapato","Cinto","Suspensório","Meia"];
const CATS=()=>[...new Set([...BASE_CATS,...STOCK.map(s=>s.cat)])];
const isBorb=s=>s.cat==="Gravata"&&((s.modelo||"").toLowerCase().includes("borboleta")||(s.nome||"").toLowerCase().includes("borboleta"));
let gtab="all",itLinha="all",QADD={open:false,auth:false,linha:"Adulto",cat:"Terno",modelo:"",cor:"",hex:"#c9a24d",tam:"",preco:"",err:""};
const baseOf=r=>r.base!=null?r.base:soma(r.itens);
let SID=1,SF=null,stq="",stc="",stcor="",stAllTbl=false,stlF="all",stsz="";
const isTempStock=s=>!!s&&(s.temp||s.forn==="Cadastro rápido");
const snapFromStock=s=>({id:String(s.id),cod:s.cod??null,linha:s.linha||"Adulto",cat:s.cat,modelo:s.modelo||"",nome:s.nome,cor:s.cor,est:s.est||"Liso",hex:s.hex||"#c9a24d",tam:s.tam,preco:Number(s.preco),temp:isTempStock(s)});
const itensOf=r=>{if(!r)return[];const ids=[...(r.itens||[])],seen=new Set(ids.map(String)),snaps=Array.isArray(r.itensSnap)?r.itensSnap:[];const list=ids.map(i=>{const live=STOCK.find(s=>s.id===String(i));if(live)return{...live,temp:isTempStock(live),deleted:false};const sn=snaps.find(x=>String(x.id)===String(i));return sn?{...sn,id:String(sn.id),deleted:true}:null}).filter(Boolean);snaps.forEach(sn=>{const sid=String(sn.id);if(!seen.has(sid)){seen.add(sid);const live=STOCK.find(s=>s.id===sid);list.push(live?{...live,temp:isTempStock(live),deleted:false}:{...sn,id:sid,deleted:true})}});return list};
const itx=r=>{const its=itensOf(r);if(!its.length&&!(r.chk&&r.chk.out))return'<span class="mut">Sem peças</span>';if(!its.length)return `<button type="button" class="itx-btn" data-itview="${r.id}" title="Clique para ver todas as peças">Ver peças da conferência</button>`;const t=its.find(s=>s.cat==="Terno")||its[0],cd=t.cod!=null?t.cod:"",hasTemp=its.some(s=>s.temp),hasDel=its.some(s=>s.deleted&&!s.temp),badge=hasTemp?' <span class="tag inf">item temporário</span>':hasDel?' <span class="tag">excluído do estoque</span>':"",lbl=`${esc(t.nome)}${cd!==""?" nº "+cd:""} · ${esc(cr(t))}${its.length>1?` · +${its.length-1} peça${its.length>2?"s":""}`:""}`;return `<button type="button" class="itx-btn" data-itview="${r.id}" title="Clique para ver todas as peças">${lbl}</button>${badge}`};
function itemsModal(id){
  const r=RENT.find(x=>x.id===id);if(!r)return"";
  const its=itensOf(r);
  const co=r.chk&&r.chk.out,ci=r.chk&&r.chk.in,aj=ajTxt(r.aj);
  const stBadge=(k,s)=>{
    const c=k==="out"?co:ci;if(!c)return"";
    const f=c.itens.find(x=>x.k==="i"+s.id);if(!f||f.na)return"";
    return f.ok?`<span class="tag ok">${k==="out"?"Retirada ✓":"Devolvida ✓"}</span>`:`<span class="tag warn">${k==="out"?"Não retirada ✗":"Não devolvida ✗"}</span>`;
  };
  const chkSec=(k,c)=>{
    const out=k==="out",tit=out?"Itens retirados (conferência de retirada)":"Itens devolvidos (conferência de devolução)";
    if(!c){
      const semConf=out?(r.st==="retirado"||r.st==="devolvido"?"Marcado como retirado sem conferência detalhada de itens.":"Retirada ainda não realizada."):(r.st==="devolvido"?"Marcado como devolvido sem conferência detalhada de itens.":"Devolução ainda não realizada.");
      return `<div class="sub">${tit}</div><p class="mut" style="margin:0">${semConf}</p>`;
    }
    const valid=c.itens.filter(x=>!x.na),okN=valid.filter(x=>x.ok).length;
    const pvTag=(out&&typeof c.provou==="boolean")?(c.provou?'<span class="tag ok">✓ Provou na retirada</span>':'<span class="tag">Não provou na retirada</span>'):"";
    return `<div class="sub" style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap"><span>${tit}</span><div style="display:flex;gap:6px;flex-wrap:wrap">${pvTag}<span class="tag ${okN===valid.length?"ok":"warn"}">${okN}/${valid.length} ${out?"retirados":"devolvidos"}</span></div></div>
    <p class="mut" style="margin:0 0 8px">Conferido em ${fdt(c.ts)}${c.atdNome?` por <b>${esc(c.atdNome)}</b>`:""}${c.upd?` · editada em ${fdt(c.upd)}${c.updBy?` por <b>${esc(c.updBy)}</b>`:""}`:""}</p>
    <div style="border:1px solid var(--line);border-radius:var(--r-sm);padding:2px 12px;background:var(--sf2)">
      ${c.itens.map(x=>`<div class="itl" style="padding:7px 0">
        <span class="tag ${x.na?"":x.ok?"ok":"warn"}">${x.na?"– Não retirado":x.ok?(out?"✓ Retirado":"✓ Devolvido"):(out?"✗ Não retirado":"✗ Pendente")}</span>
        <span style="min-width:0;flex:1">${esc(x.txt)}${x.extra?' <span class="tag inf">extra</span>':!x.na&&x.txt!==x.orig?` <span class="tag warn">alterado de: ${esc(x.orig)}</span>`:""}</span>
      </div>`).join("")||'<p class="mut">Nenhum item registrado na conferência.</p>'}
    </div>`;
  };
  return `<div class="ov"><div class="chkbox" role="dialog" aria-modal="true" aria-label="Peças da locação #${r.id}">
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px">
      <div><h2>Peças da locação #${r.id}</h2><p class="mut" style="margin:4px 0 0">${nm(r)} · Evento ${fd(r.evento)} · ${stag(r)}</p></div>
      <button class="xb" id="itmclosex" type="button" title="Fechar" aria-label="Fechar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
    </div>
    <div class="sub">Peças inseridas na locação (${its.length})</div>
    <div style="border:1px solid var(--line);border-radius:var(--r-sm);padding:2px 12px;background:var(--sf2)">
      ${its.map(s=>`<div class="itl" style="padding:8px 0">
        <span class="dotc" style="background:${s.hex||"#999"}"></span>
        <div style="min-width:0;flex:1"><b>${esc(s.nome)}</b>${s.cod!=null?" nº "+s.cod:""}${s.temp?' <span class="tag inf">Item temporário</span>':s.deleted?' <span class="tag">Excluído do estoque</span>':""}<div class="mut">${esc(s.linha||"Adulto")} · ${esc(cr(s))} · Tam. ${esc(s.tam)}</div></div>
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">${stBadge("out",s)}${stBadge("in",s)}<b style="white-space:nowrap">${brl(s.preco)}</b></div>
      </div>`).join("")||'<p class="mut">Nenhuma peça inserida nesta locação.</p>'}
    </div>
    ${r.total!==baseOf(r)?`<p class="mut" style="margin:8px 0 0;text-align:right">Soma das peças: ${brl(baseOf(r))} · <b>Valor fechado: ${brl(r.total)}</b></p>`:""}
    ${chkSec("out",co)}
    ${(ci||r.st==="devolvido")?chkSec("in",ci):""}
    ${aj.length?`<div class="sub">Ajustes solicitados</div><div style="display:flex;gap:6px;flex-wrap:wrap">${aj.map(t=>`<span class="tag">${t}</span>`).join("")}</div>`:""}
    <div class="pinbt" style="flex-wrap:wrap">
      <button class="btn ghost" id="itmcon" type="button">Ver contrato</button>
      ${co||r.st==="retirado"||r.st==="devolvido"?`<button class="btn ghost" id="itmedout" type="button">Editar retirada</button>`:r.st!=="cancelado"?`<button class="btn ghost" id="itmchkout" type="button">Conferir retirada</button>`:""}
      <button class="btn" id="itmclose" type="button">Fechar</button>
    </div>
  </div></div>`;
}
const stl=r=>{if(r.st==="cancelado")return["Cancelado","warn"];if(lateR(r))return["Atraso na retirada","warn"];if(["retirado"].includes(r.st)){if(TODAY>r.devolucao)return["Atraso na devolução","warn"];if(TODAY===r.evento)return["Em evento","inf"];if(TODAY===r.devolucao)return["Devolve hoje","inf"];if(r.devolucao===add(TODAY,1))return["Devolve amanhã","inf"]}const stCur=ST.find(s=>s[0]===r.st)||["","Locado e ajustes"];return[stCur[1]+(urg(r)?" ⚠":""),urg(r)?"warn":{lavagem:"inf",pronto:"ok",devolvido:"ok"}[r.st]||""]};
const stag=r=>{const [t,c]=stl(r);return `<span class="tag ${c}"${urg(r)?' title="Retira em até 1 dia e ainda não está pronto"':""}>${t}</span>`};
const DEF_MSG={
  locacao:["*MAY TERNOS - Comprovante de locação nº {numero}*","","Olá, {primeiro_nome}! Segue em anexo o seu contrato/comprovante de locação com os itens:","{itens}","","*Retirada:* {retirada}","*Evento:* {evento}","*Devolução:* {devolucao}","","Valor total: {total} | Pago: {pago} | Situação: {falta}","Atendente: {atendente}","","Favor atentar-se ao dia de retirada e devolução. Obrigada!"].join("\n"),
  devolucao:["*MAY TERNOS - Comprovante de devolução nº {numero}*","","Olá, {primeiro_nome}! Confirmamos a devolução das peças da sua locação em {data_hoje}:","{conferencia}","","Conferido por: {atendente}","","Obrigado por alugar com a May Ternos! Esperamos vê-lo novamente em breve."].join("\n")
};
const cloneMsg=t=>({locacao:(t&&t.locacao!=null)?String(t.locacao):DEF_MSG.locacao,devolucao:(t&&t.devolucao!=null)?String(t.devolucao):DEF_MSG.devolucao});
let MSG_TPL=cloneMsg(DEF_MSG),MSG_ED=null,postModal=null,cancelM=null,kShare=null;
function renderWaMsg(tpl,r,cliObj,itsList){
  const c=cliObj||C(r.cid)||{},its=itsList||itensOf(r);
  const f=Math.max(0,r.total-r.pago),nome=c.nome||"Cliente",pnome=nome.split(" ")[0];
  const itensTxt=its.map(x=>`• ${x.nome}${x.cod!=null?" nº "+x.cod:""} (tam ${x.tam}) · ${x.cor}`).join("\n")||"• Sem peças";
  const cin=r.chk&&r.chk.in,confTxt=cin?cin.itens.filter(x=>!x.na).map(x=>`${x.ok?"✓":"✗"} ${x.txt}`).join("\n"):itensTxt;
  const atend=(cin&&cin.atdNome)||r.atend||"Equipe May Ternos";
  const vars={
    "{cliente}":nome,"{primeiro_nome}":pnome,"{numero}":String(r.id),"{itens}":itensTxt,"{conferencia}":confTxt,
    "{retirada}":fd(r.retirada)+(r.retHora?" às "+fh(r.retHora):""),"{evento}":fd(r.evento),"{devolucao}":fd(r.devolucao)+(r.devHora?" às "+fh(r.devHora):""),
    "{total}":brl(r.total),"{pago}":brl(r.pago),"{falta}":f>0?"Falta pagar "+brl(f):"Quitado","{atendente}":atend,"{data_hoje}":fd(TODAY)
  };
  let out=String(tpl||"");
  for(const k in vars)out=out.split(k).join(vars[k]);
  return out;
}
const rcpt=r=>renderWaMsg(MSG_TPL.locacao,r);

const safeCliName=c=>((c&&c.nome?c.nome:"cliente").trim().replace(/[\\/:*?"<>|]+/g,"").replace(/\s+/g," ")||"cliente");
const loadJS=u=>new Promise((ok,no)=>{if(document.querySelector('script[src="'+u+'"]'))return ok();const e=document.createElement("script");e.src=u;e.onload=ok;e.onerror=no;document.head.appendChild(e)});
async function makePdf(target){const el=target||$(".paper");await loadJS("https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js");await loadJS("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js");
const cv=await html2canvas(el,{scale:2,backgroundColor:"#ffffff",useCORS:true}),pdf=new window.jspdf.jsPDF({unit:"mm",format:"a4"}),m=8,iw=210-2*m,pageH=Math.floor((297-2*m)*cv.width/iw);let y=0,first=true;
while(y<cv.height){const sl=document.createElement("canvas");sl.width=cv.width;sl.height=Math.min(pageH,cv.height-y);sl.getContext("2d").drawImage(cv,0,y,cv.width,sl.height,0,0,cv.width,sl.height);if(!first)pdf.addPage();pdf.addImage(sl.toDataURL("image/jpeg",.92),"JPEG",m,m,iw,sl.height*iw/cv.width);y+=pageH;first=false}
return pdf.output("blob")}
function devWaMsg(r){
  const p=phs(r,"in"),allOk=(p&&!p.inc)||(!p&&r.st==="devolvido");
  if(allOk)return "Olá! Segue em anexo o comprovante da sua devolução! Muito obrigada, até a próxima!";
  if(p&&p.inc){
    const faltam=p.it.filter(x=>!x.ok).map(x=>"• "+x.txt).join("\n");
    return `Olá! Segue em anexo o comprovante da sua devolução incompleta (${p.ok}/${p.it.length} itens devolvidos).\n\nItens pendentes de devolução:\n${faltam}\n\nFavor providenciar a devolução dos itens restantes.`;
  }
  return `Olá! Segue em anexo o comprovante de devolução pendente da locação #${r.id}. Alguns itens ainda constam em aberto para devolução na loja.`;
}
function returnReceiptHtml(r){
  const c=C(r.cid)||{},t=TPL,p=phs(r,"in"),allOk=(p&&!p.inc)||(!p&&r.st==="devolvido");
  const cin=r.chk&&r.chk.in,its=itensOf(r);
  const rows=cin?cin.itens.filter(x=>!x.na).map(x=>`<tr><td>${esc(x.txt)}${x.extra?" (extra)":!x.ok?" (não devolvido)":x.txt!==x.orig?" (alterado)":""}</td><td style="text-align:center;font-weight:700;color:${x.ok?"#1e7a49":"#b04a28"}">${x.ok?"Devolvido ✓":"Pendente ✗"}</td></tr>`).join(""):its.map(s=>`<tr><td>${esc(s.nome.toUpperCase())} - ${esc(s.tam)} - ${esc(cr(s).toUpperCase())}</td><td style="text-align:center;font-weight:700;color:${allOk?"#1e7a49":"#b04a28"}">${allOk?"Devolvido ✓":"Pendente ✗"}</td></tr>`).join("");
  const f=Math.max(0,r.total-r.pago),atd=(cin&&cin.atdNome)||r.atend||"";
  return `<div class="paper"><div class="ph"><span>COMPROVANTE DE DEVOLUÇÃO DE LOCAÇÃO</span><span>Nº: ${r.id}</span></div>
<div class="pcols"><div class="pmark"><img src="img/logo.png" alt="May Ternos" class="brand-logo brand-logo-doc"><div><b style="letter-spacing:.25em">MAY</b><br><small style="letter-spacing:.35em">TERNOS</small></div></div><div><b>${esc(t.locador)}</b><br>${esc(t.cnpj)}<br>${esc(t.endereco)}<br>${esc(t.contato)}${atd?`<br><b>CONFERIDO POR:</b> ${esc(atd.toUpperCase())}`:""}</div></div>
<div class="pcols"><div><b>LOCATÁRIO:</b> ${esc(c.nome||"—")}<br><b>CPF:</b> ${esc(c.cpf||"—")}<br><b>TELEFONE:</b> ${esc(c.tel||"—")}${c.email?`<br><b>E-MAIL:</b> ${esc(c.email)}`:""}</div><div><b>RETIRADA:</b> ${fd(r.retirada)}${r.retHora?" "+esc(fh(r.retHora)):""}<br><b>EVENTO:</b> ${fd(r.evento)}<br><b>DEVOLUÇÃO PREVISTA:</b> ${fd(r.devolucao)}${r.devHora?" "+esc(fh(r.devHora)):""}<br><b>CONFERÊNCIA:</b> ${cin?fdt(cin.ts):fd(TODAY)}</div></div>
<p style="margin:10px 0 6px;padding:8px 12px;border-radius:6px;border:1px solid ${allOk?"#1e7a49":"#b04a28"};background:${allOk?"#eef8f2":"#fdf2ee"}"><b style="color:${allOk?"#1e7a49":"#b04a28"}">Situação da devolução: ${allOk?"COMPLETA — todos os itens devolvidos":"INCOMPLETA — há itens pendentes de devolução"}</b></p>
<table><tr><th>ITEM CONFERIDO</th><th style="text-align:center;width:140px">SITUAÇÃO</th></tr>${rows||'<tr><td colspan="2">Sem peças registradas</td></tr>'}</table>
<p style="margin:10px 0 4px"><b>Resumo financeiro:</b> Total ${brl(r.total)} · Pago ${brl(r.pago)} · Restante ${brl(f)}</p>
<p style="text-align:center;margin:20px 0 0">${esc(t.cidade)}, ${new Date(TODAY+"T12:00:00").toLocaleDateString("pt-BR",{day:"numeric",month:"long",year:"numeric"})}</p>
<div class="sigs"><div>${atd?`<span class="dsg">${esc(atd)}</span><small class="dsm">Conferido em ${cin?fdt(cin.ts):fd(TODAY)}</small>`:"<br><br>"}${esc(SIGN.rotulo)}</div><div>${esc(c.nome||"—")}<br>${esc(t.locatarioRotulo||"Locatário")}</div></div></div>`;
}
async function makeReturnPdf(r){
  const host=document.createElement("div");
  host.style.cssText="position:fixed;left:-99999px;top:0;width:800px;background:#fff;z-index:-1;pointer-events:none";
  host.innerHTML=returnReceiptHtml(r);
  document.body.appendChild(host);
  try{
    const imgs=[...host.querySelectorAll("img")];
    await Promise.all(imgs.map(im=>im.complete?Promise.resolve():new Promise(ok=>{im.onload=ok;im.onerror=ok})));
    return await makePdf(host.firstElementChild);
  }finally{
    host.remove();
  }
}
const wmsg=r=>{const n=C(r.cid).nome.split(" ")[0],hr=r.retHora?" às "+fh(r.retHora):"",hd=r.devHora?" às "+fh(r.devHora):"";
if(r.st==="devolvido")return renderWaMsg(MSG_TPL.devolucao,r);
if(r.st==="cancelado")return `Olá, ${n}! Sobre o cancelamento da locação nº ${r.id}.`;
if(["retirado"].includes(r.st))return TODAY>r.devolucao?`Olá, ${n}! A devolução do terno estava prevista para ${fd(r.devolucao)}${hd}. Consegue passar hoje na loja?`:`Olá, ${n}! Lembrando da devolução do terno em ${fd(r.devolucao)}${hd}.`;
return r.st==="pronto"?`Olá, ${n}! Seu terno está pronto para retirada em ${fd(r.retirada)}${hr}.`:`Olá, ${n}! Sobre a retirada do seu terno em ${fd(r.retirada)}${hr}.`};
const chkIco='<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.5 2.5 4.5-5"/></svg>';
const isFinalizada=r=>!!r&&r.st==="devolvido"&&!incD(r);
const nmSt=(r,inner)=>{const txt=inner!=null?inner:`<b>${nm(r)}</b>`;return isFinalizada(r)?`<span class="cli-ret" title="Locação finalizada (todos os itens devolvidos)">${chkIco}<span>${txt}</span></span>`:txt};
const rowH=(r,sub,pre="")=>`<div class="row tr" data-id="${r.id}" style="align-items:center"><div style="min-width:0">${pre}${nmSt(r)}<div class="mut">${sub}</div></div><div class="ra col">${stag(r)}${act(r.id)}</div></div>`;
const show=(t,u,cls="")=>{toast=t;toastU=u||null;toastCls=cls;draw();clearTimeout(tt);tt=setTimeout(()=>{toast="";toastU=null;toastCls="";draw()},u?6000:(t.length>45?4500:2600))};
function go(v){if(!IS_ADMIN&&(v==="dash"||v==="cfg"||v==="pontoadm"))return show("Acesso restrito à administração");if(v!=="ponto"){ptAuth=null;ptConfirm=null}else if(LOGGED){API.listPonto().then(rows=>{PONTO=rows;if(view==="ponto")draw()}).catch(()=>{})}rentView=null;view=v;menu=null;if(v==="home"&&IS_ADMIN&&LOGGED&&!notifModalOpen&&(reqAlertPending||Date.now()-lastReqAlertAt>=REQ_ALERT_MS)){lastReqAlertAt=Date.now();reqAlertPending=false;if(reqOpenList().length>0){openNotifs("open");window.scrollTo(0,0);return}}draw();window.scrollTo(0,0);if(LOGGED&&(refreshPending||(lastSyncAt&&Date.now()-lastSyncAt>=SYNC_MS))&&!["new","sform","contract","cfg","shist"].includes(v))softRefresh()}
function newR(cli,preset){back=view;rentView=null;D=blank();if(cli)D.cli={...cli};if(preset){if(Array.isArray(preset.itens))D.itens=[...preset.itens];if(Array.isArray(preset.suitLinks))D.suitLinks=preset.suitLinks.map(l=>({...l}));if(preset.lkOpen)D.lkOpen=true}view="new";tab=(preset&&preset.tab)||"Terno";gtab="all";itLinha=(preset&&preset.linha)||"all";QADD={open:false,auth:false,linha:"Adulto",cat:"Terno",modelo:"",cor:"",hex:"#c9a24d",tam:"",preco:"",err:""};q="";sz="";corF="";wcq="";draw();window.scrollTo(0,0)}
function goCli(cid){if(!C(cid))return show("Cliente não encontrado");rentView=null;if(view!=="hist")hback={v:view,open:D&&D.open};hid=cid;menu=null;go("hist")}
function openC(id){if(view!=="new")back=view;rentView=null;D={open:id};view="contract";draw();window.scrollTo(0,0)}
function startEdit(id){const r=RENT.find(x=>x.id===id),aCur=ATD.find(x=>x.id===(r.atendId||""));rentView=null;if(view!=="contract")back=view;
const edPaid=pgsOf(r).map(p=>({...p,d:p.d||r.criada||TODAY,pago:true})),edPlan=Array.isArray(r.pgsPlan)?r.pgsPlan.map(p=>({m:p.m||"Pix",v:String(p.v??""),d:p.d||r.retirada||TODAY,n:p.n||1,pago:false})):[],edPgs=[...edPaid,...edPlan];
D={edit:id,cli:{...C(r.cid)},novo:false,nc:{},ncDup:null,ncErr:"",criada:r.criada||TODAY,criadaHora:r.criadaHora||"",evento:r.evento,retirada:r.retirada,retHora:r.retHora||"",devolucao:r.devolucao,devHora:r.devHora||"",itens:r.itens.filter(i=>STOCK.some(s=>s.id===i)),keepSnaps:(r.itensSnap||[]).filter(sn=>!STOCK.some(s=>s.id===String(sn.id))),pgs:edPgs.length?edPgs:[{m:PM.includes(r.pagto)?r.pagto:"Pix",v:String(r.pago),d:r.criada||TODAY,pago:true}],tm:r.total!==baseOf(r)?String(r.total):"",aj:{...(r.aj||{})},atd:r.atendId||"",atdNome:r.atend||(aCur?aCur.nome:""),atdTs:r.atendTs||"",reqIds:[],suitLinks:Array.isArray(r.suitLinks)?r.suitLinks.map(l=>({...l})):[],lkOpen:!!(r.suitLinks&&r.suitLinks.length),lkQ:"",lkCid:0,lkRid:0,lkSwap:null};
view="new";tab="Terno";gtab="all";itLinha="all";QADD={open:false,auth:false,linha:"Adulto",cat:"Terno",modelo:"",cor:"",hex:"#c9a24d",tam:"",preco:"",err:""};q="";sz="";corF="";wcq="";draw();window.scrollTo(0,0)}
const closeNav=()=>{const n=$("#nav"),o=$("#navov"),m=$("#mmenu");if(n)n.classList.remove("open");if(o)o.classList.remove("open");if(m)m.setAttribute("aria-expanded","false")};
document.querySelectorAll("nav [data-v]").forEach(b=>b.onclick=()=>{closeNav();go(b.dataset.v)});
document.addEventListener("click",()=>{if(menu){menu=null;draw()}});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeNav();if(menu){menu=null;draw()}else if(del||pay||cancelM||postModal||kShare||ajView||editView||itemsView||qaReq||cEdit||ptEdit||notifModalOpen){if(notifModalOpen){lastReqAlertAt=Date.now();reqAlertPending=false}del=null;pay=null;cancelM=null;postModal=null;kShare=null;ajView=null;editView=null;itemsView=null;qaReq=null;cEdit=null;ptEdit=null;notifModalOpen=false;draw()}else if(rentView){rentView=null;draw()}}});

const tblBtns=k=>`<button class="btn ghost noprint" data-tcsv="${k}">Exportar planilha (.csv)</button><button class="btn ghost noprint" data-tpdf="${k}">Gerar PDF</button>`;
const tblReport=d=>{const ns=new Set(d.numCols||[]),now=new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"});
return `<div class="tbl-report">
<div class="dbr-head"><div class="dbr-brand"><div class="pmark"><img src="img/logo.png" alt="May Ternos" class="brand-logo brand-logo-doc"><div><b style="letter-spacing:.22em;font-size:12px">MAY</b><br><small style="letter-spacing:.32em;font-size:8px">TERNOS</small></div></div><div><h2 class="dbr-title">${esc(d.title)}</h2><div style="font-size:10.5px;color:#555">MAY TERNOS · 54.502.862/0001-41 · Fortaleza/CE</div></div></div><div style="text-align:right;font-size:10.5px;color:#333"><b>Emitido em:</b> ${fd(TODAY)} às ${now}</div></div>
${d.meta&&d.meta.length?`<div class="dbr-meta">${d.meta.map(x=>`<div>${esc(x)}</div>`).join("")}</div>`:""}
${d.kpis&&d.kpis.length?`<div class="dbr-kpis">${d.kpis.map(k=>`<div class="dbr-kpi ${k.cls||""}"><small>${esc(k.l)}</small><b>${esc(k.v)}</b></div>`).join("")}</div>`:""}
<table class="dbr-tbl"><thead><tr>${d.head.map((h,i)=>`<th${ns.has(i)?' class="num"':""}>${esc(h)}</th>`).join("")}</tr></thead><tbody>${d.body.map(r=>`<tr>${r.map((c,i)=>`<td${ns.has(i)?' class="num"':""}>${esc(c)}</td>`).join("")}</tr>`).join("")||`<tr><td colspan="${d.head.length}">Nenhum registro encontrado.</td></tr>`}</tbody></table>
</div>`};

let SH=null,HN=10,HF={d:TODAY,tipo:"Barra",onde:"Interno",desc:"",custo:""};const HT=["Barra","Manga","Cintura","Pences","Ombro","Lavagem","Passagem","Botão / forro","Outro"];
let SVP={y:TODAY.slice(0,4),m:TODAY.slice(5,7),d:TODAY.slice(8,10),q:""},SVD={y:TODAY.slice(0,4),m:TODAY.slice(5,7),d:"00"};
const saleIn=(r,f)=>r.criada&&r.criada.slice(0,4)===f.y&&(f.m==="00"||r.criada.slice(5,7)===f.m)&&(f.d==="00"||r.criada.slice(8,10)===f.d);
const svSum=l=>({n:l.length,t:sm(l.map(r=>+r.total)),p:sm(l.map(r=>Math.min(+r.pago,+r.total)))});
const svF=(k,f)=>{const ys=[...new Set([TODAY.slice(0,4),f.y,...RENT.map(r=>(r.criada||"").slice(0,4)).filter(Boolean)])].sort(),dim=f.m==="00"?31:new Date(+f.y,+f.m,0).getDate();
return `<div class="dbf noprint"><select data-sv="${k}:d" aria-label="Dia"><option value="00">Todos os dias</option>${Array.from({length:dim},(_,i)=>pad(i+1)).map(d=>`<option ${d===f.d?"selected":""}>${d}</option>`).join("")}</select><select data-sv="${k}:m" aria-label="Mês"><option value="00">Todos os meses</option>${MN.map((m,i)=>`<option value="${pad(i+1)}" ${pad(i+1)===f.m?"selected":""}>${m}</option>`).join("")}</select><select data-sv="${k}:y" aria-label="Ano">${ys.map(y=>`<option ${y===f.y?"selected":""}>${y}</option>`).join("")}</select></div>`};
const cliN=r=>esc(C(r.cid)?C(r.cid).nome:"—");
function sales(){const q=SVP.q.trim().toLowerCase();let l=RENT.filter(r=>saleIn(r,SVP));
if(q)l=l.filter(r=>(r.id+" "+(r.atend||"")+" "+(C(r.cid)?C(r.cid).nome+" "+C(r.cid).tel:"")).toLowerCase().includes(q));
l.sort((a,b)=>b.criada.localeCompare(a.criada)||b.id-a.id);const S=svSum(l);
const cardsH=IS_ADMIN?`<div class="stats"><div class="stat"><span>Vendas</span><b>${S.n}</b></div><div class="stat"><span>Total vendido</span><b>${brl(S.t)}</b></div><div class="stat"><span>Recebido</span><b>${brl(S.p)}</b></div><div class="stat ${S.t>S.p?"bad":""}"><span>A receber</span><b>${brl(Math.max(0,S.t-S.p))}</b></div></div>`:`<div class="stats"><div class="stat" style="max-width:240px"><span>Vendas</span><b>${S.n}</b></div></div>`;
const headH=IS_ADMIN?`<tr><th>Data</th><th>Nº</th><th>Cliente</th><th>Atendente</th><th>Peças</th><th>Total</th><th>Pago</th><th>Falta pagar</th><th>Pagamento</th><th></th></tr>`:`<tr><th>Data</th><th>Nº</th><th>Cliente</th><th>Atendente</th><th>Peças</th><th>Situação</th><th>Pagamento</th><th></th></tr>`;
const bodyH=l.map(r=>`<tr><td>${fd(r.criada)}</td><td><button class="btn ghost xs" data-sale="${r.id}">#${r.id}</button></td><td class="td-wrap">${nmSt(r,C(r.cid)?`<button type="button" class="cli-link" data-h="${r.cid}">${cliN(r)}</button>`:cliN(r))}</td><td>${esc(r.atend||"—")}</td><td class="td-wrap">${itx(r)}</td>${IS_ADMIN?`<td>${brl(r.total)}</td><td>${brl(r.pago)}</td><td>${r.total-r.pago>0?`<span class="tag warn">${brl(r.total-r.pago)}</span>`:`<span class="tag ok">quitado</span>`}</td>`:`<td>${r.total-r.pago>0?`<span class="tag warn">pendente</span>`:`<span class="tag ok">quitado</span>`}</td>`}<td>${esc(r.pagto||"—")}</td><td>${act(r.id)}</td></tr>`).join("")||`<tr><td colspan="${IS_ADMIN?10:8}" class="mut" style="padding:24px">Nenhuma venda encontrada neste período.</td></tr>`;
return `<div class="tbl-screen"><div class="top"><h1>Vendas realizadas</h1><div class="top-act">${tblBtns("sales")}<button class="btn ghost" data-go="home">← Hoje</button></div></div>
<div class="dbf" style="margin-bottom:16px">${svF("p",SVP)}<input id="svq" placeholder="Buscar por cliente, telefone, atendente ou nº" value="${esc(SVP.q)}" style="max-width:340px"></div>
${cardsH}
<div class="card scroll"><table><thead>${headH}</thead><tbody>${bodyH}</tbody></table></div></div>${tblReport(getTbl("sales"))}`}
const stor=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||"null");localStorage.setItem(k,JSON.stringify(v))}catch(_){return null}};
let ATD=[],SIGN={rotulo:"MAY TERNOS · Atendente"},IS_ADMIN=false,ADM_DEFAULT=true,USER_EMAIL="",ADM={until:0},ADMV=null,VPREV="home",pinFails=0,pinLock=0,adming=false;
const admOK=()=>IS_ADMIN&&ADM.until>Date.now(),fdt=i=>{try{return new Date(i).toLocaleString("pt-BR",{dateStyle:"short",timeStyle:"short"}).replace(", "," às ")}catch(_){return""}};
function askPin({title,sub,check}){return new Promise(res=>{const ov=document.createElement("div");ov.className="ov ov-top";ov.innerHTML=`<div class="pinbox" role="dialog" aria-modal="true" aria-label="${esc(title)}"><h2>${esc(title)}</h2><p class="mut" style="margin:6px 0 14px">${esc(sub||"")}</p><input id="pinin" type="password" inputmode="numeric" autocomplete="off" maxlength="6" placeholder="••••" aria-label="PIN"><p class="err" id="pinerr" role="alert"></p><div class="pinbt"><button class="btn ghost" id="pinx" type="button">Cancelar</button><button class="btn" id="pinok" type="button">Confirmar</button></div></div>`;document.body.appendChild(ov);
const i=ov.querySelector("#pinin"),er=ov.querySelector("#pinerr"),okb=ov.querySelector("#pinok"),nob=ov.querySelector("#pinx");i.focus();let busy=false;
const end=v=>{ov.remove();document.removeEventListener("keydown",kd);res(v)};
const ok=async()=>{if(busy)return;const v=i.value.trim();if(!/^\d{4,6}$/.test(v)){er.textContent="Digite o PIN (4 a 6 números).";i.focus();return}
if(Date.now()<pinLock){er.textContent="Muitas tentativas. Aguarde alguns segundos.";return}
if(!check){pinFails=0;end(v);return}
busy=true;okb.disabled=true;nob.disabled=true;okb.textContent="Verificando…";er.textContent="";
try{
  if(await check(v)){pinFails=0;end(v);return}
  if(++pinFails>=5){pinLock=Date.now()+30000;pinFails=0}
  er.textContent="PIN incorreto.";i.value="";i.focus();
}catch(err){
  er.textContent=(err&&err.message)?err.message:"Erro ao verificar PIN. Tente novamente.";
}finally{
  if(ov.isConnected){busy=false;okb.disabled=false;nob.disabled=false;okb.textContent="Confirmar"}
}};
const kd=e=>{if(e.key==="Escape"&&!busy){e.stopPropagation();end(null)}if(e.key==="Enter"&&!busy){e.preventDefault();ok()}};document.addEventListener("keydown",kd);
okb.onclick=ok;nob.onclick=()=>{if(!busy)end(null)};i.oninput=()=>{i.value=i.value.replace(/\D/g,"")}})}
async function adminGate(t){if(!IS_ADMIN)return show("Acesso restrito à administração");if(adming)return;adming=true;const p=await askPin({title:"PIN administração",sub:"Informe o PIN administração para abrir "+(t==="dash"?"o Dashboard.":t==="pontoadm"?"o controle de ponto (administração).":"as Configurações."),check:v=>API.verifyAdminPin(v)});adming=false;if(p){ADM.until=Date.now()+9e5;view=t;draw()}}
function confirmAdminDelete({title,sub,onConfirm}){
  if(!IS_ADMIN)return show("Apenas a administração pode excluir registros.");
  return new Promise(res=>{
    const ov=document.createElement("div");
    ov.className="ov ov-top";
    ov.innerHTML=`<div class="pinbox" role="dialog" aria-modal="true" aria-label="${esc(title)}" style="width:min(420px,100%)"><h2>${esc(title)}</h2><p class="mut" style="margin:6px 0 14px">${esc(sub||"Essa ação não pode ser desfeita.")}</p><label for="delpin">PIN administração *</label><input id="delpin" type="password" inputmode="numeric" autocomplete="off" maxlength="6" placeholder="••••" aria-label="PIN administração"><p class="err" id="delerr" role="alert"></p><div class="pinbt"><button class="btn ghost" id="delno" type="button">Cancelar</button><button class="btn" id="delok" type="button" style="background:var(--warn);color:#fff">Excluir</button></div></div>`;
    document.body.appendChild(ov);
    const inp=ov.querySelector("#delpin"),er=ov.querySelector("#delerr"),okb=ov.querySelector("#delok"),nob=ov.querySelector("#delno");
    inp.focus();let busy=false;
    const end=v=>{ov.remove();document.removeEventListener("keydown",kd);res(v)};
    const kd=e=>{if(e.key==="Escape"&&!busy)end(false);if(e.key==="Enter"&&!busy)ok()};
    const ok=async()=>{
      if(busy)return;
      const v=inp.value.trim();
      if(!/^\d{4,6}$/.test(v)){er.textContent="Digite o PIN da administração (4 a 6 números).";inp.focus();return}
      if(Date.now()<pinLock){er.textContent="Muitas tentativas. Aguarde alguns segundos.";return}
      busy=true;okb.disabled=true;nob.disabled=true;okb.textContent="Excluindo…";er.textContent="";
      try{
        const valid=await API.verifyAdminPin(v);
        if(!valid){if(++pinFails>=5){pinLock=Date.now()+30000;pinFails=0}er.textContent="PIN incorreto.";inp.value="";inp.focus();busy=false;okb.disabled=false;nob.disabled=false;okb.textContent="Excluir";return}
        pinFails=0;await onConfirm();end(true);
      }catch(e){er.textContent=e&&e.message?e.message:"Erro ao excluir.";busy=false;okb.disabled=false;nob.disabled=false;okb.textContent="Excluir"}
    };
    document.addEventListener("keydown",kd);
    nob.onclick=()=>{if(!busy)end(false)};
    okb.onclick=ok;
    inp.oninput=()=>{inp.value=inp.value.replace(/\D/g,"")};
  });
}
function delClient(id){
  if(!IS_ADMIN)return show("Apenas a administração pode excluir clientes.");
  const i=CLIENTS.findIndex(c=>c.id===id),c=CLIENTS[i];if(!c)return;
  const nr=RENT.filter(r=>r.cid===id).length;
  if(nr)return show(`Não dá para excluir: este cliente possui ${nr} locaç${nr>1?"ões":"ão"}. Exclua as locações primeiro.`);
  confirmAdminDelete({
    title:`Tem certeza que deseja excluir o cliente ${c.nome}?`,
    sub:"O cadastro do cliente será removido permanentemente. Essa ação não pode ser desfeita.",
    onConfirm:async()=>{await API.deleteClient(id);CLIENTS.splice(i,1);REQ.forEach(x=>{if(x.quem===id)x.quem=0});if(view==="hist"){hid=null;view="clients"}show("Cliente excluído")}
  });
}
function delRental(id){
  if(!IS_ADMIN)return show("Apenas a administração pode excluir locações.");
  const i=RENT.findIndex(r=>r.id===id),r=RENT[i];if(!r)return;
  confirmAdminDelete({
    title:`Tem certeza que deseja excluir a locação #${r.id}?`,
    sub:`${(C(r.cid)||{}).nome||"Cliente"} · evento em ${fd(r.evento)}. Essa ação não pode ser desfeita.`,
    onConfirm:async()=>{await API.deleteRental(r.id);RENT.splice(i,1);REQ.forEach(x=>{if(x.rid===r.id)x.rid=null});purgeAj(r.id);if(rentView===r.id)rentView=null;if(view==="contract")view=back||"list";show("Locação excluída")}
  });
}
function openCancelModal(id){
  if(!IS_ADMIN)return show("Apenas a administração pode cancelar locações.");
  const r=RENT.find(x=>x.id===id);if(!r)return;
  if(r.st==="cancelado")return show("Esta locação já está cancelada.");
  cancelM={id:r.id,data:TODAY,estorno:r.pago>0,valor:r.pago>0?String(r.pago):"0",metodo:"Pix",motivo:"",pin:"",err:""};
  draw();
}
function cancelModal(){
  const r=RENT.find(x=>x.id===cancelM.id);if(!r)return"";
  return `<div class="ov"><div class="pinbox" role="dialog" aria-modal="true" aria-label="Cancelar / Estornar locação" style="width:min(450px,100%)">
  <h2>Cancelar / Estornar #${r.id}</h2>
  <p class="mut" style="margin:6px 0 14px">${nm(r)} · Total ${brl(r.total)} · Pago ${brl(r.pago)}</p>
  <label for="cm-dt">Data do cancelamento *</label>
  <input id="cm-dt" type="date" value="${esc(cancelM.data)}" style="margin-bottom:12px">
  <label class="ckr" style="margin:6px 0 12px;cursor:pointer"><input id="cm-est" type="checkbox" ${cancelM.estorno?"checked":""}><span>Houve devolução de valor (estorno)?</span></label>
  ${cancelM.estorno?`<div class="g2" style="margin-bottom:12px"><div><label for="cm-val">Valor estornado (R$)</label><input id="cm-val" type="number" min="0" step="0.01" max="${r.pago}" value="${esc(cancelM.valor)}"></div><div><label for="cm-met">Forma da devolução</label><select id="cm-met">${PM.map(m=>`<option ${cancelM.metodo===m?"selected":""}>${m}</option>`).join("")}</select></div></div>`:""}
  <label for="cm-mot">Motivo / observação (opcional)</label>
  <input id="cm-mot" value="${esc(cancelM.motivo)}" placeholder="Ex.: desistência do cliente" style="margin-bottom:12px">
  <label for="cm-pin">PIN administração *</label>
  <input id="cm-pin" type="password" inputmode="numeric" autocomplete="off" maxlength="6" value="${esc(cancelM.pin)}" placeholder="••••">
  <p class="err" id="cm-err" role="alert">${esc(cancelM.err||"")}</p>
  <div class="pinbt"><button class="btn ghost" id="cm-no" type="button">Voltar</button><button class="btn" id="cm-ok" type="button" style="background:var(--warn)">Confirmar cancelamento</button></div>
  </div></div>`;
}
function postActionModal(){
  if(!postModal)return"";
  const r=RENT.find(x=>x.id===postModal.id);if(!r)return"";
  const c=C(r.cid)||{},isDev=postModal.kind==="devolucao";
  const msg=isDev?renderWaMsg(MSG_TPL.devolucao,r):renderWaMsg(MSG_TPL.locacao,r);
  return `<div class="ov"><div class="mod" role="dialog" aria-modal="true" aria-label="Compartilhar no WhatsApp">
  <h2>${isDev?`Devolução confirmada · #${r.id}`:`Locação #${r.id} registrada!`}</h2>
  <p class="mut" style="margin:6px 0 12px">${esc(c.nome||"Cliente")}${isDev?` · ${postModal.ok}/${postModal.total} itens devolvidos`:` · Evento ${fd(r.evento)}`}</p>
  <label>Prévia da mensagem para o WhatsApp</label>
  <textarea readonly style="min-height:130px;font-size:13px;margin-bottom:14px">${esc(msg)}</textarea>
  <div style="display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap">
    <button class="btn ghost" id="pmclose" type="button">Fechar</button>
    ${!isDev?`<button class="btn ghost" id="pmpdf" type="button">Enviar PDF + mensagem</button>`:""}
    <button class="btn" id="pmwa" type="button" style="background:#1c8a4c;color:#fff">${isDev?"Enviar comprovante de devolução":"Enviar comprovante no WhatsApp"}</button>
  </div>
  </div></div>`;
}
function cardShareTxt(r){
  const c=C(r.cid)||{},its=(typeof itensOf==="function"?itensOf(r):r.itens.map(i=>STOCK.find(s=>s.id===i)).filter(Boolean));
  const f=Math.max(0,r.total-r.pago),aj=ajPlain(r.aj),ptMap=r.prodTasks||{};
  const stg=PROD_COLS.filter(([k])=>ptMap[k]&&ptMap[k].atdNome).map(([k,l])=>`• ${l}: ${ptMap[k].atdNome}`);
  const obs=[];
  if(incR(r))obs.push("⚠ Retirada incompleta");
  if(incD(r))obs.push("⚠ Devolução incompleta");
  if(isFinalizada(r))obs.push("✓ Locação finalizada");
  const lines=[`*Locação #${r.id}*${isProdUrg(r)?" · URGENTE":""}`,`*Status:* ${stl(r)[0]}`];
  if(obs.length)lines.push(obs.join(" · "));
  lines.push(`*Cliente:* ${c.nome||"Cliente removido"}`);
  if(c.tel)lines.push(`*Telefone:* ${c.tel}`);
  lines.push("");
  lines.push("*Peças:*");
  if(its.length)its.forEach(s=>lines.push(`• ${s.nome}${s.cod!=null?" nº "+s.cod:""}${s.temp?" (item temporário)":""} · ${cr(s)} · Tam. ${s.tam}`));
  else lines.push("• Sem peças registradas");
  lines.push("");
  lines.push("*Datas:*");
  lines.push(`• Retirada: ${fd(r.retirada)}${r.retHora?" às "+fh(r.retHora):""}`);
  lines.push(`• Evento: ${fd(r.evento)}`);
  lines.push(`• Devolução: ${fd(r.devolucao)}${r.devHora?" às "+fh(r.devHora):""}`);
  if(aj.length){lines.push("");lines.push("*Ajustes:*");aj.forEach(a=>lines.push(`• ${a}`))}
  if(stg.length){lines.push("");lines.push("*Produção:*");stg.forEach(s=>lines.push(s))}
  lines.push("");
  lines.push(`*Financeiro:* ${f>0?"Falta pagar "+brl(f):"Quitado"}`);
  return lines.join("\n");
}
function kShareModal(){
  const r=RENT.find(x=>x.id===kShare.id);if(!r)return"";
  const c=C(r.cid)||{};
  return `<div class="ov ov-top"><div class="mod" role="dialog" aria-modal="true" aria-label="Compartilhar locação #${r.id}" style="max-width:500px">
  <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px">
    <div><h2>Compartilhar · #${r.id}</h2><p class="mut" style="margin:4px 0 12px">${esc(c.nome||"Cliente")}${c.tel?" · "+esc(c.tel):""}</p></div>
    <button class="xb" id="ksclosex" type="button" title="Fechar" aria-label="Fechar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
  </div>
  <label for="ks-txt">Resumo do card</label>
  <textarea id="ks-txt" style="min-height:220px;font-size:13px;margin-bottom:14px">${esc(kShare.txt)}</textarea>
  <div style="display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap">
    <button class="btn ghost" id="ksclose" type="button">Fechar</button>
    <button class="btn ghost" id="kscopy" type="button">Copiar texto</button>
    ${navigator.share?'<button class="btn ghost" id="ksother" type="button">Outros apps</button>':""}
    <button class="btn ghost" id="kswa" type="button">WhatsApp (outros)</button>
    <button class="btn" id="kscli" type="button" style="background:#1c8a4c;color:#fff">Contato do cliente</button>
  </div>
  </div></div>`;
}

let DBG={y:TODAY.slice(0,4),m:TODAY.slice(5,7),d:"00"},DBT={y:TODAY.slice(0,4),m:TODAY.slice(5,7),d:"00"},DBC={y:TODAY.slice(0,4),m:"00",d:"00"},dbs={l:1,c:1,v:1},dbv={open:false,f:"all",q:""};
const MN=["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"],sm=a=>a.reduce((t,x)=>t+x,0);
const PAYS=()=>RENT.flatMap(r=>r.pgs&&r.pgs.length?r.pgs.map(p=>({m:p.m,v:+p.v,d:p.d||r.retirada||r.criada,n:p.n})):r.pago>0?[{m:String(r.pagto||"Pix").split(" + ")[0],v:+r.pago,d:r.retirada||r.criada}]:[]);
const inF=(d,f)=>!!d&&d.slice(0,4)===f.y&&(f.m==="00"||d.slice(5,7)===f.m)&&(f.d==="00"||d.slice(8,10)===f.d);
const inLF=(d,f)=>!!d&&(f.y==="00"||d.slice(0,4)===f.y)&&(f.m==="00"||d.slice(5,7)===f.m)&&(f.d==="00"||d.slice(8,10)===f.d);
const fLbl=f=>{const y=f.y==="00"?"todos os anos":f.y;return f.m==="00"&&f.d==="00"?(f.y==="00"?"Todos os anos, meses e dias":"Ano de "+y+" (todos os meses e dias)"):f.m!=="00"&&f.d==="00"?MN[+f.m-1]+" de "+y+" (todos os dias)":f.m!=="00"&&f.d!=="00"?`${f.d}/${f.m}/${y}`:`Dia ${f.d} · todos os meses (${y})`};
const fShort=f=>f.d!=="00"&&f.m!=="00"?`${f.d}/${f.m}/${f.y==="00"?"*":f.y}`:f.d!=="00"?`Dia ${f.d}/${f.y==="00"?"*":f.y}`:f.m!=="00"?`${MN[+f.m-1]}/${f.y==="00"?"*":f.y}`:(f.y==="00"?"Tudo":f.y);
const dbF=(k,f,yrs)=>{const dim=f.m==="00"?31:new Date(+(f.y==="00"?TODAY.slice(0,4):f.y),+f.m,0).getDate();
return `<div class="dbf noprint"><select data-dbf="${k}:d" aria-label="Dia"><option value="00" ${f.d==="00"?"selected":""}>Todos os dias</option>${Array.from({length:dim},(_,i)=>pad(i+1)).map(d=>`<option value="${d}" ${d===f.d?"selected":""}>${d}</option>`).join("")}</select><select data-dbf="${k}:m" aria-label="Mês"><option value="00" ${f.m==="00"?"selected":""}>Todos os meses</option>${MN.map((m,i)=>`<option value="${pad(i+1)}" ${pad(i+1)===f.m?"selected":""}>${m}</option>`).join("")}</select><select data-dbf="${k}:y" aria-label="Ano">${yrs.map(y=>`<option value="${y}" ${y===f.y?"selected":""}>${y}</option>`).join("")}</select></div>`};

let PONTO=[],ptAuth=null,ptConfirm=null,ptEdit=null,PTF={y:TODAY.slice(0,4),m:TODAY.slice(5,7),d:"00",atd:""},ptSumF="all";
let HOUR_BANK=[],ptAdmTab="resumo",ptSumModo="all";
const PT_SEM_SEC=42*3600,PT_MES_SEC=220*3600;
const todayStr=()=>{const d=new Date();return d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate())};
const nowTime=()=>{const d=new Date();return pad(d.getHours())+":"+pad(d.getMinutes())+":"+pad(d.getSeconds())};
const toSec=h=>{const[a=0,b=0,c=0]=String(h||"").split(":").map(Number);return a*3600+b*60+c};
const fmtDur=s=>{s=Math.max(0,Math.round(s));if(s<60)return s+"s";const h=Math.floor(s/3600),m=Math.floor((s%3600)/60);return `${h}h ${pad(m)}min`};
const ptInF=(d,f)=>!!d&&d.slice(0,4)===f.y&&(f.m==="00"||d.slice(5,7)===f.m)&&(f.d==="00"||d.slice(8,10)===f.d);
const ptMatch=(p,a)=>!!a&&((p.atdId&&a.id&&String(p.atdId)===String(a.id))||(!p.atdId&&normTxt(p.atdNome)===normTxt(a.nome)));
const ptIsEnt=t=>normTxt(t)==="entrada";
const ptHoje=(a,d)=>PONTO.filter(p=>ptMatch(p,a)&&p.d===d).sort((x,y)=>toSec(x.hora)-toSec(y.hora)||(Number(x.id)||0)-(Number(y.id)||0));
const ptOrig=s=>{const ps=[s.in,s.lunchIn,s.lunchOut,s.out].filter(Boolean);if(!ps.length)return"PIN";const o=ps.map(p=>p.manual?"Manual (adm)":"PIN");return[...new Set(o)].join(" / ")};
const ptKind=t=>{const n=normTxt(t).trim();if(n==="entrada")return"in";if(n==="almoco inicio"||n==="inicio almoco")return"lin";if(n==="almoco fim"||n==="fim almoco")return"lout";return"out"};
const ptPillCls=t=>({in:"k-e",lin:"k-r",lout:"k-l",out:"k-d"}[ptKind(t)]||"k-d");
const fmtSignedDur=s=>{const neg=s<0;return(neg?"-":"+")+(Math.abs(s)<60?Math.abs(Math.round(s))+"s":fmtDur(Math.abs(s)))};
function pontoCalc(list){
  const byA={},shifts=[];
  const ord=[...list].sort((a,b)=>a.d.localeCompare(b.d)||toSec(a.hora)-toSec(b.hora)||(Number(a.id)||0)-(Number(b.id)||0));
  const ensure=p=>{const k=p.atdId||normTxt(p.atdNome);if(!byA[k])byA[k]={id:p.atdId,nome:p.atdNome,days:new Set(),inN:0,outN:0,lunchN:0,sec:0,lunchSec:0,open:null,unpaired:0,byWeek:{},byMonth:{}};return byA[k]};
  const closeErr=o=>{if(!o.open)return;o.unpaired++;shifts.push(o.open);o.open=null};
  ord.forEach(p=>{
    const o=ensure(p),kd=ptKind(p.tipo);o.days.add(p.d);
    if(kd==="in"){
      o.inN++;if(o.open)closeErr(o);
      o.open={d:p.d,atdId:p.atdId,atdNome:p.atdNome,in:p,lunchIn:null,lunchOut:null,out:null,lunchSec:0,dur:null};
    }else if(kd==="lin"){
      o.lunchN++;
      if(o.open&&o.open.d===p.d&&!o.open.lunchIn){o.open.lunchIn=p}
      else{o.unpaired++;shifts.push({d:p.d,atdId:p.atdId,atdNome:p.atdNome,in:null,lunchIn:p,lunchOut:null,out:null,lunchSec:0,dur:null})}
    }else if(kd==="lout"){
      if(o.open&&o.open.d===p.d&&o.open.lunchIn&&!o.open.lunchOut){
        o.open.lunchOut=p;o.open.lunchSec=Math.max(0,toSec(p.hora)-toSec(o.open.lunchIn.hora));
      }else{o.unpaired++;shifts.push({d:p.d,atdId:p.atdId,atdNome:p.atdNome,in:null,lunchIn:null,lunchOut:p,out:null,lunchSec:0,dur:null})}
    }else{
      o.outN++;
      if(o.open&&o.open.d===p.d&&o.open.in){
        const cur=o.open;cur.out=p;
        if(cur.lunchIn&&cur.lunchOut){cur.dur=Math.max(0,(toSec(p.hora)-toSec(cur.in.hora))-cur.lunchSec)}
        else if(cur.lunchIn&&!cur.lunchOut){cur.dur=Math.max(0,toSec(cur.lunchIn.hora)-toSec(cur.in.hora));cur.lunchMissing=true}
        else{cur.dur=Math.max(0,toSec(p.hora)-toSec(cur.in.hora))}
        o.sec+=cur.dur;o.lunchSec+=cur.lunchSec;
        const wk=weekRange(cur.d)[0],ym=cur.d.slice(0,7);
        o.byWeek[wk]=(o.byWeek[wk]||0)+cur.dur;
        o.byMonth[ym]=(o.byMonth[ym]||0)+cur.dur;
        shifts.push(cur);o.open=null;
      }else{
        if(o.open)closeErr(o);
        o.unpaired++;shifts.push({d:p.d,atdId:p.atdId,atdNome:p.atdNome,in:null,lunchIn:null,lunchOut:null,out:p,lunchSec:0,dur:null});
      }
    }
  });
  Object.values(byA).forEach(o=>{if(o.open)shifts.push(o.open)});
  shifts.sort((a,b)=>{
    const dc=b.d.localeCompare(a.d);if(dc)return dc;
    const hA=(a.out||a.lunchOut||a.lunchIn||a.in).hora,hB=(b.out||b.lunchOut||b.lunchIn||b.in).hora;
    return toSec(hB)-toSec(hA);
  });
  const res=Object.values(byA).map(o=>{
    const extraSem=sm(Object.values(o.byWeek).map(w=>Math.max(0,w-PT_SEM_SEC)));
    const extraMes=sm(Object.values(o.byMonth).map(m=>Math.max(0,m-PT_MES_SEC)));
    const hit42=Object.values(o.byWeek).filter(w=>w>=PT_SEM_SEC).length;
    const hit210=Object.values(o.byMonth).filter(m=>m>=PT_MES_SEC).length;
    return{...o,dias:o.days.size,abertos:o.unpaired+(o.open?1:0),extraSem,extraMes,hit42,hit210};
  }).sort((a,b)=>b.sec-a.sec||a.nome.localeCompare(b.nome));
  return{res,ord,shifts};
}
const addHoursHM=(hm,mins)=>{const[h=0,m=0]=String(hm||"00:00").split(":").map(Number);const tot=(h*60+m+mins)%1440;return pad(Math.floor(tot/60))+":"+pad(tot%60)};
const ptBankSummary=a=>{
  const myP=PONTO.filter(p=>ptMatch(p,a)).map(p=>({...p,atdId:a.id}));
  const{res}=pontoCalc(myP),r=res[0]||{sec:0,extraSem:0,extraMes:0,hit42:0,hit210:0,byWeek:{},byMonth:{}};
  const curWk=weekRange(TODAY)[0],curYm=TODAY.slice(0,7);
  const wkSec=r.byWeek[curWk]||0,moSec=r.byMonth[curYm]||0;
  const generated=r.extraMes;
  const adjs=HOUR_BANK.filter(b=>ptMatch(b,a));
  const plusSec=sm(adjs.filter(b=>b.min>0).map(b=>b.min*60));
  const minusSec=sm(adjs.filter(b=>b.min<0).map(b=>b.min*60));
  return{wkSec,moSec,generated,extraSem:r.extraSem,extraMes:r.extraMes,hit42:r.hit42,hit210:r.hit210,plusSec,minusSec,saldoSec:generated+plusSec+minusSec};
};
function ponto(){
const curD=todayStr(),curT=nowTime(),hojeList=ptAuth?ptHoje(ptAuth,curD):[];
const{shifts:todayShifts}=ptAuth?pontoCalc(hojeList):{shifts:[]};
const openS=todayShifts.find(s=>s.in&&!s.out),last=hojeList[hojeList.length-1];
let stLabel="Sem ponto hoje",stCls="inf",btnMain={tipo:"Entrada",lbl:"Bater ponto · Entrada"},btnAlt=null;
if(openS){
  if(openS.lunchIn&&!openS.lunchOut){
    stLabel=`Em almoço desde ${openS.lunchIn.hora.slice(0,5)} (prev. 1h: ${addHoursHM(openS.lunchIn.hora,60)})`;stCls="inf";
    btnMain={tipo:"Almoço fim",lbl:"Voltar do almoço"};
    btnAlt={tipo:"Saída",lbl:"Encerrar expediente (Saída)"};
  }else if(openS.lunchIn&&openS.lunchOut){
    stLabel=`Voltou do almoço às ${openS.lunchOut.hora.slice(0,5)}`;stCls="ok";
    btnMain={tipo:"Saída",lbl:"Bater ponto · Saída"};
  }else{
    stLabel=`Em turno desde ${openS.in.hora.slice(0,5)}`;stCls="ok";
    btnMain={tipo:"Almoço início",lbl:"Sair para o almoço"};
    btnAlt={tipo:"Saída",lbl:"Bater ponto · Saída (sem almoço)"};
  }
}else if(last){
  stLabel=`Saiu às ${last.hora.slice(0,5)}`;stCls="";
}
let histCard="";
if(ptAuth){
  const curYM=curD.slice(0,7),myFilt=PONTO.filter(p=>ptMatch(p,ptAuth)&&p.d&&p.d.slice(0,7)===curYM).map(p=>({...p,atdId:ptAuth.id}));
  const{shifts}=pontoCalc(myFilt);
  histCard=`<section class="card pt-hist">
    <div class="dbh" style="margin-bottom:10px"><div><h2 style="margin:0">Meus registros · ${esc(ptAuth.nome)}</h2><p class="mut" style="margin:2px 0 0">${MN[+curD.slice(5,7)-1]} de ${curD.slice(0,4)}</p></div></div>
    <div class="scroll"><table><thead><tr><th>Data</th><th>Entrada</th><th>Almoço</th><th>Saída</th><th>Líquido</th><th>Origem</th></tr></thead><tbody>${shifts.map(s=>`<tr><td>${fd(s.d)}</td><td>${s.in?`<span class="pill k-e" style="margin-right:6px">Entrada</span><b>${esc(s.in.hora.slice(0,5))}</b>`:'<span class="mut">—</span>'}</td><td>${s.lunchIn?(s.lunchOut?`${esc(s.lunchIn.hora.slice(0,5))} → ${esc(s.lunchOut.hora.slice(0,5))} <span class="mut">(${fmtDur(s.lunchSec)})</span>`:`<span class="tag inf">Desde ${esc(s.lunchIn.hora.slice(0,5))}</span>`):'<span class="mut">—</span>'}</td><td>${s.out?`<span class="pill k-d" style="margin-right:6px">Saída</span><b>${esc(s.out.hora.slice(0,5))}</b>`:'<span class="tag warn">Em aberto</span>'}</td><td>${s.dur!=null?`<b>${fmtDur(s.dur)}</b>`:'<span class="mut">—</span>'}</td><td><span class="tag">${ptOrig(s)}</span></td></tr>`).join("")||'<tr><td colspan="6" class="mut" style="padding:20px">Nenhum registro de ponto neste mês.</td></tr>'}</tbody></table></div>
  </section>`;
}
const card=`<div class="pt-wrap"><section class="card">
<div class="mut">Horário atual · ${fd(curD)}</div>
<div class="pt-clk" id="ptclk">${curT}</div>
<div style="margin-top:16px"><label for="ptatd">Atendente</label>${ATD.length?`<div style="display:flex;gap:8px;align-items:center"><select id="ptatd"><option value="">Selecione seu nome…</option>${ATD.map(a=>`<option value="${a.id}" ${ptAuth&&ptAuth.id===a.id?"selected":""}>${esc(a.nome)}</option>`).join("")}</select>${ptAuth?`<button class="btn ghost" id="ptout" type="button" style="flex:none">Trocar</button>`:""}</div>`:`<p class="mut">Nenhuma atendente cadastrada ainda. A administração cadastra em Configurações.</p>`}</div>
${ptAuth?`<div class="pt-box">
<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><div><b>${esc(ptAuth.nome)}</b><div class="mut">Identidade confirmada com PIN</div></div><span class="tag ${stCls}">${esc(stLabel)}</span></div>
<button class="btn pt-btn" data-ptpunch="${esc(btnMain.tipo)}" type="button">${esc(btnMain.lbl)}</button>
${btnAlt?`<button class="btn ghost" data-ptpunch="${esc(btnAlt.tipo)}" type="button" style="width:100%">${esc(btnAlt.lbl)}</button>`:""}
${ptConfirm?`<div class="pt-ok" role="status">✓ Ponto batido com sucesso! <b>${esc(ptConfirm.tipo)}</b> registrada para ${esc(ptConfirm.nome)} às <b>${esc(ptConfirm.hora)}</b>.</div>`:""}
${hojeList.length?`<div><div class="sub" style="margin:4px 0 8px">Seus registros de hoje (${fd(curD)})</div>${hojeList.map(p=>`<div class="row" style="padding:8px 0"><span><span class="pill ${ptPillCls(p.tipo)}">${esc(p.tipo)}</span></span><b>${esc(p.hora)}</b></div>`).join("")}</div>`:""}
</div>`:""}
</section></div>`;
return `<div class="top"><div><h1>Controle de ponto</h1><p class="mut" style="margin:4px 0 0">Selecione seu nome, confirme seu PIN e registre entrada, almoço ou saída</p></div>${IS_ADMIN?'<button class="btn ghost" id="ptadmbtn" type="button">Administração do ponto</button>':""}</div>
${ptAuth?`<div class="pt-grid">${card}${histCard}</div>`:card}`}

function pontoadm(){
const atdIds=new Set(ATD.map(a=>a.id)),atdNomes=new Set(ATD.map(a=>normTxt(a.nome)));
const isAtv=p=>p.atdId?atdIds.has(p.atdId):atdNomes.has(normTxt(p.atdNome));
const baseAll=PONTO.filter(isAtv);
const yrs=[...new Set([TODAY.slice(0,4),PTF.y,...baseAll.map(p=>p.d.slice(0,4))])].sort();
const dim=PTF.m==="00"?31:new Date(+PTF.y,+PTF.m,0).getDate();
const base=baseAll.filter(p=>ptInF(p.d,PTF)&&(!PTF.atd||p.atdId===PTF.atd));
const{res,ord,shifts}=pontoCalc(base);
const baseSum=ptSumModo==="1a15"?base.filter(p=>+p.d.slice(8,10)<=15):base;
const resSum=ptSumModo==="1a15"?pontoCalc(baseSum).res:res;
const allNames=new Map(ATD.map(a=>[a.id,a.nome]));
const sumRows=[...allNames.entries()].filter(([id])=>!PTF.atd||id===PTF.atd).map(([id,nome])=>{
  const r=resSum.find(x=>x.id===id||x.nome===nome)||{id,nome,dias:0,inN:0,outN:0,lunchN:0,sec:0,lunchSec:0,abertos:0,extraSem:0,extraMes:0,hit42:0,hit210:0};
  const hojeP=PONTO.filter(p=>(p.atdId===id||normTxt(p.atdNome)===normTxt(nome))&&p.d===TODAY).sort((a,b)=>a.hora.localeCompare(b.hora));
  const{shifts:hShifts}=pontoCalc(hojeP),openH=hShifts.find(s=>s.in&&!s.out),ult=hojeP[hojeP.length-1];
  const bk=ptBankSummary({id,nome});
  const extPeriodo=r.extraMes;
  let sitHtml='<span class="mut">Sem registro hoje</span>';
  if(openH&&openH.lunchIn&&!openH.lunchOut)sitHtml=`<span class="tag inf">Em almoço desde ${openH.lunchIn.hora.slice(0,5)}</span>`;
  else if(openH&&openH.lunchOut)sitHtml=`<span class="tag ok">Voltou às ${openH.lunchOut.hora.slice(0,5)}</span>`;
  else if(openH)sitHtml=`<span class="tag ok">Em turno desde ${openH.in.hora.slice(0,5)}</span>`;
  else if(ult)sitHtml=`<span class="tag">Saiu às ${ult.hora.slice(0,5)}</span>`;
  return{...r,nome,sitHtml,bk,extPeriodo};
});
const bankRows=[...allNames.entries()].filter(([id])=>!PTF.atd||id===PTF.atd).map(([id,nome])=>({id,nome,...ptBankSummary({id,nome})}));
const totSec=sm(res.map(x=>x.sec)),totExtra=sm(sumRows.map(x=>x.extPeriodo)),totOpen=sm(res.map(x=>x.abertos)),totMetas=sumRows.filter(x=>x.hit42>0||x.hit210>0).length;
const ci=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ptTabs=[
  ["resumo","Horas trabalhadas",ci('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>')],
  ["banco","Banco de horas",ci('<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>')],
  ["historico","Histórico de batidas",ci('<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 9h6M9 13h6M9 17h4"/>')],
  ["manual","Lançamento manual",ci('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>')]
];
const secResumo=`<div class="dbf" style="margin-bottom:14px">
  <select data-ptf="d" aria-label="Dia"><option value="00">Todos os dias</option>${Array.from({length:dim},(_,i)=>pad(i+1)).map(d=>`<option value="${d}" ${d===PTF.d?"selected":""}>${d}</option>`).join("")}</select>
  <select data-ptf="m" aria-label="Mês"><option value="00">Todos os meses</option>${MN.map((m,i)=>`<option value="${pad(i+1)}" ${pad(i+1)===PTF.m?"selected":""}>${m}</option>`).join("")}</select>
  <select data-ptf="y" aria-label="Ano">${yrs.map(y=>`<option ${y===PTF.y?"selected":""}>${y}</option>`).join("")}</select>
  <select data-ptf="atd" aria-label="Filtrar por atendente"><option value="">Todas as atendentes</option>${[...allNames.entries()].map(([id,n])=>`<option value="${esc(id)}" ${PTF.atd===id?"selected":""}>${esc(n)}</option>`).join("")}</select>
</div>
<div class="stats">
  <div class="stat"><span>Total líquido trabalhado</span><b>${fmtDur(totSec)}</b></div>
  <div class="stat"><span>Extras (acima de 220h/mês)</span><b>${fmtDur(totExtra)}</b></div>
  <div class="stat"><span>Metas atingidas (42h / 220h)</span><b>${totMetas}</b></div>
  <div class="stat ${totOpen>0?"bad":""}"><span>Batidas em aberto</span><b>${totOpen}</b></div>
</div>
<section class="card scroll"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;padding:16px 14px 8px"><h2>Horas trabalhadas por atendente</h2><div class="tabs" style="margin:0" role="group" aria-label="Filtro de dias da tabela"><button type="button" data-ptsum="all" class="${ptSumModo==="all"?"on":""}">Todo</button><button type="button" data-ptsum="1a15" class="${ptSumModo==="1a15"?"on":""}">1 a 15 dias</button></div></div><table><thead><tr><th>Atendente</th><th>Dias</th><th>Entr./Saídas</th><th>Almoço</th><th>Total líquido</th><th>Metas (42h / 220h)</th><th>Extras (220h)</th><th>Situação hoje</th></tr></thead><tbody>${sumRows.map(x=>`<tr><td><b>${esc(x.nome)}</b></td><td>${x.dias}</td><td>${x.inN} / ${x.outN}</td><td>${x.lunchSec?fmtDur(x.lunchSec):'<span class="mut">—</span>'}</td><td><b>${fmtDur(x.sec)}</b>${x.abertos?` <span class="tag warn">${x.abertos} em aberto</span>`:""}</td><td><div style="display:flex;gap:4px;flex-wrap:wrap">${x.hit42?`<span class="tag ok">42h/sem (${x.hit42}×)</span>`:""}${x.hit210?`<span class="tag ok">220h/mês</span>`:""}${!x.hit42&&!x.hit210?'<span class="mut">—</span>':""}</div></td><td>${x.extPeriodo>0?`<span class="tag inf">+${fmtDur(x.extPeriodo)}</span>`:'<span class="mut">0s</span>'}</td><td>${x.sitHtml}</td></tr>`).join("")||'<tr><td colspan="8" class="mut" style="padding:20px">Nenhuma atendente cadastrada.</td></tr>'}</tbody></table></section>`;

const secBanco=`<p class="mut" style="margin:0 0 12px">Saldo acumulado considerando todas as horas extras acima de <b>220h mensais</b> menos folgas compensadas e pagamentos.</p>
<section class="card scroll" style="margin-bottom:16px"><div style="padding:16px 14px 8px"><h2>Saldo do Banco de Horas · Meta 220h mensais</h2></div><table><thead><tr><th>Atendente</th><th>Semana atual</th><th>Mês atual</th><th>Extras geradas</th><th>Ajustes (+)</th><th>Compensado / Pago (−)</th><th>Saldo atual</th></tr></thead><tbody>${bankRows.map(x=>`<tr><td><b>${esc(x.nome)}</b></td><td>${fmtDur(x.wkSec)}${x.wkSec>=PT_SEM_SEC?' <span class="tag ok">42h ✓</span>':""}</td><td>${fmtDur(x.moSec)}${x.moSec>=PT_MES_SEC?' <span class="tag ok">220h ✓</span>':""}</td><td><b>${fmtDur(x.generated)}</b></td><td>${x.plusSec?`<span class="tag ok">+${fmtDur(x.plusSec)}</span>`:'<span class="mut">0s</span>'}</td><td>${x.minusSec?`<span class="tag inf">${fmtSignedDur(x.minusSec)}</span>`:'<span class="mut">0s</span>'}</td><td><span class="tag ${x.saldoSec>0?"ok":x.saldoSec<0?"warn":""}"><b>${fmtSignedDur(x.saldoSec)}</b></span></td></tr>`).join("")||'<tr><td colspan="7" class="mut" style="padding:20px">Nenhuma atendente cadastrada.</td></tr>'}</tbody></table></section>
<section class="card dbc" style="margin-bottom:16px"><h2 style="margin:0 0 12px">Lançar movimentação no Banco de Horas</h2><div class="g2">
  <div><label for="hb-atd">Atendente</label><select id="hb-atd">${ATD.map(a=>`<option value="${a.id}">${esc(a.nome)}</option>`).join("")||'<option value="">Sem atendentes</option>'}</select></div>
  <div><label for="hb-d">Data</label><input id="hb-d" type="date" value="${TODAY}"></div>
  <div><label for="hb-tipo">Movimentação</label><select id="hb-tipo"><option value="folga">Folga / compensação (− desconta do banco)</option><option value="pagamento">Pagamento de extras (− desconta do banco)</option><option value="credito">Crédito manual (+ soma ao banco)</option></select></div>
  <div><label for="hb-hm">Quantidade (horas:minutos)</label><input id="hb-hm" type="text" value="01:00" placeholder="02:30" maxlength="6"></div>
  <div style="grid-column:1/-1"><label for="hb-obs">Observação</label><input id="hb-obs" placeholder="Ex.: Folga na sexta-feira referente às extras de dezembro"></div>
</div><button class="btn" id="hb-add" type="button" style="margin-top:12px" ${ATD.length?"":"disabled"}>Registrar no Banco de Horas</button></section>
<section class="card scroll"><div style="padding:16px 14px 8px"><h2>Histórico do Banco de Horas (${HOUR_BANK.length})</h2></div><table><thead><tr><th>Data</th><th>Atendente</th><th>Tipo</th><th>Horas</th><th>Observação</th><th></th></tr></thead><tbody>${HOUR_BANK.filter(b=>!PTF.atd||b.atdId===PTF.atd).map(b=>`<tr><td>${fd(b.d)}</td><td><b>${esc(b.atdNome)}</b></td><td><span class="tag ${b.min>0?"ok":"inf"}">${b.tipo==="folga"?"Folga compensada":b.tipo==="pagamento"?"Extras pagas":"Crédito manual"}</span></td><td><b>${fmtSignedDur(b.min*60)}</b></td><td class="td-wrap">${esc(b.obs||"—")}</td><td><button class="btn ghost xs" data-hbdel="${b.id}" type="button" style="color:var(--warn)">Excluir</button></td></tr>`).join("")||'<tr><td colspan="6" class="mut" style="padding:20px">Nenhuma movimentação registrada no banco de horas ainda.</td></tr>'}</tbody></table></section>`;

const secHist=`<div class="dbf" style="margin-bottom:14px">
  <select data-ptf="d" aria-label="Dia"><option value="00">Todos os dias</option>${Array.from({length:dim},(_,i)=>pad(i+1)).map(d=>`<option value="${d}" ${d===PTF.d?"selected":""}>${d}</option>`).join("")}</select>
  <select data-ptf="m" aria-label="Mês"><option value="00">Todos os meses</option>${MN.map((m,i)=>`<option value="${pad(i+1)}" ${pad(i+1)===PTF.m?"selected":""}>${m}</option>`).join("")}</select>
  <select data-ptf="y" aria-label="Ano">${yrs.map(y=>`<option ${y===PTF.y?"selected":""}>${y}</option>`).join("")}</select>
  <select data-ptf="atd" aria-label="Filtrar por atendente"><option value="">Todas as atendentes</option>${[...allNames.entries()].map(([id,n])=>`<option value="${esc(id)}" ${PTF.atd===id?"selected":""}>${esc(n)}</option>`).join("")}</select>
</div>
<section class="card scroll"><div style="padding:16px 14px 8px"><h2>Histórico de batidas (${shifts.length})</h2></div><table><thead><tr><th>Data</th><th>Atendente</th><th>Entrada</th><th>Almoço</th><th>Retorno</th><th>Saída</th><th>Pausa</th><th>Trabalhado</th><th>Origem</th><th></th></tr></thead><tbody>${shifts.map(s=>`<tr><td>${fd(s.d)}</td><td><b>${esc(s.atdNome)}</b></td><td>${s.in?`<span class="pill k-e" style="margin-right:6px">Entrada</span><b>${esc(s.in.hora)}</b>`:'<span class="mut">—</span>'}</td><td>${s.lunchIn?`<b>${esc(s.lunchIn.hora)}</b>`:'<span class="mut">—</span>'}</td><td>${s.lunchOut?`<b>${esc(s.lunchOut.hora)}</b>`:(s.lunchIn?'<span class="tag inf">Em almoço</span>':'<span class="mut">—</span>')}</td><td>${s.out?`<span class="pill k-d" style="margin-right:6px">Saída</span><b>${esc(s.out.hora)}</b>`:'<span class="tag warn">Em aberto</span>'}</td><td>${s.lunchSec?fmtDur(s.lunchSec):'<span class="mut">—</span>'}</td><td>${s.dur!=null?`<b>${fmtDur(s.dur)}</b>`:'<span class="mut">—</span>'}</td><td><span class="tag">${ptOrig(s)}</span></td><td style="white-space:nowrap"><button class="btn ghost xs" data-ptedit="${[s.in&&s.in.id||"",s.lunchIn&&s.lunchIn.id||"",s.lunchOut&&s.lunchOut.id||"",s.out&&s.out.id||""].join(":")}" type="button">Editar</button> <button class="btn ghost xs" data-ptdel="${[s.in&&s.in.id,s.lunchIn&&s.lunchIn.id,s.lunchOut&&s.lunchOut.id,s.out&&s.out.id].filter(Boolean).join(",")}" type="button" style="color:var(--warn)">Excluir</button></td></tr>`).join("")||'<tr><td colspan="10" class="mut" style="padding:20px">Nenhum registro de ponto neste período.</td></tr>'}</tbody></table></section>`;

const secManual=`<section class="card dbc"><h2 style="margin:0 0 12px">Lançamento manual (correção)</h2><div class="g2">
<div><label for="ptm-atd">Atendente</label><select id="ptm-atd">${ATD.map(a=>`<option value="${a.id}">${esc(a.nome)}</option>`).join("")||'<option value="">Cadastre uma atendente em Configurações</option>'}</select></div>
<div><label for="ptm-d">Data</label><input id="ptm-d" type="date" value="${TODAY}"></div>
<div><label for="ptm-h">Horário</label><input id="ptm-h" type="time" value="08:30"></div>
<div><label for="ptm-t">Tipo</label><select id="ptm-t"><option>Entrada</option><option>Almoço início</option><option>Almoço fim</option><option>Saída</option></select></div>
</div><button class="btn" id="ptmadd" type="button" style="margin-top:12px" ${ATD.length?"":"disabled"}>Adicionar registro manual</button></section>`;

const bodyHtml=ptAdmTab==="banco"?secBanco:ptAdmTab==="historico"?secHist:ptAdmTab==="manual"?secManual:secResumo;
return `<div class="tbl-screen"><div class="cfg-shell">
<aside class="cfg-side" aria-label="Menu do ponto">
  <div class="cfg-side-h"><b>Ponto · Admin</b><small>${esc(fLbl(PTF))}</small></div>
  <div class="cfg-nav">${ptTabs.map(([k,l,ic])=>`<button type="button" data-ptadmtab="${k}" class="${ptAdmTab===k?"on":""}">${ic}<span>${esc(l)}</span></button>`).join("")}</div>
</aside>
<div class="cfg-main">
  <div class="top"><div><h1>Controle de ponto · Administração</h1><p class="mut" style="margin:4px 0 0">${fLbl(PTF)} · ${ord.length} registros</p></div><div class="top-act">${tblBtns("ponto")}<button class="btn ghost" data-go="ponto">← Bater ponto</button></div></div>
  ${bodyHtml}
</div>
</div></div>${tblReport(getTbl("ponto"))}`}
const ptEditModal=()=>`<div class="ov"><div class="mod" role="dialog" aria-modal="true" aria-label="Editar registro de ponto" style="max-width:460px">
<h2>Editar registro de ponto</h2>
<p class="mut" style="margin:6px 0 14px">${esc(ptEdit.atdNome)} · Correção da administração</p>
<div style="margin-bottom:12px"><label for="pte-d">Data</label><input id="pte-d" type="date" value="${esc(ptEdit.d)}"></div>
<div class="g2">
  <div><label for="pte-in">Entrada</label><input id="pte-in" type="time" step="1" value="${esc(ptEdit.inHora)}"></div>
  <div><label for="pte-out">Saída</label><input id="pte-out" type="time" step="1" value="${esc(ptEdit.outHora)}"></div>
  <div><label for="pte-lin">Início almoço (opcional)</label><input id="pte-lin" type="time" step="1" value="${esc(ptEdit.linHora)}"></div>
  <div><label for="pte-lout">Fim almoço (opcional)</label><input id="pte-lout" type="time" step="1" value="${esc(ptEdit.loutHora)}"></div>
</div>
<p class="mut" style="margin:10px 0 0;font-size:12.5px">Deixe almoço ou saída em branco se não houver batida.</p>
${ptEdit.err?`<p class="err" role="alert">${esc(ptEdit.err)}</p>`:""}
<div style="display:flex;gap:8px;justify-content:flex-end;margin-top:18px"><button class="btn ghost" id="pte-no" type="button">Cancelar</button><button class="btn" id="pte-ok" type="button">Salvar correção</button></div>
</div></div>`;
function dash(){
const P=PAYS();
const yrs=[...new Set([TODAY.slice(0,4),DBG.y,DBT.y,DBC.y,SVD.y,...RENT.flatMap(r=>[r.evento,r.criada].filter(Boolean).map(d=>d.slice(0,4))),...P.map(p=>p.d?p.d.slice(0,4):"").filter(Boolean)])].sort();
const lb=fShort(DBG),payIn=P.filter(p=>inF(p.d,DBG)),estIn=RENT.filter(r=>r.st==="cancelado"&&r.cancel&&r.cancel.estorno&&inF(r.cancel.data,DBG)),recT=Math.max(0,sm(payIn.map(p=>p.v))-sm(estIn.map(r=>+r.cancel.valorEstorno||0)));
const rm=RENT.filter(r=>r.st!=="cancelado"&&inF(r.criada,DBG)),prev=sm(rm.map(r=>+r.total)),pg=sm(rm.map(r=>Math.min(+r.pago,+r.total))),fm=Math.max(0,prev-pg);

const nCli=new Set(rm.map(r=>r.cid)).size,ps=prev?Math.min(100,Math.round(pg/prev*100)):0;

const rmT=RENT.filter(r=>r.st!=="cancelado"&&inF(r.evento,DBT)),cnt={};
rmT.forEach(r=>r.itens.forEach(i=>cnt[i]=(cnt[i]||0)+1));
const all=STOCK.filter(x=>x.cat==="Terno"&&cnt[x.id]).map(x=>({cod:x.cod!=null?x.cod:"—",n:x.nome,t:x.tam,c:x.cor||"—",h:x.hex||"#888",preco:x.preco,q:cnt[x.id],rev:cnt[x.id]*x.preco})).sort((a,b)=>b.q-a.q||b.rev-a.rev||a.c.localeCompare(b.c,"pt-BR"));
const tt=sm(all.map(x=>x.q)),C0=2*Math.PI*42;
const mkDonut=(ink,mut,ring="var(--line)")=>{let acc=0;return `<svg viewBox="0 0 100 100" role="img" aria-label="Ternos mais alugados">${all.map(x=>{const l=x.q/tt*C0,o=`<circle cx="50" cy="50" r="42" fill="none" stroke="${esc(x.h)}" stroke-width="14" stroke-dasharray="${l} ${C0}" stroke-dashoffset="${-acc}" transform="rotate(-90 50 50)"><title>${esc(x.n)} · nº ${esc(x.t)} (${esc(x.c)}): ${x.q}× (${Math.round(x.q/tt*100)}%)</title></circle>`;acc+=l;return o}).join("")}<circle cx="50" cy="50" r="49" fill="none" stroke="${ring}" stroke-width="0.7"/><circle cx="50" cy="50" r="35" fill="none" stroke="${ring}" stroke-width="0.7"/><text x="50" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="${ink}">${tt}</text><text x="50" y="60" text-anchor="middle" font-size="7" fill="${mut}">locações</text></svg>`};
const donut=tt?`${mkDonut("var(--ink)","var(--mut)")}<div class="dlg" tabindex="0" aria-label="Lista de ternos alugados">${all.map(x=>`<div><span class="dn"><i class="dot" style="background:${esc(x.h)};border:1px solid var(--line)"></i><span><b>${esc(x.n)} · nº ${esc(x.t)}</b><small>Cor: <em class="sw" style="background:${esc(x.h)}"></em>${esc(x.c)}</small></span></span><span class="dq"><b>${x.q}×</b><small>${Math.round(x.q/tt*100)}%</small></span></div>`).join("")}</div>`:'<p class="mut">Nenhum terno alugado neste período.</p>';

const lVend=RENT.filter(r=>saleIn(r,SVD)).sort((a,b)=>b.criada.localeCompare(a.criada)||b.id-a.id),SV=svSum(lVend);

const cDayOnly=DBC.m!=="00"&&DBC.d!=="00",cMonthDays=DBC.m!=="00"&&DBC.d==="00";
let labels=[],L=[],K=[],V=[],tblC=[];
if(cDayOnly){
  const iso=`${DBC.y}-${DBC.m}-${DBC.d}`,rx=RENT.filter(r=>r.criada===iso),vx=rx;
  labels=[fd(iso)];L=[rx.length];K=[new Set(rx.map(r=>r.cid)).size];V=[vx.length];
  tblC=[{lbl:fd(iso),l:L[0],c:K[0],v:V[0],vt:sm(vx.map(r=>+r.total))}];
}else if(cMonthDays){
  const dim=new Date(+DBC.y,+DBC.m,0).getDate();
  for(let dd=1;dd<=dim;dd++){
    const iso=`${DBC.y}-${DBC.m}-${pad(dd)}`,rx=RENT.filter(r=>r.criada===iso),vx=rx;
    const l0=rx.length,c0=new Set(rx.map(r=>r.cid)).size,v0=vx.length;
    labels.push(String(dd));L.push(l0);K.push(c0);V.push(v0);
    if(l0||c0||v0)tblC.push({lbl:`${pad(dd)}/${DBC.m}/${DBC.y}`,l:l0,c:c0,v:v0,vt:sm(vx.map(r=>+r.total))});
  }
}else{
  for(let m=1;m<=12;m++){
    const ym=DBC.y+"-"+pad(m),rx=RENT.filter(r=>r.criada&&r.criada.slice(0,7)===ym&&(DBC.d==="00"||r.criada.slice(8,10)===DBC.d));
    const vx=rx;
    const l0=rx.length,c0=new Set(rx.map(r=>r.cid)).size,v0=vx.length;
    labels.push(MN[m-1].slice(0,3).toUpperCase());L.push(l0);K.push(c0);V.push(v0);
    tblC.push({lbl:MN[m-1]+(DBC.d!=="00"?" (dia "+DBC.d+")":""),l:l0,c:c0,v:v0,vt:sm(vx.map(r=>+r.total))});
  }
}
const totCL=sm(L),totCK=new Set(RENT.filter(r=>inF(r.criada,DBC)).map(r=>r.cid)).size,totCV=sm(V);
const mkChart=(forPrint)=>{
  const cGold=forPrint?"#b8902f":"var(--gold)",cInk=forPrint?"#111111":"var(--ink)",cOk=forPrint?"#1e7a49":"var(--ok)",cLine=forPrint?"#d8d2c5":"var(--line)",cMut=forPrint?"#555555":"var(--mut)";
  if(cDayOnly){
    const bars=[];
    if(dbs.l)bars.push({n:"Locações",v:L[0],c:cGold});
    if(dbs.c)bars.push({n:"Clientes",v:K[0],c:cInk});
    if(dbs.v)bars.push({n:"Vendas",v:V[0],c:cOk});
    const top=Math.max(4,Math.ceil(Math.max(1,...bars.map(b=>b.v))/4)*4),bw=110,gap=80,totW=bars.length*bw+Math.max(0,bars.length-1)*gap,sx=410-totW/2;
    return `<svg viewBox="0 0 800 265" role="img" aria-label="Locações, clientes e vendas do dia">${[0,1,2,3,4].map(i=>`<line x1="50" x2="770" y1="${24+i*50}" y2="${24+i*50}" stroke="${cLine}"/><text x="40" y="${28+i*50}" text-anchor="end" font-size="11" fill="${cMut}">${top-i*top/4}</text>`).join("")}${bars.map((b,i)=>{const h=b.v/top*200,x=sx+i*(bw+gap),y=224-h;return `<rect x="${x}" y="${y}" width="${bw}" height="${Math.max(2,h)}" rx="6" fill="${b.c}"/><text x="${x+bw/2}" y="${y-7}" text-anchor="middle" font-size="13" font-weight="700" fill="${cInk}">${b.v}</text><text x="${x+bw/2}" y="248" text-anchor="middle" font-size="12" fill="${cMut}">${b.n}</text>`}).join("")}</svg>`;
  }
  const n=labels.length,vals=[...(dbs.l?L:[0]),...(dbs.c?K:[0]),...(dbs.v?V:[0])],top=Math.max(4,Math.ceil(Math.max(1,...vals)/4)*4);
  const X=i=>44+(n>1?i*(732/(n-1)):366),Y=v=>238-v/top*214;
  const sp=p=>p.map((q,i)=>{if(!i)return`M${q[0]},${q[1]}`;const a=p[i-2]||p[i-1],b=p[i-1],d=p[i+1]||q;return`C${b[0]+(q[0]-a[0])/6},${b[1]+(q[1]-a[1])/6} ${q[0]-(d[0]-b[0])/6},${q[1]-(d[1]-b[1])/6} ${q[0]},${q[1]}`}).join("");
  const ser=(v,c,nm0)=>{const p=v.map((y,i)=>[X(i),Y(y)]);return `<path d="${sp(p)}" fill="none" stroke="${c}" stroke-width="2.5"/>`+p.map((q,i)=>`<circle cx="${q[0]}" cy="${q[1]}" r="${n>15?3:4}" fill="${c}"><title>${labels[i]}: ${v[i]} ${nm0}</title></circle>`).join("")};
  return `<svg viewBox="0 0 800 272" role="img" aria-label="Locações, clientes e vendas">${[0,1,2,3,4].map(i=>`<line x1="44" x2="776" y1="${24+i*53.5}" y2="${24+i*53.5}" stroke="${cLine}"/><text x="34" y="${28+i*53.5}" text-anchor="end" font-size="11" fill="${cMut}">${top-i*top/4}</text>`).join("")}${labels.map((m,i)=>`<text x="${X(i)}" y="260" text-anchor="middle" font-size="${n>15?9.5:11}" fill="${cMut}">${m}</text>`).join("")}${dbs.l?ser(L,cGold,"locações"):""}${dbs.c?ser(K,cInk,"clientes"):""}${dbs.v?ser(V,cOk,"vendas"):""}</svg>`;
};

const ic=(t,w)=>`<i class="ic${w?" w":""}">${t}</i>`;

const quitadas=rm.filter(r=>r.total-r.pago<=.001).length,ticket=rm.length?prev/rm.length:0;
const totPecas=sm(rm.map(r=>r.itens.length)),medPecas=rm.length?(totPecas/rm.length).toFixed(1).replace(".",","):"0";
const pmMap={};payIn.forEach(p=>{const k=p.m||"Outro";if(!pmMap[k])pmMap[k]={n:0,v:0};pmMap[k].n++;pmMap[k].v+=p.v});
const pmRows=Object.entries(pmMap).sort((a,b)=>b[1].v-a[1].v);
const stRows=ST.map(([k,l])=>{const x=rm.filter(r=>r.st===k);return{l,n:x.length,v:sm(x.map(r=>+r.total))}}).filter(x=>x.n>0);
const atMap={};rm.forEach(r=>{const k=r.atend||"Não informada";if(!atMap[k])atMap[k]={n:0,t:0,p:0};atMap[k].n++;atMap[k].t+=+r.total;atMap[k].p+=Math.min(+r.pago,+r.total)});
const atRows=Object.entries(atMap).sort((a,b)=>b[1].t-a[1].t);
const open=rm.filter(r=>r.total-r.pago>.001).sort((a,b)=>(b.total-b.pago)-(a.total-a.pago));
const nowStr=new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"});

const screenHTML=`<div class="db-screen">
<div class="top"><h1>Dashboard · Geral</h1><div class="dbf">${dbF("g",DBG,yrs)}<button class="btn ghost noprint" id="dpdf">Gerar PDF</button></div></div>
<div class="stats"><div class="stat"><span>Valores recebidos · ${lb}</span><div class="dbv">${ic("$")}<b>${brl(recT)}</b></div></div><div class="stat bad"><span>Valores a receber · ${lb}</span><div class="dbv">${ic("$",1)}<b>${brl(fm)}</b></div></div><div class="stat"><span>Locações · ${lb}</span><div class="dbv">${ic("#")}<b>${rm.length}</b></div></div><div class="stat"><span>Clientes atendidos · ${lb}</span><div class="dbv">${ic("●")}<b>${nCli}</b></div></div></div>
${(()=>{const rmPaid=rm.filter(r=>r.total-r.pago<=.001),rmDue=rm.filter(r=>r.total-r.pago>.001),dbvq=dbv.q.trim().toLowerCase(),dbvRows=(dbv.f==="paid"?rmPaid:dbv.f==="due"?rmDue:rm).filter(r=>!dbvq||((C(r.cid)?C(r.cid).nome+" "+C(r.cid).tel:"")+" "+r.id).toLowerCase().includes(dbvq)).slice().sort((a,b)=>a.retirada.localeCompare(b.retirada)||a.id-b.id),payTot=sm(payIn.map(p=>p.v)),pmKeys=[...PM,...Object.keys(pmMap).filter(k=>!PM.includes(k))],pmH=`<div class="db-pm">${pmKeys.map(k=>{const o=pmMap[k]||{n:0,v:0},pct=payTot?Math.round(o.v/payTot*100):0;return`<div class="db-pm-it"><div class="db-pm-top"><span>${esc(k)}</span><span>${pct}%</span></div><b>${o.n} ${o.n===1?"pagamento":"pagamentos"}</b><small>${brl(o.v)}</small></div>`}).join("")}</div>`;return`<section class="card dbc"><div class="dbh"><h2>Valores (pagos e a pagar)</h2><div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap"><span class="mut">${fLbl(DBG)}</span><button type="button" class="btn ghost xs noprint" id="dbvmore">${dbv.open?"Ocultar":"Ver mais"}</button></div></div><div class="dbp"><u style="width:${ps}%"></u></div><div class="dbl"><span><i class="dot" style="background:#c9a24d"></i>Pago ${brl(pg)}</span><span><i class="dot" style="background:var(--line)"></i>A pagar ${brl(fm)}</span><span>${ps}% do previsto (${brl(prev)}) já foi pago</span></div>${pmH}${dbv.open?`<div class="dbv-box noprint"><div class="dbv-bar"><div class="tabs"><button type="button" data-dbvf="all" class="${dbv.f==="all"?"on":""}">Todos (${rm.length})</button><button type="button" data-dbvf="paid" class="${dbv.f==="paid"?"on":""}">Pagos (${rmPaid.length})</button><button type="button" data-dbvf="due" class="${dbv.f==="due"?"on":""}">A pagar (${rmDue.length})</button></div><input id="dbvq" placeholder="Buscar por nome, telefone ou nº" value="${esc(dbv.q)}"></div><div class="dbv-scroll"><table><thead><tr><th>Nº</th><th>Nome</th><th>Retirada</th><th>Devolução</th><th>Pago</th><th>A pagar</th><th>Status</th><th></th></tr></thead><tbody>${dbvRows.map(r=>{const c=C(r.cid)||{},f=Math.max(0,r.total-r.pago),p0=Math.min(r.pago,r.total);return`<tr class="tr" data-id="${r.id}"><td>#${r.id}</td><td class="td-wrap">${nmSt(r,C(r.cid)?`<button type="button" class="cli-link" data-h="${r.cid}">${esc(c.nome||"Cliente removido")}</button>`:esc(c.nome||"Cliente removido"))}<div class="mut">${esc(c.tel||"—")}</div></td><td>${fd(r.retirada)}${r.retHora?`<div class="mut">${esc(fh(r.retHora))}</div>`:""}</td><td>${fd(r.devolucao)}${r.devHora?`<div class="mut">${esc(fh(r.devHora))}</div>`:""}</td><td>${brl(p0)}</td><td>${f>0?`<span class="tag warn">${brl(f)}</span><button class="rcv" data-pay="${r.id}">Receber</button>`:'<span class="tag ok">quitado</span>'}</td><td>${stag(r)}</td><td>${act(r.id)}</td></tr>`}).join("")||'<tr><td colspan="8" class="mut" style="padding:20px">Nenhum registro encontrado para este filtro.</td></tr>'}</tbody></table></div></div>`:""}</section>`})()}
<div class="dbg2"><section class="card dbc"><div class="dbh"><h2>Ternos mais alugados</h2>${dbF("t",DBT,yrs)}</div><div class="dbd">${donut}</div></section>
<section class="card dbc"><div class="dbh"><h2>Vendas realizadas</h2>${svF("d",SVD)}</div><div class="dbl" style="margin:0 0 10px"><span><b>${SV.n}</b> ${SV.n===1?"venda":"vendas"}</span><span>Vendido <b>${brl(SV.t)}</b></span><span>Recebido <b>${brl(SV.p)}</b></span></div><div class="rv">${lVend.map(r=>`<div><span>${fd(r.criada)}${r.criadaHora?" "+esc(fh(r.criadaHora)):""} · #${r.id} · ${cliN(r)}</span><b>${brl(r.total)}</b></div>`).join("")||'<p class="mut">Nenhuma venda neste período.</p>'}</div></section></div>
<section class="card dbc"><div class="dbh"><h2>Locações, clientes e vendas · ${fShort(DBC)}</h2><div class="dbf">${dbF("c",DBC,yrs)}<div class="dbt noprint"><button data-ds="l" class="${dbs.l?"":"off"}"><i class="dot" style="background:var(--gold)"></i>Locações</button><button data-ds="c" class="${dbs.c?"":"off"}"><i class="dot" style="background:var(--ink)"></i>Clientes</button><button data-ds="v" class="${dbs.v?"":"off"}"><i class="dot" style="background:var(--ok)"></i>Vendas</button></div></div></div><div class="db-sum"><span>Locações: <b>${totCL}</b></span><span>Clientes únicos: <b>${totCK}</b></span><span>Vendas realizadas: <b>${totCV}</b></span></div>${mkChart(false)}</section>
</div>`;

const reportHTML=`<div class="db-report">
<div class="dbr-head"><div class="dbr-brand"><div class="pmark"><img src="img/logo.png" alt="May Ternos" class="brand-logo brand-logo-doc"><div><b style="letter-spacing:.22em;font-size:12px">MAY</b><br><small style="letter-spacing:.32em;font-size:8px">TERNOS</small></div></div><div><h2 class="dbr-title">Relatório Gerencial · Dashboard</h2><div style="font-size:10.5px;color:#555">MAY TERNOS · 54.502.862/0001-41 · Fortaleza/CE</div></div></div><div style="text-align:right;font-size:10.5px;color:#333"><b>Emitido em:</b> ${fd(TODAY)} às ${nowStr}</div></div>
<div class="dbr-meta">
<div><b>Filtro Geral:</b> ${esc(fLbl(DBG))}</div>
<div><b>Ternos mais alugados:</b> ${esc(fLbl(DBT))}</div>
<div><b>Vendas realizadas:</b> ${esc(fLbl(SVD))}</div>
<div><b>Gráfico Locações/Vendas:</b> ${esc(fLbl(DBC))}</div>
</div>

<div class="dbr-sec"><h3>1. Visão Geral Financeira e Operacional <span>${esc(fLbl(DBG))}</span></h3>
<div class="dbr-kpis">
<div class="dbr-kpi ok"><small>Recebido no período</small><b>${brl(recT)}</b></div>
<div class="dbr-kpi"><small>Previsto em locações</small><b>${brl(prev)}</b></div>
<div class="dbr-kpi"><small>Já pago das locações</small><b>${brl(pg)} (${ps}%)</b></div>
<div class="dbr-kpi ${fm>0?"bad":""}"><small>Saldo a receber</small><b>${brl(fm)}</b></div>
<div class="dbr-kpi"><small>Locações no período</small><b>${rm.length}</b></div>
<div class="dbr-kpi"><small>Clientes únicos</small><b>${nCli}</b></div>
<div class="dbr-kpi"><small>Ticket médio</small><b>${brl(ticket)}</b></div>
<div class="dbr-kpi"><small>Peças alugadas (média)</small><b>${totPecas} (${medPecas}/loc.)</b></div>
</div>
<div class="dbr-bar"><i style="width:${ps}%"></i></div>
<div style="display:flex;justify-content:space-between;font-size:10.5px;color:#444"><span>Taxa de quitação: <b>${rm.length?Math.round(quitadas/rm.length*100):0}%</b> (${quitadas} de ${rm.length} locações quitadas)</span><span>Atrasos atuais na loja: <b>${RENT.filter(late).length}</b> devoluções · <b>${RENT.filter(lateR).length}</b> retiradas</span></div>
</div>

<div class="dbr-cols">
<div class="dbr-sec"><h3>2. Recebimentos por Forma <span>${esc(fLbl(DBG))}</span></h3>
<table class="dbr-tbl"><thead><tr><th>Forma</th><th class="num">Lanç.</th><th class="num">%</th><th class="num">Valor</th></tr></thead><tbody>${pmRows.map(([m,o])=>`<tr><td>${esc(m)}</td><td class="num">${o.n}</td><td class="num">${recT?Math.round(o.v/recT*100):0}%</td><td class="num"><b>${brl(o.v)}</b></td></tr>`).join("")||'<tr><td colspan="4">Nenhum pagamento registrado neste período.</td></tr>'}</tbody></table></div>
<div class="dbr-sec"><h3>3. Desempenho por Atendente <span>${esc(fLbl(DBG))}</span></h3>
<table class="dbr-tbl"><thead><tr><th>Atendente</th><th class="num">Locações</th><th class="num">Pago</th><th class="num">Total</th></tr></thead><tbody>${atRows.map(([n,o])=>`<tr><td>${esc(n)}</td><td class="num">${o.n}</td><td class="num">${brl(o.p)}</td><td class="num"><b>${brl(o.t)}</b></td></tr>`).join("")||'<tr><td colspan="4">Nenhuma locação neste período.</td></tr>'}</tbody></table></div>
</div>

<div class="dbr-cols">
<div class="dbr-sec"><h3>4. Distribuição por Status <span>${esc(fLbl(DBG))}</span></h3>
<table class="dbr-tbl"><thead><tr><th>Status</th><th class="num">Qtde</th><th class="num">%</th><th class="num">Total</th></tr></thead><tbody>${stRows.map(x=>`<tr><td>${esc(x.l)}</td><td class="num">${x.n}</td><td class="num">${rm.length?Math.round(x.n/rm.length*100):0}%</td><td class="num">${brl(x.v)}</td></tr>`).join("")||'<tr><td colspan="4">Sem locações no período.</td></tr>'}</tbody></table></div>
<div class="dbr-sec"><h3>5. Pendências a Receber <span>${open.length} ${open.length===1?"locação":"locações"}</span></h3>
<table class="dbr-tbl"><thead><tr><th>Nº</th><th>Cliente</th><th>Evento</th><th class="num">Total</th><th class="num">Falta</th></tr></thead><tbody>${open.map(r=>`<tr><td>#${r.id}</td><td>${cliN(r)}</td><td>${fd(r.evento)}</td><td class="num">${brl(r.total)}</td><td class="num"><b>${brl(r.total-r.pago)}</b></td></tr>`).join("")||'<tr><td colspan="5">Nenhuma pendência financeira neste período.</td></tr>'}</tbody></table></div>
</div>

<div class="dbr-sec"><h3>6. Ternos Mais Alugados <span>${esc(fLbl(DBT))}</span></h3>
${tt?`<div class="dbr-donut">${mkDonut("#111","#555")}<table class="dbr-tbl"><thead><tr><th>Cód.</th><th>Modelo</th><th>Tam.</th><th>Cor</th><th class="num">Alug.</th><th class="num">%</th><th class="num">Unit.</th><th class="num">Receita est.</th></tr></thead><tbody>${all.map(x=>`<tr><td>${x.cod}</td><td>${esc(x.n)}</td><td>${esc(x.t)}</td><td>${esc(x.c)}</td><td class="num">${x.q}×</td><td class="num">${Math.round(x.q/tt*100)}%</td><td class="num">${brl(x.preco)}</td><td class="num"><b>${brl(x.rev)}</b></td></tr>`).join("")}</tbody></table></div>`:'<p>Nenhum terno alugado neste período.</p>'}
</div>

<div class="dbr-sec"><h3>7. Vendas Realizadas <span>${esc(fLbl(SVD))}</span></h3>
<div style="display:flex;gap:18px;margin-bottom:6px;font-size:11px"><span>Quantidade: <b>${SV.n}</b></span><span>Total vendido: <b>${brl(SV.t)}</b></span><span>Recebido: <b>${brl(SV.p)}</b></span><span>A receber: <b>${brl(Math.max(0,SV.t-SV.p))}</b></span></div>
<table class="dbr-tbl"><thead><tr><th>Data</th><th>Nº</th><th>Cliente</th><th>Atendente</th><th class="num">Total</th><th class="num">Pago</th><th class="num">Falta</th></tr></thead><tbody>${lVend.map(r=>`<tr><td>${fd(r.criada)}</td><td>#${r.id}</td><td>${cliN(r)}</td><td>${esc(r.atend||"—")}</td><td class="num">${brl(r.total)}</td><td class="num">${brl(r.pago)}</td><td class="num">${r.total-r.pago>0?brl(r.total-r.pago):"Quitado"}</td></tr>`).join("")||'<tr><td colspan="7">Nenhuma venda registrada neste período.</td></tr>'}</tbody></table>
</div>

<div class="dbr-sec"><h3>8. Evolução: Locações, Clientes e Vendas <span>${esc(fLbl(DBC))}</span></h3>
<div style="display:flex;gap:16px;margin-bottom:6px;font-size:10.5px"><span><b style="color:#b8902f">●</b> Locações: <b>${totCL}</b></span><span><b style="color:#111">●</b> Clientes únicos: <b>${totCK}</b></span><span><b style="color:#1e7a49">●</b> Vendas: <b>${totCV}</b></span></div>
${mkChart(true)}
${tblC.length?`<table class="dbr-tbl" style="margin-top:8px"><thead><tr><th>Período</th><th class="num">Locações</th><th class="num">Clientes únicos</th><th class="num">Vendas</th><th class="num">Total vendido</th></tr></thead><tbody>${tblC.map(x=>`<tr><td>${esc(x.lbl)}</td><td class="num">${x.l}</td><td class="num">${x.c}</td><td class="num">${x.v}</td><td class="num">${brl(x.vt)}</td></tr>`).join("")}</tbody></table>`:""}
</div>
</div>`;

return screenHTML+reportHTML}
function shist(){const p=STOCK.find(x=>x.id===SH);if(!p)return '<p class="mut">Peça não encontrada.</p>';
const h=(p.hist||[]).slice().sort((a,b)=>b.d.localeCompare(a.d)||b.id-a.id),gasto=sm(h.map(x=>+x.custo||0));
const op=(a,v)=>a.map(x=>`<option ${x===v?"selected":""}>${x}</option>`).join("");
return `<div class="top"><div><h1>Histórico de ajustes</h1><p class="mut" style="margin:4px 0 0">${esc(p.nome)} nº ${p.cod} · tam ${esc(p.tam)} · ${esc(p.cor)}</p></div><button class="btn ghost" data-sc>← Voltar ao estoque</button></div>
<section class="card dbc"><h2 style="margin-top:0">Registrar ajuste</h2><div class="g2"><div><label for="hf-d">Data</label><input id="hf-d" type="date" data-hf="d" value="${HF.d}"></div><div><label for="hf-tipo">Tipo de ajuste</label><select id="hf-tipo" data-hf="tipo">${op(HT,HF.tipo)}</select></div><div><label for="hf-onde">Onde foi feito</label><select id="hf-onde" data-hf="onde">${op(["Interno","Manutenção externa"],HF.onde)}</select></div><div><label for="hf-custo">Custo (opcional)</label><input id="hf-custo" type="number" min="0" step="0.01" data-hf="custo" value="${esc(HF.custo)}" placeholder="R$"></div></div><label for="hf-desc" style="margin-top:12px">O que foi feito</label><input id="hf-desc" data-hf="desc" value="${esc(HF.desc)}" placeholder="Ex.: barra da calça reduzida em 2 cm"><button class="btn" id="hadd" style="margin-top:14px">Adicionar ao histórico</button></section>
<section class="card dbc"><div class="dbh"><h2>Ajustes realizados (${h.length})</h2><span class="mut">Total gasto: ${brl(gasto)}</span></div>${h.map(x=>`<div class="row tr" style="align-items:center"><div style="min-width:0"><b>${esc(x.tipo)}</b> <span class="tag">${esc(x.onde)}</span>${x.rid?` <span class="tag">Locação #${x.rid}</span>`:""}<div class="mut">${fd(x.d)}${x.desc?" · "+esc(x.desc):""}${x.custo!=null?" · "+brl(x.custo):""}</div></div>${IS_ADMIN?`<button class="btn ghost" data-hd="${x.id}" aria-label="Excluir ajuste">Excluir</button>`:""}</div>`).join("")||'<p class="mut">Nenhum ajuste registrado nesta peça ainda.</p>'}</section>`}

let SCP={data:TODAY,tipo:"ret",st:"",q:""};
const inSCP=(d,f)=>!f.data||d===f.data;
const retUrg=r=>{const h=(r.retHora||"").slice(0,5);return /^\d{2}:\d{2}$/.test(h)&&h<"17:00"};
const SC_STS=[
  ["aguardando","Aguardando retirada"],
  ["ja_retiradas","Já retiradas"],
  ["urgente","Urgência"],
  ["dev_amanha","Devolve amanhã"],
  ["atraso_ret","Atraso na retirada"],
  ["evento","Em evento"],
  ["devolvido","Devolvido"],
  ["retirado","Retirado"],
  ["pronto","Pronto para retirada"],
  ["prep","Locado e ajustes"],
  ["lavagem","Lavagem e passagem"],
  ["dev_hoje","Devolve hoje"],
  ["atraso_dev","Atraso na devolução"],
  ["a_receber","A receber"],
  ["cancelado","Cancelado"]
];
const hitSchedSt=(r,k)=>{
  if(!k)return true;
  if(k==="aguardando")return["prep","lavagem","pronto"].includes(r.st);
  if(k==="ja_retiradas")return["retirado","devolvido"].includes(r.st);
  if(k==="urgente")return["prep","lavagem","pronto"].includes(r.st)&&retUrg(r);
  if(k==="dev_amanha")return r.st==="retirado"&&r.devolucao===add(TODAY,1);
  if(k==="atraso_ret")return lateR(r);
  if(k==="evento")return r.st==="retirado"&&TODAY===r.evento;
  if(k==="dev_hoje")return r.st==="retirado"&&TODAY===r.devolucao;
  if(k==="atraso_dev")return late(r);
  if(k==="a_receber")return r.st!=="cancelado"&&r.total-r.pago>.001;
  return r.st===k;
};
function schedBase(){
const t=normTxt(SCP.q).trim(),words=t?t.split(/\s+/).filter(Boolean):[],dig=t.replace(/\D/g,"");
const match=r=>{
  if(!t)return true;
  const c=C(r.cid)||{};
  const its=itensOf(r).map(s=>`${s.nome} ${s.cat} ${s.modelo||""} ${s.cor} ${s.est||""} ${s.tam} ${s.linha||""} ${s.cod??""}`).join(" ");
  const txt=normTxt(`#${r.id} ${r.id} ${r.atend||""} ${c.nome||""} ${c.cpf||""} ${c.tel||""} ${its}`);
  if(words.length&&words.every(w=>txt.includes(w)))return true;
  if(dig&&!/[a-z]/.test(t)){
    const dAll=((c.cpf||"")+" "+(c.tel||"")+" "+r.id).replace(/\D/g,"");
    if(dAll.includes(dig))return true;
  }
  return false;
};
const retBase=RENT.filter(r=>(inSCP(r.retirada,SCP)||(SCP.data===TODAY&&lateR(r)))&&match(r)).map(r=>({tipo:"ret",data:r.retirada,hora:r.retHora||"",r}));
const devBase=RENT.filter(r=>(inSCP(r.devolucao,SCP)||(SCP.data===TODAY&&late(r)))&&match(r)).map(r=>({tipo:"dev",data:r.devolucao,hora:r.devHora||"",r}));
const cliN0=r=>((C(r.cid)||{}).nome||"Cliente removido");
const isOv=x=>(x.tipo==="ret"&&lateR(x.r))||(x.tipo==="dev"&&late(x.r));
const sortAlpha=(a,b)=>{
  const oa=isOv(a)?0:1,ob=isOv(b)?0:1;
  if(oa!==ob)return oa-ob;
  if(oa===0&&a.data!==b.data)return a.data.localeCompare(b.data);
  return cliN0(a.r).localeCompare(cliN0(b.r),"pt-BR",{sensitivity:"base"})||a.data.localeCompare(b.data)||(a.hora||"99:99").localeCompare(b.hora||"99:99")||a.r.id-b.r.id;
};
const sortQueue=(a,b)=>a.data.localeCompare(b.data)||(a.hora||"99:99").localeCompare(b.hora||"99:99")||cliN0(a.r).localeCompare(cliN0(b.r),"pt-BR",{sensitivity:"base"})||a.r.id-b.r.id;
const sortFn=SCP.st==="urgente"?sortQueue:sortAlpha;
const sortAll=(a,b)=>{
  if(SCP.st==="urgente")return sortQueue(a,b);
  const oa=isOv(a)?0:1,ob=isOv(b)?0:1;
  if(oa!==ob)return oa-ob;
  const pa=(a.tipo==="ret"&&!["retirado","devolvido","cancelado"].includes(a.r.st))?0:1;
  const pb=(b.tipo==="ret"&&!["retirado","devolvido","cancelado"].includes(b.r.st))?0:1;
  return pa-pb||sortAlpha(a,b);
};
const ret=retBase.filter(x=>hitSchedSt(x.r,SCP.st)).sort(sortFn);
const dev=devBase.filter(x=>hitSchedSt(x.r,SCP.st)).sort(sortFn);
const all=[...ret,...dev].sort(sortAll);
return{retBase:retBase.sort(sortFn),devBase:devBase.sort(sortFn),ret,dev,all}}
function sched(){
const {retBase,devBase,ret,dev,all}=schedBase(),rows=SCP.tipo==="ret"?ret:SCP.tipo==="dev"?dev:all;
const stBase=SCP.tipo==="ret"?retBase:SCP.tipo==="dev"?devBase:[...retBase,...devBase];
const retBaseNao=retBase.filter(x=>!["retirado","devolvido","cancelado"].includes(x.r.st));
const retBaseJa=retBase.filter(x=>["retirado","devolvido"].includes(x.r.st));
const retNao=ret.filter(x=>!["retirado","devolvido","cancelado"].includes(x.r.st));
const retJa=ret.filter(x=>["retirado","devolvido"].includes(x.r.st));
const retCanc=SCP.st==="cancelado"?ret.filter(x=>x.r.st==="cancelado"):[];
const pendList=[...new Map(rows.map(x=>[x.r.id,x.r])).values()].filter(r=>r.st!=="cancelado"&&r.total-r.pago>.001);
const pend=sm(pendList.map(r=>r.total-r.pago)),pendN=pendList.length;
const ttl=SCP.tipo==="ret"?"Retiradas programadas":SCP.tipo==="dev"?"Devoluções programadas":"Retiradas e devoluções programadas";
const srchIco='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>';
const clrIco='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>';
const calIco='<span class="dtico" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg></span>';
const urgExcl='<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5h.01"/></svg>';
const isQ=SCP.st==="urgente";
const horaCell=(tipo,hora,r)=>{
  if(!hora)return"";
  const u=tipo==="ret"&&retUrg(r);
  return u?`<div class="mut sc-hr urg" title="Horário de retirada urgente (antes das 17h)">${urgExcl}<span>${esc(fh(hora))}</span></div>`:`<div class="mut">${esc(fh(hora))}</div>`;
};
const rowStd=({tipo,data,hora,r},idx)=>{const c=C(r.cid)||{},ov=(tipo==="ret"&&lateR(r))||(tipo==="dev"&&late(r)),dAt=ov?daysLate(data):0;return `<tr class="tr" data-id="${r.id}"><td>${isQ?`<span class="sc-qnum" title="Posição na fila por horário">${idx+1}º</span>`:""}<span class="pill ${tipo==="ret"?"k-r":"k-d"}">${tipo==="ret"?"Retirada":"Devolução"}</span></td><td>${fd(data)}${horaCell(tipo,hora,r)}${ov?`<div class="mut" style="color:var(--warn);font-weight:600">${dAt} ${dAt===1?"dia":"dias"} de atraso</div>`:""}</td><td>#${r.id}</td><td class="td-wrap">${nmSt(r,`<b>${esc(c.nome||"Cliente removido")}</b>`)}<div class="mut">${esc(c.tel||"—")}</div></td><td class="td-wrap">${itx(r)}</td><td>${fd(r.evento)}</td><td>${stag(r)}</td><td>${r.total-r.pago>0?`<span class="tag warn">${brl(r.total-r.pago)}</span><button class="rcv" data-pay="${r.id}">Receber</button>`:'<span class="tag ok">quitado</span>'}</td><td>${act(r.id)}</td></tr>`};
const retItemsCell=r=>{
  const co=r.chk&&r.chk.out;
  if(!co)return itx(r)+'<div class="mut">Sem conferência de retirada</div>';
  const levados=co.itens.filter(x=>!x.na&&x.ok),faltam=co.itens.filter(x=>!x.na&&!x.ok);
  return `<button type="button" class="itx-btn" data-itview="${r.id}" title="Clique para ver todas as peças e conferência" style="white-space:normal">${levados.map(x=>esc(x.txt)).join(" · ")||"Nenhum item marcado"}</button>${faltam.length?`<div class="mut" style="color:var(--warn)">Não levado: ${faltam.map(x=>esc(x.txt)).join(", ")}</div>`:""}${co.atdNome?`<div class="mut">Conferido por <b>${esc(co.atdNome)}</b>${co.ts?" em "+fdt(co.ts):""}</div>`:""}`;
};
const rowRetJa=({data,hora,r})=>{const c=C(r.cid)||{},co=r.chk&&r.chk.out,pvTag=(co&&typeof co.provou==="boolean")?(co.provou?'<span class="tag ok">✓ Provou na retirada</span>':'<span class="tag">Não provou</span>'):"";return `<tr class="tr" data-id="${r.id}"><td><div class="ctg">${chkTags(r)}${pvTag}</div>${!phs(r,"out")?'<span class="tag inf">Retirado</span>':""}</td><td>${fd(data)}${horaCell("ret",hora,r)}</td><td>#${r.id}</td><td class="td-wrap">${nmSt(r,`<b>${esc(c.nome||"Cliente removido")}</b>`)}<div class="mut">${esc(c.tel||"—")}</div></td><td class="td-wrap">${retItemsCell(r)}</td><td>${fd(r.evento)}</td><td>${stag(r)}</td><td>${r.total-r.pago>0?`<span class="tag warn">${brl(r.total-r.pago)}</span><button class="rcv" data-pay="${r.id}">Receber</button>`:'<span class="tag ok">quitado</span>'}</td><td>${act(r.id)}</td></tr>`};
const emptyPend=`<tr><td colspan="9" class="mut" style="padding:24px">${retJa.length&&!SCP.st?"Todas as retiradas deste filtro já foram realizadas!":"Nenhuma retirada pendente para este filtro."} ${SCP.data?'<button type="button" class="btn ghost xs" id="scclrdate" style="margin-left:8px">Ver em todas as datas</button>':""}</td></tr>`;
const emptyStd=`<tr><td colspan="9" class="mut" style="padding:24px">Nenhuma retirada ou devolução programada para este filtro. ${SCP.data?'<button type="button" class="btn ghost xs" id="scclrdate" style="margin-left:8px">Ver em todas as datas</button>':""}</td></tr>`;
const onlyNao=["aguardando","urgente","atraso_ret","prep","lavagem","pronto","cancelado"].includes(SCP.st);
const onlyJa=["ja_retiradas","retirado","devolvido","evento","dev_hoje","dev_amanha","atraso_dev"].includes(SCP.st);
const tblNao=`<div class="sc-sec-h"><h2>Aguardando retirada (não retirados) <span class="tag ${retNao.length?"inf":"ok"}">${retNao.length}</span></h2></div>
<div class="card scroll"><table><thead><tr><th>${isQ?"Fila":"Tipo"}</th><th>Data</th><th>Nº</th><th>Cliente</th><th>Peças</th><th>Evento</th><th>Status</th><th>Falta pagar</th><th></th></tr></thead><tbody>${(retCanc.length?retCanc:retNao).map(rowStd).join("")||emptyPend}</tbody></table></div>`;
const tblJa=`<div class="sc-sec-h"${onlyJa?"":' style="margin-top:24px"'}><h2>Retiradas (baixas realizadas) <span class="tag ok">${retJa.length}</span></h2></div>
<div class="card scroll"><table><thead><tr><th>Conferência</th><th>Data prevista</th><th>Nº</th><th>Cliente</th><th>Itens retirados</th><th>Evento</th><th>Status atual</th><th>Falta pagar</th><th></th></tr></thead><tbody>${retJa.map(rowRetJa).join("")||'<tr><td colspan="9" class="mut" style="padding:24px">Nenhuma retirada com baixa neste filtro ainda.</td></tr>'}</tbody></table></div>`;
const tablesHtml=SCP.tipo==="ret"?`${onlyJa?"":tblNao}${onlyNao?"":tblJa}`
:`<div class="card scroll"><table><thead><tr><th>${isQ?"Fila":"Tipo"}</th><th>Data</th><th>Nº</th><th>Cliente</th><th>Peças</th><th>Evento</th><th>Status</th><th>Falta pagar</th><th></th></tr></thead><tbody>${rows.map(rowStd).join("")||emptyStd}</tbody></table></div>`;
return `<div class="tbl-screen"><div class="top"><h1>${ttl}</h1><div class="top-act">${tblBtns("sched")}<button class="btn ghost" data-go="home">← Hoje</button></div></div>
<div class="tabs" style="margin:0 0 14px"><button data-sct="ret" class="${SCP.tipo==="ret"?"on":""}">Retiradas (${ret.length})</button><button data-sct="dev" class="${SCP.tipo==="dev"?"on":""}">Devoluções (${dev.length})</button><button data-sct="all" class="${SCP.tipo==="all"?"on":""}">Retiradas e devoluções (${all.length})</button></div>
<div class="sc-flt">
<button class="btn ${SCP.data===TODAY?"":"ghost"}" id="sctoday" type="button">Hoje</button>
<div class="dtbox sc-dt${SCP.data?" has-val":""}"><input type="text" id="scdt" value="${SCP.data?esc(fd(SCP.data)):""}" placeholder="12/12/2026" maxlength="10" inputmode="numeric" aria-label="Filtrar por data">${SCP.data?`<button type="button" class="in-clr on sc-dtclr" id="scdtclr" aria-label="Limpar data" title="Mostrar todas as datas">${clrIco}</button>`:""}${calIco}<input type="date" class="dtcal" id="scdtp" value="${SCP.data||""}" aria-label="Escolher data no calendário" tabindex="-1"></div>
<div class="in-box srch sc-srch"><span class="in-ico" aria-hidden="true">${srchIco}</span><input id="scq" type="text" placeholder="Buscar cliente, itens (ex: sapato 42, gravata, terno azul), atendente ou nº" aria-label="Buscar por cliente, itens ou atendente" value="${esc(SCP.q)}"><button type="button" class="in-clr${SCP.q?" on":""}" id="scqclr" aria-label="Limpar busca" title="Limpar">${clrIco}</button></div>
<select id="scst" aria-label="Filtrar por status"><option value="" ${!SCP.st?"selected":""}>Todos os status (${stBase.length})</option>${SC_STS.map(([k,l])=>`<option value="${k}" ${SCP.st===k?"selected":""}>${l} (${stBase.filter(x=>hitSchedSt(x.r,k)).length})</option>`).join("")}</select>
</div>
${(()=>{const retAtN=retBaseNao.filter(x=>lateR(x.r)).length,devAtN=devBase.filter(x=>late(x.r)).length,devPendN=devBase.filter(x=>x.r.st!=="devolvido"&&x.r.st!=="cancelado").length;return`<div class="stats sc5">
<div class="stat"><div class="stat-top"><span class="mut">Retiradas no período</span><b>${retBase.length}</b></div><div class="vrow"><span class="mut">no período</span><button class="btn ghost xs" data-scv="ret" type="button">Ver mais</button></div></div>
<div class="stat ${retAtN?"bad":""}"><div class="stat-top"><span class="mut">Aguardando retirada</span><b>${retBaseNao.length}</b></div><div class="vrow"><span class="mut">${retBaseNao.length===1?"pendente":"pendentes"}${retAtN?` · ${retAtN} atraso`:""}</span><button class="btn ghost xs" data-scv="aguardando" type="button">Ver mais</button></div></div>
<div class="stat"><div class="stat-top"><span class="mut">Já retiradas</span><b>${retBaseJa.length}</b></div><div class="vrow"><span class="mut">${retBaseJa.length===1?"realizada":"realizadas"}</span><button class="btn ghost xs" data-scv="ja_retiradas" type="button">Ver mais</button></div></div>
<div class="stat ${devAtN?"bad":""}"><div class="stat-top"><span class="mut">Devoluções no período</span><b>${devBase.length}</b></div><div class="vrow"><span class="mut">${devPendN} ${devPendN===1?"pendente":"pendentes"}${devAtN?` · ${devAtN} atraso`:""}</span><button class="btn ghost xs" data-scv="dev" type="button">Ver mais</button></div></div>
<div class="stat ${pend>0?"bad":""}"><div class="stat-top"><span class="mut">A receber (listadas)</span><b>${brl(pend)}</b></div><div class="vrow"><span class="mut">${pendN} ${pendN===1?"locação":"locações"}</span><button class="btn ghost xs" data-scv="a_receber" type="button">Ver mais</button></div></div>
</div>`})()}
<div id="sc-tables">${tablesHtml}</div></div>${tblReport(getTbl("sched"))}`}

let HDT={kind:"dev_atraso",q:""};
const daysLate=d=>Math.max(0,Math.round((new Date(TODAY+"T12:00:00")-new Date(d+"T12:00:00"))/86400000));
function hdetData(k=HDT.kind,qStr=HDT.q){
  const devAt=RENT.filter(late).sort((a,b)=>a.devolucao.localeCompare(b.devolucao)||a.id-b.id);
  const retAt=RENT.filter(lateR).sort((a,b)=>a.retirada.localeCompare(b.retirada)||a.id-b.id);
  const rec=RENT.filter(r=>r.st!=="cancelado"&&r.total-r.pago>.001).sort((a,b)=>a.retirada.localeCompare(b.retirada)||a.id-b.id);
  const base=k==="dev_atraso"?devAt:k==="ret_atraso"?retAt:rec;
  const q0=normTxt(qStr).trim(),dig=q0.replace(/\D/g,"");
  const rows=!q0?base:base.filter(r=>{
    const c=C(r.cid)||{},its=itensOf(r).map(s=>s.nome||"").join(" ");
    const txt=normTxt(r.id+" "+(r.atend||"")+" "+(c.nome||"")+" "+(c.cpf||"")+" "+(c.tel||"")+" "+its);
    if(txt.includes(q0))return true;
    return !!(dig&&!/[a-z]/.test(q0)&&((c.cpf||"")+" "+(c.tel||"")+" "+r.id).replace(/\D/g,"").includes(dig));
  });
  return{devAt,retAt,rec,rows};
}
function hdet(){
  const{devAt,retAt,rec,rows}=hdetData(),k=HDT.kind;
  const isDev=k==="dev_atraso",isRet=k==="ret_atraso",isRec=k==="areceber";
  const ttl=isDev?"Devoluções em atraso":isRet?"Retiradas em atraso":"Valores a receber";
  const tot=sm(rows.map(r=>+r.total)),pg=sm(rows.map(r=>Math.min(+r.pago,+r.total))),pend=sm(rows.map(r=>Math.max(0,r.total-r.pago)));
  const maxD=rows.length?Math.max(...rows.map(r=>daysLate(isDev?r.devolucao:r.retirada))):0;
  const kpis=isRec
    ?`<div class="stats"><div class="stat"><span>Locações a receber</span><b>${rows.length}</b></div><div class="stat"><span>Total contratado</span><b>${brl(tot)}</b></div><div class="stat"><span>Total já pago</span><b>${brl(pg)}</b></div><div class="stat ${pend>0?"bad":""}"><span>Saldo a receber</span><b>${brl(pend)}</b></div></div>`
    :`<div class="stats"><div class="stat ${rows.length?"bad":""}"><span>${ttl}</span><b>${rows.length}</b></div><div class="stat ${maxD?"bad":""}"><span>Maior atraso</span><b>${maxD} ${maxD===1?"dia":"dias"}</b></div><div class="stat"><span>Total das locações</span><b>${brl(tot)}</b></div><div class="stat ${pend>0?"bad":""}"><span>A receber (listadas)</span><b>${brl(pend)}</b></div></div>`;
  const thead=isRec
    ?`<tr><th>Nº</th><th>Cliente</th><th>Peças</th><th>Retirada</th><th>Evento</th><th>Total</th><th>Pago</th><th>Falta pagar</th><th>Status</th><th></th></tr>`
    :`<tr><th>Nº</th><th>Cliente</th><th>Peças</th><th>${isDev?"Devolução prevista":"Retirada prevista"}</th><th>Evento</th><th>Status</th><th>Falta pagar</th><th>WhatsApp</th><th></th></tr>`;
  const tbody=rows.map(r=>{
    const c=C(r.cid)||{},f=Math.max(0,r.total-r.pago),dt=isDev?r.devolucao:r.retirada,hr=isDev?r.devHora:r.retHora,dAt=daysLate(dt);
    const cliCell=`<td class="td-wrap">${nmSt(r,C(r.cid)?`<button type="button" class="cli-link" data-h="${r.cid}">${esc(c.nome||"Cliente removido")}</button>`:esc(c.nome||"Cliente removido"))}<div class="mut">${esc(c.tel||"—")}</div></td>`;
    const payCell=`<td>${f>0?`<span class="tag warn">${brl(f)}</span><button class="rcv" data-pay="${r.id}">Receber</button>`:'<span class="tag ok">quitado</span>'}</td>`;
    if(isRec){
      return `<tr class="tr" data-id="${r.id}"><td><button class="btn ghost xs" data-id-open="${r.id}" type="button">#${r.id}</button></td>${cliCell}<td class="td-wrap">${itx(r)}</td><td>${fd(r.retirada)}${r.retHora?`<div class="mut">${esc(fh(r.retHora))}</div>`:""}</td><td>${fd(r.evento)}</td><td>${brl(r.total)}</td><td>${brl(Math.min(r.pago,r.total))}</td>${payCell}<td>${stag(r)}</td><td>${act(r.id)}</td></tr>`;
    }
    return `<tr class="tr" data-id="${r.id}"><td><button class="btn ghost xs" data-id-open="${r.id}" type="button">#${r.id}</button></td>${cliCell}<td class="td-wrap">${itx(r)}</td><td>${fd(dt)}${hr?" · "+esc(fh(hr)):""}<div class="mut" style="color:var(--warn)">${dAt} ${dAt===1?"dia":"dias"} de atraso</div></td><td>${fd(r.evento)}</td><td>${stag(r)}</td>${payCell}<td><a class="wa" target="_blank" rel="noopener" href="${wa(c,wmsg(r))}">WhatsApp</a></td><td>${act(r.id)}</td></tr>`;
  }).join("")||`<tr><td colspan="${isRec?10:9}" class="mut" style="padding:24px">Nenhum registro encontrado.</td></tr>`;
  return `<div class="tbl-screen"><div class="top"><h1>${ttl}</h1><div class="top-act">${tblBtns("hdet")}<button class="btn ghost" data-go="home">← Hoje</button></div></div>
<div class="tabs" style="margin:0 0 14px"><button data-hdt="dev_atraso" class="${isDev?"on":""}">Devoluções em atraso (${devAt.length})</button><button data-hdt="ret_atraso" class="${isRet?"on":""}">Retiradas em atraso (${retAt.length})</button><button data-hdt="areceber" class="${isRec?"on":""}">A receber (${rec.length})</button></div>
<div class="flt" style="margin-bottom:16px"><input id="hdq" placeholder="Buscar por cliente, CPF, telefone, peça, atendente ou nº" value="${esc(HDT.q)}" style="max-width:380px"></div>
${kpis}
<div class="card scroll"><table><thead>${thead}</thead><tbody>${tbody}</tbody></table></div></div>${tblReport(getTbl("hdet"))}`;
}

const PROD_COLS=[["prep","Locado e ajustes"],["lavagem","Lavagem e passagem"],["pronto","Pronto para retirada"],["retirado","Retirado"],["devolvido","Devolvido"]];
const PROD_MET_LBL={prep:"locados e ajustes",lavagem:"lavagem e passagem",pronto:"prontos",retirado:"retiradas",devolvido:"devoluções"};
const PROD_COL_CLR={prep:"#8a8373",lavagem:"#47b0c4",pronto:"#27955a",retirado:"#c9a24d",devolvido:"#1e7a49"};
let homeTab="kanban",HM={modo:"week",data:"",q:"",urgOnly:false,st:""},HMF={modo:"week",data:""};
const weekRange=ref=>{const dt=new Date((ref||TODAY)+"T12:00:00"),dw=(dt.getDay()+6)%7,s=add(ref||TODAY,-dw),e=add(s,6);return[s,e]};
const isAutoProdUrg=r=>["prep","lavagem","pronto"].includes(r.st)&&(retUrg(r)||urg(r));
const isProdUrg=r=>{const m=r.prodTasks&&r.prodTasks._urg;if(m===true)return true;if(m===false)return false;return isAutoProdUrg(r)};
const hitHomeSt=(r,k)=>!k||(k==="urgente"?isProdUrg(r):hitRent(r,k));
const hitHomeProd=(r,ignoreUrg,ignoreSt)=>{
  if(r.st==="cancelado")return false;
  if(!hitLQ(r,HM.q))return false;
  if(!ignoreSt&&HM.st&&!hitHomeSt(r,HM.st))return false;
  if(!ignoreUrg&&HM.urgOnly&&!isProdUrg(r))return false;
  if(HM.data)return[r.retirada,r.evento,r.devolucao,r.criada].includes(HM.data);
  if(HM.modo==="today")return[r.retirada,r.evento,r.devolucao,r.criada].includes(TODAY);
  if(HM.modo==="week"){const[ws,we]=weekRange(TODAY);return(r.retirada<=we&&r.devolucao>=ws)||(r.evento>=ws&&r.evento<=we)||late(r)||lateR(r)}
  return true;
};
const sortHomeProd=(a,b)=>{
  const fa=isFinalizada(a)?1:0,fb=isFinalizada(b)?1:0;
  if(fa!==fb)return fa-fb;
  const ua=isProdUrg(a)?0:1,ub=isProdUrg(b)?0:1;
  if(ua!==ub)return ua-ub;
  const da=(a.retirada||"9999-99-99").localeCompare(b.retirada||"9999-99-99");
  if(da!==0)return da;
  const ha=(a.retHora||"99:99").localeCompare(b.retHora||"99:99");
  if(ha!==0)return ha;
  return a.id-b.id;
};
function homeMetrics(){
  const[ws,we]=weekRange(TODAY);
  const clrIco='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>';
  const calIco='<span class="dtico" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg></span>';
  const hitM=d=>{
    if(!d)return false;
    if(HMF.data)return d===HMF.data;
    if(HMF.modo==="week")return d>=ws&&d<=we;
    if(HMF.modo==="month")return d.slice(0,7)===TODAY.slice(0,7);
    return true;
  };
  const map=new Map();
  ATD.forEach(a=>map.set(a.id,{id:a.id,nome:a.nome,tot:0,cnt:Object.fromEntries(PROD_COLS.map(([k])=>[k,0]))}));
  const allDates=[];
  RENT.filter(r=>r.st!=="cancelado").forEach(r=>{
    const pt0=r.prodTasks||{};
    for(const[rawK,t]of Object.entries(pt0)){
      const k=rawK==="ajuste"||rawK==="externo"?"prep":rawK==="passagem"?"lavagem":rawK;
      if(!t||!t.atdNome||!PROD_MET_LBL[k])continue;
      const d=t.ts?t.ts.slice(0,10):(r.retirada||r.criada||TODAY);
      if(!hitM(d))continue;
      allDates.push(d);
      const key=t.atdId&&map.has(String(t.atdId))?String(t.atdId):normTxt(t.atdNome);
      if(!map.has(key))map.set(key,{id:String(t.atdId||key),nome:t.atdNome,tot:0,cnt:Object.fromEntries(PROD_COLS.map(([x])=>[x,0]))});
      const o=map.get(key);
      o.cnt[k]=(o.cnt[k]||0)+1;
      o.tot++;
    }
  });
  const rows=[...map.values()].sort((a,b)=>b.tot-a.tot||a.nome.localeCompare(b.nome,"pt-BR"));
  const totAll=sm(rows.map(x=>x.tot)),maxTot=Math.max(1,...rows.map(x=>x.tot));
  const stCnt=Object.fromEntries(PROD_COLS.map(([k])=>[k,sm(rows.map(x=>x.cnt[k]||0))]));
  const svgH=Math.max(120,rows.length*44+20);
  const chartSvg=rows.length?`<svg viewBox="0 0 820 ${svgH}" role="img" aria-label="Gráfico de tarefas por atendente">${rows.map((x,idx)=>{
    const y=10+idx*44,pct=totAll?Math.round(x.tot/totAll*100):0;
    let cx=188;
    const segs=PROD_COLS.map(([k,l])=>{
      const v=x.cnt[k]||0;if(!v)return"";
      const w=Math.min(Math.max(4,(v/maxTot)*510),188+510-cx);
      const sp=x.tot?Math.round(v/x.tot*100):0;
      const tipTxt=`${x.nome} · ${l}: ${v} ${v===1?"tarefa":"tarefas"} (${sp}%)`;
      const r=`<rect x="${cx}" y="${y+11}" width="${w}" height="22" rx="3" fill="${PROD_COL_CLR[k]}" data-seg="${k}" data-tip="${esc(tipTxt)}"><title>${esc(tipTxt)}</title></rect>`;
      cx+=w;
      return r;
    }).join("");
    const rowTip=`${x.nome}: ${x.tot} ${x.tot===1?"tarefa":"tarefas"} (${pct}% da equipe)`;
    return `<text x="6" y="${y+26}" font-size="12.5" font-weight="600" fill="var(--ink)">${esc(x.nome.length>22?x.nome.slice(0,21)+"…":x.nome)}</text><rect x="188" y="${y+11}" width="510" height="22" rx="4" fill="var(--sf2)" stroke="var(--line)" stroke-width="0.6" data-tip="${esc(rowTip)}"><title>${esc(rowTip)}</title></rect>${segs}<text x="708" y="${y+26}" font-size="12.5" font-weight="700" fill="var(--ink)">${x.tot} <tspan font-weight="400" fill="var(--mut)">(${pct}%)</tspan></text>`;
  }).join("")}</svg>`:'<p class="mut">Nenhuma atendente cadastrada.</p>';
  const pLbl=HMF.data?`Dia ${fd(HMF.data)}`:HMF.modo==="week"?`Esta semana (${fd(ws)} a ${fd(we)})`:HMF.modo==="month"?`${MN[+TODAY.slice(5,7)-1]} de ${TODAY.slice(0,4)}`:"Todo o período";
  return `<div>
    <div class="prod-flt" style="margin-bottom:14px">
      <button type="button" class="btn ${!HMF.data&&HMF.modo==="week"?"":"ghost"}" data-hmf="week">Esta semana</button>
      <button type="button" class="btn ${!HMF.data&&HMF.modo==="month"?"":"ghost"}" data-hmf="month">Este mês</button>
      <button type="button" class="btn ${!HMF.data&&HMF.modo==="all"?"":"ghost"}" data-hmf="all">Tudo</button>
      <div class="dtbox prod-dt${HMF.data?" has-val":""}"><input type="text" id="hmfdt" value="${HMF.data?esc(fd(HMF.data)):""}" placeholder="12/12/2026" maxlength="10" inputmode="numeric" aria-label="Filtrar métricas por data">${HMF.data?`<button type="button" class="in-clr on sc-dtclr" id="hmfdtclr" aria-label="Limpar data" title="Limpar data">${clrIco}</button>`:""}${calIco}<input type="date" class="dtcal" id="hmfdtp" value="${HMF.data||""}" aria-label="Escolher data no calendário" tabindex="-1"></div>
    </div>
    <p class="mut" style="margin:0 0 12px">Período analisado: <b>${esc(pLbl)}</b> · Total: <b>${totAll}</b> ${totAll===1?"tarefa":"tarefas"}</p>
    <div class="prod-leg">${PROD_COLS.map(([k,l])=>{const n=stCnt[k]||0,sp=totAll?Math.round(n/totAll*100):0,tTip=`${l}: ${n} ${n===1?"tarefa":"tarefas"} (${sp}%)`;return`<span data-tone="${k}" data-tip="${esc(tTip)}" title="${esc(tTip)}"><i style="background:${PROD_COL_CLR[k]}"></i>${esc(l)}</span>`}).join("")}</div>
    <div class="prod-chart-box">${chartSvg}<div class="prod-tip" id="prodtip" hidden></div></div>
    <div class="prod-att-list">${rows.map(x=>{
      const parts=PROD_COLS.filter(([k])=>x.cnt[k]>0).map(([k])=>`<span class="tag">${x.cnt[k]} ${esc(PROD_MET_LBL[k])}</span>`).join("");
      return `<div class="prod-att-card"><div class="prod-att-head"><b>${esc(x.nome)}</b><span class="tag inf">${x.tot} ${x.tot===1?"tarefa":"tarefas"}</span></div><div class="prod-att-pills">${parts||'<span class="mut">Nenhuma tarefa atribuída neste período.</span>'}</div></div>`;
    }).join("")}</div>
  </div>`;
}
function home(){
const pre=["prep","lavagem","pronto"];
const retHojeTot=RENT.filter(r=>r.st!=="cancelado"&&r.retirada===TODAY).length,retHojePend=RENT.filter(r=>pre.includes(r.st)&&r.retirada===TODAY).length;
const devHojeTot=RENT.filter(r=>r.st!=="cancelado"&&r.devolucao===TODAY).length,devHojePend=RENT.filter(r=>r.st!=="cancelado"&&r.st!=="devolvido"&&r.devolucao===TODAY).length;
const statsH=`<div class="stats h6"><div class="stat"><div class="stat-top"><span class="mut">Retiradas hoje</span><div class="stat-rem"><b>${retHojePend}</b><small>${retHojePend===1?"restante":"restantes"}</small></div></div><div class="vrow"><span class="mut">${retHojeTot} total</span><button class="btn ghost xs" data-scgo="ret">Ver mais</button></div></div><div class="stat"><div class="stat-top"><span class="mut">Devoluções hoje</span><div class="stat-rem"><b>${devHojePend}</b><small>${devHojePend===1?"restante":"restantes"}</small></div></div><div class="vrow"><span class="mut">${devHojeTot} total</span><button class="btn ghost xs" data-scgo="dev">Ver mais</button></div></div>${(n=>`<div class="stat ${n?"bad":""}"><div class="stat-top"><span class="mut">Devoluções em atraso</span><b>${n}</b></div><div class="vrow"><span class="mut">${n===1?"pendente":"pendentes"}</span><button class="btn ghost xs" data-hdgo="dev_atraso">Ver mais</button></div></div>`)(RENT.filter(late).length)}${(n=>`<div class="stat ${n?"bad":""}"><div class="stat-top"><span class="mut">Retiradas em atraso</span><b>${n}</b></div><div class="vrow"><span class="mut">${n===1?"pendente":"pendentes"}</span><button class="btn ghost xs" data-hdgo="ret_atraso">Ver mais</button></div></div>`)(RENT.filter(lateR).length)}${(l=>`<div class="stat"><div class="stat-top"><span class="mut">A receber</span><b>${brl(sm(l.map(r=>Math.max(0,r.total-r.pago))))}</b></div><div class="vrow"><span class="mut">${l.length} ${l.length===1?"locação":"locações"}</span><button class="btn ghost xs" data-hdgo="areceber">Ver mais</button></div></div>`)(RENT.filter(r=>r.st!=="cancelado"&&r.total-r.pago>.001))}${(S=>`<div class="stat"><div class="stat-top"><span class="mut">Vendas hoje</span><b>${S.n}</b></div><div class="vrow"><span class="mut">${S.n===1?"venda":"vendas"}</span><button class="btn ghost xs" data-svgo>Ver mais</button></div></div>`)(svSum(RENT.filter(r=>r.criada===TODAY)))}</div>`;
const srchIco='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>';
const clrIco='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>';
const calIco='<span class="dtico" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg></span>';
const eyeSvg='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
const scisSvg='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.12 15.88M14.47 14.48 20 20M8.12 8.12 12 12"/></svg>';
const[ws,we]=weekRange(TODAY),hmStOpts=[...SC_STS.filter(([k])=>k!=="cancelado"),["inc_r","Retirada incompleta"],["inc_d","Devolução incompleta"]];
const baseNoSt=RENT.filter(r=>hitHomeProd(r,true,true)),basePeriod=HM.st?baseNoSt.filter(r=>hitHomeSt(r,HM.st)):baseNoSt,urgCount=basePeriod.filter(isProdUrg).length,rows=basePeriod.filter(r=>!HM.urgOnly||isProdUrg(r)).sort(sortHomeProd);
const hmStLbl=HM.st?((hmStOpts.find(x=>x[0]===HM.st)||["",HM.st])[1]):"";
const shareSvg='<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98"/></svg>';
const kCard=r=>{
  const c=C(r.cid)||{},fin=isFinalizada(r),rInc=incR(r),dInc=incD(r),uOn=isProdUrg(r),f=Math.max(0,r.total-r.pago);
  const ptMap=r.prodTasks||{};
  const stageTags=PROD_COLS.filter(([k])=>ptMap[k]&&ptMap[k].atdNome).map(([k,l])=>`<span class="tag${k===r.st?" ok":""}">${esc(l)}: <b>${esc(ptMap[k].atdNome.split(" ")[0])}</b>${IS_ADMIN?`<button type="button" class="prod-x" data-ptclr="${r.id}:${k}" title="Excluir responsável desta etapa" aria-label="Excluir responsável de ${esc(l)}">×</button>`:""}</span>`).join("");
  const ajL=ajTxt(r.aj);
  const urgBtn=(!fin||uOn)?`<button type="button" class="urg-tog${uOn?" on":""}" data-pturg="${r.id}" title="${uOn?"Urgente (clique para desativar)":"Marcar como urgente e subir para o topo"}">${urgIco}<span>${uOn?"Urgente":"+ Urgente"}</span></button>`:"";
  const retHrTxt=r.retHora?(retUrg(r)?`<b style="color:var(--warn)">${esc(fh(r.retHora))}</b>`:esc(fh(r.retHora))):"";
  return `<article class="kcard ${fin?"done":(uOn||rInc||dInc||late(r)||lateR(r))?"urg":""}" draggable="true" data-pkdrag="${r.id}">
    <div class="kcard-top">
      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap"><b>#${r.id}</b>${urgBtn}${stag(r)}</div>
      <div style="display:flex;align-items:center;gap:4px"><button type="button" class="xb" data-eye="${r.id}" title="Ver detalhes" aria-label="Ver locação #${r.id}">${eyeSvg}</button><button type="button" class="xb ${ajL.length?"has-aj":"no-aj"}" data-ajm="${r.id}" title="${ajL.length?`Ver ajustes (${ajL.length})`:"Sem ajustes (clique para abrir/editar)"}" aria-label="Ajustes da locação #${r.id}">${scisSvg}</button>${act(r.id)}</div>
    </div>
    ${rInc?'<div class="prod-obs warn">⚠ Retirada incompleta</div>':""}
    ${dInc?'<div class="prod-obs warn">⚠ Devolução incompleta</div>':""}
    ${fin?'<div class="prod-obs done">✓ Locação finalizada</div>':""}
    <div class="kcard-tit">${nmSt(r,C(r.cid)?`<button type="button" class="cli-link" data-h="${r.cid}">${esc(c.nome||"Cliente removido")}</button>`:esc(c.nome||"Cliente removido"))}</div>
    <div class="kcard-meta">
      <div>${itx(r)}</div>
      <div><b>Ret:</b> ${fd(r.retirada)}${retHrTxt?" "+retHrTxt:""} · <b>Ev:</b> ${fd(r.evento)} · <b>Dev:</b> ${fd(r.devolucao)}</div>
    </div>
    ${stageTags?`<div class="prod-tags">${stageTags}</div>`:""}
    <div class="kcard-foot">
      ${f>0?`<span class="tag warn">Falta ${brl(f)}</span>`:'<span class="tag ok">Quitado</span>'}
      <button type="button" class="btn ghost xs" data-kshare="${r.id}">${shareSvg}<span>Compartilhar</span></button>
    </div>
  </article>`;
};
const kbHtml=`<div class="prod-flt">
  <button type="button" class="btn ${!HM.data&&HM.modo==="week"?"":"ghost"}" data-hm="week">Esta semana</button>
  <button type="button" class="btn ${!HM.data&&HM.modo==="today"?"":"ghost"}" data-hm="today">Hoje</button>
  <button type="button" class="btn ${!HM.data&&HM.modo==="all"?"":"ghost"}" data-hm="all">Todas</button>
  <button type="button" class="btn ${HM.urgOnly?"urg-on":"ghost"}" id="hmurg">${urgIco} Urgentes (${urgCount})</button>
  <div class="dtbox prod-dt${HM.data?" has-val":""}"><input type="text" id="hmdt" value="${HM.data?esc(fd(HM.data)):""}" placeholder="12/12/2026" maxlength="10" inputmode="numeric" aria-label="Filtrar por data">${HM.data?`<button type="button" class="in-clr on sc-dtclr" id="hmdtclr" aria-label="Limpar data" title="Limpar data">${clrIco}</button>`:""}${calIco}<input type="date" class="dtcal" id="hmdtp" value="${HM.data||""}" aria-label="Escolher data no calendário" tabindex="-1"></div>
  <div class="in-box srch prod-srch"><span class="in-ico" aria-hidden="true">${srchIco}</span><input id="hmq" type="text" placeholder="Buscar cliente, itens, atendente ou nº" aria-label="Buscar no Kanban" value="${esc(HM.q)}"><button type="button" class="in-clr${HM.q?" on":""}" id="hmqclr" aria-label="Limpar busca" title="Limpar">${clrIco}</button></div>
  <select id="hmst" aria-label="Filtrar por status"><option value="" ${!HM.st?"selected":""}>Todos os status (${baseNoSt.length})</option>${hmStOpts.map(([k,l])=>`<option value="${k}" ${HM.st===k?"selected":""}>${esc(l)} (${baseNoSt.filter(r=>hitHomeSt(r,k)).length})</option>`).join("")}</select>
</div>
<p class="mut" style="margin:0 0 12px">${HM.data?`Filtrando pela data ${fd(HM.data)}`:HM.modo==="today"?`Locações de hoje (${fd(TODAY)})`:HM.modo==="week"?`Prioridade: locações da semana (${fd(ws)} a ${fd(we)}) e pendências em aberto`:"Todas as locações"}${hmStLbl?` · Status: <b>${esc(hmStLbl)}</b>`:""}${HM.urgOnly?" · <b>Somente urgentes</b>":""} · <b>${rows.length}</b> ${rows.length===1?"locação":"locações"}</p>
<div class="kanban prod-kanban">${PROD_COLS.map(([k,l])=>{
  const colRows=rows.filter(r=>r.st===k);
  return `<section class="kcol prod-kcol" data-pkdrop="${k}"><div class="kcol-h"><b>${esc(l)}</b><span class="tag">${colRows.length}</span></div><div class="kcol-body">${colRows.map(kCard).join("")||'<p class="mut" style="margin:6px 2px">Nenhuma locação.</p>'}</div></section>`;
}).join("")}</div>`;
const curTab=(IS_ADMIN&&homeTab==="metrics")?"metrics":"kanban";
return `<div class="top"><h1>Hoje, ${fd(TODAY)}</h1><button class="btn" data-new>Nova locação</button></div>
${statsH}
<div class="card prod-sec">
  <div class="prod-head">
    <h2>Controle de produção</h2>
    ${IS_ADMIN?`<div class="tabs" role="tablist"><button type="button" data-hometab="kanban" class="${curTab==="kanban"?"on":""}">Produção (Kanban)</button><button type="button" data-hometab="metrics" class="${curTab==="metrics"?"on":""}">Estatísticas de produção</button></div>`:""}
  </div>
  ${curTab==="metrics"?homeMetrics():kbHtml}
</div>`}

function agenda(){
const {y,m}=cal,fi=new Date(y,m,1).getDay(),dim=new Date(y,m+1,0).getDate();
let cells=DOW.map(d=>`<div class="dow">${d}</div>`).join("")+'<div class="cell off"></div>'.repeat(fi);
for(let d=1;d<=dim;d++){const iso=`${y}-${pad(m+1)}-${pad(d)}`,es=evs(iso);
cells+=`<button class="cell ${iso===TODAY?"today":""} ${iso===calSel?"sel":""} ${isSun(iso)?"sun":""}" data-day="${iso}"><b>${d}</b>${isSun(iso)?'<span class="mut" style="font-size:11px;color:var(--warn)">Domingo</span>':""}${es.slice(0,3).map(x=>`<span class="ev k-${x.k}">${KL[x.k]} · ${fn(x.r)}</span>`).join("")}${es.length>3?`<span class="mut" style="font-size:11px">+${es.length-3}</span>`:""}</button>`}
const sel=evs(calSel);
return `<div class="top"><div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><button class="btn ghost" data-go="home">← Hoje</button><h1 style="text-transform:capitalize">${MES[m]} ${y}</h1></div>
<div style="display:flex;gap:8px"><button class="btn ghost" data-mn="-1" aria-label="Mês anterior">‹</button><button class="btn ghost" data-mn="0">Hoje</button><button class="btn ghost" data-mn="1" aria-label="Próximo mês">›</button></div></div>
<div class="dbf" style="margin:0 0 12px"><span class="mut">Ir para:</span><select id="cdy" aria-label="Dia"><option value="0">Dia</option>${Array.from({length:dim},(_,i)=>i+1).map(d=>`<option value="${d}" ${calSel===`${y}-${pad(m+1)}-${pad(d)}`?"selected":""}>${pad(d)}</option>`).join("")}</select><select id="cmo" aria-label="Mês">${MES.map((n,i)=>`<option value="${i}" ${i===m?"selected":""}>${n}</option>`).join("")}</select><select id="cy" aria-label="Ano">${[...new Set([y-1,y,y+1,+TODAY.slice(0,4)])].sort().map(a=>`<option ${a===y?"selected":""}>${a}</option>`).join("")}</select></div>
<div class="tabs" style="margin:0 0 12px">${Object.keys(KL).map(k=>`<button data-ck="${k}" class="${calK.has(k)?"on":""}">${KL[k]}</button>`).join("")}<button data-ck="main">Só principais</button><button data-ck="all">Todos</button></div>
<div class="cal">${cells}</div>
<div class="card" style="margin-top:16px"><h2 style="margin-bottom:8px">${fd(calSel)}</h2>${isSun(calSel)?'<p class="sun-msg" style="margin:0 0 8px">⚠ Atenção: domingo — a loja pode não funcionar neste dia.</p>':""}${sel.map(x=>rowH(x.r,`#${x.r.id} · ${itx(x.r)}`,`<span class="pill k-${x.k}">${KL[x.k]}</span> `)).join("")||'<p class="mut">Nada marcado para este dia.</p>'}</div>`}

const AJL={manga:"Manga",pinca_costas:"Pinça nas costas",calca:"Comprimento da calça",cos:"Cós",perna:"Perna",lateral:"Ajuste lateral",bainha:"Bainha",pinca_cintura:"Pinça na cintura",colete_altura:"Altura do colete",colete_lateral:"Lateral do colete"};
const ajTxt=a=>{a=a||{};const o=[];for(const k in AJL){const v=a[k];if(!v||v==="Não")continue;const cm=a[k+"_cm"];o.push(`${AJL[k]}: ${esc(v)}${["manga","calca","cos","perna"].includes(k)?" cm":cm?" ("+esc(cm)+" cm)":""}`)}if(a.obs)o.push("Obs.: "+esc(a.obs));return o};
const ajPlain=a=>ajTxt(a).map(t=>t.replace(/&quot;/g,'"').replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&"));
const ajDate=r=>prevBiz(r.retirada);
const purgeAj=id=>STOCK.forEach(p=>{if(p.hist)p.hist=p.hist.filter(h=>h.rid!==id)});
const syncAj=r=>{purgeAj(r.id);const t=ajPlain(r.aj);if(!t.length)return;const its=r.itens.map(i=>STOCK.find(s=>s.id===i)).filter(Boolean),p=its.find(s=>s.cat==="Terno")||its[0];if(!p)return;(p.hist=p.hist||[]).push({id:HN++,d:ajDate(r),tipo:"Ajuste da locação",onde:"Interno",desc:t.join(" · "),custo:null,rid:r.id})};
const recAjHist=(r,by)=>{const t=ajPlain(r.aj);r.ajHist=r.ajHist||[];const last=r.ajHist[0];const txt=t.join(" · ");if(!t.length&&!last)return;if(last&&last.txt===txt)return;r.ajHist.unshift({ts:r.criada?r.criada+"T09:30:00":new Date().toISOString(),by:by||r.atend||"Atendente",txt:txt||"Ajustes removidos",itens:t})};
const ajBox=r=>ajTxt(r.aj).length?`<div class="itl"><b>Ajustes</b>${ajTxt(r.aj).map(t=>`<span class="tag">${t}</span>`).join(" ")}</div>`:"";
const ajForm=()=>{const a=D.aj;
const inp=(k,l,ph)=>`<div><label>${l}</label><input data-aj="${k}" value="${esc(a[k]||"")}" placeholder="${ph}"></div>`;
const seg=(k,l,o)=>{const v=a[k]||"Não";return `<div><label>${l}</label><div class="pay">${o.map(x=>`<button data-ajs="${k}" data-v="${x}" class="${v===x?"on":""}">${x}</button>`).join("")}</div>${v!=="Não"?`<input data-aj="${k}_cm" value="${esc(a[k+"_cm"]||"")}" placeholder="Quantos cm?" style="margin-top:8px;max-width:160px">`:""}</div>`};
return `<div class="sub">Paletó</div><div class="g2">${inp("manga","Manga (cm)","Ex.: 62")}${seg("pinca_costas","Pinça nas costas",["Não","Sim"])}</div>
<div class="sub">Calça</div><div class="g2">${inp("calca","Comprimento da calça (cm)","Ex.: 102")}${inp("cos","Cós (cm)","Ex.: 88")}${seg("lateral","Ajuste lateral",["Não","Apertar","Alargar"])}${seg("pinca_cintura","Pinça na cintura",["Não","Sim"])}</div>
<div class="sub">Colete</div><div class="g2">${seg("colete_altura","Altura do colete",["Não","Diminuir","Aumentar"])}${seg("colete_lateral","Lateral do colete",["Não","Apertar","Alargar"])}</div>
<div style="margin-top:14px"><label>Observações</label><input data-aj="obs" value="${esc(a.obs||"")}" placeholder="Outras medidas ou detalhes"></div>`};

const addEditLog=(r,by,acao,mudancas)=>{
  r.editHist=Array.isArray(r.editHist)?[...r.editHist]:[];
  r.editHist.unshift({ts:new Date().toISOString(),by:by||(IS_ADMIN?"Administração":(r.atend||"Atendimento")),acao,mudancas:mudancas&&mudancas.length?mudancas:["Alteração registrada"]});
  return r.editHist;
};
const diffRental=(oldR,newD,newL)=>{
  const ch=[];
  if(!oldR){
    const c=C(newD.cid);
    ch.push(`Cliente: ${c?c.nome:"—"}`);
    ch.push(`Evento: ${fd(newD.evento)} · Retirada: ${fd(newD.retirada)}${newD.retHora?" às "+fh(newD.retHora):""} · Devolução: ${fd(newD.devolucao)}${newD.devHora?" às "+fh(newD.devHora):""}`);
    const its=newD.itens.map(i=>STOCK.find(s=>s.id===i)).filter(Boolean);
    ch.push(`Peças (${its.length}): ${its.map(s=>s.nome+(s.cod!=null?" nº "+s.cod:"")).join(", ")||"—"}`);
    ch.push(`Total: ${brl(newD.total)} · Pago: ${brl(newD.pago)}`);
    const aj=ajPlain(newD.aj);if(aj.length)ch.push(`Ajustes: ${aj.join(" · ")}`);
    return ch;
  }
  if(Number(oldR.cid)!==Number(newD.cid)){const c1=C(oldR.cid),c2=C(newD.cid);ch.push(`Cliente: ${c1?c1.nome:"—"} → ${c2?c2.nome:"—"}`)}
  if((oldR.criada||"")!==(newD.criada||"")||(oldR.criadaHora||"")!==(newD.criadaHora||""))ch.push(`Aluguel: ${fd(oldR.criada)}${oldR.criadaHora?" "+fh(oldR.criadaHora):""} → ${fd(newD.criada)}${newD.criadaHora?" "+fh(newD.criadaHora):""}`);
  if((oldR.evento||"")!==(newD.evento||""))ch.push(`Evento: ${fd(oldR.evento)} → ${fd(newD.evento)}`);
  if((oldR.retirada||"")!==(newD.retirada||"")||(oldR.retHora||"")!==(newD.retHora||""))ch.push(`Retirada: ${fd(oldR.retirada)}${oldR.retHora?" "+fh(oldR.retHora):""} → ${fd(newD.retirada)}${newD.retHora?" "+fh(newD.retHora):""}`);
  if((oldR.devolucao||"")!==(newD.devolucao||"")||(oldR.devHora||"")!==(newD.devHora||""))ch.push(`Devolução: ${fd(oldR.devolucao)}${oldR.devHora?" "+fh(oldR.devHora):""} → ${fd(newD.devolucao)}${newD.devHora?" "+fh(newD.devHora):""}`);
  const oSet=new Set(oldR.itens||[]),nSet=new Set(newD.itens||[]);
  const addIt=(newD.itens||[]).filter(i=>!oSet.has(i)).map(i=>STOCK.find(s=>s.id===i)).filter(Boolean);
  const remIt=(oldR.itens||[]).filter(i=>!nSet.has(i)).map(i=>STOCK.find(s=>s.id===i)).filter(Boolean);
  if(addIt.length)ch.push(`Peças adicionadas: ${addIt.map(s=>s.nome+(s.cod!=null?" nº "+s.cod:"")).join(", ")}`);
  if(remIt.length)ch.push(`Peças removidas: ${remIt.map(s=>s.nome+(s.cod!=null?" nº "+s.cod:"")).join(", ")}`);
  if(Math.abs(Number(oldR.total)-Number(newD.total))>0.001)ch.push(`Valor total: ${brl(oldR.total)} → ${brl(newD.total)}`);
  const oldPgs=pgsOf(oldR).map(p=>`${p.m}${NP(p.n)} ${brl(p.v)} (${fd(p.d||oldR.criada)})`).join(" + ")||"Nenhum";
  const newPgs=(newL||[]).map(p=>`${p.m}${NP(p.n)} ${brl(p.v)} (${fd(p.d||newD.criada)})`).join(" + ")||"Nenhum";
  if(Math.abs(Number(oldR.pago)-Number(newD.pago))>0.001||oldPgs!==newPgs)ch.push(`Pagamentos: ${oldPgs} → ${newPgs}`);
  const oldPlan=(Array.isArray(oldR.pgsPlan)?oldR.pgsPlan:[]).map(p=>`${p.m}${NP(p.n)} ${brl(p.v)} (${fd(p.d)})`).join(" + ")||"Nenhum";
  const newPlan=(Array.isArray(newD.pgsPlan)?newD.pgsPlan:[]).map(p=>`${p.m}${NP(p.n)} ${brl(p.v)} (${fd(p.d)})`).join(" + ")||"Nenhum";
  if(oldPlan!==newPlan)ch.push(`A pagar (agendado): ${oldPlan} → ${newPlan}`);
  const oAj=ajPlain(oldR.aj).join(" · "),nAj=ajPlain(newD.aj).join(" · ");
  if(oAj!==nAj)ch.push(`Ajustes: ${oAj||"Nenhum"} → ${nAj||"Nenhum"}`);
  const oLk=(oldR.suitLinks||[]).map(l=>"#"+l.rid).join(", "),nLk=(newD.suitLinks||[]).map(l=>"#"+l.rid).join(", ");
  if(oLk!==nLk)ch.push(`Vínculos de terno: ${oLk||"Nenhum"} → ${nLk||"Nenhum"}`);
  if((oldR.atend||"")!==(newD.atend||""))ch.push(`Atendente: ${oldR.atend||"—"} → ${newD.atend||"—"}`);
  return ch.length?ch:["Dados revisados e salvos (sem alteração nos campos)"];
};
function editHistModal(id){
const r=RENT.find(x=>x.id===id);if(!r)return"";
const hl=r.editHist||[];
return `<div class="ov"><div class="chkbox" role="dialog" aria-modal="true" aria-label="Histórico de edição da locação">
<h2>Histórico de edição · #${r.id}</h2>
<p class="mut" style="margin:4px 0 14px">${nm(r)} · Evento ${fd(r.evento)} · Criada em ${fd(r.criada)}${r.criadaHora?" às "+fh(r.criadaHora):""}</p>
<div class="sub" style="margin-top:6px">Linha do tempo (${hl.length})</div>
${hl.length?hl.map(x=>`<div class="row" style="padding:10px 0;align-items:flex-start"><div style="min-width:0;width:100%"><div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap"><span><span class="tag inf">${esc(x.acao||"Edição")}</span> <b>${esc(x.by||"—")}</b></span><span class="mut">${fdt(x.ts)}</span></div>${Array.isArray(x.mudancas)&&x.mudancas.length?`<ul style="margin:6px 0 0;padding-left:18px;font-size:13px;color:var(--mut)">${x.mudancas.map(m=>`<li>${esc(m)}</li>`).join("")}</ul>`:""}</div></div>`).join(""):`<p class="mut">Locação criada em ${fd(r.criada)}${r.criadaHora?" às "+fh(r.criadaHora):""}${r.atend?" por "+esc(r.atend):""}. Nenhuma alteração registrada após a ativação do histórico de edições.</p>`}
<div class="pinbt"><button class="btn ghost" id="ehedit">Editar locação</button><button class="btn" id="ehclose">Fechar</button></div>
</div></div>`}
function ajHistModal(id){
const r=RENT.find(x=>x.id===id);if(!r)return"";
const cur=ajTxt(r.aj),hl=(r.ajHist||[]),its=r.itens.map(i=>STOCK.find(s=>s.id===i)).filter(Boolean);
const ph=its.flatMap(p=>(p.hist||[]).map(h=>({p,h}))).sort((a,b)=>b.h.d.localeCompare(a.h.d)||b.h.id-a.h.id);
return `<div class="ov"><div class="chkbox" role="dialog" aria-modal="true" aria-label="Histórico de ajustes">
<h2>Histórico de ajustes · #${r.id}</h2>
<p class="mut" style="margin:4px 0 14px">${nm(r)} · Evento ${fd(r.evento)} · Atendente: ${esc(r.atend||"—")}</p>
<div class="sub" style="margin-top:6px">Ajustes atuais desta locação</div>
${cur.length?`<div style="display:flex;gap:6px;flex-wrap:wrap">${cur.map(t=>`<span class="tag">${t}</span>`).join("")}</div>`:'<p class="mut">Nenhum ajuste solicitado nesta locação.</p>'}
<div class="sub">Registro de alterações na locação</div>
${hl.length?hl.map(x=>`<div class="row" style="padding:10px 0"><div style="min-width:0"><b>${esc(x.by)}</b> <span class="mut">· ${fdt(x.ts)||fd(r.criada)}</span><div class="mut">${esc(x.txt)}</div></div></div>`).join(""):'<p class="mut">Nenhuma alteração registrada ainda.</p>'}
<div class="sub">Histórico nas peças desta locação</div>
${ph.length?ph.map(({p,h})=>`<div class="row" style="padding:10px 0"><div style="min-width:0"><b>${esc(p.nome)} nº ${p.cod}</b> <span class="tag">${esc(h.tipo)}</span> <span class="tag">${esc(h.onde)}</span>${h.rid===r.id?' <span class="tag inf">desta locação</span>':h.rid?` <span class="tag">#${h.rid}</span>`:""}<div class="mut">${fd(h.d)}${h.desc?" · "+esc(h.desc):""}${h.custo!=null?" · "+brl(h.custo):""}</div></div></div>`).join(""):'<p class="mut">Nenhum histórico registrado nas peças desta locação.</p>'}
<div class="pinbt"><button class="btn ghost" id="ajedit">Editar ajustes</button><button class="btn" id="ajclose">Fechar</button></div>
</div></div>`}

const pgsOf=r=>r.pgs&&r.pgs.length?r.pgs:(r.pago>0?[{m:r.pagto.split(" + ")[0],v:String(r.pago)}]:[]);
const pgBox=r=>{const ps=pgsOf(r),pl=Array.isArray(r.pgsPlan)?r.pgsPlan:[],f=Math.max(0,r.total-r.pago);return `<div class="itl"><b>Pagamentos</b>${ps.map(p=>`<span class="tag ok">✓ ${p.m}${NP(p.n)} ${brl(p.v)}${p.d?" · "+fd(p.d):""}</span>`).join(" ")}${pl.map((p,idx)=>`<span class="tag inf">A pagar: ${p.m}${NP(p.n)} ${brl(p.v)}${p.d?" · "+fd(p.d):""}</span><button class="rcv" data-payplan="${r.id}:${idx}">Dar baixa</button>`).join(" ")}${!ps.length&&!pl.length?'<span class="mut">nenhum ainda</span>':""}${f>0?`<span class="tag warn">falta ${brl(f)}</span><button class="rcv" data-pay="${r.id}">Registrar pagamento</button>`:'<span class="tag ok">quitado</span>'}</div>`};
function openPay(id,planIdx=null){const r=RENT.find(x=>x.id===id);if(!r)return;const pl=Array.isArray(r.pgsPlan)?r.pgsPlan:[],it=planIdx!=null?pl[planIdx]:null;menu=null;pay={id,planIdx,m:it&&PM.includes(it.m)?it.m:"Pix",v:String(it?it.v:Math.max(0,r.total-r.pago)),d:TODAY,n:it&&it.n?it.n:1,err:""};draw()}
const payModal=()=>{const r=RENT.find(x=>x.id===pay.id),f=Math.max(0,r.total-r.pago);
return `<div class="ov"><div class="mod" role="dialog" aria-modal="true" aria-label="Registrar pagamento"><h2>Registrar pagamento</h2>
<p class="mut" style="margin:6px 0 16px">#${r.id} · ${nm(r)}<br>Total ${brl(r.total)} · Pago ${brl(r.pago)} · <b>Falta ${brl(f)}</b></p>
<div class="g2"><div><label for="pm">Forma</label><select id="pm">${PM.map(m=>`<option ${pay.m===m?"selected":""}>${m}</option>`).join("")}</select>${pay.m==="Crédito"?`<select id="pn" aria-label="Parcelas" style="margin-top:8px">${Array.from({length:12},(_,k)=>k+1).map(n=>`<option value="${n}" ${(+pay.n||1)===n?"selected":""}>${n===1?"À vista (1x)":n+"x"}</option>`).join("")}</select>`:""}</div>
<div><label for="pv">Valor (R$)</label><input type="number" id="pv" min="0" value="${esc(pay.v)}"></div>
<div><label for="pd">Data</label><input type="date" id="pd" value="${pay.d}"></div></div>
${pay.err?`<p class="err">${pay.err}</p>`:""}
<div style="display:flex;gap:8px;justify-content:flex-end;margin-top:20px"><button class="btn ghost" id="pcan">Cancelar</button><button class="btn" id="pok">Registrar</button></div></div></div>`};
const mainPieces=r=>{
  const its=itensOf(r);
  const ternos=its.filter(s=>s.cat==="Terno");
  if(ternos.length)return{kind:"terno",label:"",items:ternos};
  const parts=its.filter(s=>s.cat==="Blazer"||s.cat==="Calça");
  if(parts.length){
    const cats=[...new Set(parts.map(p=>p.cat))];
    return{kind:"parcial",label:cats.length===1?`Apenas ${cats[0]}`:"Apenas Blazer e Calça",items:parts};
  }
  return{kind:"none",label:"",items:[]};
};
const isLightHex=h=>{const c=String(h||"").replace("#","");if(c.length!==6)return false;const r=parseInt(c.slice(0,2),16),g=parseInt(c.slice(2,4),16),b=parseInt(c.slice(4,6),16);return(r*299+g*587+b*114)/1000>155};
const suitGap=(prevR,nextR)=>{
  if(!prevR||!prevR.devolucao||!nextR||!nextR.retirada)return{cls:"",txt:"Sem datas"};
  if(nextR.retirada<prevR.devolucao)return{cls:"warn",txt:"⚠ Conflito"};
  if(nextR.retirada===prevR.devolucao)return{cls:"warn",txt:"Mesmo dia"};
  const d=Math.round((new Date(nextR.retirada+"T12:00:00")-new Date(prevR.devolucao+"T12:00:00"))/86400000);
  return{cls:"ok",txt:`+${d}d livre${d>1?"s":""}`};
};
function buildLinkChains(){
  const active=RENT.filter(r=>r.st!=="cancelado"),byId=new Map(active.map(r=>[r.id,r])),adj=new Map(),edgeSuit=new Map();
  const addEdge=(a,b,sid)=>{if(!adj.has(a))adj.set(a,new Set());if(!adj.has(b))adj.set(b,new Set());adj.get(a).add(b);adj.get(b).add(a);if(sid&&!edgeSuit.has(a))edgeSuit.set(a,String(sid))};
  active.forEach(r=>{(r.suitLinks||[]).forEach(l=>{const tid=Number(l.rid);if(tid&&tid!==r.id&&byId.has(tid))addEdge(r.id,tid,l.stockId)})});
  const seen=new Set(),chains=[];
  for(const id of adj.keys()){
    if(seen.has(id))continue;
    const q0=[id],comp=[];seen.add(id);
    while(q0.length){const cur=q0.shift(),r=byId.get(cur);if(r)comp.push(r);for(const nb of (adj.get(cur)||[])){if(!seen.has(nb)){seen.add(nb);q0.push(nb)}}}
    if(comp.length<2)continue;
    comp.sort((a,b)=>(a.retirada||a.evento||"9999").localeCompare(b.retirada||b.evento||"9999")||(a.retHora||"99:99").localeCompare(b.retHora||"99:99")||a.id-b.id);
    let suit=null;
    for(const r of comp){const sid=edgeSuit.get(r.id);if(sid){suit=STOCK.find(s=>s.id===sid)||((typeof itensOf==="function"?itensOf(r):[]).find(s=>String(s.id)===sid))||null;if(suit)break}}
    if(!suit){for(const r of comp){const mp=mainPieces(r);if(mp.items.length){suit=mp.items[0];break}}}
    if(!suit){const its0=typeof itensOf==="function"?itensOf(comp[0]):comp[0].itens.map(i=>STOCK.find(s=>s.id===i)).filter(Boolean);suit=its0[0]||{id:"",cod:null,cat:"Terno",nome:"Terno vinculado",cor:"Terno",est:"Liso",tam:"",hex:"#c9a24d",linha:"Adulto"}}
    chains.push({key:comp.map(x=>x.id).join("-"),suit,rentals:comp});
  }
  chains.sort((a,b)=>{
    const fa=a.rentals.every(isFinalizada)?1:0,fb=b.rentals.every(isFinalizada)?1:0;
    if(fa!==fb)return fa-fb;
    return(a.rentals[0].retirada||"9999").localeCompare(b.rentals[0].retirada||"9999")||a.rentals[0].id-b.rentals[0].id;
  });
  return chains;
}
const getChainForRental=rid=>buildLinkChains().find(ch=>ch.rentals.some(r=>r.id===Number(rid)))||null;
function renderChainRow(ch,focusId){
  const eyeSvg='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
  const scisSvg='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.12 15.88M14.47 14.48 20 20M8.12 8.12 12 12"/></svg>';
  const shareSvg='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98"/></svg>';
  const arrSvg='<svg viewBox="0 0 36 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 9h30M26 3l6 6-6 6"/></svg>';
  const s=ch.suit,hex=s.hex||"#c9a24d",txtClr=isLightHex(hex)?"#15110a":"#ffffff",lastR=ch.rentals[ch.rentals.length-1];
  return `<section class="lk-row">
    <div class="lk-vbar" title="${esc(s.nome)} · ${esc(cr(s))} · Tam. ${esc(s.tam)}">
      <span class="lk-vbar-txt">${esc(cr(s))}${s.tam?" · "+esc(s.tam):""}</span>
      <span class="lk-vbar-dot" style="background:${esc(hex)}"></span>
    </div>
    <div class="lk-track">
      ${ch.rentals.map((r,idx)=>{
        const c=C(r.cid)||{},ajL=ajTxt(r.aj),nextR=ch.rentals[idx+1],prevR=idx>0?ch.rentals[idx-1]:null,gap=prevR?suitGap(prevR,r):null,nextC=nextR?(C(nextR.cid)||{}):null;
        const arrowHtml=idx>0?`<div class="lk-arrow">${gap?`<span class="tag ${gap.cls}" style="font-size:10.5px;padding:1px 7px">${gap.txt}</span>`:""}${arrSvg}</div>`:"";
        return `${arrowHtml}<article class="lk-node${focusId===r.id?" focus":""}" data-lknode="${r.id}">
          <div class="lk-ord" style="background:${esc(hex)};color:${txtClr};border:1px solid rgba(0,0,0,.15)">${idx+1}ª<br>locação</div>
          <div class="mut" style="font-size:12px">${esc(s.nome)}${s.cod!=null?" nº "+s.cod:""} · Tam. ${esc(s.tam)}</div>
          <div style="font-size:15px;font-weight:700;line-height:1.25">${nmSt(r,C(r.cid)?`<button type="button" class="cli-link" data-h="${r.cid}">${esc(c.nome||"Cliente removido")}</button>`:esc(c.nome||"Cliente removido"))}</div>
          <div class="mut" style="font-size:12px;line-height:1.4">
            <div><b>Ret:</b> ${fd(r.retirada)}${r.retHora?" "+esc(fh(r.retHora)):""}</div>
            <div><b>Ev:</b> ${fd(r.evento)} · <b>Dev:</b> ${fd(r.devolucao)}${r.devHora?" "+esc(fh(r.devHora)):""}</div>
          </div>
          <div class="lk-acts">
            <button type="button" class="xb" data-eye="${r.id}" title="Ver detalhes" aria-label="Ver locação #${r.id}">${eyeSvg}</button>
            <button type="button" class="xb ${ajL.length?"has-aj":"no-aj"}" data-ajm="${r.id}" title="${ajL.length?`Ver ajustes (${ajL.length})`:"Sem ajustes"}" aria-label="Ajustes da locação #${r.id}">${scisSvg}</button>
            ${act(r.id)}
            ${typeof kShareModal==="function"?`<button type="button" class="xb" data-kshare="${r.id}" title="Compartilhar resumo" aria-label="Compartilhar locação #${r.id}">${shareSvg}</button>`:""}
          </div>
          <div style="font-size:12px">${itx(r)}</div>
          <div>${stag(r)}</div>
          <div class="lk-next mut">${nextR?`Próximo: <b>${esc((nextC.nome||"Cliente").split(" ")[0])}</b> (${fd(nextR.retirada)})`:"Fim da fila atual"}</div>
        </article>`;
      }).join("")}
      <div class="lk-arrow">${arrSvg}</div>
      <button type="button" class="btn ghost lk-add-btn" data-lknext="${lastR.id}:${esc(s.id)}">Vincular +</button>
    </div>
  </section>`;
}
function linksView(){
  const allChains=buildLinkChains();
  const cores=[...new Set(allChains.map(ch=>(ch.suit.cor||"").trim()).filter(Boolean))].sort((a,b)=>a.localeCompare(b,"pt-BR"));
  const srchIco='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>';
  const clrIco='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>';
  const calIco='<span class="dtico" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg></span>';
  const corQ=normTxt(LK_COR).trim();
  const rows=allChains.filter(ch=>{
    if(corQ&&normTxt(ch.suit.cor)!==corQ)return false;
    if(LK_DATE&&!ch.rentals.some(r=>hitLF(r,LK_DATE)||(r.retirada<=LK_DATE&&r.devolucao>=LK_DATE)))return false;
    if(LK_Q.trim()&&!ch.rentals.some(r=>hitLQ(r,LK_Q))&&!normTxt(`${ch.suit.nome} ${ch.suit.cor} ${ch.suit.tam} ${ch.suit.cod??""}`).includes(normTxt(LK_Q).trim()))return false;
    return true;
  });
  return `<div class="top"><div><h1>Ternos vinculados</h1><p class="mut" style="margin:4px 0 0">${allChains.length} ${allChains.length===1?"fluxo de vínculo":"fluxos de vínculo"} cadastrados</p></div><button class="btn" data-new>+ Nova locação</button></div>
  <div class="sc-flt">
    <button class="btn ${!LK_DATE&&!LK_Q&&!LK_COR?"":"ghost"}" id="lkall" type="button">Todos os vínculos</button>
    <div class="dtbox sc-dt${LK_DATE?" has-val":""}"><input type="text" id="lkdt" value="${LK_DATE?esc(fd(LK_DATE)):""}" placeholder="12/12/2026" maxlength="10" inputmode="numeric" aria-label="Filtrar vínculos por data">${LK_DATE?`<button type="button" class="in-clr on sc-dtclr" id="lkdtclr" aria-label="Limpar data" title="Todas as datas">${clrIco}</button>`:""}${calIco}<input type="date" class="dtcal" id="lkdtp" value="${LK_DATE||""}" aria-label="Escolher data no calendário" tabindex="-1"></div>
    <div class="in-box srch sc-srch"><span class="in-ico" aria-hidden="true">${srchIco}</span><input id="lkq" type="text" placeholder="Buscar cliente, itens, atendente ou nº" aria-label="Buscar vínculos" value="${esc(LK_Q)}"><button type="button" class="in-clr${LK_Q?" on":""}" id="lkqclr" aria-label="Limpar busca" title="Limpar">${clrIco}</button></div>
    <select id="lkcor" aria-label="Filtrar por cor" style="width:auto;min-width:170px"><option value="" ${!LK_COR?"selected":""}>Todas as cores (${cores.length})</option>${cores.map(c=>`<option value="${esc(c)}" ${LK_COR===c?"selected":""}>${esc(c)}</option>`).join("")}</select>
  </div>
  ${rows.length?`<div class="lk-flow-list">${rows.map(ch=>renderChainRow(ch,LK_FOCUS)).join("")}</div>`:`<div class="card"><p class="mut" style="margin:0">${allChains.length?"Nenhum vínculo encontrado com esses filtros.":"Nenhum terno vinculado ainda. Ao criar uma locação, clique em \"+ Vincular a um cliente\" para montar o fluxograma de datas."}</p></div>`}`;
}
const linkSummaryBox=r=>{
  const fwd=(r.suitLinks||[]).map(l=>RENT.find(z=>z.id===Number(l.rid))).filter(Boolean);
  const rev=RENT.filter(x=>x.id!==r.id&&(x.suitLinks||[]).some(l=>Number(l.rid)===r.id));
  const all=[...new Map([...fwd,...rev].map(x=>[x.id,x])).values()];
  if(!all.length)return"";
  return `<div class="itl"><b>Vínculo de terno</b>${all.map(x=>{const c=C(x.cid);return`<span class="tag inf">${esc(c?c.nome:"Cliente")} · #${x.id} (${fd(x.retirada)} a ${fd(x.devolucao)})</span>`}).join(" ")}</div>`;
};
const cancelBox=r=>r.st==="cancelado"&&r.cancel?`<div class="itl"><span class="tag warn">Cancelada em ${fd(r.cancel.data)}</span><span class="tag">${r.cancel.estorno?`Estorno de ${brl(r.cancel.valorEstorno)} (${esc(r.cancel.metodoEstorno||"Pix")})`:"Sem estorno (valor retido)"}</span>${r.cancel.motivo?`<span class="mut">Motivo: ${esc(r.cancel.motivo)}</span>`:""}${r.cancel.por?`<span class="mut" style="margin-left:auto">Por: <b>${esc(r.cancel.por)}</b></span>`:""}</div>`:"";
const panel=r=>`<div class="its"><div class="itl" style="border:0"><span class="mut">Status</span><select data-ss="${r.id}" style="max-width:230px">${r.st==="cancelado"?'<option value="cancelado" selected>Cancelado</option>':""}${ST.filter(([k])=>IS_ADMIN||k!=="cancelado").map(([k,l])=>`<option value="${k}" ${r.st===k?"selected":""}>${l}</option>`).join("")}</select>${stag(r)}<span class="tag">#${r.id}</span><span class="mut" style="margin-left:auto">Atendente: <b>${esc(r.atend||"—")}</b></span></div>${itensOf(r).map(p=>`<div class="itl"><span class="dotc" style="background:${p.hex||"#999"}"></span><b>${esc(p.nome)}</b>${p.cod!=null?" nº "+p.cod:""}${p.temp?' <span class="tag inf">Item temporário</span>':p.deleted?' <span class="tag">Excluído do estoque</span>':""}<span class="mut"> · ${esc(cr(p))} · Tam. ${esc(p.tam)}</span><span class="mut" style="margin-left:auto">${brl(p.preco)}</span></div>`).join("")}${ajBox(r)}${linkSummaryBox(r)}<div class="itl"><b>Histórico de ajustes</b><span class="mut">${r.ajHist&&r.ajHist.length?`Último registro por ${esc(r.ajHist[0].by)} (${fdt(r.ajHist[0].ts)||fd(r.criada)})`:"Sem registros"}</span><button class="btn ghost xs" data-ajm="${r.id}" style="margin-left:auto">Ver histórico de ajustes</button></div><div class="itl"><b>Histórico de edição</b><span class="mut">${r.editHist&&r.editHist.length?`${esc(r.editHist[0].acao||"Edição")} por ${esc(r.editHist[0].by)} (${fdt(r.editHist[0].ts)})`:"Sem alterações registradas"}</span><button class="btn ghost xs" data-ehm="${r.id}" style="margin-left:auto">Ver histórico de edição</button></div>${pgBox(r)}${cancelBox(r)}${r.chk?chkPanel(r):""}</div>`;

function rentModal(){
  const r=RENT.find(x=>x.id===rentView);if(!r)return"";
  const c=C(r.cid)||{nome:"Cliente removido",tel:"—"};
  const sortNearest=(a,b)=>{
    const grp=x=>x.st==="cancelado"?2:(x.devolucao>=TODAY||x.retirada>=TODAY||!["devolvido","cancelado"].includes(x.st))?0:1;
    const ga=grp(a),gb=grp(b);
    if(ga!==gb)return ga-gb;
    const da=a.retirada||a.evento||"",db=b.retirada||b.evento||"";
    if(ga===0)return da.localeCompare(db)||(a.evento||"").localeCompare(b.evento||"")||a.id-b.id;
    return db.localeCompare(da)||(b.evento||"").localeCompare(a.evento||"")||b.id-a.id;
  };
  const cliRentals=RENT.filter(x=>x.cid===r.cid).slice().sort(sortNearest);
  const mp=mainPieces(r);
  const ch=getChainForRental(r.id);
  const abaCli=cliRentals.map((x,idx)=>{
    const isCur=x.id===r.id,isOpen=rentExp.has(x.id);
    return `<section class="rm-rcard${isCur?" cur":""}">
      <div class="rm-rhead${isOpen?" open":""}">
        <button type="button" class="rm-rtog" data-rmexp="${x.id}" aria-expanded="${isOpen}">
          <span class="xb${isOpen?" on":""}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></span>
          <div style="min-width:0">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
              <span class="rm-num${isCur?" cur":""}" title="Ordem da data mais próxima à mais distante">${idx+1}</span>
              <b>#${x.id}</b>
              ${stag(x)}
              ${isCur&&cliRentals.length>1?'<span class="tag inf">Aberta</span>':""}
              <span class="mut">${fd(x.evento)} · ${brl(x.total)}</span>
            </div>
            <div class="mut" style="margin-top:3px">Aluguel: ${fd(x.criada)}${x.criadaHora?" ("+esc(fh(x.criadaHora))+")":""} · Retirada: ${fd(x.retirada)}${x.retHora?" ("+esc(fh(x.retHora))+")":""} · Devolução: ${fd(x.devolucao)}${x.devHora?" ("+esc(fh(x.devHora))+")":""}</div>
            ${!isOpen?`<div class="mut" style="margin-top:2px">${itx(x)} · Atendente: <b>${esc(x.atend||"—")}</b></div>`:""}
          </div>
        </button>
        <div class="ra">${act(x.id)}</div>
      </div>
      ${isOpen?`<div class="rm-rbody">${panel(x)}</div>`:""}
    </section>`;
  }).join("");

  const abaSuit=ch?renderChainRow(ch,r.id):`<div class="card"><p class="mut" style="margin:0 0 12px">Esta locação não possui vínculo cadastrado.</p>${mp.items.length?`<button type="button" class="btn ghost xs" data-lknext="${r.id}:${esc(mp.items[0].id)}">Vincular a um cliente +</button>`:""}</div>`;

  return `<div class="ov"><div class="rm-box" role="dialog" aria-modal="true" aria-label="Detalhes da locação #${r.id}">
    <div class="rm-head">
      <div class="rm-top">
        <div style="min-width:0">
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
            <h2>${C(r.cid)?`<button type="button" class="cli-link" data-h="${r.cid}" style="font-size:inherit">${esc(c.nome)}</button>`:esc(c.nome)}</h2>
            <span class="mut">#${r.id}</span>
            ${stag(r)}
          </div>
          <div class="mut" style="margin-top:4px">${esc(c.tel||"—")} · ${cliRentals.length} ${cliRentals.length===1?"locação":"locações"}</div>
        </div>
        <div class="ra">
          ${act(r.id)}
          <button class="xb" id="rmclosex" type="button" title="Fechar" aria-label="Fechar detalhes"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
        </div>
      </div>
      <div class="tabs" role="tablist">
        <button type="button" data-rmt="cli" class="${rentTab==="cli"?"on":""}" role="tab" aria-selected="${rentTab==="cli"}">Aluguéis do cliente (${cliRentals.length})</button>
        <button type="button" data-rmt="suit" class="${rentTab==="suit"?"on":""}" role="tab" aria-selected="${rentTab==="suit"}">Vínculo do terno${ch?` (${ch.rentals.length})`:""}</button>
      </div>
    </div>
    <div class="rm-body">${rentTab==="cli"?abaCli:abaSuit}</div>
  </div></div>`;
}

const hitRent=(r,k)=>!k||(k==="inc_r"?incR(r):k==="inc_d"?incD(r):k==="atraso"?late(r):k==="atrasor"?lateR(r):hitSchedSt(r,k));
const hitLF=(r,dt)=>!dt||[r.evento,r.retirada,r.devolucao,r.criada].includes(dt);
const hitLQ=(r,q0)=>{
  const t=normTxt(q0).trim();
  if(!t)return true;
  const c=C(r.cid);
  const its=itensOf(r).map(s=>`${s.nome} ${s.cat} ${s.modelo||""} ${s.cor} ${s.est||""} ${s.tam} ${s.linha||""} ${s.cod??""}`).join(" ");
  const chkIts=(r.chk&&r.chk.out&&Array.isArray(r.chk.out.itens))?r.chk.out.itens.map(x=>x.txt||"").join(" "):"";
  const txt=normTxt((c?c.nome+" "+c.cpf+" "+c.tel:"")+" "+(r.atend||"")+" #"+r.id+" "+r.id+" "+its+" "+chkIts);
  const words=t.split(/\s+/).filter(Boolean);
  if(words.length&&words.every(w=>txt.includes(w)))return true;
  const dig=t.replace(/\D/g,"");
  if(dig&&!/[a-z]/.test(t)){
    const dAll=((c?(c.cpf||"")+" "+(c.tel||""):"")+" "+r.id).replace(/\D/g,"");
    if(dAll.includes(dig))return true;
  }
  return false;
};
const listSort=(a,b)=>{
  if(sf==="urgente")return(a.retirada||"").localeCompare(b.retirada||"")||(a.retHora||"99:99").localeCompare(b.retHora||"99:99")||((C(a.cid)||{}).nome||"").localeCompare((C(b.cid)||{}).nome||"","pt-BR",{sensitivity:"base"})||a.id-b.id;
  return((C(a.cid)||{}).nome||"Cliente removido").localeCompare((C(b.cid)||{}).nome||"Cliente removido","pt-BR",{sensitivity:"base"})||(a.retirada||"").localeCompare(b.retirada||"")||a.id-b.id;
};
const baseListRows=()=>RENT.filter(r=>hitLF(r,LF)&&hitLQ(r,cq));
const listRows=()=>baseListRows().filter(r=>hitRent(r,sf)).slice().sort(listSort);
function list(){
const so=[...SC_STS,["inc_r","Retirada incompleta"],["inc_d","Devolução incompleta"]];
const baseRows=baseListRows(),rows=baseRows.filter(r=>hitRent(r,sf)).slice().sort(listSort),hasF=!!(cq||sf||LF);
const recentRows=RENT.filter(r=>r.criada===TODAY&&hitLQ(r,cq)&&hitRent(r,sf)).slice().sort((a,b)=>(b.criadaHora||"").localeCompare(a.criadaHora||"")||b.id-a.id);
const srchIco='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>';
const clrIco='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>';
const calIco='<span class="dtico" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg></span>';
const urgExcl='<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5h.01"/></svg>';
const isQ=sf==="urgente";
const rowHtm=(r,idx,showQ)=>`<tr class="tr" data-id="${r.id}"><td>${showQ?`<span class="sc-qnum" title="Posição na fila por horário">${idx+1}º</span>`:""}<button type="button" class="xb ${rentView===r.id?"on":""}" data-eye="${r.id}" title="Ver detalhes da locação e histórico do terno" aria-label="Ver detalhes da locação #${r.id}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg></button></td><td class="td-wrap">${nmSt(r,nm(r))}</td><td class="td-wrap">${itx(r)}</td><td>${fd(r.criada)}${r.criadaHora?`<div class="mut">${esc(fh(r.criadaHora))}</div>`:""}</td><td>${ajPlain(r.aj).length?fd(ajDate(r))+(ajDate(r)===TODAY?`<div class="mut">(hoje)</div>`:""):`<span class="mut">—</span>`}</td><td>${fd(r.retirada)}${r.retHora?(retUrg(r)?`<div class="mut sc-hr urg" title="Horário de retirada urgente (antes das 17h)">${urgExcl}<span>${esc(fh(r.retHora))}</span></div>`:`<div class="mut">${esc(fh(r.retHora))}</div>`):""}</td><td>${fd(r.evento)}</td><td>${fd(r.devolucao)}${r.devHora?`<div class="mut">${esc(fh(r.devHora))}</div>`:""}</td><td>${stag(r)}</td><td><div class="ctg">${chkTags(r)}</div></td><td>${r.st==="cancelado"?`<span class="tag">${r.cancel&&r.cancel.estorno?"Estorno "+brl(r.cancel.valorEstorno):"Cancelado"}</span>`:r.total-r.pago>0?`<span class="tag warn">${brl(r.total-r.pago)}</span><button class="rcv" data-pay="${r.id}" title="Registrar um pagamento desta locação">Receber</button>`:'<span class="tag ok">quitado</span>'}</td><td>${act(r.id)}</td></tr>`;
const thead=`<thead><tr><th></th><th>Cliente</th><th>Peças</th><th>Aluguel</th><th>Ajuste</th><th>Retirada</th><th>Evento</th><th>Devolução</th><th>Status</th><th>Conferência</th><th>Falta pagar</th><th></th></tr></thead>`;
const emptyRow=`<tr><td colspan="12"><div class="tbl-empty"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5h.01"/></svg><div><b>Sem resultados para a busca</b><div class="mut">${cq.trim()?`Nenhuma locação encontrada para "${esc(cq.trim())}".`:"Tente ajustar os filtros ou a busca acima."}</div></div>${hasF?'<button type="button" class="btn ghost xs" id="lfclr2">Limpar busca e filtros</button>':""}</div></td></tr>`;
return `<div class="tbl-screen"><div class="top"><h1>Locações</h1><div class="top-act">${tblBtns("list")}<button class="btn" data-new>Nova locação</button></div></div>
<div class="sc-flt">
<button class="btn ${!LF?"":"ghost"}" id="lfall" type="button">Todas as locações</button>
<div class="dtbox sc-dt${LF?" has-val":""}"><input type="text" id="lfdt" value="${LF?esc(fd(LF)):""}" placeholder="12/12/2026" maxlength="10" inputmode="numeric" aria-label="Buscar por data">${LF?`<button type="button" class="in-clr on sc-dtclr" id="lfdtclr" aria-label="Limpar data" title="Mostrar todas as locações">${clrIco}</button>`:""}${calIco}<input type="date" class="dtcal" id="lfdtp" value="${LF||""}" aria-label="Escolher data no calendário" tabindex="-1"></div>
<div class="in-box srch sc-srch"><span class="in-ico" aria-hidden="true">${srchIco}</span><input id="cq" type="text" placeholder="Buscar cliente, itens (ex: sapato 42, gravata, terno azul), atendente ou nº" aria-label="Buscar locações" value="${esc(cq)}"><button type="button" class="in-clr${cq?" on":""}" id="cqclr" aria-label="Limpar busca" title="Limpar">${clrIco}</button></div>
<select id="sf" aria-label="Filtrar por status"><option value="" ${!sf?"selected":""}>Todos os status (${baseRows.length})</option>${so.map(([k,l])=>`<option value="${k}" ${sf===k?"selected":""}>${l} (${baseRows.filter(r=>hitRent(r,k)).length})</option>`).join("")}</select>
</div>
<div class="tabs" style="margin:0 0 14px"><button data-sfq="inc_r" class="${sf==="inc_r"?"on":baseRows.some(incR)?"hot":""}">Retirada incompleta (${baseRows.filter(incR).length})</button><button data-sfq="inc_d" class="${sf==="inc_d"?"on":baseRows.some(incD)?"hot":""}">Devolução incompleta (${baseRows.filter(incD).length})</button></div>
<div class="sc-sec-h"><h2>Novas locações de hoje (locações recentes) <span class="tag ${recentRows.length?"inf":""}">${recentRows.length}</span></h2></div>
<div class="card scroll loc-rec-scroll"><table>${thead}<tbody>${recentRows.map((r,i)=>rowHtm(r,i,false)).join("")||'<tr><td colspan="12" class="mut" style="padding:20px">Nenhuma nova locação registrada hoje para este filtro.</td></tr>'}</tbody></table></div>
<div class="sc-sec-h" style="margin-top:24px"><h2>Todas as locações <span class="tag">${rows.length}</span></h2></div>
<div class="card scroll"><table>${thead}<tbody>${rows.map((r,i)=>rowHtm(r,i,isQ)).join("")||emptyRow}</tbody></table></div></div>${tblReport(getTbl("list"))}`}

const clientRows=()=>{const pe=r=>["prep","lavagem","pronto"].includes(r.st),pd=r=>["retirado"].includes(r.st);
let rows=CLIENTS.map(c=>{const rs=RENT.filter(r=>r.cid===c.id&&(kf==="entrega"?pe(r):kf==="dev"?pd(r):true));
const dt=kf?rs.map(r=>kf==="entrega"?r.retirada:r.devolucao).sort()[0]:null;return {c,rs,dt}})
.filter(x=>(!kf||x.rs.length)&&(!kq||(x.c.nome+x.c.cpf+x.c.tel).toLowerCase().includes(kq.toLowerCase())));
if(kf)rows.sort((a,b)=>a.dt.localeCompare(b.dt));return rows};
function clients(){
const rows=clientRows();
const msg=({c,dt})=>{const n=c.nome.split(" ")[0];return kf==="entrega"?`Olá, ${n}! Seu terno está pronto para retirada em ${fd(dt)}.`:kf==="dev"?`Olá, ${n}! Passando para lembrar da devolução do terno em ${fd(dt)}.`:`Olá, ${n}!`};
return `<div class="tbl-screen"><div class="top"><h1>Clientes e contato</h1><div class="top-act">${tblBtns("clients")}</div></div>
<div class="g2" style="max-width:560px;margin-bottom:14px"><input id="kq" placeholder="Buscar por nome, CPF ou celular" value="${esc(kq)}"><select id="kf"><option value="">Todos os clientes</option><option value="entrega" ${kf==="entrega"?"selected":""}>Entrega (retirada pendente)</option><option value="dev" ${kf==="dev"?"selected":""}>Devolução pendente</option></select></div>
<div class="card scroll"><table><tr><th>Cliente</th><th>Contato</th><th>WhatsApp</th><th>Perfil</th></tr>
${rows.map(x=>`<tr><td><button type="button" class="cli-link" data-h="${x.c.id}">${esc(x.c.nome)}</button>${kf?`<div class="mut">${kf==="entrega"?"Retira":"Devolve"} em ${fd(x.dt)}</div>`:""}</td><td><span>${esc(x.c.tel||"—")}</span><div class="mut">${esc(x.c.cpf||"")}</div></td><td><a class="wa" target="_blank" rel="noopener" href="${wa(x.c,msg(x))}">WhatsApp</a></td><td>${IS_ADMIN?`<button class="btn ghost act" data-a="${x.c.id}" data-k="c">Ações ▾</button>`:`<button class="btn ghost xs" data-h="${x.c.id}" aria-label="Ver perfil de ${esc(x.c.nome)}">Ver perfil</button>`}</td></tr>`).join("")||'<tr><td colspan="4" class="mut">Nenhum cliente encontrado.</td></tr>'}</table></div></div>${tblReport(getTbl("clients"))}`}

const cEditModal=()=>`<div class="ov"><div class="mod" role="dialog" aria-modal="true" aria-label="Editar dados do cliente" style="max-width:620px;max-height:90vh;overflow:auto">
<h2>Editar dados do cliente</h2>
<p class="mut" style="margin:4px 0 14px">${esc(cEdit.nome||"")} · Campos com * são obrigatórios</p>
<div class="g2 cli-g2">
<div><label>Nome completo *</label><input data-ce="nome" value="${esc(cEdit.nome||"")}"></div>
<div><label>É menor de idade?</label><div class="pay" role="group" aria-label="É menor de idade?"><button type="button" data-cemen="0" class="${!cEdit.menor?"on":""}">Não</button><button type="button" data-cemen="1" class="${cEdit.menor?"on":""}">Sim</button></div></div>
${cEdit.menor?`<div><label>Nome completo do responsável&nbsp;*</label><input data-ce="responsavel" value="${esc(cEdit.responsavel||"")}" placeholder="Nome e sobrenome do responsável"></div>`:""}
<div><label>CPF *</label><input data-ce="cpf" value="${esc(cEdit.cpf==="CPF não informado"?"":(cEdit.cpf||""))}" placeholder="000.000.000-00" maxlength="14" inputmode="numeric"></div>
<div><label>RG</label><input data-ce="rg" value="${esc(cEdit.rg||"")}" placeholder="Número e órgão emissor" maxlength="24"></div>
<div><label>Data de nascimento</label><input type="date" data-ce="nasc" value="${esc(cEdit.nasc||"")}" max="${TODAY}"></div>
<div><label>Telefone para contato *</label><input data-ce="tel" value="${esc(cEdit.tel==="—"?"":(cEdit.tel||""))}" placeholder="(85) 90000-0000" maxlength="15" inputmode="tel"></div>
<div><label>E-mail</label><input type="email" data-ce="email" value="${esc(cEdit.email||"")}" placeholder="cliente@email.com"></div>
<div><label>CEP (preenche automático)</label><input data-ce="cep" value="${esc(cEdit.cep||"")}" placeholder="00000-000" maxlength="9" inputmode="numeric"></div>
<div><label>Endereço (rua / av.) *</label><input data-ce="end" value="${esc(cEdit.end||"")}" placeholder="Ex.: Rua das Flores"></div>
<div><label>Número *</label><input data-ce="numero" value="${esc(cEdit.numero||"")}" placeholder="Ex.: 100"></div>
<div><label>Bairro</label><input data-ce="bairro" value="${esc(cEdit.bairro||"")}" placeholder="Ex.: Passaré"></div>
<div><label>Cidade</label><input data-ce="cidade" value="${esc(cEdit.cidade||"")}" placeholder="Ex.: Fortaleza - CE"></div>
</div>
${cEdit.err?`<p class="err" role="alert">${esc(cEdit.err)}</p>`:""}
<div style="display:flex;gap:8px;justify-content:flex-end;margin-top:18px"><button class="btn ghost" id="cecancel" type="button">Cancelar</button><button class="btn" id="cesave" type="button">Salvar dados</button></div>
</div></div>`;

function hist(){
const c=C(hid);if(!c)return`<div class="top"><button class="btn ghost" data-hback>← Voltar</button></div><p class="mut">Cliente não encontrado.</p>`;
const rs=RENT.filter(r=>r.cid===c.id).sort((a,b)=>b.evento.localeCompare(a.evento)||b.id-a.id);
const rsAtv=rs.filter(r=>r.st!=="cancelado"),totG=sm(rsAtv.map(r=>+r.total)),totP=sm(rsAtv.map(r=>Math.min(+r.pago,+r.total))),totF=Math.max(0,totG-totP);
const ini=(c.nome||"?").trim().split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0].toUpperCase()).join("")||"?";
const prevAj=lastCliAj(c.id),reqsC=REQ.filter(x=>x.quem===c.id);
return `<div class="tbl-screen"><div class="top"><div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><button class="btn ghost" data-hback>← Voltar</button><h1 style="margin:0">Perfil do cliente</h1></div><div class="top-act">${tblBtns("hist")}<button class="btn" data-newc="${c.id}">Nova locação para ${esc(c.nome.split(" ")[0])}</button></div></div>
<section class="card cli-card">
<div class="cli-head"><div class="cli-id"><div class="cli-av" aria-hidden="true">${esc(ini)}</div><div style="min-width:0"><h2 style="font-size:24px">${esc(c.nome)}</h2><div class="mut">${esc(c.tel||"—")} · ${rs.length} ${rs.length===1?"locação":"locações"}</div></div></div><div class="ra"><a class="wa" target="_blank" rel="noopener" href="${wa(c,`Olá, ${c.nome.split(" ")[0]}!`)}">WhatsApp</a><button class="btn ghost" id="cedit" type="button">Editar dados</button>${IS_ADMIN?'<button class="btn ghost" id="cdel" type="button" style="color:var(--warn)">Excluir cliente</button>':""}</div></div>
<div class="cli-info">
<div><small>CPF</small><span>${esc(c.cpf||"—")}</span></div>
<div><small>RG</small><span>${esc(c.rg||"—")}</span></div>
<div><small>Nascimento</small><span>${c.nasc?fd(c.nasc):"—"}</span></div>
<div><small>Telefone</small><span>${esc(c.tel||"—")}</span></div>
<div><small>E-mail</small><span>${esc(c.email||"—")}</span></div>
<div><small>Endereço</small><span>${esc(fullEnd(c)||"—")}</span></div>
<div><small>Bairro</small><span>${esc(c.bairro||"—")}</span></div>
<div><small>Cidade / CEP</small><span>${esc([c.cidade,c.cep?"CEP "+c.cep:""].filter(Boolean).join(" · ")||"—")}</span></div>
${c.menor?`<div><small>Menor de idade · Responsável</small><span>${esc(c.responsavel||"—")}</span></div>`:""}
</div>
${prevAj?`<div class="aj-prev"><div><b>Últimas medidas registradas</b> (Locação #${prevAj.id} · ${fd(prevAj.evento)}): ${ajTxt(prevAj.aj).join(" · ")}</div></div>`:""}
</section>
<div class="stats"><div class="stat"><span>Locações realizadas</span><b>${rs.length}</b></div><div class="stat"><span>Total em locações</span><b>${brl(totG)}</b></div><div class="stat"><span>Total já pago</span><b>${brl(totP)}</b></div><div class="stat ${totF>0?"bad":""}"><span>Saldo a receber</span><b>${brl(totF)}</b></div></div>
<h2 style="margin:6px 0 14px">Histórico detalhado de locações (${rs.length})</h2>
${rs.map(r=>{const its=itensOf(r),f=Math.max(0,r.total-r.pago);
return `<section class="card rcard">
<div class="rcard-top"><div><button type="button" class="cli-link" data-id-open="${r.id}" style="font-size:17px">Locação #${r.id}</button> ${stag(r)} <span class="mut">· Alugada em ${fd(r.criada)}${r.criadaHora?" às "+esc(fh(r.criadaHora)):""} · Atendente: <b>${esc(r.atend||"—")}</b></span></div><div class="ra"><button class="btn ghost xs" data-id-open="${r.id}" type="button">Ver contrato</button>${act(r.id)}</div></div>
<div class="rcard-meta">
<div><small>Retirada</small><b>${fd(r.retirada)}${r.retHora?" · "+esc(fh(r.retHora)):""}</b></div>
<div><small>Evento</small><b>${fd(r.evento)}</b></div>
<div><small>Devolução</small><b>${fd(r.devolucao)}${r.devHora?" · "+esc(fh(r.devHora)):""}</b></div>
<div><small>Valor total</small><b>${brl(r.total)}</b>${r.total!==baseOf(r)?` <span class="tag inf">promo</span>`:""}</div>
<div><small>Total pago</small><b>${brl(r.pago)}</b></div>
<div><small>${r.st==="cancelado"?"Situação":"Falta pagar"}</small>${r.st==="cancelado"?`<span class="tag warn">${r.cancel&&r.cancel.estorno?"Estornado "+brl(r.cancel.valorEstorno):"Cancelado"}</span>`:f>0?`<b style="color:var(--warn)">${brl(f)}</b>`:`<span class="tag ok">quitado</span>`}</div>
</div>
<div class="rcard-body">
${its.map(p=>`<div class="itl"><span class="dotc" style="background:${p.hex||"#999"}"></span><b>${esc(p.nome)}</b>${p.cod!=null?" nº "+p.cod:""}${p.temp?' <span class="tag inf">Item temporário</span>':p.deleted?' <span class="tag">Excluído do estoque</span>':""}<span class="mut"> · ${esc(cr(p))} · Tam. ${esc(p.tam)}</span><span class="mut" style="margin-left:auto">${brl(p.preco)}</span></div>`).join("")||'<div class="itl"><span class="mut">Sem peças cadastradas</span></div>'}
${ajBox(r)}
<div class="itl"><b>Histórico de ajustes</b><span class="mut">${r.ajHist&&r.ajHist.length?`Último registro por ${esc(r.ajHist[0].by)} (${fdt(r.ajHist[0].ts)||fd(r.criada)})`:"Sem registros"}</span><button class="btn ghost xs" data-ajm="${r.id}" style="margin-left:auto">Ver histórico de ajustes</button></div>
<div class="itl"><b>Histórico de edição</b><span class="mut">${r.editHist&&r.editHist.length?`${esc(r.editHist[0].acao||"Edição")} por ${esc(r.editHist[0].by)} (${fdt(r.editHist[0].ts)})`:"Sem alterações registradas"}</span><button class="btn ghost xs" data-ehm="${r.id}" style="margin-left:auto">Ver histórico de edição</button></div>
${pgBox(r)}
${cancelBox(r)}
${chkPanel(r)}
</div></section>`}).join("")||'<div class="card"><p class="mut">Este cliente ainda não possui locações.</p></div>'}
${reqsC.length?`<section class="card" style="margin-top:16px"><h2 style="margin-bottom:10px">Solicitações do cliente (${reqsC.length})</h2>${reqsC.map(x=>`<div class="row"><div><b>${esc(x.cat)} — ${esc(x.desc)}</b> <span class="tag">${esc(x.st)}</span><div class="mut">${fd(x.em)} · Qtde ${x.qtd} · Prazo ${fd(x.prazo)}${x.obs?" · "+esc(x.obs):""}</div></div></div>`).join("")}</section>`:""}
</div>${tblReport(getTbl("hist"))}`}

const lastCliAj=cid=>RENT.filter(r=>r.cid===cid&&r.id!==D.edit&&ajPlain(r.aj).length).sort((a,b)=>b.evento.localeCompare(a.evento))[0];
function wiz(){
const c=D.cli,okC=!!c,okD=!!D.evento,okI=D.itens.length>0,okA=D.edit?!!D.atdNome:!!(D.atd&&D.atdNome),t=total(),ef=pgv(),pg=Math.min(t,ef.reduce((s,v,i)=>s+(D.pgs[i]&&D.pgs[i].pago!==false?v:0),0)),apg=ef.reduce((s,v,i)=>s+(D.pgs[i]&&D.pgs[i].pago===false?v:0),0),over=ef.reduce((a,b)=>a+b,0)>t+.001;
const sug=wcq&&!c?CLIENTS.filter(x=>normTxt(x.nome+" "+x.cpf+" "+x.tel).includes(normTxt(wcq))||(wcq.replace(/\D/g,"").length>=3&&((x.cpf||"")+" "+(x.tel||"")).replace(/\D/g,"").includes(wcq.replace(/\D/g,"")))):[];
const catIts=STOCK.filter(s=>s.cat===tab&&(itLinha==="all"||(s.linha||"Adulto")===itLinha)&&(tab!=="Gravata"||gtab==="all"||(gtab==="borb"?isBorb(s):!isBorb(s))));
const corQ=normTxt(corF).trim(),szQ=normTxt(sz).trim();
const its=catIts.filter(s=>(!corQ||normTxt(s.cor+" "+(s.est||"")).includes(corQ))&&(!szQ||normTxt(s.tam).includes(szQ)));
const dt=(n,ok)=>`<span class="dot ${ok?"done":""}">${ok?"✓":n}</span>`;
const prevAj=c?lastCliAj(c.id):null;
const sunEv=!!D.evento&&isSun(D.evento),sunRt=!!D.retirada&&isSun(D.retirada),sunDv=!!D.devolucao&&isSun(D.devolucao);
const sunList=[sunEv&&"Data do evento",sunRt&&"Retirada na loja",sunDv&&"Devolução"].filter(Boolean);
return `<div class="top"><h1>${D.edit?"Editar locação #"+D.edit:"Nova locação"}</h1><button class="btn ghost" data-back>Cancelar</button></div><div class="wiz"><div>
<section class="card sec"><h2>${dt(1,okC)}Cliente <span class="mut" style="font-weight:400;font-size:13px">* obrigatório</span></h2>
${c?`${D.cliOk?'<div class="pt-ok" role="status" style="margin-bottom:14px">✓ Cliente cadastrado — siga com a locação</div>':""}<div class="g2 cli-g2"><div><label>Nome completo *</label><input data-f="nome" value="${esc(c.nome)}"></div><div><label>É menor de idade?</label><div class="pay" role="group" aria-label="É menor de idade?"><button type="button" data-fmen="0" class="${!c.menor?"on":""}">Não</button><button type="button" data-fmen="1" class="${c.menor?"on":""}">Sim</button></div></div>${c.menor?`<div><label>Nome completo do responsável&nbsp;*</label><input data-f="responsavel" value="${esc(c.responsavel||"")}" placeholder="Nome e sobrenome do responsável"></div>`:""}<div><label>CPF *</label><input data-f="cpf" value="${esc(c.cpf==="CPF não informado"?"":c.cpf)}" placeholder="000.000.000-00" maxlength="14" inputmode="numeric"></div><div><label>RG</label><input data-f="rg" value="${esc(c.rg||"")}" placeholder="Número e órgão emissor" maxlength="24"></div><div><label>Data de nascimento</label><input type="date" data-f="nasc" value="${esc(c.nasc||"")}" max="${TODAY}"></div><div><label>Telefone para contato *</label><input data-f="tel" value="${esc(c.tel==="—"?"":c.tel)}" placeholder="(85) 90000-0000" maxlength="15" inputmode="tel"></div><div><label>E-mail</label><input type="email" data-f="email" value="${esc(c.email||"")}" placeholder="cliente@email.com"></div><div><label>CEP (preenche automático)</label><input data-f="cep" value="${esc(c.cep||"")}" placeholder="00000-000" maxlength="9" inputmode="numeric"></div><div><label>Endereço (rua / av.) *</label><input data-f="end" value="${esc(c.end||"")}" placeholder="Ex.: Rua das Flores"></div><div><label>Número *</label><input data-f="numero" value="${esc(c.numero||"")}" placeholder="Ex.: 100"></div><div><label>Bairro</label><input data-f="bairro" value="${esc(c.bairro||"")}" placeholder="Ex.: Passaré"></div><div><label>Cidade</label><input data-f="cidade" value="${esc(c.cidade||"")}" placeholder="Ex.: Fortaleza - CE"></div></div>
${prevAj?`<div class="aj-prev"><div><b>Histórico de ajustes do cliente</b> (Locação #${prevAj.id} · ${fd(prevAj.evento)}): ${ajTxt(prevAj.aj).join(" · ")}</div><button type="button" class="btn ghost xs" id="usePrevAj">Usar estas medidas</button></div>`:""}
<p style="margin:10px 0 0"><button class="btn ghost" id="trocaC">Trocar cliente</button></p>`:D.novo?(()=>{const v=D.nc||{};return`
<div class="g2 cli-g2"><div><label>Nome completo *</label><input id="nn" value="${esc(v.nome||"")}" placeholder="Nome e sobrenome"></div><div><label>É menor de idade?</label><div class="pay" role="group" aria-label="É menor de idade?"><button type="button" data-ncmen="0" class="${!v.menor?"on":""}">Não</button><button type="button" data-ncmen="1" class="${v.menor?"on":""}">Sim</button></div></div>${v.menor?`<div><label>Nome completo do responsável&nbsp;*</label><input id="nresp" value="${esc(v.responsavel||"")}" placeholder="Nome e sobrenome do responsável"></div>`:""}<div><label>CPF *</label><input id="nc" value="${esc(v.cpf||"")}" placeholder="000.000.000-00" maxlength="14" inputmode="numeric"></div><div><label>RG</label><input id="nrg" value="${esc(v.rg||"")}" placeholder="Número e órgão emissor" maxlength="24"></div><div><label>Data de nascimento</label><input type="date" id="nnasc" value="${esc(v.nasc||"")}" max="${TODAY}"></div><div><label>Telefone para contato *</label><input id="nt" value="${esc(v.tel||"")}" placeholder="(85) 90000-0000" maxlength="15" inputmode="tel"></div><div><label>E-mail</label><input type="email" id="nemail" value="${esc(v.email||"")}" placeholder="cliente@email.com"></div><div><label>CEP (preenche automático)</label><input id="ncep" value="${esc(v.cep||"")}" placeholder="00000-000" maxlength="9" inputmode="numeric"></div><div><label>Endereço (rua / av.) *</label><input id="nend" value="${esc(v.end||"")}" placeholder="Ex.: Rua das Flores"></div><div><label>Número *</label><input id="nnum" value="${esc(v.numero||"")}" placeholder="Ex.: 100"></div><div><label>Bairro</label><input id="nbairro" value="${esc(v.bairro||"")}" placeholder="Ex.: Passaré"></div><div><label>Cidade</label><input id="ncidade" value="${esc(v.cidade||"")}" placeholder="Ex.: Fortaleza - CE"></div></div>
${D.ncDup?`<div class="hint warn" role="alert"><b>Cliente já cadastrado no sistema:</b> ${esc(D.ncDup.nome)}${D.ncDup.cpf?" · CPF "+esc(D.ncDup.cpf):""}${D.ncDup.tel?" · "+esc(D.ncDup.tel):""}. Não é possível duplicar o cadastro.<div style="margin-top:8px"><button type="button" class="btn xs" id="useDupC">Selecionar cliente já cadastrado</button></div></div>`:D.ncErr?`<p class="err" role="alert">${esc(D.ncErr)}</p>`:""}
<div style="margin-top:12px;display:flex;gap:8px"><button class="btn" id="salvaC">Salvar cliente</button><button class="btn ghost" id="canC">Cancelar</button></div>`})():`
<label>Buscar por nome, CPF ou celular</label><input id="cq2" value="${esc(wcq)}" placeholder="Digite para buscar">
${sug.length?`<div class="sug">${sug.map((x,i)=>`<button data-c="${i}"><span>${esc(x.nome)}</span><span class="mut">${esc(x.cpf)}</span></button>`).join("")}</div>`:""}
<p style="margin:10px 0 0"><button class="btn ghost" id="novoC">+ Cliente novo</button></p>`}</section>

${(()=>{const calIco='<span class="dtico" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg></span>';return`<section class="card sec"><h2>${dt(2,okD)}Datas</h2>
<div class="g2" style="margin-bottom:14px">
<div><label for="cr">Data do aluguel</label><div class="dtbox"><input type="text" id="cr" value="${D.criada?esc(fd(D.criada)):""}" placeholder="dd/mm/aaaa" maxlength="10" inputmode="numeric">${calIco}<input type="date" class="dtcal" data-dtp="cr" value="${D.criada||""}" aria-label="Escolher data do aluguel no calendário" tabindex="-1"></div></div>
<div><label for="ev">Data do evento</label><div class="dtbox"><input type="text" id="ev" class="${sunEv?"sun-in":""}" value="${D.evento?esc(fd(D.evento)):""}" placeholder="dd/mm/aaaa" maxlength="10" inputmode="numeric">${calIco}<input type="date" class="dtcal" data-dtp="ev" value="${D.evento}" aria-label="Escolher data do evento no calendário" tabindex="-1"></div>${sunEv?'<div class="sun-msg">⚠ Domingo — a loja pode não funcionar, atentar-se.</div>':""}</div>
</div>
<div class="g2" style="margin-bottom:14px">
<div><label for="rt">Retirada na loja</label><div class="dtbox"><input type="text" id="rt" class="${sunRt?"sun-in":""}" value="${D.retirada?esc(fd(D.retirada)):""}" placeholder="dd/mm/aaaa" maxlength="10" inputmode="numeric">${calIco}<input type="date" class="dtcal" data-dtp="rt" value="${D.retirada}" aria-label="Escolher data de retirada no calendário" tabindex="-1"></div>${sunRt?'<div class="sun-msg">⚠ Domingo — a loja pode não funcionar, atentar-se.</div>':""}</div>
<div><label for="rth">Horário da retirada</label><input type="text" id="rth" value="${esc((D.retHora||"").slice(0,5))}" placeholder="00:00" maxlength="5" inputmode="numeric"></div>
</div>
<div class="g2">
<div><label for="dv">Devolução</label><div class="dtbox"><input type="text" id="dv" class="${sunDv?"sun-in":""}" value="${D.devolucao?esc(fd(D.devolucao)):""}" placeholder="dd/mm/aaaa" maxlength="10" inputmode="numeric">${calIco}<input type="date" class="dtcal" data-dtp="dv" value="${D.devolucao}" aria-label="Escolher data de devolução no calendário" tabindex="-1"></div>${sunDv?'<div class="sun-msg">⚠ Domingo — a loja pode não funcionar, atentar-se.</div>':""}</div>
<div><label for="dvh">Horário da devolução</label><input type="text" id="dvh" value="${esc((D.devHora||"").slice(0,5))}" placeholder="00:00" maxlength="5" inputmode="numeric"></div>
</div>`})()}
${sunList.length?`<div class="hint warn">⚠ <b>Atenção (${esc(sunList.join(", "))}):</b> a data selecionada cai em um <b>domingo</b> e a loja pode não funcionar neste dia. Atentar-se antes de confirmar.</div>`:""}
<div class="hint">${okD?"Retirada e devolução são sugeridas automaticamente em dias úteis. Você pode ajustar as datas (inclusive manter um domingo, se necessário) e o horário.":"Informe a data do evento. Retirada e devolução são sugeridas automaticamente."}</div></section>

<section class="card sec"><h2>${dt(3,okI)}Itens</h2>
${!okD?'<p class="mut">Escolha a data do evento para ver o que está disponível.</p>':`
${(()=>{const clrSvg='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>';return`<div class="flt4">
  <select id="itlinha" aria-label="Linha do traje"><option value="Adulto" ${itLinha==="Adulto"?"selected":""}>Adulto</option><option value="Infantil" ${itLinha==="Infantil"?"selected":""}>Infantil</option><option value="all" ${itLinha==="all"?"selected":""}>Adulto e infantil</option></select>
  <div class="in-box"><input id="corf" type="text" placeholder="Buscar por cor" aria-label="Buscar por cor" value="${esc(corF)}"><button type="button" class="in-clr${corF?" on":""}" id="corclr" aria-label="Limpar busca por cor" title="Limpar">${clrSvg}</button></div>
  <div class="in-box"><input id="sz" type="text" placeholder="Buscar por tamanho" aria-label="Buscar por tamanho" value="${esc(sz)}"><button type="button" class="in-clr${sz?" on":""}" id="szclr" aria-label="Limpar busca por tamanho" title="Limpar">${clrSvg}</button></div>
</div>`})()}
<div class="cat-grid">${CATS().map(k=>`<button data-t="${k}" class="${k===tab?"on":""}">${esc(k)}${D.itens.filter(i=>(STOCK.find(s=>s.id===i)||{}).cat===k).length?" ✓":""}</button>`).join("")}</div>
${tab==="Gravata"?`<div class="subtabs" role="tablist" aria-label="Tipo de gravata"><button type="button" data-gt="all" class="${gtab==="all"?"on":""}">Todas</button><button type="button" data-gt="norm" class="${gtab==="norm"?"on":""}">Gravatas normais</button><button type="button" data-gt="borb" class="${gtab==="borb"?"on":""}">Gravata borboleta</button></div>`:""}
${(()=>{const selIts=D.itens.map(i=>STOCK.find(x=>x.id===i)).filter(Boolean);if(!selIts.length)return"";return`<div class="sel-bar"><div class="sel-head"><span><b>Itens selecionados (${selIts.length})</b> <span class="mut">· ${brl(soma(D.itens))}</span></span>${selIts.length>1?'<button type="button" class="btn ghost xs" id="clrits">Limpar todos</button>':""}</div><div class="sel-chips">${selIts.map(s=>`<span class="sel-chip${busy(s.id)?" bad":""}"><span class="dotc" style="background:${s.hex||"#999"}"></span><button type="button" class="sel-go" data-selgo="${esc(s.cat)}" title="Ir para ${esc(s.cat)}"><b>${esc(s.nome)}</b>${s.cod!=null?" nº "+s.cod:""} · ${esc(cr(s))} · Tam. ${esc(s.tam)}</button>${busy(s.id)?'<span class="tag warn" style="padding:1px 6px;font-size:11px">conflito</span>':""}<button type="button" class="sel-x" data-remit="${s.id}" title="Descartar ${esc(s.nome)}" aria-label="Descartar ${esc(s.nome)}">×</button></span>`).join("")}</div></div>`})()}
<div class="items">${its.map(s=>{const b=busy(s.id),sel=D.itens.includes(s.id),u=usedN(s.id);return `<button class="it ${sel?"sel":""}" data-i="${s.id}"><div class="sw" style="background:${s.hex||"#999"}"></div><b>${esc(s.nome)}</b>${s.linha==="Infantil"?' <span class="tag ok">Infantil</span>':""}<div class="mut">${s.cod!=null?"Nº "+s.cod+" · ":""}${esc(cr(s))} · Tam. ${esc(s.tam)}</div><div>${brl(s.preco)}${b?'<div><span class="tag warn">conflito de data</span></div>':""}${s.qty>1?`<div class="mut">${Math.max(0,s.qty-u)} de ${s.qty} disponíveis</div>`:""}</div></button>`}).join("")||'<p class="mut">Nenhum item com esse filtro.</p>'}</div>
<div style="margin-top:14px"><button type="button" class="btn ghost" id="qatog">${QADD.open?"− Fechar item na hora":"+ Adicionar item na hora"}</button></div>
${QADD.open?`<div class="qadd"><div class="sub" style="margin-top:0">Adicionar peça na hora (entra no estoque e nesta locação)</div><div class="g2">
<div><label for="qa-linha">Linha / Público *</label><select id="qa-linha" data-qa="linha"><option value="Adulto" ${QADD.linha!=="Infantil"?"selected":""}>Adulto</option><option value="Infantil" ${QADD.linha==="Infantil"?"selected":""}>Infantil</option></select></div>
<div><label for="qa-cat">Tipo *</label><select id="qa-cat" data-qa="cat">${CATS().map(k=>`<option ${QADD.cat===k?"selected":""}>${esc(k)}</option>`).join("")}</select></div>
<div><label for="qa-mod">Modelo / nome</label><input id="qa-mod" data-qa="modelo" value="${esc(QADD.modelo)}" placeholder="${QADD.cat==="Gravata"?"Ex.: Tradicional ou Borboleta":"Ex.: Slim, Social"}"></div>
<div><label for="qa-cor">Cor *</label><input id="qa-cor" data-qa="cor" list="dl-qacor" value="${esc(QADD.cor)}" placeholder="Ex.: Preto"></div>
<div><label for="qa-hex">Cor no cartão</label><input type="color" id="qa-hex" data-qa="hex" value="${esc(QADD.hex||"#c9a24d")}"></div>
<div><label for="qa-tam">Tamanho *</label><input id="qa-tam" data-qa="tam" value="${esc(QADD.tam)}" placeholder="Ex.: Único, 50, M"></div>
<div><label for="qa-pr">Valor do aluguel (R$) *</label><input id="qa-pr" data-qa="preco" type="number" min="0" step="0.01" inputmode="decimal" value="${esc(QADD.preco)}" placeholder="Ex.: 25.00"></div>
</div>
<datalist id="dl-qacor">${[...new Set([...Object.keys(COLORS),...STOCK.map(s=>s.cor)])].map(v=>`<option value="${esc(v)}">`).join("")}</datalist>
${D.reqIds&&D.reqIds.length?`<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:10px"><span class="mut" style="color:var(--ok)">✓ Solicitações vinculadas:</span>${D.reqIds.map(id=>`<span class="tag ok" style="gap:6px">#${id} <button type="button" data-qardel="${id}" title="Excluir solicitação #${id}" aria-label="Excluir solicitação #${id}" style="background:none;border:0;padding:0 2px;cursor:pointer;color:inherit;font-weight:700">×</button></span>`).join("")}</div>`:""}
${QADD.err?`<p class="err" role="alert">${esc(QADD.err)}</p>`:""}
<div style="display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap;margin-top:12px"><button type="button" class="btn ghost" id="qareq">+ Vincular a uma solicitação</button><button type="button" class="btn ghost" id="qacan">Cancelar</button><button type="button" class="btn" id="qasave">Adicionar à locação</button></div></div>`:""}`}
${(()=>{const lks=D.suitLinks||[],refClients=CLIENTS.filter(cli=>RENT.some(x=>x.cid===cli.id&&x.id!==D.edit&&x.st!=="cancelado")),refRentals=D.lkCid?RENT.filter(x=>x.cid===D.lkCid&&x.id!==D.edit&&x.st!=="cancelado").slice().sort((a,b)=>(b.criada||"").localeCompare(a.criada||"")||b.id-a.id):[],calIco='<span class="dtico" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg></span>';
const chainPreview=lks.length?(()=>{
  const baseNodes=new Map();
  lks.forEach(l=>{const rx=RENT.find(z=>z.id===Number(l.rid));if(!rx||rx.st==="cancelado")return;const ch=getChainForRental(rx.id);if(ch)ch.rentals.forEach(z=>{if(z.id!==D.edit)baseNodes.set(z.id,z)});else baseNodes.set(rx.id,rx)});
  const curNode={id:D.edit||0,cid:D.cli?D.cli.id:0,retirada:D.retirada,retHora:D.retHora,evento:D.evento,devolucao:D.devolucao,devHora:D.devHora,st:"prep",isCur:true};
  const ord=[...baseNodes.values(),curNode].sort((a,b)=>(a.retirada||a.evento||"9999").localeCompare(b.retirada||b.evento||"9999")||(a.retHora||"99:99").localeCompare(b.retHora||"99:99")||(a.isCur?1:0)-(b.isCur?1:0));
  return `<div class="lk-wiz-box"><div class="mut" style="margin-bottom:8px"><b>Ordem automática das retiradas (${ord.length}):</b></div><div class="lk-wiz-flow">${ord.map((n,i)=>{const nc=n.isCur?D.cli:C(n.cid),prev=i>0?ord[i-1]:null,gp=prev?suitGap(prev,n):null,arr=i>0?`<div class="lk-wiz-arr">${gp?`<span class="tag ${gp.cls}" style="font-size:10.5px;padding:1px 6px">${gp.txt}</span>`:""}<span>→</span></div>`:"";return`${arr}<div class="lk-wiz-step${n.isCur?" cur":""}"><div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap"><span class="tag ${n.isCur?"inf":""}">${i+1}ª locação</span>${n.isCur?'<span class="tag ok">Esta locação</span>':`<span class="mut">#${n.id}</span>`}</div><b>${esc(nc?nc.nome:(n.isCur?"Selecione o cliente acima":"Cliente"))}</b><div class="mut" style="font-size:12px">${n.evento?`Ret: <b>${fd(n.retirada)}</b>${n.retHora?" "+esc(fh(n.retHora)):""}<br>Ev: ${fd(n.evento)} · Dev: <b>${fd(n.devolucao)}</b>`:"Escolha a data vinculada para posicionar na fila"}</div></div>`}).join("")}</div></div>`;
})():"";
return`<div class="lk-box${lks.length?" has":""}">
  <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
    <div><b style="font-size:14px">Vincular terno a um cliente</b>${lks.length?` <span class="tag inf">${lks.length}</span>`:""}<div class="mut">Escolha o cliente já locado e a data vinculada para ver automaticamente a ordem de retiradas.</div></div>
    <button type="button" class="btn ghost xs" id="lktog">${D.lkOpen?"− Fechar":"+ Vincular a um cliente"}</button>
  </div>
  ${D.lkOpen?`<div class="g2" style="margin-top:12px;align-items:start">
    <div><label for="lkws">Cliente com o terno</label><input id="lkws" autocomplete="off" value="${esc(D.lkQ||"")}" placeholder="Buscar por nome, CPF ou celular">${refClients.length?"":'<div class="mut" style="margin-top:4px">Nenhuma locação ativa para vincular.</div>'}<div id="lksug"></div></div>
    <div><label for="lkrid">Locação do cliente</label><select id="lkrid" ${D.lkCid?"":"disabled"}>${D.lkCid?(`<option value="">Selecione a locação…</option>`+refRentals.map(x=>{const mp=mainPieces(x),pTxt=mp.items.length?mp.items.map(s=>s.nome+(s.cod!=null?" nº "+s.cod:"")+" · "+s.cor+" · "+s.tam).join(", "):itx(x).replace(/<[^>]+>/g,"");return`<option value="${x.id}" ${D.lkRid===x.id?"selected":""}>#${x.id} · ${esc(mp.label?mp.label+": ":"")}${esc(pTxt)} · Ret. ${fd(x.retirada)} / Dev. ${fd(x.devolucao)}</option>`}).join("")):'<option value="">Selecione o cliente ao lado</option>'}</select></div>
    <div><label for="lkdate">Data vinculada (evento desta locação)</label><div class="dtbox"><input type="text" id="lkdate" value="${D.evento?esc(fd(D.evento)):""}" placeholder="dd/mm/aaaa" maxlength="10" inputmode="numeric">${calIco}<input type="date" class="dtcal" id="lkdatep" value="${D.evento||""}" aria-label="Escolher data vinculada no calendário" tabindex="-1"></div></div>
    <div><label>&nbsp;</label><button type="button" class="btn" id="lkadd" style="width:100%" ${D.lkRid?"":"disabled"}>Confirmar vínculo</button></div>
  </div>`:""}
  ${chainPreview}
  ${lks.length?`<div class="lk-list">${lks.map((l,idx)=>{const rx=RENT.find(z=>z.id===Number(l.rid)),cx=rx?C(rx.cid):C(l.cid),sx=l.stockId?STOCK.find(s=>s.id===String(l.stockId)):null,mp=rx?mainPieces(rx):{label:"",items:sx?[sx]:[]},rxIts=rx?(rx.itens||[]).map(i=>STOCK.find(s=>s.id===i)).filter(Boolean):(sx?[sx]:[]);
  const itsH=rxIts.map(s=>{const curId=(l.swaps&&l.swaps[s.id])||s.id,curP=STOCK.find(z=>z.id===String(curId))||s,inSel=D.itens.includes(curP.id),swapped=curP.id!==s.id,isSw=D.lkSwap&&D.lkSwap.idx===idx&&D.lkSwap.sid===s.id;
    let swSel="";
    if(isSw){
      const sameCat=STOCK.filter(z=>z.cat===s.cat).slice().sort((a,b)=>tamCmp(a,b,"asc"));
      const parts=s.cat==="Terno"?STOCK.filter(z=>z.cat==="Blazer"||z.cat==="Calça").slice().sort((a,b)=>a.cat.localeCompare(b.cat)||tamCmp(a,b,"asc")):[];
      const opt=(z)=>`<option value="${z.id}" ${z.id===curP.id?"selected":""}>${esc(z.nome)}${z.cod!=null?" nº "+z.cod:""} · ${esc(cr(z))} · Tam. ${esc(z.tam)} (${brl(z.preco)})${D.retirada&&busy(z.id)?" ⚠ conflito":""}</option>`;
      swSel=`<select class="lk-sw-sel" data-lkswsel="${idx}:${s.id}" aria-label="Trocar ${esc(s.nome)}"><option value="">Escolha a nova peça ou tamanho…</option><optgroup label="${esc(s.cat)} (tamanhos/modelos)">${sameCat.map(opt).join("")}</optgroup>${parts.length?`<optgroup label="Levar só uma parte (Blazer ou Calça)">${parts.map(opt).join("")}</optgroup>`:""}</select>`;
    }
    return `<div class="lk-it"><label class="lk-it-l"><input type="checkbox" data-lkit="${idx}:${curP.id}" ${inSel?"checked":""}><span>${swapped?`<span class="mut" style="text-decoration:line-through">${esc(s.nome)} Tam. ${esc(s.tam)}</span> → `:""}<b>${esc(curP.nome)}</b>${curP.cod!=null?" nº "+curP.cod:""} · ${esc(cr(curP))} · Tam. ${esc(curP.tam)}</span></label><button type="button" class="btn ghost xs" data-lksw="${idx}:${s.id}">${isSw?"Fechar":"Trocar"}</button>${swSel}</div>`;
  }).join("");
  return `<div class="lk-card"><div style="min-width:0;flex:1"><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><b>Vínculo com ${esc(cx?cx.nome:"Cliente")}</b>${rx?`<span class="mut">#${rx.id}</span> ${stag(rx)}`:""}${mp.label?` <span class="tag inf">${esc(mp.label)}</span>`:""}</div>${rx?`<div class="mut" style="margin-top:2px">Retira ${fd(rx.retirada)} · Evento ${fd(rx.evento)} · Devolve ${fd(rx.devolucao)}</div>`:'<div class="mut">Locação removida</div>'}</div><button type="button" class="btn ghost xs" data-lkdel="${idx}" style="color:var(--warn)">Desvincular ×</button>${itsH?`<div class="lk-its">${itsH}</div>`:""}</div>`}).join("")}</div>`:""}
</div>`})()}</section>

<section class="card sec"><h2>${dt("✂",ajTxt(D.aj).length>0)}Ajustes <span class="mut" style="font-weight:400;font-size:13px">opcional, preencha só o que precisar</span></h2>${ajForm()}</section>

<section class="card sec"><h2>${dt(4,okI&&okC&&okD)}Pagamento</h2>
<div style="max-width:240px"><label>Valor total (R$)</label><input type="number" id="tm" min="0" value="${D.tm}" placeholder="${soma(D.itens).toFixed(2)}"></div>
<div class="sub">Formas de pagamento</div>
${D.pgs.map((p,i)=>{const isPd=p.pago!==false;return`<div class="pl"><select data-pm="${i}" aria-label="Forma de pagamento">${PM.map(m=>`<option ${p.m===m?"selected":""}>${m}</option>`).join("")}</select><input type="number" min="0" data-pv="${i}" value="${p.v}" placeholder="${ef[i].toFixed(2)}" aria-label="Valor em ${p.m}"><input type="date" data-pd="${i}" value="${esc(p.d||TODAY)}" aria-label="Data do pagamento"><label class="pl-chk ${isPd?"ok":"pend"}" title="${isPd?"Valor já recebido":"Valor agendado como a pagar"}"><input type="checkbox" data-ppago="${i}" ${isPd?"checked":""}><span>${isPd?"Pago":"A pagar"}</span></label>${D.pgs.length>1?`<button class="btn ghost" data-pr="${i}" aria-label="Remover forma de pagamento">×</button>`:"<span></span>"}${p.m==="Crédito"?`<select data-pn="${i}" aria-label="Parcelas" style="grid-column:1/-1;max-width:220px">${Array.from({length:12},(_,k)=>k+1).map(n=>`<option value="${n}" ${(+p.n||1)===n?"selected":""}>${n===1?"À vista (1x)":n+"x"+(ef[i]>0?" de "+brl(ef[i]/n):"")}</option>`).join("")}</select>`:""}</div>`}).join("")}
<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn ghost" id="padd" type="button">+ Adicionar forma de pagamento</button>${D.retirada&&D.retirada>TODAY?`<button class="btn ghost" id="paddret" type="button">+ A pagar na retirada (${fd(D.retirada)})</button>`:""}</div>
<p class="mut" style="margin:10px 0 0">Pago agora: <b>${brl(pg)}</b>${apg>0?` · A pagar (agendado): <b>${brl(apg)}</b>`:""} · Falta: <b>${brl(Math.max(0,t-pg))}</b>${over?' <span class="tag warn">soma acima do total</span>':""}</p>
${urgH()}<div class="hint">Soma das peças: <b>${brl(soma(D.itens))}</b>. ${D.tm!==""?`Valor promocional ativo (${brl(Math.abs(soma(D.itens)-t))} ${t<soma(D.itens)?"abaixo":"acima"} da soma). <button class="btn ghost" id="tmr" style="padding:4px 10px;margin-left:6px">Voltar ao valor calculado</button>`:"Para aplicar um preço promocional ou de conjunto, digite o valor total acima."}</div></section>
</div>
<aside class="card sum"><h2 style="margin-bottom:10px">Resumo</h2>
<div class="mut">${c?esc(c.nome):"Sem cliente"}</div>
<div class="mut">${D.criada?`<b>Aluguel</b> ${fd(D.criada)}${D.criadaHora?" às "+fh(D.criadaHora):""}${okD?" · ":""}`:""}${okD?`<b>Retira</b> ${fd(D.retirada)}${D.retHora?" às "+fh(D.retHora):""} · <b>Evento</b> ${fd(D.evento)} · <b>Devolve</b> ${fd(D.devolucao)}${D.devHora?" às "+fh(D.devHora):""}`:(!D.criada?"Sem datas":"")}</div>
${D.suitLinks&&D.suitLinks.length?`<div class="mut" style="margin-top:4px"><b>Vínculo:</b> ${D.suitLinks.map(l=>{const rx=RENT.find(z=>z.id===Number(l.rid)),cx=rx?C(rx.cid):C(l.cid);return esc(cx?cx.nome.split(" ")[0]:"Cliente")+" (#"+l.rid+")"}).join(", ")}</div>`:""}
<div style="margin:12px 0">${D.itens.map(i=>STOCK.find(x=>x.id===i)).filter(Boolean).map(s=>`<div class="row"><span>${esc(s.nome)} <span class="mut">${esc(cr(s))}, ${esc(s.tam)}</span></span><span style="display:flex;align-items:center;gap:6px;white-space:nowrap"><span>${brl(s.preco)}</span><button type="button" class="xb" data-remit="${s.id}" title="Remover ${esc(s.nome)}" aria-label="Remover ${esc(s.nome)}" style="width:24px;height:24px;min-width:24px;min-height:24px">×</button></span></div>`).join("")||'<p class="mut">Nenhum item ainda.</p>'}</div>
${D.tm!==""?`<div class="row"><span class="mut">Soma das peças</span><span class="mut" style="text-decoration:line-through">${brl(soma(D.itens))}</span></div>`:""}
<div class="row"><span>Total${D.tm!==""?' <span class="tag inf">promocional</span>':""}</span><span class="tot">${brl(t)}</span></div>
<div class="row"><span class="mut">Falta pagar</span><span>${brl(Math.max(0,t-pg))}</span></div>
<div style="margin-top:14px"><label for="atd">Atendente responsável *</label>${ATD.length?(D.atdNome?`<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 12px;border-radius:var(--r-sm);border:1px solid color-mix(in srgb,var(--ok) 45%,var(--line));background:color-mix(in srgb,var(--ok) 10%,var(--sf2))"><span style="font-size:13.5px;color:var(--ok);font-weight:600">✓ ${esc(D.atdNome)}</span><button type="button" class="btn ghost xs" id="atdtroca">Trocar</button></div>`:`<select id="atd"><option value="">Selecione para confirmar com PIN…</option>${ATD.map(a=>`<option value="${a.id}">${esc(a.nome)}</option>`).join("")}</select>`):'<p class="err" style="font-size:13px;margin:6px 0 0">Nenhuma atendente cadastrada. Cadastre em Configurações para concluir locações.</p>'}</div>
${okC&&okD&&okI&&okA?"":`<p class="miss">Para concluir, falta: ${[!okC&&"cliente",!okD&&"data do evento",!okI&&"ao menos um item",!okA&&"atendente (com PIN)"].filter(Boolean).join(", ")}.</p>`}<button class="btn" id="fin" style="width:100%;margin-top:10px" ${okC&&okD&&okI&&okA?"":"disabled"}>${D.edit?"Salvar alterações":"Concluir e gerar contrato"}</button></aside></div>`}

const DEF_TPL={
  titulo:"CONTRATO DE LOCAÇÃO",
  locador:"MAY TERNOS",
  cnpj:"54.502.862/0001-41",
  endereco:"RUA 2, Nº 22C - PASSARÉ · FORTALEZA/CE",
  contato:"(85) 99103-8391 - @MAYTERNOS",
  tituloClausulas:"CLÁUSULA",
  cidade:"Fortaleza",
  locadorRotulo:"LOCADOR(A)",
  locatarioRotulo:"LOCATÁRIO(A)",
  clausulas:[
    ["","May Ternos entregará o material locado com todos os acessórios já escolhidos, lavados e passados somente na data marcada."],
    ["","Todo o material locado deverá ser conferido no ato da entrega e da devolução pelas pessoas responsáveis."],
    ["","O locatário ficará responsável pelo material locado, desde o ato da entrega até a devolução; mesmo se houver algum dano causado ao material, o locatário se obrigará a cobrir todas as despesas com o conserto ou reposição do mesmo."],
    ["","O locatário não poderá de forma alguma lavar ou passar o material antes ou após o uso."],
    ["","Em caso de reserva e desistência do locatário(a), o valor do sinal ficará em poder da loja para cobrir prejuízos causados pelo mesmo (impossibilitou a locação do material para aquela data)."],
    ["","Para fazer a locação é necessário fazer uma prova para escolher e uma segunda prova, pelo menos 1 dia antes da entrega."],
    ["","ATENÇÃO, só haverá confirmação da reserva do material para determinada data após o sinal de 50% do valor da locação."],
    ["","Para realizar a reserva o locatário deverá trazer documentos pessoais (RG, CPF, comprovante de residência), e não poderá ser menor de 18 anos."],
    ["","O prazo de devolução do material locado será de 24h após a entrega do mesmo, exceto o caso do material ter sido retirado na loja no sábado, sendo que o responsável terá que devolvê-lo na segunda-feira."],
    ["","O descumprimento implicará uma multa de 50% por dia de atraso no valor total da locação."],
    ["","ATENÇÃO, o material locado só será entregue na data marcada após o pagamento do valor total do contrato."]
  ]
};
const cloneTpl=t=>({...DEF_TPL,...(t||{}),clausulas:Array.isArray(t&&t.clausulas)?t.clausulas.map(c=>[String(c[0]||""),String(c[1]||"")]):DEF_TPL.clausulas.map(c=>[...c])});
let TPL=cloneTpl(DEF_TPL),TPL_ED=null;
function ajSheet(r,its,c){
const terno=its.find(s=>s.cat==="Terno"),colete=its.find(s=>s.cat==="Colete"),ref=terno||its[0],a=r.aj||{};
const rows=[];
for(const k in AJL){const v=a[k];if(!v||v==="Não")continue;const cm=a[k+"_cm"];rows.push([AJL[k],esc(v)+(["manga","perna"].includes(k)?" cm":cm?` (${esc(cm)} cm)`:"")])}
const extras=its.filter(s=>s!==terno&&s!==colete).map(s=>`${esc(s.nome)}${s.cod!=null?" nº "+s.cod:""} (${esc(s.tam)}, ${esc(cr(s))})`).join(" · ");
return `<div class="aj-wrap"><div class="aj-sep noprint">Visualização da Ficha de Ajustes (1/4 de A4 · só sai na impressão se você escolher "Imprimir contrato e ajustes" ou "Imprimir só ajustes")</div><div class="aj-card">
<div class="aj-head"><div class="aj-brand"><img src="img/logo.png" alt="May Ternos" class="brand-logo brand-logo-xs"><div><b>MAY TERNOS</b><small>Ficha de ajustes</small></div></div><div class="aj-num">Locação #${r.id}</div></div>
<div class="aj-grid">
<div class="aj-box full"><small>Cliente</small><b>${esc(c.nome||"—")}</b></div>
<div class="aj-box"><small>Data de retirada</small><b>${fd(r.retirada)}${r.retHora?" · "+esc(fh(r.retHora)):""}</b></div>
<div class="aj-box"><small>Evento</small><b>${fd(r.evento)}</b></div>
<div class="aj-box"><small>${terno?"Tamanho do terno":ref?esc(ref.cat)+" · tam.":"Tamanho"}</small><b>${ref?esc(ref.tam)+(ref.cod!=null?" (nº "+ref.cod+")":""):"—"}</b></div>
<div class="aj-box"><small>${terno?"Cor do terno":"Cor"}</small><b>${ref?esc(cr(ref)):"—"}</b></div>
${colete?`<div class="aj-box full"><small>Colete</small><b>Tam. ${esc(colete.tam)} · ${esc(cr(colete))}${colete.cod!=null?" (nº "+colete.cod+")":""}</b></div>`:""}
${extras?`<div class="aj-box full"><small>Outras peças</small><span style="font-size:9.5px">${extras}</span></div>`:""}
</div>
<div class="aj-sec"><div class="aj-sec-t">Medidas e ajustes solicitados</div>
${rows.length?`<ul class="aj-list">${rows.map(([l,v])=>`<li><span>${l}</span><b>${v}</b></li>`).join("")}</ul>`:'<p style="margin:6px 0;color:#6a6455;font-size:9.5px">Nenhum ajuste informado no cadastro.</p>'}
${a.obs?`<div class="aj-obs"><b>Obs.:</b> ${esc(a.obs)}</div>`:""}
</div>
<div class="aj-foot"><span>Atend.: ${esc(r.atend||"—")}</span><span>☐ Conferido p/ retirada</span></div>
</div></div>`}

function contractSingleHtml(r,c,its,t,isDup=false){
const ps=pgsOf(r),pl=Array.isArray(r.pgsPlan)?r.pgsPlan:[],f=Math.max(0,r.total-r.pago);
const addrLines=[t.endereco,t.contato].filter(Boolean);
const clChars=(t.clausulas||[]).reduce((a,c)=>a+(c[0]+c[1]).length,0);
const nLoad=its.length+Math.max(0,ps.length-2)+Math.max(0,Math.ceil((clChars-1250)/160));
const densCls=nLoad>=13?" c2-xxdense":nLoad>=9?" c2-xdense":nLoad>=6?" c2-dense":"";
return `<div class="${isDup?"c2-copy c2-dup":"paper c2-copy"}${densCls}"${isDup?' aria-hidden="true"':""}>
  <img src="img/logo.png" alt="" class="c2-wm" aria-hidden="true">
  <div class="c2-head">
    <img src="img/logo.png" alt="May Ternos" class="c2-logo">
    <div class="c2-head-r">
      <div class="c2-title-row"><b>${esc(t.titulo)}</b><span>Nº ${r.id}</span></div>
      <div class="c2-store">${addrLines.map(l=>esc(l)).join("<br>")}${t.cnpj?`<br>CNPJ ${esc(t.cnpj)}`:""}</div>
    </div>
  </div>
  <div class="c2-body">
    <div class="c2-cli">
      <div class="c2-cli-row"><span><b>Nome:</b> ${esc(c.nome||"—")}</span><span><b>CPF:</b> ${esc(c.cpf||"—")}</span><span><b>RG:</b> ${esc(c.rg||"—")}</span></div>
      <div class="c2-cli-row"><span><b>Endereço:</b> ${esc(fullEnd(c)||"—")}</span><span><b>Nasc.:</b> ${c.nasc?fd(c.nasc):"—"}</span></div>
      <div class="c2-cli-row"><span><b>Bairro:</b> ${esc(c.bairro||"—")}</span><span><b>CEP:</b> ${esc(c.cep||"—")}</span><span><b>Cidade:</b> ${esc(c.cidade||"—")}</span></div>
      <div class="c2-cli-row"><span><b>Contatos:</b> ${esc(c.tel||"—")}</span><span><b>E-mail:</b> ${esc(c.email||"—")}</span></div>
      ${c.menor&&c.responsavel?`<div class="c2-cli-row"><span><b>Menor de idade · Responsável:</b> ${esc(c.responsavel)}</span></div>`:""}
    </div>
    <div class="c2-sec-h"><span>${esc(t.tituloClausulas)}</span><i></i></div>
    <div class="c2-cls">${(t.clausulas||[]).map((x,i)=>`<p>${i+1}. ${x[0]?`<b>${esc(x[0])}:</b> `:""}${esc(x[1])}</p>`).join("")}</div>
    <div class="c2-sec-h"><span>MATERIAL</span><i></i></div>
    <table class="c2-tbl">
      <thead><tr><th>CÓD.</th><th>ITEM</th><th class="num">VALOR</th></tr></thead>
      <tbody>
        ${its.map(s=>`<tr><td>${s.cod!=null?s.cod:"—"}</td><td>${esc(s.nome.toUpperCase())} · ${esc(s.tam)} · ${esc(cr(s).toUpperCase())}</td><td class="num">${brl(s.preco)}</td></tr>`).join("")||'<tr><td colspan="3">Nenhum item selecionado</td></tr>'}
       <tr class="c2-tot"><td colspan="3" class="num"><b>Total: ${brl(r.total)}</b>${r.total!==baseOf(r)?` <span class="c2-tot-note">(valor promocional)</span>`:""}</td></tr>
      </tbody>
    </table>
    <div class="c2-cols2">
      <div>
        <div class="c2-sec-h"><span>RETIRADA</span><i></i></div>
        <div class="c2-kv"><b>Data:</b> ${fd(r.retirada)} &nbsp; <b>Horário:</b> ${r.retHora?esc(fh(r.retHora)):"—"}<br><b>Evento:</b> ${fd(r.evento)}${r.atend?` &nbsp; <b>Atend.:</b> ${esc(r.atend)}`:""}</div>
        <div class="c2-sec-h" style="margin-top:4px"><span>PAGAMENTO</span><i></i></div>
        <div class="c2-kv">${[...ps.map(p=>`${p.d?fd(p.d)+" · ":""}${esc(p.m)}${NP(p.n)} · <b>${brl(p.v)}</b> (Pago)`),...pl.map(p=>`${p.d?fd(p.d)+" · ":""}${esc(p.m)}${NP(p.n)} · <b>${brl(p.v)}</b> (A pagar)`)].join("<br>")||"Nenhum pagamento registrado"}<div style="margin-top:2px"><b>Pago:</b> ${brl(r.pago)} &nbsp; <b>Restante:</b> ${brl(f)}</div></div>
      </div>
      <div>
        <div class="c2-sec-h"><span>DEVOLUÇÃO</span><i></i></div>
        <div class="c2-kv"><b>Data:</b> ${fd(r.devolucao)} &nbsp; <b>Horário:</b> ${r.devHora?esc(fh(r.devHora)):"—"}<br><b>Aluguel:</b> ${fd(r.criada)}${r.criadaHora?" "+esc(fh(r.criadaHora)):""}</div>
        <div class="c2-note">Confira todas as peças na retirada e na devolução.</div>
      </div>
    </div>
    <div class="c2-date">${esc(t.cidade)}, ${new Date(TODAY+"T12:00:00").toLocaleDateString("pt-BR",{day:"numeric",month:"long",year:"numeric"})}</div>
    <div class="c2-sigs">
      <div>${r.atend?`<span class="dsg">${esc(r.atend)}</span><small class="dsm">Assinado digitalmente${r.atendTs?" em "+fdt(r.atendTs):""}</small>`:'<span class="c2-sp"></span>'}<span>${esc(t.locadorRotulo||"LOCADOR(A)")}</span></div>
      <div><span class="c2-sp"></span><span>${esc(c.menor&&c.responsavel?c.responsavel:(c.nome||"—"))}<br><small>${c.menor&&c.responsavel?`Responsável por ${esc(c.nome||"—")}`:esc(t.locatarioRotulo||"LOCATÁRIO(A)")}</small></span></div>
    </div>
  </div>
</div>`}

function contractPaperHtml(r,c,its,tpl,twoUp=true){
const t=tpl||TPL;
if(!twoUp)return contractSingleHtml(r,c,its,t,false);
return `<div class="c2-sheet">${contractSingleHtml(r,c,its,t,false)}<div class="c2-cut" aria-hidden="true"></div>${contractSingleHtml(r,c,its,t,true)}</div>`}

function tplPreviewHtml(tpl){
const exCli={nome:"João Carlos Silva",cpf:"123.456.789-00",rg:"2009012345-6 SSP/CE",nasc:"1994-05-18",tel:"(85) 99999-0000",email:"joao@email.com",cidade:"Fortaleza - CE",bairro:"Passaré",end:"Rua Exemplo",numero:"120",cep:"60744-290"};
const exIts=[{cod:101,nome:"Terno Slim",tam:"50",cor:"Azul marinho",est:"Liso",preco:180},{cod:203,nome:"Camisa social",tam:"M",cor:"Branca",est:"Liso",preco:40}];
const exR={id:430210,criada:TODAY,criadaHora:"14:30",evento:TODAY,retirada:prevBiz(TODAY),retHora:"17:00",devolucao:nextBiz(TODAY),devHora:"17:00",base:220,total:190,pago:110,pgs:[{m:"Pix",v:"110",d:TODAY,n:1}],atend:"Ana Paula",atendTs:new Date().toISOString()};
return contractPaperHtml(exR,exCli,exIts,tpl,false)}

function contract(r){
const its=itensOf(r),c=C(r.cid)||{},f=Math.max(0,r.total-r.pago);
return `<div class="top"><button class="btn ghost" data-back>← Voltar</button><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn ghost" data-h="${r.cid}">Perfil do cliente</button><button class="btn ghost" data-ed="${r.id}">Editar locação</button>${IS_ADMIN?'<button class="btn ghost" id="cdelr" type="button" style="color:var(--warn)">Excluir contrato</button>':""}${f>0?`<button class="btn ghost" data-pay="${r.id}">Registrar pagamento</button>`:""}<button class="btn ghost" id="wpdf">Enviar PDF no WhatsApp</button><button class="btn ghost" id="praj">Imprimir só ajustes</button><button class="btn ghost" id="praj2">Imprimir contrato e ajustes</button><button class="btn" id="pr">Imprimir só contrato</button></div></div>
<p class="mut noprint" style="text-align:center;margin:0 0 12px">Formato 1/2 folha A4 · Ao imprimir, são geradas 2 vias lado a lado em A4 horizontal</p>
${contractPaperHtml(r,c,its,TPL,true)}
${ajSheet(r,its,c)}`}

const CAT_COD={Terno:100,"Camisa social":200,Gravata:300,Sapato:400,Meia:500,Cinto:600,"Suspensório":700,Colete:800,Blazer:900,"Calça":1000};
const suggestCod=c=>{const same=STOCK.filter(s=>s.cat===c).map(s=>s.cod);if(same.length)return Math.max(...same)+1;const base=(CAT_COD[c]||(Math.floor(Math.max(0,...STOCK.map(s=>s.cod))/100)+1)*100)+1;return STOCK.some(s=>s.cod===base)?Math.max(...STOCK.map(s=>s.cod))+1:base};
function startS(id,auth=false){if(id&&!IS_ADMIN)return show("Apenas a administração pode editar peças do estoque.");const p=id?STOCK.find(s=>s.id===id):null;
const refCor=(!p&&stcor)?STOCK.find(s=>(!stc||s.cat===stc)&&(stlF==="all"||(s.linha||"Adulto")===stlF)&&normCor(s.cor)===stcor):null;
SF=p?{id:p.id,auth:true,linha:p.linha||"Adulto",cat:p.cat,newcat:"",modelo:p.modelo,cor:p.cor,hex:p.hex||"#c9a24d",est:p.est||"Liso",tam:p.tam,qty:String(p.qty),preco:String(p.preco),forn:p.forn||"",cod:p.cod!=null?String(p.cod):"",err:""}
:{id:null,auth:!!auth,linha:stlF==="Infantil"?"Infantil":"Adulto",cat:stc||CATS()[0],newcat:"",modelo:"",cor:refCor?refCor.cor:"",hex:refCor?(refCor.hex||"#c9a24d"):"#c9a24d",est:"Liso",tam:"",qty:"1",preco:"",forn:"",cod:"",err:""};
menu=null;view="sform";draw();window.scrollTo(0,0)}
function askWarnConfirm({title,sub,okLabel="Sim, continuar"}){
  return new Promise(res=>{
    const ov=document.createElement("div");ov.className="ov";
    ov.innerHTML=`<div class="pinbox" role="dialog" aria-modal="true" aria-label="${esc(title)}" style="width:min(440px,100%)"><h2>${esc(title)}</h2><p class="mut" style="margin:8px 0 16px">${esc(sub||"")}</p><div class="pinbt"><button class="btn ghost" id="wc-no" type="button">Cancelar</button><button class="btn" id="wc-ok" type="button" style="background:var(--warn);color:#fff">${esc(okLabel)}</button></div></div>`;
    document.body.appendChild(ov);
    const end=v=>{ov.remove();document.removeEventListener("keydown",kd);res(v)};
    const kd=e=>{if(e.key==="Escape"){e.stopPropagation();end(false)}};
    document.addEventListener("keydown",kd);
    ov.querySelector("#wc-no").onclick=()=>end(false);
    ov.querySelector("#wc-ok").onclick=()=>end(true);
  });
}
async function delS(id){if(!IS_ADMIN)return show("Apenas a administração pode excluir peças do estoque.");const i=STOCK.findIndex(s=>s.id===id),p=STOCK[i];
if(!p)return;
const linked=RENT.filter(r=>r.itens.includes(id)),activeN=linked.filter(r=>r.st!=="devolvido"&&r.st!=="cancelado").length;
if(linked.length){
  const ok1=await askWarnConfirm({
    title:"Tem certeza que deseja deletar?",
    sub:`A peça "${p.nome}" está vinculada a ${linked.length} locaç${linked.length>1?"ões":"ão"}${activeN?` (${activeN} ainda ativa${activeN>1?"s":""})`:""}. Ela será removida do estoque, mas as locações manterão o registro do nome da peça.`,
    okLabel:"Sim, tenho certeza"
  });
  if(!ok1)return;
}
const snap=snapFromStock(p);
confirmAdminDelete({
  title:linked.length?`Tem certeza absoluta que deseja deletar "${p.nome}"?`:`Tem certeza que deseja excluir a peça ${p.nome}?`,
  sub:linked.length?`Segunda confirmação: a peça será excluída definitivamente do estoque mesmo estando em ${linked.length} locaç${linked.length>1?"ões":"ão"}. Informe o PIN administração para confirmar.`:`${p.cod!=null?"Cód. "+p.cod+" · ":""}Tam. ${p.tam} · ${p.cor}. Essa ação não pode ser desfeita.`,
  onConfirm:async()=>{
    await API.deleteStock(id);
    const curIdx=STOCK.findIndex(s=>s.id===id);if(curIdx>=0)STOCK.splice(curIdx,1);
    linked.forEach(r=>{r.itens=r.itens.filter(x=>x!==id);r.itensSnap=r.itensSnap||[];if(!r.itensSnap.some(x=>String(x.id)===String(id)))r.itensSnap.push({...snap})});
    await addNotif({tipo:"estoque",titulo:"Peça excluída do estoque",detalhe:`${p.nome} (${p.linha||"Adulto"}) · Tam. ${p.tam}${linked.length?` · estava em ${linked.length} locaç${linked.length>1?"ões":"ão"}`:""}`,autor:"Administração",refId:Number(p.id)});
    show("Peça excluída do estoque");
  }
})}
function saveS(){return busyRun("#ssave",async()=>{const f=SF;if(f.id&&!IS_ADMIN)return show("Apenas a administração pode editar peças do estoque.");const cat=f.cat==="__new"?f.newcat.trim():f.cat,preco=parseFloat(f.preco),qty=parseInt(f.qty);let err="";
const codRaw=(f.cod||"").trim(),cod=codRaw===""?null:parseInt(codRaw,10);
if(!cat)err="Informe o tipo da peça.";else if(!f.cor.trim())err="Informe a cor.";else if(!f.tam.trim())err="Informe o número ou tamanho.";
else if(f.preco===""||!(preco>=0))err="Informe o valor do aluguel.";else if(!(qty>=1))err="A quantidade precisa ser pelo menos 1.";
else if(cod!==null&&(!(cod>=1)||STOCK.some(s=>s.cod===cod&&s.id!==f.id)))err="O código "+cod+" já é de outra peça ou é inválido.";
if(err){SF.err=err;return draw()}
const o={linha:f.linha||"Adulto",cat,modelo:f.modelo.trim(),cor:f.cor.trim(),hex:f.hex,est:f.est.trim()||"Liso",tam:f.tam.trim(),qty,preco,forn:f.forn.trim(),cod};
const nova=!f.id;if(nova){const created=await API.createStock(o);STOCK.push(created);await addNotif({tipo:"estoque",titulo:"Nova peça no estoque",detalhe:`${created.nome} (${created.linha}) · Tam. ${created.tam} · Qtde ${created.qty}`,autor:IS_ADMIN?"Administração":"Atendimento",refId:Number(created.id)})}else{const cur=STOCK.find(s=>s.id===f.id),upd=await API.updateStock(f.id,o,cur.hist);Object.assign(cur,upd);await addNotif({tipo:"estoque",titulo:"Peça editada no estoque",detalhe:`${upd.nome} (${upd.linha}) · Tam. ${upd.tam} · Qtde ${upd.qty}`,autor:"Administração",refId:Number(upd.id)})}
SF=null;view="stock";show(nova?"Peça cadastrada":"Peça atualizada")})}
let stSort="";
const CAT_PLURAL={Terno:"Ternos",Blazer:"Blazers","Calça":"Calças",Colete:"Coletes","Camisa social":"Camisas sociais",Gravata:"Gravatas",Sapato:"Sapatos",Cinto:"Cintos","Suspensório":"Suspensórios",Meia:"Meias"};
const normCor=c=>normTxt(c).trim()||"sem-cor";
const niceCor=arr=>{const freq={};arr.forEach(s=>{const t=(s.cor||"").trim()||"Sem cor";freq[t]=(freq[t]||0)+1});const best=Object.entries(freq).sort((a,b)=>{const hl=s=>/[a-záéíóúâêôãõç]/.test(s);return(hl(b[0])?1:0)-(hl(a[0])?1:0)||b[1]-a[1]})[0][0];return best.replace(/\S+/g,w=>w[0].toUpperCase()+w.slice(1).toLowerCase())};
const tamKey=t=>{const s=String(t||"").trim().toLowerCase(),ord={pp:1,xp:1,p:2,m:3,g:4,gg:5,xg:6,xgg:7,eg:7,exg:8,g1:9,g2:10,g3:11,"único":99,unico:99};if(ord[s]!=null)return[1,ord[s],0,s];const nums=s.match(/\d+(?:[.,]\d+)?/g);if(nums)return[0,parseFloat(nums[0].replace(",",".")),nums[1]?parseFloat(nums[1].replace(",",".")):0,s];return[2,0,0,s]};
const sortSizes=arr=>[...arr].sort((a,b)=>{const ka=tamKey(a),kb=tamKey(b);return ka[0]-kb[0]||ka[1]-kb[1]||ka[2]-kb[2]||ka[3].localeCompare(kb[3])});
const tamCmp=(a,b,dir)=>{const ka=tamKey(a.tam),kb=tamKey(b.tam),d=ka[0]-kb[0]||(ka[0]<2?ka[1]-kb[1]||ka[2]-kb[2]:0)||ka[3].localeCompare(kb[3]);return(dir==="desc"?-1:1)*d||(a.cod??999999)-(b.cod??999999)||a.nome.localeCompare(b.nome)};
const stockCmp=(a,b)=>{const la=(a.linha||"Adulto")==="Infantil"?1:0,lb=(b.linha||"Adulto")==="Infantil"?1:0;if(la!==lb)return la-lb;const cats=CATS(),ca=cats.indexOf(a.cat),cb=cats.indexOf(b.cat);if(ca!==cb)return ca-cb;return stSort?tamCmp(a,b,stSort):((a.cod??999999)-(b.cod??999999)||a.nome.localeCompare(b.nome))};
const matchStSearch=s=>{const sz0=normTxt(stsz).trim(),q0=normTxt(stq).trim();return(!sz0||normTxt(s.tam).includes(sz0))&&(!q0||normTxt(s.nome+" "+(s.linha||"Adulto")+" "+s.cor+" "+(s.est||"")+" "+(s.forn||"")+" "+(s.cod!=null?s.cod:"")+" "+s.tam).includes(q0))};
const stockRows=()=>STOCK.filter(s=>(stlF==="all"||(s.linha||"Adulto")===stlF)&&(!stc||s.cat===stc)&&(!stcor||normCor(s.cor)===stcor)&&matchStSearch(s)).slice().sort(stockCmp);
function stock(){
const rows=stockRows(),uso=id=>RENT.filter(r=>r.itens.includes(id)&&r.st!=="devolvido").length;
const cats=CATS(),cntAd=STOCK.filter(s=>(s.linha||"Adulto")==="Adulto").length,cntInf=STOCK.filter(s=>s.linha==="Infantil").length;
const srchIco='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>';
const clrIco='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>';
const hasBusca=!!(stsz.trim()||stq.trim());
const linesList=stlF==="all"?["Adulto","Infantil"]:[stlF];
const renderTable=()=>{
  const secsHtml=linesList.map(ln=>{
    const lRows=rows.filter(s=>(s.linha||"Adulto")===ln);
    if(!lRows.length)return"";
    const secs=cats.map(cat=>{
      const cRows=lRows.filter(s=>s.cat===cat);
      if(!cRows.length)return"";
      const uSum=cRows.reduce((a,x)=>a+x.qty,0),corLbl=stcor?" · "+niceCor(cRows):"";
      return `<section class="card stk-sec"><div class="stk-sh"><h3>${esc(cat)} ${ln}${esc(corLbl)}</h3><span class="mut">${cRows.length} ${cRows.length===1?"tamanho/modelo":"tamanhos/modelos"} · ${uSum} un.</span></div><div class="scroll"><table><tr><th>Nº</th><th>Peça</th><th>Cor / estampa</th><th><button type="button" class="th-sort${stSort?" on":""}" data-stsort title="${stSort==="asc"?"Menor para maior tamanho (clique para inverter)":stSort==="desc"?"Maior para menor tamanho (clique para padrão)":"Ordenar por tamanho"}">Tam. <span aria-hidden="true">${stSort==="asc"?"▲":stSort==="desc"?"▼":"⇅"}</span></button></th><th>Qtde</th><th>Aluguel</th><th>Fornecedor</th><th></th></tr>${cRows.map(x=>`<tr><td>${x.cod!=null?x.cod:'<span class="mut">—</span>'}</td><td class="td-wrap"><b>${esc(x.nome)}</b>${isTempStock(x)?' <span class="tag inf">Temporário</span>':""}</td><td class="td-wrap"><span class="dotc" style="background:${x.hex||"#999"};display:inline-block;vertical-align:-3px;margin-right:6px"></span>${esc(cr(x))}</td><td>${esc(x.tam)}</td><td>${x.qty}${uso(x.id)?` <span class="mut">(${uso(x.id)} uso)</span>`:""}</td><td>${brl(x.preco)}</td><td class="td-wrap">${esc(x.forn||"—")}</td><td>${IS_ADMIN?`<button class="btn ghost act" data-a="${x.id}" data-k="s">Ações ▾</button>`:`<button class="btn ghost xs" data-sh="${x.id}" type="button">Ajustes</button>`}</td></tr>`).join("")}</table></div></section>`;
    }).join("");
    return `<div class="stk-group"><div class="stk-ghead ${ln==="Infantil"?"inf":""}"><h2>Linha ${ln}</h2><span class="mut">${lRows.length} ${lRows.length===1?"peça":"peças"} · ${lRows.reduce((a,x)=>a+x.qty,0)} unidades</span></div>${secs}</div>`;
  }).join("");
  return secsHtml||'<div class="card"><p class="mut" style="margin:0">Nenhum tamanho encontrado com esses filtros.</p></div>';
};

let bodyHtml="";
if((stc&&stcor)||stAllTbl){
  const curCor=stcor?niceCor(rows.length?rows:STOCK.filter(s=>normCor(s.cor)===stcor)):"";
  bodyHtml=`<div class="stk-bc"><div class="stk-bc-l"><button type="button" class="btn ghost xs" id="stbackcat">← Categorias</button>${stc&&stcor?`<button type="button" class="btn ghost xs" id="stbackcor">← Cores de ${esc(CAT_PLURAL[stc]||stc)}</button>`:""}<span class="mut">${stc?`${esc(CAT_PLURAL[stc]||stc)}${stlF!=="all"?" ("+esc(stlF)+")":""}${curCor?" › "+esc(curCor):""}`:"Todas as peças filtradas"}</span></div></div>${renderTable()}`;
}else if(stc){
  const catRows=rows,groups=new Map();
  catRows.forEach(s=>{const k=normCor(s.cor);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(s)});
  const corCards=[...groups.entries()].map(([k,arr])=>{
    const uSum=arr.reduce((a,x)=>a+x.qty,0),tams=new Set(arr.map(x=>x.tam)).size,label=niceCor(arr),hex=(arr.find(x=>x.hex)||{}).hex||"#c9a24d";
    return{k,arr,uSum,tams,label,hex};
  }).sort((a,b)=>b.uSum-a.uSum||a.label.localeCompare(b.label,"pt-BR"));
  const totU=catRows.reduce((a,x)=>a+x.qty,0);
  bodyHtml=`<div class="stk-bc"><div class="stk-bc-l"><button type="button" class="btn ghost xs" id="stbackcat">← Todas as categorias</button><h2 style="margin:0">${esc(CAT_PLURAL[stc]||stc)} · ${stlF==="all"?"Adulto e Infantil":"Linha "+esc(stlF)}</h2><span class="tag">${totU} un.</span></div><button type="button" class="btn ghost xs" id="stverall">Ver todos os tamanhos em tabela</button></div>
  ${corCards.length?`<div class="stk-cards">${corCards.map(c=>`<article class="stk-card"><div class="stk-ctop"><div class="stk-chead"><span class="stk-csw" style="background:${esc(c.hex)}"></span><h3>${esc(c.label)}</h3></div><div class="stat-rem"><b>${c.uSum}</b><small>${c.uSum===1?"unidade":"unidades"}</small></div></div><div class="vrow"><span class="mut">${c.arr.length} ${c.arr.length===1?"modelo":"modelos"} · ${c.tams} ${c.tams===1?"tamanho":"tamanhos"}</span><button type="button" class="btn ghost xs" data-stcor="${esc(c.k)}">Ver mais</button></div></article>`).join("")}</div>`:'<div class="card"><p class="mut" style="margin:0">Nenhuma cor encontrada para este filtro nesta categoria.</p></div>'}`;
}else{
  const buscaBar=hasBusca?`<div class="aj-prev" style="margin:0 0 16px"><div><b>${rows.length}</b> ${rows.length===1?"peça encontrada":"peças encontradas"} para a busca atual (${rows.reduce((a,x)=>a+x.qty,0)} unidades)</div><button type="button" class="btn ghost xs" id="stverall">Ver em tabela</button></div>`:"";
  const lineGroups=linesList.map(ln=>{
    const lAll=STOCK.filter(s=>(s.linha||"Adulto")===ln&&matchStSearch(s));
    const lUn=lAll.reduce((a,x)=>a+x.qty,0);
    const cardsHtml=cats.map(cat=>{
      const cRows=lAll.filter(s=>s.cat===cat);
      if(hasBusca&&!cRows.length)return"";
      const uSum=cRows.reduce((a,x)=>a+x.qty,0),nCores=new Set(cRows.map(s=>normCor(s.cor))).size,lbl=CAT_PLURAL[cat]||cat;
      return `<article class="stk-card${uSum===0?" dim":""}"><div class="stk-ctop"><span class="mut">${esc(ln)}</span><h3>${esc(lbl)}</h3><div class="stat-rem"><b>${uSum}</b><small>${uSum===1?"unidade":"unidades"}</small></div></div><div class="vrow"><span class="mut">${cRows.length} ${cRows.length===1?"modelo":"modelos"} · ${nCores} ${nCores===1?"cor":"cores"}</span><button type="button" class="btn ghost xs" data-stcat="${esc(ln)}:${esc(cat)}">Ver mais</button></div></article>`;
    }).join("");
    return `<div class="stk-group"><div class="stk-ghead ${ln==="Infantil"?"inf":""}"><h2>Linha ${ln}</h2><span class="mut">${lAll.length} ${lAll.length===1?"peça":"peças"} · ${lUn} unidades</span></div>${cardsHtml?`<div class="stk-cards">${cardsHtml}</div>`:'<div class="card"><p class="mut" style="margin:0">Nenhuma categoria encontrada nesta linha para esta busca.</p></div>'}</div>`;
  }).join("");
  bodyHtml=buscaBar+lineGroups;
}

return `<div class="tbl-screen"><div class="top"><div><h1>Estoque</h1><p class="mut" style="margin:4px 0 0">${STOCK.length} peças cadastradas · ${STOCK.reduce((a,x)=>a+x.qty,0)} unidades</p></div><div class="top-act">${tblBtns("stock")}<button class="btn" data-sn>+ Nova peça</button></div></div>
<div class="stk-flt">
  <div class="flt3">
    <select id="stlinha" aria-label="Linha do traje"><option value="all" ${stlF==="all"?"selected":""}>Adulto e infantil (${STOCK.length})</option><option value="Adulto" ${stlF==="Adulto"?"selected":""}>Adulto (${cntAd})</option><option value="Infantil" ${stlF==="Infantil"?"selected":""}>Infantil (${cntInf})</option></select>
    <div class="in-box"><input id="stsz" type="text" placeholder="Buscar por tamanho (ex: 50, M, 42)" aria-label="Buscar por tamanho" value="${esc(stsz)}"><button type="button" class="in-clr${stsz?" on":""}" id="stszclr" aria-label="Limpar tamanho" title="Limpar">${clrIco}</button></div>
    <div class="in-box srch"><span class="in-ico" aria-hidden="true">${srchIco}</span><input id="stq" type="text" placeholder="Buscar por código, modelo, cor ou fornecedor" aria-label="Buscar no estoque" value="${esc(stq)}"><button type="button" class="in-clr${stq?" on":""}" id="stqclr" aria-label="Limpar busca" title="Limpar">${clrIco}</button></div>
  </div>
</div>
${bodyHtml}
</div>${tblReport(getTbl("stock"))}`}
function sform(){const f=SF,u=a=>[...new Set(a.filter(Boolean))].map(v=>`<option value="${esc(v)}">`).join("");
const inp=(k,l,extra="")=>`<div><label for="f-${k}">${l}</label><input id="f-${k}" data-sf="${k}" value="${esc(f[k])}" ${extra}></div>`;
return `<div class="top"><h1>${f.id?"Editar peça":"Nova peça"}</h1><button class="btn ghost" data-sc>Cancelar</button></div>
<section class="card"><div class="g2">
<div><label for="f-linha">Linha / Público *</label><select id="f-linha" data-sf="linha"><option value="Adulto" ${f.linha!=="Infantil"?"selected":""}>Adulto</option><option value="Infantil" ${f.linha==="Infantil"?"selected":""}>Infantil</option></select></div>
<div><label for="f-cat">Tipo</label><select id="f-cat" data-sf="cat">${CATS().map(c=>`<option ${f.cat===c?"selected":""}>${esc(c)}</option>`).join("")}<option value="__new" ${f.cat==="__new"?"selected":""}>+ Nova categoria…</option></select></div>
${f.cat==="__new"?inp("newcat","Nome da nova categoria",'placeholder="Ex.: Colete"'):""}
${inp("modelo","Modelo (opcional)",'list="dl-mod" placeholder="Ex.: Slim"')}
${inp("cor","Cor",'list="dl-cor" placeholder="Ex.: Azul marinho"')}
<div><label for="f-hex">Cor no cartão</label><input type="color" id="f-hex" data-sf="hex" value="${esc(f.hex)}"></div>
${inp("est","Estampa",'list="dl-est" placeholder="Liso"')}
${inp("tam","Número / tamanho",'placeholder="Ex.: 50, 50/56 ou M"')}
${inp("qty","Quantidade",'type="number" min="1" inputmode="numeric"')}
${inp("preco","Valor do aluguel (R$)",'type="number" min="0" step="0.01" inputmode="decimal"')}
${inp("forn","Fornecedor",'list="dl-for"')}
${inp("cod","Código (opcional)",'type="number" min="1" inputmode="numeric" placeholder="Opcional"')}
</div>
<datalist id="dl-mod">${u(STOCK.map(s=>s.modelo))}</datalist><datalist id="dl-cor">${u([...Object.keys(COLORS),...STOCK.map(s=>s.cor)])}</datalist><datalist id="dl-est">${u(["Liso","Listrado","Xadrez","Risca de giz","Poá",...STOCK.map(s=>s.est)])}</datalist><datalist id="dl-for">${u(STOCK.map(s=>s.forn))}</datalist>
${f.err?`<p class="err" role="alert">${f.err}</p>`:""}
<div style="display:flex;gap:8px;margin-top:20px;justify-content:flex-end"><button class="btn ghost" data-sc>Cancelar</button><button class="btn" id="ssave">Salvar peça</button></div></section>`}

function getTbl(k){
const itPlain=r=>itensOf(r).map(s=>`${s.nome}${s.cod!=null?" nº "+s.cod:""}${s.temp?" (temporário)":""}`).join(" + ")||"—";
const chkTxt=r=>["out","in"].map(x=>{const p=phs(r,x);return p?`${x==="out"?"Ret.":"Dev."} ${p.ok}/${p.it.length}`:""}).filter(Boolean).join(" · ")||"—";
if(k==="hdet"){
  const{rows}=hdetData(),isDev=HDT.kind==="dev_atraso",isRet=HDT.kind==="ret_atraso",isRec=HDT.kind==="areceber";
  const ttl=isDev?"Relatório de Devoluções em Atraso":isRet?"Relatório de Retiradas em Atraso":"Relatório de Valores a Receber";
  const file=isDev?"devolucoes-em-atraso":isRet?"retiradas-em-atraso":"valores-a-receber";
  const tot=sm(rows.map(r=>+r.total)),pg=sm(rows.map(r=>Math.min(+r.pago,+r.total))),pend=sm(rows.map(r=>Math.max(0,r.total-r.pago)));
  if(isRec){
    return{title:ttl,file,meta:[`Data base: ${fd(TODAY)}`,`Busca: ${HDT.q||"Nenhuma"}`],kpis:[{l:"Locações a receber",v:rows.length},{l:"Total contratado",v:brl(tot)},{l:"Pago",v:brl(pg),cls:"ok"},{l:"Saldo a receber",v:brl(pend),cls:pend>0?"bad":""}],head:["Nº","Cliente","Telefone","Peças","Retirada","Evento","Total","Pago","Falta pagar","Status"],body:rows.map(r=>{const c=C(r.cid)||{};return["#"+r.id,c.nome||"—",c.tel||"—",itPlain(r),fd(r.retirada),fd(r.evento),brl(r.total),brl(Math.min(r.pago,r.total)),brl(Math.max(0,r.total-r.pago)),stl(r)[0]]}),numCols:[6,7,8]};
  }
  return{title:ttl,file,meta:[`Data base: ${fd(TODAY)}`,`Busca: ${HDT.q||"Nenhuma"}`],kpis:[{l:isDev?"Devoluções em atraso":"Retiradas em atraso",v:rows.length,cls:rows.length?"bad":""},{l:"Total das locações",v:brl(tot)},{l:"A receber",v:brl(pend),cls:pend>0?"bad":""}],head:["Nº","Cliente","Telefone","Peças",isDev?"Devolução prevista":"Retirada prevista","Atraso","Evento","Status","Falta pagar"],body:rows.map(r=>{const c=C(r.cid)||{},dt=isDev?r.devolucao:r.retirada,dAt=daysLate(dt);return["#"+r.id,c.nome||"—",c.tel||"—",itPlain(r),fd(dt),`${dAt} ${dAt===1?"dia":"dias"}`,fd(r.evento),stl(r)[0],r.total-r.pago>0?brl(r.total-r.pago):"Quitado"]}),numCols:[]};
}
if(k==="list"){
  const rows=listRows(),tot=sm(rows.map(r=>+r.total)),pg=sm(rows.map(r=>Math.min(+r.pago,+r.total)));
  const sfLbl=sf?((SC_STS.find(x=>x[0]===sf)||["",sf==="inc_r"?"Retirada incompleta":sf==="inc_d"?"Devolução incompleta":sf])[1]):"Todos";
  return{title:"Relatório de Locações",file:"locacoes-filtradas",meta:[`Data: ${LF?fd(LF):"Todas as locações"}`,`Status: ${sfLbl}`,`Busca: ${cq||"Nenhuma"}`],kpis:[{l:"Locações",v:rows.length},{l:"Valor total",v:brl(tot)},{l:"Recebido",v:brl(pg),cls:"ok"},{l:"A receber",v:brl(Math.max(0,tot-pg)),cls:tot>pg?"bad":""}],head:["Nº","Cliente","Atendente","Aluguel","Retirada","Horário Ret.","Evento","Devolução","Horário Dev.","Peças","Ajustes","Status","Conferência","Total","Pago","Falta"],body:rows.map(r=>["#"+r.id,(C(r.cid)||{}).nome||"—",r.atend||"—",fd(r.criada)+(r.criadaHora?" "+fh(r.criadaHora):""),fd(r.retirada),fh(r.retHora)||"—",fd(r.evento),fd(r.devolucao),fh(r.devHora)||"—",itPlain(r),ajPlain(r.aj).join("; ")||"—",stl(r)[0],chkTxt(r),brl(r.total),brl(r.pago),brl(Math.max(0,r.total-r.pago))]),numCols:[13,14,15]};
}
if(k==="sales"){
  const q0=SVP.q.trim().toLowerCase();let rows=RENT.filter(r=>saleIn(r,SVP));
  if(q0)rows=rows.filter(r=>(r.id+" "+(r.atend||"")+" "+(C(r.cid)?C(r.cid).nome+" "+C(r.cid).tel:"")).toLowerCase().includes(q0));
  rows.sort((a,b)=>b.criada.localeCompare(a.criada)||b.id-a.id);const S=svSum(rows);
  if(!IS_ADMIN)return{title:"Relatório de Vendas Realizadas",file:"vendas-realizadas",meta:[`Período: ${fLbl(SVP)}`,`Busca: ${SVP.q||"Nenhuma"}`],kpis:[{l:"Vendas",v:S.n}],head:["Data do aluguel","Nº","Cliente","Atendente","Peças","Situação","Pagamento"],body:rows.map(r=>[fd(r.criada)+(r.criadaHora?" "+fh(r.criadaHora):""),"#"+r.id,(C(r.cid)||{}).nome||"—",r.atend||"—",itPlain(r),r.total-r.pago>0?"Pendente":"Quitado",r.pagto||"—"]),numCols:[]};
  return{title:"Relatório de Vendas Realizadas",file:"vendas-realizadas",meta:[`Período: ${fLbl(SVP)}`,`Busca: ${SVP.q||"Nenhuma"}`],kpis:[{l:"Vendas",v:S.n},{l:"Total vendido",v:brl(S.t)},{l:"Recebido",v:brl(S.p),cls:"ok"},{l:"A receber",v:brl(Math.max(0,S.t-S.p)),cls:S.t>S.p?"bad":""}],head:["Data do aluguel","Nº","Cliente","Atendente","Peças","Total","Pago","Falta pagar","Pagamento"],body:rows.map(r=>[fd(r.criada)+(r.criadaHora?" "+fh(r.criadaHora):""),"#"+r.id,(C(r.cid)||{}).nome||"—",r.atend||"—",itPlain(r),brl(r.total),brl(r.pago),r.total-r.pago>0?brl(r.total-r.pago):"Quitado",r.pagto||"—"]),numCols:[5,6,7]};
} if(k==="sched"){
  const {ret,dev,all}=schedBase(),rows=SCP.tipo==="ret"?ret:SCP.tipo==="dev"?dev:all;
  const ttl=SCP.tipo==="ret"?"Retiradas Programadas":SCP.tipo==="dev"?"Devoluções Programadas":"Retiradas e Devoluções Programadas";
  const stLbl=SCP.st?(SC_STS.find(x=>x[0]===SCP.st)||["",SCP.st])[1]:"Todos";
  return{title:ttl,file:"programacao-"+SCP.tipo,meta:[`Data: ${SCP.data?fd(SCP.data):"Todas as datas"}`,`Status: ${stLbl}`,`Busca: ${SCP.q||"Nenhuma"}`],kpis:[{l:"Retiradas",v:ret.length},{l:"Devoluções",v:dev.length},{l:"Total listado",v:rows.length}],head:["Tipo","Data programada","Horário","Nº","Cliente","Telefone","Peças","Evento","Status atual","Conferência","Falta pagar"],body:rows.map(({tipo,data,hora,r})=>{const c=C(r.cid)||{};return[tipo==="ret"?"Retirada":"Devolução",fd(data),fh(hora)||"—","#"+r.id,c.nome||"—",c.tel||"—",itPlain(r),fd(r.evento),stl(r)[0],chkTxt(r),r.total-r.pago>0?brl(r.total-r.pago):"Quitado"]}),numCols:[]};
}
if(k==="clients"){
  const rows=clientRows();
  return{title:"Lista de Clientes e Contato",file:"clientes-contato",meta:[`Filtro: ${kf==="entrega"?"Entrega pendente":kf==="dev"?"Devolução pendente":"Todos os clientes"}`,`Busca: ${kq||"Nenhuma"}`],kpis:[{l:"Clientes listados",v:rows.length},{l:"Locações vinculadas",v:sm(rows.map(x=>x.rs.length))}],head:["Cliente","Menor de idade","Responsável","CPF","RG","Nascimento","Telefone","E-mail","Endereço","Bairro","Cidade","CEP","Situação","Locações"],body:rows.map(x=>[x.c.nome,x.c.menor?"Sim":"Não",x.c.menor?(x.c.responsavel||"—"):"—",x.c.cpf,x.c.rg||"—",x.c.nasc?fd(x.c.nasc):"—",x.c.tel,x.c.email||"—",fullEnd(x.c)||"—",x.c.bairro||"—",x.c.cidade||"—",x.c.cep||"—",kf?(kf==="entrega"?"Retira ":"Devolve ")+fd(x.dt):"Ativo",x.rs.length]),numCols:[13]};
}
if(k==="hist"){
  const c=C(hid)||{nome:"Cliente",cpf:"",tel:""},rs=RENT.filter(r=>r.cid===c.id).sort((a,b)=>b.evento.localeCompare(a.evento));
  const tot=sm(rs.map(r=>+r.total)),pg=sm(rs.map(r=>Math.min(+r.pago,+r.total)));
  return{title:"Perfil e Histórico · "+c.nome,file:"perfil-cliente-"+(c.id||"0"),meta:[`CPF: ${c.cpf||"—"} · RG: ${c.rg||"—"} · Tel: ${c.tel||"—"}`,`Endereço: ${[c.end,c.bairro,c.cidade,c.cep?"CEP "+c.cep:""].filter(Boolean).join(" · ")||"—"}`],kpis:[{l:"Locações",v:rs.length},{l:"Total contratado",v:brl(tot)},{l:"Pago",v:brl(pg),cls:"ok"},{l:"Saldo a receber",v:brl(Math.max(0,tot-pg)),cls:tot>pg?"bad":""}],head:["Nº","Retirada","Evento","Devolução","Atendente","Itens","Conferência","Ajustes","Total","Pago","Falta","Status"],body:rs.map(r=>["#"+r.id,fd(r.retirada)+(r.retHora?" "+fh(r.retHora):""),fd(r.evento),fd(r.devolucao),r.aend||"—",itPlain(r),chkTxt(r),ajPlain(r.aj).join("; ")||"—",brl(r.total),brl(r.pago),brl(Math.max(0,r.total-r.pago)),stl(r)[0]]),numCols:[8,9,10]};
}
if(k==="ponto"){
  const atdIds=new Set(ATD.map(a=>a.id)),atdNomes=new Set(ATD.map(a=>normTxt(a.nome)));
  const isAtv=p=>p.atdId?atdIds.has(p.atdId):atdNomes.has(normTxt(p.atdNome));
  const base=PONTO.filter(p=>isAtv(p)&&ptInF(p.d,PTF)&&(!PTF.atd||p.atdId===PTF.atd));
  const{res,ord,shifts}=pontoCalc(base),totSec=sm(res.map(x=>x.sec));
  return{title:"Relatório de Controle de Ponto",file:"controle-de-ponto",meta:[`Período: ${fLbl(PTF)}`,"Critério de extras: acima de 220h mensais",`Resumo por atendente: ${res.map(x=>x.nome+" ("+fmtDur(x.sec)+")").join(" · ")||"—"}`],kpis:[{l:"Total líquido",v:fmtDur(totSec)},{l:"Registros",v:ord.length},{l:"Atendentes",v:res.length}],head:["Data","Atendente","Entrada","Almoço","Retorno","Saída","Pausa","Trabalhado","Origem"],body:shifts.map(s=>[fd(s.d),s.atdNome,s.in?s.in.hora:"—",s.lunchIn?s.lunchIn.hora:"—",s.lunchOut?s.lunchOut.hora:"—",s.out?s.out.hora:"Em aberto",s.lunchSec?fmtDur(s.lunchSec):"—",s.dur!=null?fmtDur(s.dur):"—",ptOrig(s)]),numCols:[]};
}
if(k==="stock"){
  const rows=stockRows(),uso=id=>RENT.filter(r=>r.itens.includes(id)&&r.st!=="devolvido").length;
  return{title:"Relatório de Estoque",file:"estoque-pecas",meta:[`Linha: ${stlF==="all"?"Adulto e Infantil":stlF}`,`Categoria: ${stc||"Todas"}`,`Tamanho: ${stsz||"Todos"}`,`Busca: ${stq||"Nenhuma"}`],kpis:[{l:"Peças/modelos",v:rows.length},{l:"Total de unidades",v:sm(rows.map(x=>x.qty))},{l:"Em uso",v:sm(rows.map(x=>uso(x.id)))}],head:["Código","Linha","Peça","Cor / estampa","Tamanho","Qtde","Em uso","Aluguel","Fornecedor"],body:rows.map(x=>[x.cod??"—",x.linha||"Adulto",x.nome,cr(x),x.tam,x.qty,uso(x.id),brl(x.preco),x.forn||"—"]),numCols:[0,5,6,7]};
}
const rows=reqRows();
return{title:"Relatório de Solicitações e Avisos",file:"solicitacoes-e-avisos",meta:[`Exibição: ${reqScope==="solicitacao"?"Somente Solicitações":reqScope==="aviso"?"Somente Avisos":"Solicitações e avisos"}`,`Status: ${rqs||"Todos"}`,`Busca: ${rq||"Nenhuma"}`],kpis:[{l:"Registros",v:rows.length},{l:"Urgentes",v:rows.filter(x=>x.urgente).length,cls:rows.some(x=>x.urgente)?"bad":""},{l:"Solicitações",v:rows.filter(x=>x.kind!=="aviso").length},{l:"Avisos",v:rows.filter(x=>x.kind==="aviso").length}],head:["Nº","Registro","Prioridade","Emissão","Origem","Cliente","Telefone","Contrato","Tipo / Ação","Descrição","Qtde","Prazo","Status","Observações"],body:rows.map(x=>{const c=x.quem?C(x.quem):null,r=reqRent(x);return["#"+x.id,x.kind==="aviso"?"Aviso":"Solicitação",x.urgente?"URGENTE":"Normal",fd(x.em),x.quem?"Cliente":"Loja (uso interno)",c?c.nome:(x.quem?"Cliente removido":"—"),c?(c.tel||"—"):"—",r?"#"+r.id:"—",x.cat,x.desc,x.kind==="aviso"?"—":x.qtd,fd(x.prazo),x.st,x.obs||"—"]}),numCols:[10]};
}

function exportTblCSV(k){const d=getTbl(k);
const cel=v=>{v=v==null?"":String(v);if(/^[=+@]/.test(v)||/^-[^0-9]/.test(v))v="'"+v;return /[;"\n\r]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};
dlf(d.file+"-"+TODAY+".csv","\uFEFF"+[d.head,...d.body].map(l=>l.map(cel).join(";")).join("\r\n"),"text/csv;charset=utf-8");show("Planilha baixada")}

const REQ_ALERT_MS=600000,SYNC_MS=30000;
let NOTIFS=[],notifModalOpen=false,notifFilter="all",notifTab="acts",lastReqAlertAt=0,reqAlertPending=false;
let lastSyncAt=0,syncing=false,refreshPending=false,lastUserAct=Date.now(),bgDraw=false;
["pointerdown","keydown","input","change"].forEach(ev=>document.addEventListener(ev,()=>{lastUserAct=Date.now()},{passive:true}));
const isUserBusy=()=>!LOGGED||document.hidden||adming||!!menu||!!document.querySelector(".ov")||["new","sform","contract","cfg","shist"].includes(view)||(view==="req"&&RF)||["INPUT","TEXTAREA","SELECT"].includes((document.activeElement||{}).tagName)||(Date.now()-lastUserAct<15000);
async function softRefresh(){
  if(syncing||isUserBusy()){if(LOGGED)refreshPending=true;return false}
  syncing=true;
  try{
    const data=await API.loadAll();
    if(!LOGGED)return false;
    if(isUserBusy()){refreshPending=true;return false}
    const sy=window.scrollY;
    applyLoaded(data);
    lastSyncAt=Date.now();
    refreshPending=false;
    bgDraw=true;
    try{draw()}finally{bgDraw=false}
    window.scrollTo(0,sy);
    return true;
  }catch(_){
    return false;
  }finally{
    syncing=false;
  }
}
const isReqOpen=x=>!!x&&!["solicitacao concluida","concluido","concluida","cancelado","cancelada","finalizado","finalizada","excluido","excluida"].includes(normTxt(x.st).trim());
const isReqNotifOpen=n=>{
  if(!n||n.tipo!=="solicitacao")return true;
  if(!n.refId)return false;
  return isReqOpen(REQ.find(z=>z.id===Number(n.refId)));
};
const reqOpenList=()=>REQ.filter(isReqOpen).slice().sort((a,b)=>(b.urgente?1:0)-(a.urgente?1:0)||(a.prazo||"9999").localeCompare(b.prazo||"9999")||b.id-a.id);
const notifSeenKey=()=>"notif_seen_"+(USER_EMAIL||"default");
function updNotifBadge(){
  const seen=stor(notifSeenKey())||"";
  const unread=LOGGED?NOTIFS.filter(n=>n.ts>seen&&isReqNotifOpen(n)).length:0;
  document.querySelectorAll(".nbadge").forEach(el=>{el.hidden=!unread;el.textContent=unread>99?"99+":String(unread)});
}
async function addNotif(n){
  const saved=await API.logNotif(n);
  if(saved){NOTIFS.unshift(saved);if(NOTIFS.length>80)NOTIFS.length=80;updNotifBadge()}
}
async function openNotifs(tab){
  const openN=reqOpenList().length;
  notifTab=tab||(IS_ADMIN&&openN?"open":"acts");
  notifModalOpen=true;
  closeNav();
  if(NOTIFS.length)stor(notifSeenKey(),NOTIFS[0].ts);
  updNotifBadge();
  draw();
  try{
    const[nRows,rRows]=await Promise.all([API.listNotifs(),API.listRequests()]);
    NOTIFS=nRows;REQ=rRows;
    if(NOTIFS.length)stor(notifSeenKey(),NOTIFS[0].ts);
    updNotifBadge();
    if(notifModalOpen)draw();
  }catch(_){}
}
function notifModal(){
  const NT={producao:["Produção","k-p"],retirada:["Retirada","k-r"],devolucao:["Devolução","k-d"],locacao:["Nova locação","k-e"],edicao:["Edição","k-a"],status:["Status","k-p"],pagamento:["Pagamento","k-e"],estoque:["Estoque","k-a"],solicitacao:["Solicitação / Aviso","k-l"]};
  const flts=[["all","Todas"],["prod","Produção"],["rd","Retiradas / Devoluções"],["loc","Locações"],["est","Estoque"],["req","Solicitações e avisos"]];
  const hit=(n,f)=>f==="all"||(f==="prod"?["producao","status","retirada","devolucao"].includes(n.tipo):f==="rd"?["retirada","devolucao"].includes(n.tipo):f==="loc"?["locacao","edicao","status","pagamento"].includes(n.tipo):f==="est"?n.tipo==="estoque":n.tipo==="solicitacao");
  const actNotifs=NOTIFS.filter(isReqNotifOpen);
  const rows=actNotifs.filter(n=>hit(n,notifFilter));
  const openReqs=reqOpenList(),urgN=openReqs.filter(x=>x.urgente).length,solN=openReqs.filter(x=>(x.kind||"solicitacao")!=="aviso").length,avN=openReqs.filter(x=>x.kind==="aviso").length;
  const isOpenTab=notifTab==="open";
  const openBody=openReqs.length?`<div class="nf-sum">${urgN?`<span class="urg-pill">${urgIco} ${urgN} ${urgN===1?"urgente":"urgentes"}</span>`:""}<span><b>${solN}</b> ${solN===1?"solicitação":"solicitações"}</span><span><b>${avN}</b> ${avN===1?"aviso":"avisos"}</span></div><div class="nf-list">${openReqs.map(x=>{const av=x.kind==="aviso",lateP=!!(x.prazo&&x.prazo<TODAY);return`<button type="button" class="nf-card${x.urgente?" urg":lateP?" late":""}" data-nfopen="${x.id}"><div class="nf-top"><span style="display:flex;align-items:center;gap:6px;flex-wrap:wrap"><span class="pill ${av?"k-p":"k-l"}">${av?"Aviso":"Solicitação"} #${x.id}</span><span class="tag ${reqStCls(x.st)}">${esc(x.st)}</span>${urgBadge(x)}</span><span class="mut"${lateP?' style="color:var(--warn);font-weight:600"':""}>${x.prazo?`Prazo: ${fd(x.prazo)}${lateP?" (atrasado)":""}`:`Em ${fd(x.em)}`}</span></div><b>${esc(x.cat)}${x.desc&&x.desc!==x.cat?" — "+esc(x.desc):""}</b><div class="mut">${x.quem?"Cliente: ":"Origem: "}<b>${qwho(x)}</b>${!av?` · Qtde ${x.qtd}`:""}${x.rid?` · Locação #${x.rid}`:""}</div>${x.obs?`<div class="mut">Obs.: ${esc(x.obs)}</div>`:""}</button>`}).join("")}</div>`:'<p class="mut" style="padding:18px 0">Tudo em dia! Nenhuma solicitação ou aviso em aberto no momento.</p>';
  const actsBody=`<div class="tabs" style="margin:0 0 10px">${flts.map(([k,l])=>`<button type="button" data-nflt="${k}" class="${notifFilter===k?"on":""}">${l} (${actNotifs.filter(n=>hit(n,k)).length})</button>`).join("")}</div><div class="nf-list">${rows.map(n=>{const[lb,cl]=NT[n.tipo]||[n.tipo,"k-a"];return`<button type="button" class="nf-it" data-nf="${n.id}"><div class="nf-top"><span class="pill ${cl}">${esc(lb)}</span><span class="mut">${fdt(n.ts)}</span></div><b>${esc(n.titulo)}</b>${n.detalhe?`<div class="mut">${esc(n.detalhe)}</div>`:""}${n.autor?`<div class="mut">Por: <b>${esc(n.autor)}</b></div>`:""}</button>`}).join("")||'<p class="mut" style="padding:14px 0">Nenhuma atividade registrada neste filtro ainda.</p>'}</div>`;
  return `<div class="ov"><div class="chkbox" role="dialog" aria-modal="true" aria-label="${isOpenTab?"Solicitações e avisos em aberto":"Notificações e atividades"}">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><h2>${isOpenTab?"Solicitações e avisos em aberto":"Notificações e atividades"}</h2><div style="display:flex;align-items:center;gap:8px"><button class="btn ghost xs" id="nfref" type="button">Atualizar</button><button class="xb" id="nfclosex" type="button" title="Fechar notificações" aria-label="Fechar notificações"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button></div></div>
    <p class="mut" style="margin:4px 0 10px">${isOpenTab?"Lembrete dos pedidos e avisos que ainda aguardam conclusão no sistema.":"Últimos registros feitos no sistema (retiradas, devoluções, locações, estoque e solicitações e avisos)."}</p>
    <div class="tabs" style="margin:0 0 12px"><button type="button" data-nftab="open" class="${isOpenTab?"on":urgN?"hot":""}">Em aberto (${openReqs.length})${urgN?" ⚠":""}</button><button type="button" data-nftab="acts" class="${!isOpenTab?"on":""}">Atividades (${actNotifs.length})</button></div>
    ${isOpenTab?openBody:actsBody}
    <div class="nf-foot">${IS_ADMIN?'<span class="mut" style="font-size:12px">Lembrete automático a cada 10 min</span>':""}<div style="display:flex;gap:8px;margin-left:auto;flex-wrap:wrap"><button class="btn ghost" id="nfgoreq" type="button">Ver solicitações</button><button class="btn" id="nfclose" type="button">Fechar</button></div></div>
  </div></div>`;
}
let itTabK="";
function draw(){
if(!IS_ADMIN&&(view==="dash"||view==="cfg"||view==="pontoadm"||(view==="sform"&&SF&&SF.id)))view=view==="sform"?"stock":"home";
if(ADMV&&view!==ADMV){ADM.until=0;ADMV=null}
if(view==="dash"||view==="cfg"||view==="pontoadm"){if(!admOK()){const t=view;view=VPREV;adminGate(t)}else if(!bgDraw){ADM.until=Date.now()+9e5;ADMV=view}}
if(view!=="dash"&&view!=="cfg"&&view!=="pontoadm")VPREV=view;
const nv={ponto:"ponto",pontoadm:"ponto",sched:"home",hdet:"home",sales:"home",shist:"stock",dash:"dash",home:"home",agenda:"agenda",list:"list",links:"links",new:"list",contract:"list",clients:"clients",hist:"clients",stock:"stock",sform:"stock",req:"req",cfg:"cfg"}[view];
document.querySelectorAll("nav [data-v]").forEach(b=>{const on=b.dataset.v===nv;b.classList.toggle("on",on);on?b.setAttribute("aria-current","page"):b.removeAttribute("aria-current")});
const m=$("#m");
const cur=view==="ponto"?ponto():view==="pontoadm"?pontoadm():view==="sales"?sales():view==="sched"?sched():view==="hdet"?hdet():view==="dash"?dash():view==="home"?home():view==="agenda"?agenda():view==="list"?list():view==="links"?linksView():view==="clients"?clients():view==="hist"?hist():view==="new"?wiz():view==="stock"?stock():view==="shist"?shist():view==="sform"?sform():view==="req"?reqs():view==="cfg"?cfg():contract(RENT.find(r=>r.id===D.open));
const curTabK=view==="new"?`${tab}|${gtab}|${itLinha}|${sz}|${corF}|${q}`:"";
const itBox=$(".items"),itScr=(itBox&&curTabK&&curTabK===itTabK)?itBox.scrollTop:0;
itTabK=curTabK;
const kbBox=$(".prod-kanban"),kbScr=(kbBox&&view==="home"&&homeTab==="kanban")?kbBox.scrollLeft:0;
const rmBox=$(".rm-body"),rmScr=(rmBox&&rentView&&rentView===rentScrId&&rentTab===rentScrTab)?rmBox.scrollTop:0;
const ae=document.activeElement,keep=ae&&ae.id,pos=ae&&ae.selectionStart;
const mi=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const MI={
  wa:mi('<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>'),
  send:mi('<path d="M22 2 11 13"/><path d="m22 2-7 20-4-9-9-4Z"/>'),
  ready:mi('<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/>'),
  rec:mi('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="m9 15 2 2 4-4"/>'),
  cli:mi('<circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/>'),
  ver:mi('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/>'),
  link:mi('<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>'),
  aj:mi('<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.12 15.88M14.47 14.48 20 20M8.12 8.12 12 12"/>'),
  hist:mi('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/>'),
  edit:mi('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>'),
  pay:mi('<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>'),
  st:mi('<circle cx="12" cy="12" r="9"/><path d="M12 8v4l2.5 2.5"/>'),
  cancel:mi('<circle cx="12" cy="12" r="9"/><path d="m4.9 4.9 14.2 14.2"/>'),
  del:mi('<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M6 6l1 14h10l1-14"/>'),
  chev:'<svg class="m-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
  chk:mi('<path d="m5 12 5 5L20 7"/>'),
  dot:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"></svg>'
};
const mr=menu&&menu.k==="c"?`<div class="menu" style="left:${menu.x}px;top:${menu.y}px"><button data-mc="cli">${MI.cli}<span>Ver perfil</span></button>${IS_ADMIN?`<hr><button data-mc="del" class="dng">${MI.del}<span>Excluir cliente</span></button>`:""}</div>`:menu&&menu.k==="s"?`<div class="menu" style="left:${menu.x}px;top:${menu.y}px"><button data-ms="hist">${MI.aj}<span>Histórico de ajustes</span></button>${IS_ADMIN?`<button data-ms="edit">${MI.edit}<span>Editar peça</span></button><button data-ms="del" class="dng">${MI.del}<span>Excluir</span></button>`:""}</div>`:menu&&menu.k==="r"?`<div class="menu" style="left:${menu.x}px;top:${menu.y}px">${(()=>{const x=REQ.find(z=>z.id===menu.id),c=x&&x.quem?C(x.quem):null;return `<button data-mr="ver">${MI.ver}<span>Ver contrato</span></button><button data-mr="wa" class="m-wa">${MI.wa}<span>WhatsApp</span></button>${c?`<button data-mr="cli">${MI.cli}<span>Perfil do cliente</span></button>`:""}${IS_ADMIN&&x?`<hr>${x.st!=="Cancelado"?`<button data-mr="cancel" class="dng">${MI.cancel}<span>Cancelar</span></button>`:""}<button data-mr="del" class="dng">${MI.del}<span>Excluir</span></button>`:""}`})()}</div>`:menu?`<div class="menu" style="left:${menu.x}px;top:${menu.y}px">${(()=>{const q=RENT.find(r=>r.id===menu.id),cur=(ST.find(z=>z[0]===q.st)||["","Cancelado"])[1],hasOut=!!(q.chk&&q.chk.out)||q.st==="retirado"||q.st==="devolvido",hasIn=!!(q.chk&&q.chk.in)||q.st==="devolvido";return `<button data-wasub class="m-wa" aria-expanded="${menu.waSub?"true":"false"}">${MI.wa}<span>WhatsApp</span>${MI.chev}</button>${menu.waSub?`<div class="m-sub"><button data-mwa="chat">${MI.send}<span>Enviar mensagem</span></button><button data-mwa="pronto">${MI.ready}<span>Pronto para retirada</span></button><button data-mwa="dev">${MI.rec}<span>Comprovante de devolução</span></button></div>`:""}${view!=="hist"?`<button data-m="cli">${MI.cli}<span>Perfil do cliente</span></button>`:""}<button data-m="ver">${MI.ver}<span>Ver contrato</span></button><button data-m="vinc">${MI.link}<span>Visualizar vínculo</span></button><button data-m="ajh">${MI.aj}<span>Histórico de ajustes</span></button><button data-m="edith">${MI.hist}<span>Histórico de edição</span></button><button data-m="edit">${MI.edit}<span>Editar</span></button>${hasOut?`<button data-m="edout">${MI.edit}<span>Editar retirada</span></button>`:""}${hasIn?`<button data-m="edin">${MI.edit}<span>Editar devolução</span></button>`:""}${q.total-q.pago>0?`<button data-m="pay">${MI.pay}<span>Registrar pagamento</span></button>`:""}<hr><button data-sub aria-expanded="${menu.sub?"true":"false"}">${MI.st}<span>Status: ${cur}</span>${MI.chev}</button>${menu.sub?`<div class="m-sub">${ST.filter(([k])=>IS_ADMIN||k!=="cancelado").map(([k,l])=>`<button data-s="${k}" class="${q.st===k?"on":""}">${q.st===k?MI.chk:MI.dot}<span>${l}</span></button>`).join("")}</div>`:""}${hasIn||hasOut?`<hr>${hasIn?`<button data-m="revin" class="dng">${MI.hist}<span>Reverter devolução</span></button>`:`<button data-m="revout" class="dng">${MI.hist}<span>Reverter retirada</span></button>`}`:""}${IS_ADMIN?`<hr>${q.st!=="cancelado"?`<button data-m="cancel" class="dng">${MI.cancel}<span>Cancelar / Estornar</span></button>`:""}<button data-m="del" class="dng">${MI.del}<span>Excluir</span></button>`:""}`})()}</div>`:"";
const dr=del?RENT.find(r=>r.id===del):null;
const md=dr?`<div class="ov"><div class="mod"><h2>Excluir locação #${dr.id}?</h2><p class="mut">${nm(dr)} · evento em ${fd(dr.evento)}. Essa ação não pode ser desfeita.</p><div style="display:flex;gap:8px;justify-content:flex-end"><button class="btn ghost" id="nao">Cancelar</button><button class="btn" id="sim" style="background:var(--warn)">Excluir</button></div></div></div>`:"";
m.innerHTML=cur+(rentView?rentModal():"")+mr+md+(pay?payModal():"")+(cancelM?cancelModal():"")+(postModal?postActionModal():"")+(kShare?kShareModal():"")+(ajView?ajHistModal(ajView):"")+(editView?editHistModal(editView):"")+(itemsView?itemsModal(itemsView):"")+(qaReq?qaReqModal():"")+(cEdit?cEditModal():"")+(ptEdit?ptEditModal():"")+(notifModalOpen?notifModal():"")+(toast?`<div class="toast ${toastCls||""}" role="status">${toast}${toastU?'<button data-undo>Desfazer</button>':""}</div>`:"");updNotifBadge();bind();
rentScrId=rentView;rentScrTab=rentTab;
if(kbScr){const kb=$(".prod-kanban");if(kb)kb.scrollLeft=kbScr}
if(rmScr){const rb=$(".rm-body");if(rb)rb.scrollTop=rmScr}
if(itScr){const b=$(".items");if(b)b.scrollTop=itScr}
const mn=$(".menu");if(mn&&menu){const h=mn.offsetHeight,w=mn.offsetWidth;let y=menu.y;if(y+h>innerHeight-8)y=menu.t-h-4>=8?menu.t-h-4:Math.max(8,innerHeight-h-8);mn.style.top=y+"px";if(menu.x+w>innerWidth-8)mn.style.left=Math.max(8,innerWidth-w-8)+"px"}
if(pay&&!(document.activeElement&&document.activeElement.closest&&document.activeElement.closest(".mod"))){const pi=$("#pv");if(pi)pi.focus()}
if(keep){const e=document.getElementById(keep);if(e&&e.tagName==="INPUT"&&!["date","number","time"].includes(e.type)){e.focus();try{e.setSelectionRange(pos,pos)}catch(_){}}}}

function bind(){
const on=(s,f)=>document.querySelectorAll(s).forEach(e=>e.onclick=()=>f(e));
const numOnly=id=>{const el=$(id);if(el)el.oninput=()=>{el.value=el.value.replace(/\D/g,"")}};
on("[data-go]",e=>go(e.dataset.go));
on("[data-new]",()=>newR());
on("[data-newc]",e=>newR(C(+e.dataset.newc)));
on("[data-back]",()=>go(back||"list"));
on("[data-ed]",e=>startEdit(+e.dataset.ed));
document.querySelectorAll("[data-h]").forEach(b=>b.onclick=e=>{e.stopPropagation();goCli(+b.dataset.h)});
on("[data-hback]",()=>{if(hback&&hback.v==="contract"&&hback.open){D={open:hback.open};view="contract";draw();window.scrollTo(0,0)}else go((hback&&hback.v)||"clients")});
on("[data-id-open]",e=>openC(+e.dataset.idOpen));
document.querySelectorAll("[data-itview]").forEach(b=>b.onclick=e=>{e.stopPropagation();itemsView=+b.dataset.itview;menu=null;draw()});
if(itemsView){
  on("#itmclose",()=>{itemsView=null;draw()});
  on("#itmclosex",()=>{itemsView=null;draw()});
  on("#itmcon",()=>{const id=itemsView;itemsView=null;openC(id)});
  on("#itmedout",()=>{const r=RENT.find(x=>x.id===itemsView);itemsView=null;draw();if(r)chkMore(r,"out")});
  on("#itmchkout",()=>{const r=RENT.find(x=>x.id===itemsView);itemsView=null;if(r)setSt(r,"retirado")});
}
on("#cedit",()=>{const c=C(hid);if(c){cEdit={...c,err:""};draw()}});
on("#cecancel",()=>{cEdit=null;draw()});
const cfm={cpf:maskCPF,tel:maskTel,cep:maskCEP,rg:maskRG};
on("[data-cemen]",e=>{cEdit.menor=e.dataset.cemen==="1";if(!cEdit.menor)cEdit.responsavel="";draw();if(cEdit.menor){const el=$('[data-ce="responsavel"]');if(el)el.focus()}});
document.querySelectorAll("[data-ce]").forEach(i=>{const k=i.dataset.ce;i.oninput=()=>{if(cfm[k])i.value=cfm[k](i.value);cEdit[k]=i.value;if(k==="cep")buscaCEP(i.value,v=>{if(v.end){cEdit.end=v.end;$('[data-ce="end"]').value=v.end}if(v.bairro){cEdit.bairro=v.bairro;$('[data-ce="bairro"]').value=v.bairro}if(v.cidade){cEdit.cidade=v.cidade;$('[data-ce="cidade"]').value=v.cidade}},$('[data-ce="numero"]'))};i.onchange=()=>{if(cfm[k])i.value=cfm[k](i.value);cEdit[k]=i.value}});
on("#cesave",()=>busyRun("#cesave",async()=>{const n=(cEdit.nome||"").trim();if(!n){cEdit.err="Informe o nome do cliente.";return draw()}if(n.split(/\s+/).length<2){cEdit.err="Informe o nome completo (nome e sobrenome).";return draw()}const menor=!!cEdit.menor,resp=(cEdit.responsavel||"").trim();if(menor){if(!resp){cEdit.err="Informe o nome completo do responsável pelo menor.";return draw()}if(resp.split(/\s+/).length<2){cEdit.err="Informe o nome completo do responsável (nome e sobrenome).";return draw()}}const cpfd=(cEdit.cpf||"").replace(/\D/g,"");if(cpfd.length!==11){cEdit.err="CPF obrigatório: digite os 11 números.";return draw()}const teld=(cEdit.tel||"").replace(/\D/g,"");if(teld.length<10){cEdit.err="Telefone obrigatório: digite DDD + número.";return draw()}const email=(cEdit.email||"").trim();if(email&&!/^\S+@\S+\.\S+$/.test(email)){cEdit.err="E-mail inválido.";return draw()}const end=(cEdit.end||"").trim();if(!end){cEdit.err="Endereço obrigatório: informe a rua/avenida.";return draw()}const numeroEdit=(cEdit.numero||"").trim();if(!numeroEdit){cEdit.err="Número do endereço obrigatório.";return draw()}const cepd=(cEdit.cep||"").replace(/\D/g,"");if(cepd.length&&cepd.length!==8){cEdit.err="CEP inválido: digite os 8 números ou deixe em branco.";return draw()}if(cEdit.nasc&&cEdit.nasc>TODAY){cEdit.err="Data de nascimento não pode ser futura.";return draw()}const dup=findDupCli(n,cpfd,teld,cEdit.id);if(dup){cEdit.err=`Já existe outro cliente cadastrado com esses dados (${dup.nome}).`;return draw()}const saved=await API.updateClient(cEdit.id,{nome:n,cpf:cEdit.cpf.trim(),rg:(cEdit.rg||"").trim(),nasc:cEdit.nasc||"",tel:cEdit.tel.trim(),email,cep:(cEdit.cep||"").trim(),end,numero:(cEdit.numero||"").trim(),bairro:(cEdit.bairro||"").trim(),cidade:(cEdit.cidade||"").trim(),menor,responsavel:menor?resp:""});const cc=C(cEdit.id);if(cc)Object.assign(cc,saved);cEdit=null;show("Dados do cliente atualizados")}));
document.querySelectorAll(".act").forEach(b=>b.onclick=e=>{e.stopPropagation();const r=b.getBoundingClientRect();menu={id:b.dataset.k==="s"?b.dataset.a:+b.dataset.a,k:b.dataset.k,x:Math.max(8,r.right-236),y:r.bottom+4,t:r.top,sub:false,waSub:false};draw()});
on("[data-m]",e=>{const id=menu.id,a=e.dataset.m,r=RENT.find(x=>x.id===id);menu=null;if(a==="cli"){if(r)goCli(r.cid)}else if(a==="ver")openC(id);else if(a==="vinc"){const ch=getChainForRental(id);if(!ch){draw();return show("Locação sem vínculo.")}LK_FOCUS=id;LK_DATE="";LK_Q="";LK_COR="";go("links");setTimeout(()=>{const el=document.querySelector(`[data-lknode="${id}"]`);if(el)el.scrollIntoView({behavior:"smooth",block:"center",inline:"center"})},60)}else if(a==="edit")startEdit(id);else if(a==="edout"){draw();if(r)chkMore(r,"out")}else if(a==="edin"){draw();if(r)chkMore(r,"in")}else if(a==="revout"){draw();if(r)revertChk(r,"out")}else if(a==="revin"){draw();if(r)revertChk(r,"in")}else if(a==="pay")openPay(id);else if(a==="ajh"){ajView=id;draw()}else if(a==="edith"){editView=id;draw()}else if(a==="wa"){const u=wa(C(r.cid),wmsg(r));if(u==="#semtel")show("Cliente sem telefone cadastrado");else{draw();window.open(u,"_blank","noopener")}}else if(a==="cancel"){draw();openCancelModal(id)}else{draw();delRental(id)}});
on("[data-mc]",e=>{const id=menu.id,a=e.dataset.mc;menu=null;if(a==="cli")goCli(id);else{draw();delClient(id)}});
on("#cdel",()=>delClient(hid));
on("#cdelr",()=>delRental(D.open));
if(cancelM){
  const rC=RENT.find(x=>x.id===cancelM.id);
  const cmDt=$("#cm-dt"),cmEst=$("#cm-est"),cmVal=$("#cm-val"),cmMet=$("#cm-met"),cmMot=$("#cm-mot"),cmPin=$("#cm-pin");
  if(cmDt)cmDt.onchange=()=>{cancelM.data=cmDt.value||TODAY};
  if(cmEst)cmEst.onchange=()=>{cancelM.estorno=cmEst.checked;draw()};
  if(cmVal)cmVal.oninput=()=>{cancelM.valor=cmVal.value};
  if(cmMet)cmMet.onchange=()=>{cancelM.metodo=cmMet.value};
  if(cmMot)cmMot.oninput=()=>{cancelM.motivo=cmMot.value};
  if(cmPin)cmPin.oninput=()=>{cmPin.value=cmPin.value.replace(/\D/g,"");cancelM.pin=cmPin.value};
  on("#cm-no",()=>{cancelM=null;draw()});
  on("#cm-ok",()=>busyRun("#cm-ok",async()=>{
    if(!IS_ADMIN)return show("Apenas a administração pode cancelar locações.");
    const v=(cancelM.pin||"").trim();
    if(!/^\d{4,6}$/.test(v)){cancelM.err="Digite o PIN da administração (4 a 6 números).";return draw()}
    if(Date.now()<pinLock){cancelM.err="Muitas tentativas. Aguarde alguns segundos.";return draw()}
    const valEst=cancelM.estorno?parseFloat(cancelM.valor||"0"):0;
    if(cancelM.estorno&&(!(valEst>=0)||valEst>rC.pago+.001)){cancelM.err="Valor estornado inválido (máximo pago: "+brl(rC.pago)+").";return draw()}
    const valid=await API.verifyAdminPin(v);
    if(!valid){if(++pinFails>=5){pinLock=Date.now()+30000;pinFails=0}cancelM.err="PIN incorreto.";cancelM.pin="";return draw()}
    pinFails=0;
    const info={data:cancelM.data||TODAY,estorno:!!cancelM.estorno&&valEst>0,valorEstorno:cancelM.estorno?valEst:0,metodoEstorno:cancelM.estorno?cancelM.metodo:"",motivo:(cancelM.motivo||"").trim(),por:"Administração",ts:new Date().toISOString()};
    const nextEH=addEditLog({...rC},"Administração","Cancelamento da locação",[info.estorno?`Estorno de ${brl(info.valorEstorno)} (${info.metodoEstorno||"Pix"})`:"Sem estorno (valor retido)",info.motivo?"Motivo: "+info.motivo:""].filter(Boolean));
    await API.cancelRental(rC.id,info,nextEH);
    rC.st="cancelado";rC.cancel=info;rC.editHist=nextEH;purgeAj(rC.id);
    await addNotif({tipo:"status",titulo:`Locação cancelada · #${rC.id}`,detalhe:`${(C(rC.cid)||{}).nome||"Cliente"}${info.estorno?" · Estorno "+brl(info.valorEstorno):""}`,autor:"Administração",refId:rC.id});
    cancelM=null;
    show(info.estorno?`Locação #${rC.id} cancelada com estorno de ${brl(info.valorEstorno)}`:"Locação #"+rC.id+" cancelada");
  }));
}
if(postModal){
  on("#pmclose",()=>{postModal=null;draw()});
  on("#pmwa",()=>{
    const r=RENT.find(x=>x.id===postModal.id);if(!r)return;
    const msg=postModal.kind==="devolucao"?renderWaMsg(MSG_TPL.devolucao,r):renderWaMsg(MSG_TPL.locacao,r);
    const u=wa(C(r.cid),msg);postModal=null;draw();
    if(u==="#semtel")return show("Cliente sem telefone cadastrado");
    window.open(u,"_blank","noopener");
  });
  on("#pmpdf",async()=>{
    const r=RENT.find(x=>x.id===postModal.id);postModal=null;draw();
    if(!r)return;
    const w=$("#wpdf");if(w)w.click();
  });
}
on("[data-s]",e=>{const r=RENT.find(x=>x.id===menu.id),k=e.dataset.s;menu=null;draw();setSt(r,k)});
on("[data-eye]",e=>{const id=+e.dataset.eye;if(!RENT.find(x=>x.id===id))return;rentView=id;rentTab="cli";rentExp=new Set([id]);menu=null;draw()});
if(rentView){
  on("#rmclosex",()=>{rentView=null;draw()});
  on("[data-rmt]",e=>{rentTab=e.dataset.rmt;draw()});
  on("[data-rmexp]",e=>{const id=+e.dataset.rmexp;rentExp.has(id)?rentExp.delete(id):rentExp.add(id);draw()});
  on("[data-resnext]",e=>{
    const[ridS,sid]=e.dataset.resnext.split(":");
    const rx=RENT.find(z=>z.id===+ridS),sx=STOCK.find(s=>s.id===sid);
    if(!rx||!sx)return;
    newR(null,{itens:[sx.id],suitLinks:[{rid:rx.id,cid:rx.cid,stockId:sx.id}],lkOpen:true,tab:sx.cat,linha:sx.linha||"Adulto"});
    show(`${sx.nome} pré-selecionado e vinculado à locação #${rx.id}`);
  });
}
document.querySelectorAll("[data-ss]").forEach(x=>x.onchange=()=>{const r=RENT.find(z=>z.id===+x.dataset.ss);setSt(r,x.value)});
on("[data-hometab]",e=>{homeTab=e.dataset.hometab;draw()});
on("[data-hm]",e=>{HM.modo=e.dataset.hm;HM.data="";draw()});
on("#hmurg",()=>{HM.urgOnly=!HM.urgOnly;draw()});
on("[data-kshare]",e=>{menu=null;const r=RENT.find(x=>x.id===+e.dataset.kshare);if(!r)return;kShare={id:r.id,txt:cardShareTxt(r)};draw()});
if(kShare){
  const kst=$("#ks-txt");if(kst)kst.oninput=()=>{kShare.txt=kst.value};
  on("#ksclose",()=>{kShare=null;draw()});
  on("#ksclosex",()=>{kShare=null;draw()});
  on("#kscopy",async()=>{try{await navigator.clipboard.writeText(kShare.txt);show("Texto copiado!")}catch(_){const el=$("#ks-txt");if(el){el.select();document.execCommand("copy");show("Texto copiado!")}}});
  on("#ksother",async()=>{try{await navigator.share({title:"Locação #"+kShare.id,text:kShare.txt});kShare=null;draw()}catch(err){if(err&&err.name!=="AbortError")show("Não foi possível abrir o compartilhamento")}});
  on("#kswa",()=>{const txt=kShare.txt;kShare=null;draw();window.open("https://wa.me/?text="+encodeURIComponent(txt),"_blank","noopener")});
  on("#kscli",()=>{const r=RENT.find(x=>x.id===kShare.id),c=r?C(r.cid):null,u=wa(c,kShare.txt);if(u==="#semtel")return show("Cliente sem telefone cadastrado");kShare=null;draw();window.open(u,"_blank","noopener")});
}
on("[data-pturg]",async e=>{
  const rid=+e.dataset.pturg,r=RENT.find(x=>x.id===rid);if(!r)return;
  const nextUrg=!isProdUrg(r),nextPT={...(r.prodTasks||{}),_urg:nextUrg};
  const nextEH=addEditLog({...r},IS_ADMIN?"Administração":(r.atend||"Atendimento"),nextUrg?"Marcada como urgente":"Urgência removida",[nextUrg?"Prioridade urgente ativada no Kanban":"Prioridade urgente desativada"]);
  try{
    await API.updateRentalProdTasks(r.id,nextPT,nextEH);
    r.prodTasks=nextPT;r.editHist=nextEH;
    await addNotif({tipo:"producao",titulo:`${nextUrg?"Urgência ativada na produção":"Urgência removida na produção"} · #${r.id}`,detalhe:`${(C(r.cid)||{}).nome||"Cliente"} · ${(PROD_COLS.find(z=>z[0]===r.st)||["",r.st])[1]}`,autor:IS_ADMIN?"Administração":(r.atend||"Atendimento"),refId:r.id});
    draw();
    show(nextUrg?`Locação #${r.id} marcada como URGENTE e movida para o topo`:`Urgência desativada em #${r.id}`);
  }catch(err){show(err.message)}
});
on("#hmdtclr",()=>{HM.data="";draw()});
on("#hmqclr",()=>{if(HM.q){HM.q="";draw()}const el=$("#hmq");if(el)el.focus()});
const hmdt=$("#hmdt");
if(hmdt){
  hmdt.oninput=()=>{hmdt.value=maskDT(hmdt.value);const iso=brToIso(hmdt.value);if(iso){HM.data=iso;draw()}else if(hmdt.value===""){HM.data="";draw()}};
  hmdt.onblur=()=>{if(hmdt.value&&!brToIso(hmdt.value)){show("Data inválida: use o formato dd/mm/aaaa");hmdt.value=HM.data?fd(HM.data):""}};
}
const hmdtp=$("#hmdtp");
if(hmdtp){
  hmdtp.onclick=()=>{try{hmdtp.showPicker&&hmdtp.showPicker()}catch(_){}};
  hmdtp.onchange=()=>{HM.data=hmdtp.value||"";draw()};
}
const hmq=$("#hmq");if(hmq)hmq.oninput=()=>{HM.q=hmq.value;draw()};
const hmst=$("#hmst");if(hmst)hmst.onchange=()=>{HM.st=hmst.value;draw()};
if(view==="home"&&homeTab==="kanban"){
  let pDragId=null;
  document.querySelectorAll("[data-pkdrag]").forEach(c=>{
    c.ondragstart=e=>{pDragId=+c.dataset.pkdrag;c.classList.add("dragging");e.dataTransfer.effectAllowed="move";e.dataTransfer.setData("text/plain",String(pDragId))};
    c.ondragend=()=>{pDragId=null;c.classList.remove("dragging");document.querySelectorAll(".kcol.drag-over").forEach(x=>x.classList.remove("drag-over"))};
  });
  document.querySelectorAll("[data-pkdrop]").forEach(col=>{
    col.ondragover=e=>{e.preventDefault();col.classList.add("drag-over")};
    col.ondragleave=e=>{if(!col.contains(e.relatedTarget))col.classList.remove("drag-over")};
    col.ondrop=e=>{
      e.preventDefault();col.classList.remove("drag-over");
      const id=pDragId||+e.dataTransfer.getData("text/plain"),stNew=col.dataset.pkdrop,r=RENT.find(z=>z.id===id);
      if(!r||r.st===stNew)return;
      setSt(r,stNew);
    };
  });
}
on("[data-pted]",e=>{ptEditingId=+e.dataset.pted;draw()});
on("[data-ptedcan]",()=>{ptEditingId=null;draw()});
document.querySelectorAll("[data-ptasg]").forEach(sel=>sel.onchange=async()=>{
  const rid=+sel.dataset.ptasg,r=RENT.find(x=>x.id===rid);if(!r)return;
  const aid=sel.value,a=ATD.find(x=>x.id===aid);
  if(!aid||!a)return;
  const oldT=(r.prodTasks||{})[r.st];
  const stLbl=(PROD_COLS.find(z=>z[0]===r.st)||["",r.st])[1];
  const pin=await askPin({
    title:"PIN de "+a.nome,
    sub:`Confirme seu PIN de 4 números para assumir "${stLbl}" na locação #${r.id}.`,
    check:v=>API.verifyAttendantPin(a.id,v)
  });
  if(!pin){sel.value="";ptEditingId=null;return draw()}
  const nextPT={...(r.prodTasks||{})};
  nextPT[r.st]={atdId:a.id,atdNome:a.nome,ts:new Date().toISOString(),by:a.nome};
  const mud=oldT&&oldT.atdNome?[`${stLbl}: ${oldT.atdNome} → ${a.nome}`]:[`${stLbl}: ${a.nome}`];
  ;const nextEH=addEditLog({...r},a.nome,oldT?"Responsável alterada na produção":"Responsável atribuída na produção",mud);
  try{
    await API.updateRentalProdTasks(r.id,nextPT,nextEH);
    r.prodTasks=nextPT;r.editHist=nextEH;ptEditingId=null;
    draw();
    show(oldT?`Responsável alterada para ${a.nome} em ${stLbl}`:`${a.nome} assumiu ${stLbl}`);
  }catch(err){sel.value="";ptEditingId=null;draw();show(err.message)}
})
on("[data-ptclr]",async e=>{
  if(!IS_ADMIN)return show("Apenas a administração pode excluir a tarefa atribuída.");
  const[ridS,stKey]=e.dataset.ptclr.split(":"),r=RENT.find(x=>x.id===+ridS);if(!r||!(r.prodTasks&&r.prodTasks[stKey]))return;
  const nextPT={...(r.prodTasks||{})},oldNome=nextPT[stKey].atdNome||"Responsável";
  delete nextPT[stKey];
  if(stKey==="prep"){delete nextPT.ajuste;delete nextPT.externo}
  if(stKey==="lavagem"){delete nextPT.passagem}
  const stLbl=(PROD_COLS.find(z=>z[0]===stKey)||["",stKey])[1];
  const nextEH=addEditLog({...r},"Administração","Responsável removida da produção",[`${stLbl}: ${oldNome} removida`]);
  try{
    await API.updateRentalProdTasks(r.id,nextPT,nextEH);
    r.prodTasks=nextPT;r.editHist=nextEH;
    await addNotif({tipo:"producao",titulo:`Responsável removida da produção · #${r.id}`,detalhe:`${(C(r.cid)||{}).nome||"Cliente"} · ${stLbl} (${oldNome})`,autor:"Administração",refId:r.id});
    draw();
    show(`Responsável removida de ${stLbl}`);
  }catch(err){show(err.message)}
});
on("[data-hmf]",e=>{HMF.modo=e.dataset.hmf;HMF.data="";draw()});
on("#hmfdtclr",()=>{HMF.data="";draw()});
const hmfdt=$("#hmfdt");
if(hmfdt){
  hmfdt.oninput=()=>{hmfdt.value=maskDT(hmfdt.value);const iso=brToIso(hmfdt.value);if(iso){HMF.data=iso;draw()}else if(hmfdt.value===""){HMF.data="";draw()}};
  hmfdt.onblur=()=>{if(hmfdt.value&&!brToIso(hmfdt.value)){show("Data inválida: use o formato dd/mm/aaaa");hmfdt.value=HMF.data?fd(HMF.data):""}};
}
const hmfdtp=$("#hmfdtp");
if(hmfdtp){
  hmfdtp.onclick=()=>{try{hmfdtp.showPicker&&hmfdtp.showPicker()}catch(_){}};
  hmfdtp.onchange=()=>{HMF.data=hmfdtp.value||"";draw()};
}
if(view==="home"&&IS_ADMIN&&homeTab==="metrics"){
  const tip=$("#prodtip"),cbox=$(".prod-chart-box");
  const showTip=(el,ev)=>{
    if(!tip)return;
    const tx=el.dataset.tip;if(!tx)return;
    tip.textContent=tx;tip.hidden=false;
    const r=tip.getBoundingClientRect(),x=ev?Math.min(ev.clientX+12,innerWidth-r.width-10):Math.max(10,(innerWidth-r.width)/2),y=ev?Math.max(10,ev.clientY-r.height-12):80;
    tip.style.left=x+"px";tip.style.top=y+"px";
  };
  const hideTip=()=>{if(tip)tip.hidden=true;if(cbox){cbox.classList.remove("hl");cbox.querySelectorAll("rect[data-seg].on").forEach(r=>r.classList.remove("on"))}};
  document.querySelectorAll(".prod-sec [data-tip]").forEach(el=>{
    el.onmouseenter=ev=>{
      showTip(el,ev);
      const k=el.dataset.tone||el.dataset.seg;
      if(cbox&&k){cbox.classList.add("hl");cbox.querySelectorAll(`rect[data-seg="${k}"]`).forEach(r=>r.classList.add("on"))}
    };
    el.onmousemove=ev=>showTip(el,ev);
    el.onmouseleave=hideTip;
  });
}
document.querySelectorAll(".wa").forEach(a=>a.onclick=e=>{e.stopPropagation();if(a.getAttribute("href")==="#semtel"){e.preventDefault();show("Cliente sem telefone cadastrado")}});
document.querySelectorAll("[data-pay]").forEach(b=>b.onclick=e=>{e.stopPropagation();openPay(+b.dataset.pay)});
document.querySelectorAll("[data-payplan]").forEach(b=>b.onclick=e=>{e.stopPropagation();const[rid,idx]=b.dataset.payplan.split(":");openPay(+rid,+idx)});
on("[data-ajm]",e=>{menu=null;ajView=+e.dataset.ajm;draw()});
on("#ajclose",()=>{ajView=null;draw()});
on("#ajedit",()=>{const id=ajView;ajView=null;startEdit(id)});
on("[data-ehm]",e=>{editView=+e.dataset.ehm;draw()});
on("#ehclose",()=>{editView=null;draw()});
on("#ehedit",()=>{const id=editView;editView=null;startEdit(id)});
on("[data-tcsv]",e=>exportTblCSV(e.dataset.tcsv));
on("[data-tpdf]",()=>{document.body.classList.add("tpdf");const off=()=>document.body.classList.remove("tpdf");window.addEventListener("afterprint",off,{once:true});try{window.print()}finally{setTimeout(off,1500)}});
on("[data-undo]",()=>{const u=toastU;toast="";toastU=null;if(u)u();draw()});
const pmI=$("#pm");if(pmI)pmI.onchange=()=>{pay.m=pmI.value;if(pay.m!=="Crédito")delete pay.n;draw()};const pnI=$("#pn");if(pnI)pnI.onchange=()=>{pay.n=+pnI.value};
const pvI=$("#pv");if(pvI)pvI.oninput=()=>{pay.v=pvI.value};
const pdI=$("#pd");if(pdI)pdI.onchange=()=>{pay.d=pdI.value};
on("#pcan",()=>{pay=null;draw()});
on("#pok",()=>busyRun("#pok",async()=>{const r=RENT.find(x=>x.id===pay.id),f=r.total-r.pago,v=+pay.v;
if(!(v>0)){pay.err="Informe um valor maior que zero.";return draw()}
if(v>f+.001){pay.err="O valor passa do que falta pagar ("+brl(f)+").";return draw()}
const nextPlan=Array.isArray(r.pgsPlan)?r.pgsPlan.map(x=>({...x})):[];
if(pay.planIdx!=null&&nextPlan[pay.planIdx]){
  const cur=nextPlan[pay.planIdx];
  if(v<+cur.v-0.001)cur.v=+(+cur.v-v).toFixed(2);
  else nextPlan.splice(pay.planIdx,1);
}else if(nextPlan.length){
  let rem=v;
  for(let i=0;i<nextPlan.length&&rem>0.001;){
    const cv=+nextPlan[i].v||0;
    if(rem>=cv-0.001){rem-=cv;nextPlan.splice(i,1)}
    else{nextPlan[i].v=+(cv-rem).toFixed(2);rem=0;i++}
  }
}
const oldPago=r.pago,nextEH=addEditLog({...r},IS_ADMIN?"Administração":(r.atend||"Atendimento"),"Pagamento registrado",[`${pay.m}${NP(pay.n)} ${brl(v)} (${fd(pay.d||TODAY)})`,`Pago: ${brl(oldPago)} → ${brl(Math.min(r.total,oldPago+v))}`]);
const upd=await API.addPayment(r.id,{m:pay.m,v,d:pay.d||TODAY,n:pay.m==="Crédito"?(+pay.n||1):1},nextEH,nextPlan);Object.assign(r,upd);
await addNotif({tipo:"pagamento",titulo:`Pagamento registrado · #${r.id}`,detalhe:`${(C(r.cid)||{}).nome||"Cliente"} · ${pay.m} ${brl(v)}`,autor:IS_ADMIN?"Administração":(r.atend||"Atendimento"),refId:r.id});
const q=r.total-r.pago<=.001;pay=null;show(q?"Pagamento registrado: locação quitada":"Pagamento de "+brl(v)+" registrado")}));
on("[data-sn]",()=>startS(null,true));
document.querySelectorAll("[data-sub]").forEach(b=>b.onclick=e=>{e.stopPropagation();menu.sub=!menu.sub;menu.waSub=false;draw()});
document.querySelectorAll("[data-wasub]").forEach(b=>b.onclick=e=>{e.stopPropagation();menu.waSub=!menu.waSub;menu.sub=false;draw()});
on("[data-mwa]",async e=>{
  const id=menu.id,kind=e.dataset.mwa;menu=null;
  const r=RENT.find(x=>x.id===id);if(!r)return draw();
  const c=C(r.cid);
  if(kind==="chat"){
    const n=(c&&c.nome?c.nome.split(" ")[0]:"");
    const u=wa(c,n?`Olá, ${n}!`:"Olá!");
    if(u==="#semtel")return show("Cliente sem telefone cadastrado");
    draw();
    window.open(u,"_blank","noopener");
    return;
  }
  if(kind==="pronto"){
    const n=(c&&c.nome?c.nome.split(" ")[0]:"cliente"),hr=r.retHora?" às "+fh(r.retHora):"";
    const msg=`Olá, ${n}! Seu terno está pronto para retirada em ${fd(r.retirada)}${hr}.`;
    const u=wa(c,msg);
    if(u==="#semtel")return show("Cliente sem telefone cadastrado");
    draw();
    window.open(u,"_blank","noopener");
    return;
  }
  const msg=devWaMsg(r);
  const u=wa(c,msg);
  if(u==="#semtel")return show("Cliente sem telefone cadastrado");
  draw();
  show("Gerando o PDF do comprovante…");
  try{
    const blob=await makeReturnPdf(r),fname="Comprovante-Devolucao-May-Ternos-"+r.id+".pdf";
    const f=new File([blob],fname,{type:"application/pdf"});
    if(navigator.canShare&&navigator.canShare({files:[f]})&&/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)){
      await navigator.share({files:[f],text:msg,title:"Comprovante de devolução "+r.id});
      return;
    }
    const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=fname;document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href),4000);
    window.open(u,"_blank","noopener");
    show("PDF baixado! Anexe o arquivo na conversa do WhatsApp.");
  }catch(err){
    if(err&&err.name==="AbortError")return;
    show("Não foi possível gerar o PDF do comprovante");
  }
});
on("[data-rn]",()=>{RF=true;rkind=reqScope==="aviso"?"aviso":"solicitacao";rwho=0;rrid=0;draw()});on("#rcan",()=>{RF=false;draw()});
numOnly("#rt2");
const rri=$("#rrid");if(rri)rri.onchange=()=>{rrid=+rri.value};
const rkd=$("#rkind");if(rkd)rkd.onchange=()=>{rkind=rkd.value;if(rkind==="aviso"&&!rwho)rwho=0;draw()};
const rsc=$("#rqscope");if(rsc)rsc.onchange=()=>{reqScope=rsc.value;rqs="";draw()};
const rurg=$("#rurg");if(rurg)rurg.onchange=()=>{const lb=rurg.closest(".req-urg-chk");if(lb)lb.classList.toggle("on",rurg.checked)};
on("[data-rqv]",e=>{reqView=e.dataset.rqv;draw()});
if(view==="req"&&reqView==="kanban"&&IS_ADMIN){
  let dragId=null;
  document.querySelectorAll("[data-kdrag]").forEach(c=>{
    c.ondragstart=e=>{dragId=+c.dataset.kdrag;c.classList.add("dragging");e.dataTransfer.effectAllowed="move";e.dataTransfer.setData("text/plain",String(dragId))};
    c.ondragend=()=>{dragId=null;c.classList.remove("dragging");document.querySelectorAll(".kcol.drag-over").forEach(x=>x.classList.remove("drag-over"))};
  });
  document.querySelectorAll("[data-kdrop]").forEach(col=>{
    col.ondragover=e=>{e.preventDefault();col.classList.add("drag-over")};
    col.ondragleave=e=>{if(!col.contains(e.relatedTarget))col.classList.remove("drag-over")};
    col.ondrop=async e=>{
      e.preventDefault();col.classList.remove("drag-over");
      const id=dragId||+e.dataTransfer.getData("text/plain"),stNew=col.dataset.kdrop,kCol=col.dataset.kkind,r=REQ.find(z=>z.id===id);
      if(!r||r.st===stNew||(kCol&&(r.kind||"solicitacao")!==kCol))return;
      const old=r.st;r.st=stNew;draw();
      try{await API.updateRequestStatus(r.id,stNew);await addNotif({tipo:"solicitacao",titulo:`${r.kind==="aviso"?"Aviso":"Solicitação"} #${r.id} → ${stNew}`,detalhe:`${r.cat} — ${r.desc}`,autor:"Administração",refId:r.id});show((r.kind==="aviso"?"Aviso #":"Solicitação #")+r.id+": "+stNew)}
      catch(err){r.st=old;draw();show(err.message)}
    };
  });
}
on("#rsave",()=>busyRun("#rsave",async()=>{
  const k=$("#rkind")?$("#rkind").value:"solicitacao",obs=$("#ro").value.trim(),urg=!!($("#rurg")&&$("#rurg").checked),er=$("#rerr");
  if($("#rws").value!==rwl()){er.textContent="Escolha o solicitante na lista de resultados.";return}
  let cat,desc,qtd,st;
  if(k==="aviso"){
    const acao=$("#racao")?$("#racao").value:"";
    const dTxt=$("#rd")?$("#rd").value.trim():"";
    if(!acao&&!dTxt&&!obs){er.textContent="Selecione uma ação/tarefa ou informe os detalhes do aviso.";return}
    cat=acao||"Ação / Tarefa";
    desc=dTxt||obs||acao;
    qtd=1;
    st="A fazer";
  }else{
    desc=$("#rd").value.trim();
    qtd=parseInt($("#rt2").value);
    if(!desc){er.textContent="Descreva a peça solicitada (modelo, cor, tamanho).";return}
    if(!(qtd>=1)){er.textContent="A quantidade precisa ser pelo menos 1.";return}
    cat=$("#rc").value;
    st="Pendente";
  }
  const item=await API.createRequest({kind:k,quem:rwho,rid:rwho&&rrid?rrid:null,cat,desc,qtd,obs,prazo:$("#rp").value,urgente:urg,st,em:TODAY});
  REQ.unshift(item);RF=false;
  const lbl=k==="aviso"?"aviso":"solicitação";
  await addNotif({tipo:"solicitacao",titulo:`${urg?"[URGENTE] ":""}Novo(a) ${lbl} #${item.id}`,detalhe:`${item.cat} — ${item.desc} (${item.quem?((C(item.quem)||{}).nome||"Cliente"):"Loja"})`,autor:IS_ADMIN?"Administração":"Atendimento",refId:item.id});
  show(urg?(k==="aviso"?"Aviso URGENTE registrado":"Solicitação URGENTE registrada"):(k==="aviso"?"Aviso registrado":"Solicitação registrada"));
}));
const rws=$("#rws");if(rws){const sg=$("#rsug"),lst=z=>{const t=z?"":rws.value.trim().toLowerCase(),all=CLIENTS.filter(x=>(x.nome+x.cpf+x.tel).toLowerCase().includes(t)),op=[];if(!t||"loja uso interno".includes(t))op.push({id:0,nome:"Loja (uso interno)",cpf:""});all.slice(0,8).forEach(x=>op.push(x));
sg.innerHTML=op.length?`<div class="sug">${op.map(x=>`<button type="button" data-rw="${x.id}"><span>${esc(x.nome)}</span><span class="mut">${esc(x.cpf)}</span></button>`).join("")}${all.length>8?`<div class="mut" style="padding:8px 14px;border-top:1px solid var(--line)">+${all.length-8} resultados: continue digitando para filtrar</div>`:""}</div>`:'<p class="mut" style="margin:6px 0 0">Nenhum cliente encontrado.</p>';
sg.querySelectorAll("[data-rw]").forEach(b=>b.onclick=()=>{rwho=+b.dataset.rw;rrid=0;rws.value=rwl();sg.innerHTML="";const sel=$("#rrid");if(sel)sel.innerHTML=reqRentOpts(rwho)})};
rws.onfocus=()=>{rws.select();lst(true)};rws.oninput=()=>lst();rws.onblur=()=>setTimeout(()=>{sg.innerHTML="";rws.value=rwl()},200);
rws.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();const b=sg.querySelector("[data-rw]");if(b)b.click()}}}
const rqi=$("#rq");if(rqi)rqi.oninput=()=>{rq=rqi.value;draw()};
const rsi=$("#rqs");if(rsi)rsi.onchange=()=>{rqs=rsi.value;draw()};
document.querySelectorAll("[data-rs]").forEach(x=>x.onchange=async()=>{if(!IS_ADMIN)return show("Apenas a administração pode alterar o status.");const r=REQ.find(z=>z.id===+x.dataset.rs),o=r.st;try{await API.updateRequestStatus(r.id,x.value);r.st=x.value;await addNotif({tipo:"solicitacao",titulo:`${r.kind==="aviso"?"Aviso":"Solicitação"} #${r.id} → ${r.st}`,detalhe:`${r.cat} — ${r.desc}`,autor:IS_ADMIN?"Administração":"Atendimento",refId:r.id});show((r.kind==="aviso"?"Aviso #":"Solicitação #")+r.id+": "+r.st)}catch(err){x.value=o;show(err.message)}});
on("[data-mr]",async e=>{const id=menu.id,a=e.dataset.mr,i=REQ.findIndex(z=>z.id===id),x=REQ[i];menu=null;if(!x)return;
if(a==="cli"){if(x.quem)goCli(x.quem)}
else if(a==="ver"){const r=reqRent(x);if(!r)return show(x.quem?"Este cliente ainda não possui contrato/locação":"Nenhum contrato vinculado a este registro");openC(r.id)}
else if(a==="wa"){if(!x.quem)return show("Solicitação interna da loja: não há cliente vinculado");const c=C(x.quem);if(!c)return show("Cliente sem telefone cadastrado");const u=wa(c,reqMsg(x));if(u==="#semtel")return show("Cliente sem telefone cadastrado");draw();window.open(u,"_blank","noopener")}
else if(a==="cancel"){
  draw();
  if(!IS_ADMIN)return show("Apenas a administração pode cancelar solicitações.");
  const rAtv=reqActiveRent(x);
  if(rAtv)return show(`Não é possível cancelar: existe vínculo com a locação ativa #${rAtv.id}.`);
  try{
    await API.updateRequestStatus(x.id,"Cancelado");
    x.st="Cancelado";
    await addNotif({tipo:"solicitacao",titulo:`${x.kind==="aviso"?"Aviso":"Solicitação"} #${x.id} → Cancelado`,detalhe:`${x.cat} — ${x.desc}`,autor:"Administração",refId:x.id});
    show((x.kind==="aviso"?"Aviso #":"Solicitação #")+x.id+" cancelado(a)");
  }catch(err){show(err.message)}
}else{
  draw();
  if(!IS_ADMIN)return show("Apenas a administração pode excluir solicitações.");
  const rAtv=reqActiveRent(x);
  if(rAtv)return show(`Não é possível excluir: existe vínculo com a locação ativa #${rAtv.id}. Cancele ou finalize a locação primeiro.`);
  confirmAdminDelete({title:`Tem certeza que deseja excluir ${x.kind==="aviso"?"o aviso":"a solicitação"} #${x.id}?`,sub:`${x.cat} — ${x.desc}. Essa ação não pode ser desfeita.`,onConfirm:async()=>{await API.deleteRequest(x.id);const idx=REQ.findIndex(z=>z.id===x.id);if(idx>=0)REQ.splice(idx,1);NOTIFS=NOTIFS.filter(n=>!(n.tipo==="solicitacao"&&Number(n.refId)===x.id));D.reqIds=(D.reqIds||[]).filter(rid0=>rid0!==x.id);updNotifBadge();show("Registro excluído")}});
}});
on("#logout",()=>lock());
on("#csave",()=>busyRun("#csave",async()=>{const em=$("#ce").value.trim().toLowerCase(),p0=$("#cp0").value,p1=$("#cp1").value,p2=$("#cp2").value,er=$("#cerr");
if(!p0){er.textContent="Informe a senha atual.";return}
if(!/^\S+@\S+\.\S+$/.test(em)){er.textContent="Informe um e-mail válido.";return}
if(p1&&p1.length<6){er.textContent="A nova senha precisa ter pelo menos 6 caracteres.";return}
if(p1!==p2){er.textContent="A repetição da senha não confere.";return}
try{const res=await API.updateCredentials(USER_EMAIL,p0,em,p1);$("#cp0").value=$("#cp1").value=$("#cp2").value="";show(res.emailChanged?"Link de confirmação enviado para o novo e-mail.":"Senha atualizada")}catch(err){er.textContent=err.message||"Erro ao atualizar acesso"}}));
on("[data-sc]",()=>{SF=null;go("stock")});
on("[data-sh]",e=>{SH=e.dataset.sh;HF.desc="";HF.custo="";view="shist";draw();window.scrollTo(0,0)});
on("[data-ms]",e=>{const id=menu.id,a=e.dataset.ms;menu=null;if(a==="edit")startS(id);else if(a==="hist"){SH=id;HF.desc="";HF.custo="";view="shist";draw();window.scrollTo(0,0)}else delS(id)});
const sqi=$("#stq");if(sqi)sqi.oninput=()=>{stq=sqi.value;draw()};
on("#stqclr",()=>{if(stq){stq="";draw()}const el=$("#stq");if(el)el.focus()});
const stli=$("#stlinha");if(stli)stli.onchange=()=>{stlF=stli.value;if(!stc)stcor="";stAllTbl=false;draw()};
const stszi=$("#stsz");if(stszi)stszi.oninput=()=>{stsz=stszi.value;draw()};
on("#stszclr",()=>{if(stsz){stsz="";draw()}const el=$("#stsz");if(el)el.focus()});
on("[data-stcat]",e=>{const i=e.dataset.stcat.indexOf(":");stlF=e.dataset.stcat.slice(0,i);stc=e.dataset.stcat.slice(i+1);stcor="";stAllTbl=false;draw();window.scrollTo(0,0)});
on("[data-stcor]",e=>{stcor=e.dataset.stcor;stAllTbl=false;draw();window.scrollTo(0,0)});
on("#stbackcat",()=>{if(stAllTbl&&!stc){stAllTbl=false}else{stc="";stcor="";stAllTbl=false;stlF="all"}draw();window.scrollTo(0,0)});
on("#stbackcor",()=>{stcor="";stAllTbl=false;draw();window.scrollTo(0,0)});
on("#stverall",()=>{stAllTbl=true;draw();window.scrollTo(0,0)});
on("[data-stsort]",()=>{stSort=stSort===""?"asc":stSort==="asc"?"desc":"";draw()});
document.querySelectorAll("[data-sf]").forEach(i=>{const k=i.dataset.sf;
if(k==="cat"||k==="linha")i.onchange=()=>{SF[k]=i.value;draw()};
else{i.oninput=()=>{if(k==="cod"||k==="qty")i.value=i.value.replace(/\D/g,"");SF[k]=i.value};
if(k==="cor")i.onchange=()=>{if(COLORS[i.value]){SF.hex=COLORS[i.value];const h=$('[data-sf="hex"]');if(h)h.value=SF.hex}}}});
on("#ssave",saveS);
on("#nao",()=>{del=null;draw()});
on("#sim",()=>busyRun("#sim",async()=>{const i=RENT.findIndex(r=>r.id===del),x=RENT[i];await API.deleteRental(x.id);RENT.splice(i,1);purgeAj(x.id);del=null;if(view==="contract")view=back;show("Locação excluída")}));
const lq=$("#cq");if(lq)lq.oninput=()=>{cq=lq.value;draw()};
on("#cqclr",()=>{if(cq){cq="";draw()}const el=$("#cq");if(el)el.focus()});
const sfi=$("#sf");if(sfi)sfi.onchange=()=>{sf=sfi.value;draw()};
on("#lfall",()=>{LF="";draw()});
on("#lfdtclr",()=>{LF="";draw()});
on("#lfclr2",()=>{cq="";sf="";LF="";draw()});
const lfdt=$("#lfdt");
if(lfdt){
  lfdt.oninput=()=>{lfdt.value=maskDT(lfdt.value);const iso=brToIso(lfdt.value);if(iso){LF=iso;draw()}else if(lfdt.value===""){LF="";draw()}};
  lfdt.onblur=()=>{if(lfdt.value&&!brToIso(lfdt.value)){show("Data inválida: use o formato dd/mm/aaaa");lfdt.value=LF?fd(LF):""}};
}
const lfdtp=$("#lfdtp");
if(lfdtp){
  lfdtp.onclick=()=>{try{lfdtp.showPicker&&lfdtp.showPicker()}catch(_){}};
  lfdtp.onchange=()=>{LF=lfdtp.value||"";draw()};
}
on("#lkall",()=>{LK_DATE="";LK_Q="";LK_COR="";LK_FOCUS=null;draw()});
on("#lkdtclr",()=>{LK_DATE="";draw()});
on("#lkqclr",()=>{if(LK_Q){LK_Q="";draw()}const el=$("#lkq");if(el)el.focus()});
const lkdt=$("#lkdt");
if(lkdt){
  lkdt.oninput=()=>{lkdt.value=maskDT(lkdt.value);const iso=brToIso(lkdt.value);if(iso){LK_DATE=iso;draw()}else if(lkdt.value===""){LK_DATE="";draw()}};
  lkdt.onblur=()=>{if(lkdt.value&&!brToIso(lkdt.value)){show("Data inválida: use o formato dd/mm/aaaa");lkdt.value=LK_DATE?fd(LK_DATE):""}};
}
const lkdtp=$("#lkdtp");if(lkdtp){lkdtp.onclick=()=>{try{lkdtp.showPicker&&lkdtp.showPicker()}catch(_){}};lkdtp.onchange=()=>{LK_DATE=lkdtp.value||"";draw()}}
const lkq=$("#lkq");if(lkq)lkq.oninput=()=>{LK_Q=lkq.value;draw()};
const lkcor=$("#lkcor");if(lkcor)lkcor.onchange=()=>{LK_COR=lkcor.value;draw()};
on("[data-lknext]",e=>{
  const[ridS,sid]=e.dataset.lknext.split(":");
  const rx=RENT.find(z=>z.id===+ridS),sx=STOCK.find(s=>s.id===sid);
  if(!rx)return;
  newR(null,{itens:sx?[sx.id]:[],suitLinks:[{rid:rx.id,cid:rx.cid,stockId:sx?sx.id:""}],lkOpen:true,tab:sx?sx.cat:"Terno",linha:sx?(sx.linha||"Adulto"):"Adulto"});
  show(sx?`${sx.nome} vinculado à locação #${rx.id}. Escolha o cliente e a data.`:"Vínculo iniciado. Escolha o cliente e a data.");
});
const kqi=$("#kq");if(kqi)kqi.oninput=()=>{kq=kqi.value;draw()};
const kfi=$("#kf");if(kfi)kfi.onchange=()=>{kf=kfi.value;draw()};
on("[data-ck]",e=>{const k=e.dataset.ck;if(k==="main")calK=new Set(["r","e","d"]);else if(k==="all")calK=new Set(Object.keys(KL));else calK.has(k)?calK.delete(k):calK.add(k);draw()});
on("[data-day]",e=>{calSel=e.dataset.day;draw()});
on("[data-mn]",e=>{const n=+e.dataset.mn;if(!n){cal={y:+TODAY.slice(0,4),m:+TODAY.slice(5,7)-1};calSel=TODAY}else{cal.m+=n;if(cal.m>11){cal.m=0;cal.y++}if(cal.m<0){cal.m=11;cal.y--}}draw()});
document.querySelectorAll("[data-dbf]").forEach(x=>x.onchange=()=>{const[k,p]=x.dataset.dbf.split(":"),f={g:DBG,t:DBT,c:DBC}[k];f[p]=x.value;const dim=f.m==="00"?31:new Date(+f.y,+f.m,0).getDate();if(f.d!=="00"&&+f.d>dim)f.d=pad(dim);draw()});
document.querySelectorAll("[data-hf]").forEach(i=>{i.oninput=i.onchange=()=>{HF[i.dataset.hf]=i.value}});
on("#hadd",()=>busyRun("#hadd",async()=>{const p=STOCK.find(x=>x.id===SH);if(!p)return;if(HF.tipo==="Outro"&&!HF.desc.trim()){show("Descreva o ajuste");return}const adj=await API.addStockAdj(p.id,{d:HF.d||TODAY,tipo:HF.tipo,onde:HF.onde,desc:HF.desc.trim(),custo:HF.custo===""?null:+HF.custo});(p.hist=p.hist||[]).unshift(adj);HF.desc="";HF.custo="";draw();show("Ajuste registrado")}));
on("[data-hd]",e=>{if(!IS_ADMIN)return show("Apenas a administração pode excluir ajustes.");const p=STOCK.find(x=>x.id===SH);if(!p)return;const hid0=+e.dataset.hd,adj=(p.hist||[]).find(x=>x.id===hid0);confirmAdminDelete({title:"Tem certeza que deseja excluir este ajuste?",sub:adj?`${adj.tipo} (${fd(adj.d)})${adj.desc?" · "+adj.desc:""}. Essa ação não pode ser desfeita.`:"Essa ação não pode ser desfeita.",onConfirm:async()=>{await API.deleteStockAdj(hid0);p.hist=(p.hist||[]).filter(x=>x.id!==hid0);show("Ajuste removido")}})});
on("#wpdf",async()=>{const r=RENT.find(x=>x.id===D.open);if(!r)return;const c=C(r.cid),msg=rcpt(r),fn="contrato-"+safeCliName(c)+".pdf";show("Gerando o PDF…");
try{const blob=await makePdf(),f=new File([blob],fn,{type:"application/pdf"});
if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],text:msg,title:"Contrato "+r.id});return}
const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=f.name;document.body.appendChild(a);a.click();a.remove();
const u=wa(c,msg);show("PDF baixado. Anexe o arquivo na conversa do WhatsApp.");if(u!=="#semtel")window.open(u,"_blank","noopener")}
catch(e){if(e&&e.name==="AbortError")return;show("Não foi possível gerar o PDF")}});
document.querySelectorAll("[data-sv]").forEach(x=>x.onchange=()=>{const[k,p]=x.dataset.sv.split(":"),f=k==="p"?SVP:SVD;f[p]=x.value;if(p==="m"&&x.value==="00")f.d="00";const dim=f.m==="00"?31:new Date(+f.y,+f.m,0).getDate();if(f.d!=="00"&&+f.d>dim)f.d=pad(dim);draw()});
on("[data-svgo]",()=>{SVP={y:TODAY.slice(0,4),m:TODAY.slice(5,7),d:TODAY.slice(8,10),q:""};view="sales";draw();window.scrollTo(0,0)});
on("[data-sale]",e=>{back="sales";D={open:+e.dataset.sale};view="contract";draw();window.scrollTo(0,0)});
const svq=$("#svq");if(svq)svq.oninput=()=>{SVP.q=svq.value;draw()};
on("[data-scgo]",e=>{SCP={data:TODAY,tipo:e.dataset.scgo,st:"",q:""};view="sched";draw();window.scrollTo(0,0)});
on("[data-hdgo]",e=>{HDT={kind:e.dataset.hdgo,q:""};view="hdet";draw();window.scrollTo(0,0)});
on("[data-hdt]",e=>{HDT.kind=e.dataset.hdt;draw()});
const hdq=$("#hdq");if(hdq)hdq.oninput=()=>{HDT.q=hdq.value;draw()};
on("[data-sct]",e=>{SCP.tipo=e.dataset.sct;draw()});
on("[data-scv]",e=>{
  const v=e.dataset.scv;
  if(v==="ret"){SCP.tipo="ret";SCP.st=""}
  else if(v==="dev"){SCP.tipo="dev";SCP.st=""}
  else if(v==="aguardando"||v==="ja_retiradas"){SCP.tipo="ret";SCP.st=v}
  else if(v==="a_receber"){SCP.st="a_receber"}
  draw();
  const tb=$("#sc-tables");if(tb)tb.scrollIntoView({behavior:"smooth",block:"nearest"});
});
on("#sctoday",()=>{SCP.data=TODAY;draw()});
on("#scdtclr",()=>{SCP.data="";draw()});
on("#scclrdate",()=>{SCP.data="";draw()});
on("#scqclr",()=>{if(SCP.q){SCP.q="";draw()}const el=$("#scq");if(el)el.focus()});
const scdt=$("#scdt");
if(scdt){
  scdt.oninput=()=>{scdt.value=maskDT(scdt.value);const iso=brToIso(scdt.value);if(iso){SCP.data=iso;draw()}else if(scdt.value===""){SCP.data="";draw()}};
  scdt.onblur=()=>{if(scdt.value&&!brToIso(scdt.value)){show("Data inválida: use o formato dd/mm/aaaa");scdt.value=SCP.data?fd(SCP.data):""}};
}
const scdtp=$("#scdtp");
if(scdtp){
  scdtp.onclick=()=>{try{scdtp.showPicker&&scdtp.showPicker()}catch(_){}};
  scdtp.onchange=()=>{SCP.data=scdtp.value||"";draw()};
}
const scst=$("#scst");if(scst)scst.onchange=()=>{SCP.st=scst.value;draw()};
const scq=$("#scq");if(scq)scq.oninput=()=>{SCP.q=scq.value;draw()};
const cyI=$("#cy"),cmI=$("#cmo"),cdI=$("#cdy");if(cyI){const jump=()=>{const y=+cyI.value,m=+cmI.value,dd=+cdI.value,dim=new Date(y,m+1,0).getDate();cal.y=y;cal.m=m;calSel=`${y}-${pad(m+1)}-${pad(dd?Math.min(dd,dim):1)}`;draw()};cyI.onchange=cmI.onchange=cdI.onchange=jump}
on("#atdtroca",()=>{D.atd="";D.atdNome="";D.atdTs="";draw()});
const atI=$("#atd");if(atI)atI.onchange=async()=>{const a=ATD.find(x=>x.id===atI.value);if(!a){D.atd="";D.atdNome="";D.atdTs="";draw();return}const p=await askPin({title:"PIN de "+a.nome,sub:"Confirme sua identidade para registrar este atendimento.",check:v=>API.verifyAttendantPin(a.id,v)});if(p){D.atd=a.id;D.atdNome=a.nome;D.atdTs=new Date().toISOString()}else{D.atd="";D.atdNome="";D.atdTs=""}draw()};
numOnly("#atp");numOnly("#ap0");numOnly("#ap1");numOnly("#ap2");
on("#atadd",()=>busyRun("#atadd",async()=>{const n=$("#atn").value.trim(),p=$("#atp").value.trim(),er=$("#aterr");if(!n){er.textContent="Informe o nome da atendente.";return}if(!/^\d{4}$/.test(p)){er.textContent="O PIN precisa ter exatamente 4 números.";return}if(ATD.some(a=>a.nome.toLowerCase()===n.toLowerCase())){er.textContent="Já existe uma atendente com esse nome.";return}const created=await API.createAttendant(n,p);ATD.push(created);ATD.sort((a,b)=>a.nome.localeCompare(b.nome));draw();show("Atendente cadastrada")}));
on("[data-atpin]",async e=>{const a=ATD.find(x=>x.id===e.dataset.atpin),p=await askPin({title:"Editar PIN de "+a.nome,sub:"Digite o novo PIN (4 números)."});if(p){if(p.length!==4){show("O PIN da atendente precisa ter 4 números");return}try{await API.setAttendantPin(a.id,p);show("PIN de "+a.nome+" atualizado")}catch(err){show(err.message)}}});
on("[data-atdel]",e=>{const a=ATD.find(x=>x.id===e.dataset.atdel);if(!a)return;confirmAdminDelete({title:`Tem certeza que deseja remover a atendente ${a.nome}?`,sub:"Ela não poderá mais bater ponto nem assinar novas locações.",onConfirm:async()=>{await API.deleteAttendant(a.id);const idx=ATD.findIndex(x=>x.id===a.id);if(idx>=0)ATD.splice(idx,1);show("Atendente removida")}})});
on("[data-cfgtab]",e=>{cfgTab=e.dataset.cfgtab;draw();window.scrollTo(0,0)});
on("#sgsave",()=>busyRun("#sgsave",async()=>{const rot=(($("#sgl")&&$("#sgl").value)||"").trim()||"MAY TERNOS · Atendente";await API.saveSign({rotulo:rot});SIGN={rotulo:rot};draw();show("Assinatura salva")}));
on("#admsave",()=>busyRun("#admsave",async()=>{const p0=$("#ap0").value,p1=$("#ap1").value,p2=$("#ap2").value,er=$("#aperr");if(!p0){er.textContent="Informe o PIN atual.";return}if(!/^\d{4,6}$/.test(p1)){er.textContent="O novo PIN precisa ter de 4 a 6 números.";return}if(p1!==p2){er.textContent="A repetição não confere.";return}try{await API.setAdminPin(p0,p1);ADM_DEFAULT=false;draw();show("PIN administração atualizado")}catch(err){er.textContent=err.message||"Erro ao atualizar PIN"}}));
on("#bkdl",()=>{dlf("backup-may-ternos-"+TODAY+".json",JSON.stringify(bkData(),null,1),"application/json");stor("lastbk",TODAY);show("Backup baixado")});
on("[data-csv]",e=>exportCSV(e.dataset.csv));
const updTplPrev=()=>{const pv=$("#tplprev");if(pv)pv.innerHTML=tplPreviewHtml(TPL_ED||TPL)};
document.querySelectorAll("[data-tpl]").forEach(i=>{i.oninput=()=>{if(!TPL_ED)TPL_ED=cloneTpl(TPL);TPL_ED[i.dataset.tpl]=i.value;updTplPrev()}});
document.querySelectorAll("[data-tplc]").forEach(i=>{i.oninput=()=>{if(!TPL_ED)TPL_ED=cloneTpl(TPL);const[idx,col]=i.dataset.tplc.split(":");TPL_ED.clausulas[+idx][+col]=i.value;updTplPrev()}});
on("#tpladd",()=>{if(!TPL_ED)TPL_ED=cloneTpl(TPL);TPL_ED.clausulas.push(["NOVA CLÁUSULA",""]);draw()});
on("[data-tpld]",e=>{if(!TPL_ED)TPL_ED=cloneTpl(TPL);if(TPL_ED.clausulas.length<=1)return;TPL_ED.clausulas.splice(+e.dataset.tpld,1);draw()});
on("[data-tplm]",e=>{if(!TPL_ED)TPL_ED=cloneTpl(TPL);const[i,d]=e.dataset.tplm.split(":").map(Number),j=i+d;if(j<0||j>=TPL_ED.clausulas.length)return;[TPL_ED.clausulas[i],TPL_ED.clausulas[j]]=[TPL_ED.clausulas[j],TPL_ED.clausulas[i]];draw()});
on("#tplreset",()=>{TPL_ED=cloneTpl(DEF_TPL);draw();show("Padrão carregado. Clique em Salvar modelo do contrato para confirmar.")});
on("#tplsave",()=>busyRun("#tplsave",async()=>{
  if(!TPL_ED)TPL_ED=cloneTpl(TPL);
  const clean={
    titulo:(TPL_ED.titulo||"").trim()||DEF_TPL.titulo,
    locador:(TPL_ED.locador||"").trim()||DEF_TPL.locador,
    cnpj:(TPL_ED.cnpj||"").trim(),
    endereco:(TPL_ED.endereco||"").trim(),
    contato:(TPL_ED.contato||"").trim(),
    tituloClausulas:(TPL_ED.tituloClausulas||"").trim()||DEF_TPL.tituloClausulas,
    cidade:(TPL_ED.cidade||"").trim()||DEF_TPL.cidade,
    locadorRotulo:(TPL_ED.locadorRotulo||"").trim()||DEF_TPL.locadorRotulo,
    locatarioRotulo:(TPL_ED.locatarioRotulo||"").trim()||DEF_TPL.locatarioRotulo,
    clausulas:TPL_ED.clausulas.map(([a,b])=>[a.trim(),b.trim()]).filter(([a,b])=>a||b)
  };
  if(!clean.clausulas.length)return show("Mantenha pelo menos uma cláusula no contrato.");
  await API.saveContractTpl(clean);
  TPL=cloneTpl(clean);TPL_ED=cloneTpl(clean);
  draw();show("Modelo do contrato salvo");
}));
document.querySelectorAll("[data-msg]").forEach(t=>{t.oninput=()=>{
  if(!MSG_ED)MSG_ED=cloneMsg(MSG_TPL);
  MSG_ED[t.dataset.msg]=t.value;
  const exCli={nome:"João Carlos Silva"},exIts=[{cod:101,nome:"Terno Slim",tam:"50",cor:"Azul marinho"},{cod:203,nome:"Camisa social",tam:"M",cor:"Branca"}];
  const exR={id:430210,evento:TODAY,retirada:prevBiz(TODAY),retHora:"17:00",devolucao:nextBiz(TODAY),total:220,pago:110,atend:"Ana Paula",chk:{in:{atdNome:"Ana Paula",itens:[{txt:"Terno Slim nº 101 · tam 50 · Azul marinho",ok:true},{txt:"Camisa social nº 203 · tam M · Branca",ok:true}]}}};
  const pv=$("#msg-prev-"+(t.dataset.msg==="locacao"?"loc":"dev"));
  if(pv)pv.textContent=renderWaMsg(t.value,exR,exCli,exIts);
}});
on("#msgreset",()=>{MSG_ED=cloneMsg(DEF_MSG);draw();show("Mensagens padrão carregadas. Clique em Salvar para confirmar.")});
on("#msgsave",()=>busyRun("#msgsave",async()=>{
  const clean=cloneMsg(MSG_ED||MSG_TPL);
  await API.saveMsgTpl(clean);
  MSG_TPL=cloneMsg(clean);MSG_ED=cloneMsg(clean);
  draw();show("Mensagens do WhatsApp salvas");
}));
on("[data-sfq]",e=>{sf=sf===e.dataset.sfq?"":e.dataset.sfq;draw()});
on("[data-chkall]",async e=>{const[id,k]=e.dataset.chkall.split(":"),r=RENT.find(x=>x.id===+id);if(!r||!r.chk||!r.chk[k])return;const out=k==="out",atd=await askAtdConfirm((out?"Completar retirada":"Completar devolução")+" · #"+r.id,"Informe a atendente responsável e o PIN.");if(!atd)return;const next=JSON.parse(JSON.stringify(r.chk));next[k].itens.forEach(x=>{if(!x.na)x.ok=true});next[k].upd=new Date().toISOString();next[k].updBy=atd.atdNome;if(out)chkCascObj(next);const itChk=next[k].itens.filter(x=>!x.na),nextEH=addEditLog({...r},atd.atdNome,(out?"Retirada":"Devolução")+" completada",[`${itChk.length}/${itChk.length} itens conferidos`]);try{await API.updateRentalChk(r.id,next,null,nextEH);r.chk=next;r.editHist=nextEH;let tempRem=[];if(!out)tempRem=await maybeCleanupTempStock(r);await addNotif({tipo:out?"retirada":"devolucao",titulo:`${out?"Retirada":"Devolução"} completada · #${r.id}`,detalhe:`${(C(r.cid)||{}).nome||"Cliente"} · todos os itens conferidos`,autor:atd.atdNome,refId:r.id});if(!out){const it=next.in.itens.filter(x=>!x.na);postModal={kind:"devolucao",id:r.id,ok:it.length,total:it.length}}draw();show((out?"Retirada":"Devolução")+" completa: todos os itens conferidos"+(tempRem.length?" · item temporário removido do estoque":""))}catch(err){show(err.message)}});
on("[data-chkedit]",e=>{const[id,k]=e.dataset.chkedit.split(":"),r=RENT.find(x=>x.id===+id);if(r)chkMore(r,k)});
on("[data-chkrev]",e=>{const[id,k]=e.dataset.chkrev.split(":"),r=RENT.find(x=>x.id===+id);if(r)revertChk(r,k)});
on("[data-ds]",e=>{dbs[e.dataset.ds]=!dbs[e.dataset.ds];draw()});
on("#dbvmore",()=>{dbv.open=!dbv.open;draw()});
on("[data-dbvf]",e=>{dbv.f=e.dataset.dbvf;draw()});
const dbvqI=$("#dbvq");if(dbvqI)dbvqI.oninput=()=>{dbv.q=dbvqI.value;draw()};
on("#dpdf",()=>{document.body.classList.add("pdf");const off=()=>document.body.classList.remove("pdf");window.addEventListener("afterprint",off,{once:true});try{window.print()}finally{setTimeout(off,1500)}});
if(view==="new"){
const c2=$("#cq2");if(c2)c2.oninput=()=>{wcq=c2.value;draw()};
const sug=wcq?CLIENTS.filter(x=>normTxt(x.nome+" "+x.cpf+" "+x.tel).includes(normTxt(wcq))||(wcq.replace(/\D/g,"").length>=3&&((x.cpf||"")+" "+(x.tel||"")).replace(/\D/g,"").includes(wcq.replace(/\D/g,"")))):[];
on("[data-c]",e=>{D.cli={...sug[+e.dataset.c]};wcq="";draw()});
const fm={cpf:maskCPF,tel:maskTel,cep:maskCEP,rg:maskRG};
document.querySelectorAll("[data-f]").forEach(i=>{
const k=i.dataset.f;
i.oninput=()=>{if(fm[k])i.value=fm[k](i.value);D.cli[k]=i.value;if(k==="cep")buscaCEP(i.value,v=>{if(v.end){D.cli.end=v.end;$('[data-f="end"]').value=v.end}if(v.bairro){D.cli.bairro=v.bairro;$('[data-f="bairro"]').value=v.bairro}if(v.cidade){D.cli.cidade=v.cidade;$('[data-f="cidade"]').value=v.cidade}},$('[data-f="numero"]'))};
i.onchange=()=>{if(fm[k])i.value=fm[k](i.value);D.cli[k]=i.value;if(k==="nome")draw()};
});
on("#usePrevAj",()=>{const p=D.cli&&lastCliAj(D.cli.id);if(!p)return;D.aj={...p.aj};draw();show("Medidas anteriores aplicadas")});
on("[data-fmen]",e=>{D.cli.menor=e.dataset.fmen==="1";if(!D.cli.menor)D.cli.responsavel="";draw();if(D.cli.menor){const el=$('[data-f="responsavel"]');if(el)el.focus()}});
on("[data-ncmen]",e=>{D.nc=D.nc||{};D.nc.menor=e.dataset.ncmen==="1";if(!D.nc.menor)D.nc.responsavel="";draw();if(D.nc.menor){const el=$("#nresp");if(el)el.focus()}});
[["#nn","nome"],["#nc","cpf",maskCPF],["#nrg","rg",maskRG],["#nnasc","nasc"],["#nt","tel",maskTel],["#nemail","email"],["#ncep","cep",maskCEP],["#nend","end"],["#nnum","numero"],["#nbairro","bairro"],["#ncidade","cidade"],["#nresp","responsavel"]].forEach(([sel0,k,fn0])=>{
const el=$(sel0);if(!el)return;
const sync=()=>{if(fn0)el.value=fn0(el.value);D.nc=D.nc||{};D.nc[k]=el.value;if(k==="cep")buscaCEP(el.value,v=>{if(v.end){D.nc.end=v.end;$("#nend").value=v.end}if(v.bairro){D.nc.bairro=v.bairro;$("#nbairro").value=v.bairro}if(v.cidade){D.nc.cidade=v.cidade;$("#ncidade").value=v.cidade}},$("#nnum"))};
el.oninput=sync;el.onchange=sync;
});
on("#trocaC",()=>{D.cli=null;D.cliOk=false;draw()});
on("#novoC",()=>{D.novo=true;D.cliOk=false;D.nc={};D.ncDup=null;D.ncErr="";draw()});
on("#canC",()=>{D.novo=false;D.nc={};D.ncDup=null;D.ncErr="";draw()});
on("#useDupC",()=>{if(!D.ncDup)return;D.cli={...D.ncDup};D.cliOk=false;D.novo=false;D.nc={};D.ncDup=null;D.ncErr="";wcq="";show("Cliente selecionado: "+D.cli.nome)});
on("#salvaC",()=>busyRun("#salvaC",async()=>{
const n=$("#nn").value.trim(),cpf=$("#nc").value.trim(),cpfd=cpf.replace(/\D/g,""),rg=$("#nrg").value.trim(),nasc=$("#nnasc").value,tel=$("#nt").value.trim(),teld=tel.replace(/\D/g,""),email=$("#nemail").value.trim(),cep=$("#ncep").value.trim(),cepd=cep.replace(/\D/g,""),end=$("#nend").value.trim(),numero=$("#nnum").value.trim(),bairro=$("#nbairro").value.trim(),cidade=$("#ncidade").value.trim(),menor=!!(D.nc&&D.nc.menor),responsavel=menor?(($("#nresp")&&$("#nresp").value)||D.nc.responsavel||"").trim():"";
D.nc={nome:n,cpf,rg,nasc,tel,email,cep,end,numero,bairro,cidade,menor,responsavel};
D.ncErr="";D.ncDup=null;
if(!n){D.ncErr="Informe o nome do cliente.";return show(D.ncErr)}
if(n.split(/\s+/).length<2){D.ncErr="Informe o nome completo (nome e sobrenome).";return show(D.ncErr)}
if(menor){if(!responsavel){D.ncErr="Informe o nome completo do responsável pelo menor.";return show(D.ncErr)}if(responsavel.split(/\s+/).length<2){D.ncErr="Informe o nome completo do responsável (nome e sobrenome).";return show(D.ncErr)}}
if(cpfd.length!==11){D.ncErr="CPF obrigatório: digite os 11 números.";return show(D.ncErr)}
if(teld.length<10){D.ncErr="Telefone obrigatório: digite DDD + número.";return show(D.ncErr)}
if(email&&!/^\S+@\S+\.\S+$/.test(email)){D.ncErr="E-mail inválido.";return show(D.ncErr)}
if(!end){D.ncErr="Endereço obrigatório: informe a rua/avenida.";return show(D.ncErr)}
if(!numero){D.ncErr="Número do endereço obrigatório.";return show(D.ncErr)}
if(cepd.length&&cepd.length!==8){D.ncErr="CEP inválido: digite os 8 números ou deixe em branco.";return show(D.ncErr)}
if(nasc&&nasc>TODAY){D.ncErr="Data de nascimento não pode ser futura.";return show(D.ncErr)}
const dup=findDupCli(n,cpfd,teld);
if(dup){
  D.ncDup=dup;
  const msg=hasCliReq(dup)?`Cliente já cadastrado no sistema (${dup.nome}) com os dados obrigatórios preenchidos. Cadastro não duplicado.`:`Cliente já cadastrado no sistema (${dup.nome}). Selecione o cadastro existente para evitar duplicação.`;
  D.ncErr=msg;
  return show(msg);
}
const created=await API.createClient({nome:n,cpf,rg,nasc,tel,email,cep,end,numero,bairro,cidade,menor,responsavel});
D.cli={...created};D.cliOk=true;CLIENTS.push({...created});D.novo=false;D.nc={};D.ncDup=null;D.ncErr="";wcq="";
show("Cliente cadastrado — siga com a locação",null,"ok")}));
const setDt=(who,val)=>{if(who==="cr"){D.criada=val||TODAY;return draw()}if(who==="ev"){D.evento=val;if(val){D.retirada=prevBiz(val);D.devolucao=nextBiz(val)}else{D.retirada="";D.devolucao=""}}else if(who==="rt"){D.retirada=val}else{D.devolucao=val}const k=rv();const lbl={ev:"evento",rt:"retirada",dv:"devolução"}[who];if(val&&isSun(val))show("Atenção: "+lbl+" marcada para um domingo (a loja pode não funcionar)"+(k?" · "+k+" item(ns) com conflito de data":""));else k?show("Atenção: "+k+" item(ns) com conflito de data"):draw()};
[["cr","criada"],["ev","evento"],["rt","retirada"],["dv","devolucao"]].forEach(([id,prop])=>{const el=$("#"+id);if(!el)return;el.oninput=()=>{el.value=maskDT(el.value);const iso=brToIso(el.value);if(iso)setDt(id,iso);else if(el.value===""){D[prop]="";if(id==="ev"){D.retirada="";D.devolucao=""}draw()}};el.onblur=()=>{if(el.value&&!brToIso(el.value)){show("Data inválida: use o formato dd/mm/aaaa");el.value=D[prop]?fd(D[prop]):""}}});
document.querySelectorAll("[data-dtp]").forEach(p=>{p.onclick=()=>{try{p.showPicker&&p.showPicker()}catch(_){}};p.onchange=()=>{setDt(p.dataset.dtp,p.value)}});
[["rth","retHora"],["dvh","devHora"]].forEach(([id,prop])=>{const el=$("#"+id);if(!el)return;el.oninput=()=>{el.value=maskHM(el.value);const hm=validHM(el.value);if(hm){D[prop]=hm;draw()}else if(el.value===""){D[prop]="";draw()}};el.onblur=()=>{if(el.value&&!validHM(el.value)){show("Horário inválido: use o formato 00:00");el.value=D[prop]||""}}});
const itlI=$("#itlinha");if(itlI)itlI.onchange=()=>{itLinha=itlI.value;sz="";corF="";draw()};
on("[data-t]",e=>{tab=e.dataset.t;gtab="all";sz="";corF="";q="";draw()});
on("[data-gt]",e=>{gtab=e.dataset.gt;sz="";corF="";draw()});
const corI=$("#corf");if(corI)corI.oninput=()=>{corF=corI.value;draw()};
const sel=$("#sz");if(sel)sel.oninput=()=>{sz=sel.value;draw()};
on("#corclr",()=>{if(corF){corF="";draw()}const el=$("#corf");if(el)el.focus()});
on("#szclr",()=>{if(sz){sz="";draw()}const el=$("#sz");if(el)el.focus()});
on("[data-i]",e=>{const id=e.dataset.i;D.itens=D.itens.includes(id)?D.itens.filter(x=>x!==id):[...D.itens,id];draw()});
on("#qatog",()=>{QADD.open=!QADD.open;if(QADD.open){QADD.cat=tab;QADD.modelo=(tab==="Gravata"&&gtab==="borb")?"Borboleta":"";QADD.hex="#c9a24d";QADD.err=""}draw()});
on("#qareq",()=>{
  const desc=[QADD.cat||tab,QADD.modelo.trim(),QADD.cor.trim(),QADD.tam.trim()?"tam. "+QADD.tam.trim():""].filter(Boolean).join(" · ");
  qaReq={quem:D.cli?D.cli.id:0,cat:QADD.cat||tab,desc,qtd:"1",prazo:D.retirada||D.evento||"",obs:"Cadastrada durante a locação",urgente:true,err:""};
  draw();
});
if(qaReq){
  const qrQuem=$("#qr-quem"),qrCat=$("#qr-cat"),qrDesc=$("#qr-desc"),qrQtd=$("#qr-qtd"),qrPrz=$("#qr-prz"),qrObs=$("#qr-obs"),qrUrg=$("#qr-urg");
  if(qrQuem)qrQuem.onchange=()=>{qaReq.quem=+qrQuem.value};
  if(qrCat)qrCat.onchange=()=>{qaReq.cat=qrCat.value};
  if(qrDesc)qrDesc.oninput=()=>{qaReq.desc=qrDesc.value};
  if(qrQtd)qrQtd.oninput=()=>{qrQtd.value=qrQtd.value.replace(/\D/g,"");qaReq.qtd=qrQtd.value};
  if(qrPrz)qrPrz.onchange=()=>{qaReq.prazo=qrPrz.value};
  if(qrObs)qrObs.oninput=()=>{qaReq.obs=qrObs.value};
  if(qrUrg)qrUrg.onchange=()=>{qaReq.urgente=qrUrg.checked;const lb=qrUrg.closest(".req-urg-chk");if(lb)lb.classList.toggle("on",qrUrg.checked)};
  on("#qr-no",()=>{qaReq=null;draw()});
  on("#qr-ok",()=>busyRun("#qr-ok",async()=>{
    const desc=(qaReq.desc||"").trim(),qtd=parseInt(qaReq.qtd,10);
    if(!desc){qaReq.err="Descreva a peça solicitada (modelo, cor, tamanho).";return draw()}
    if(!(qtd>=1)){qaReq.err="A quantidade precisa ser pelo menos 1.";return draw()}
    const item=await API.createRequest({kind:"solicitacao",quem:qaReq.quem,rid:D.edit||null,cat:qaReq.cat,desc,qtd,obs:(qaReq.obs||"").trim(),prazo:qaReq.prazo||"",urgente:!!qaReq.urgente,st:"Pendente",em:TODAY});
    REQ.unshift(item);
    D.reqIds=[...(D.reqIds||[]),item.id];
    await addNotif({tipo:"solicitacao",titulo:`${item.urgente?"[URGENTE] ":""}Nova solicitação #${item.id}`,detalhe:`${item.cat} — ${item.desc} (${item.quem?((C(item.quem)||{}).nome||"Cliente"):"Loja"})`,autor:IS_ADMIN?"Administração":"Atendimento",refId:item.id});
    qaReq=null;
    show(`Solicitação #${item.id} criada e vinculada`);
  }));
}
on("[data-qardel]",e=>{
  const id=+e.dataset.qardel,x=REQ.find(z=>z.id===id);
  if(!x){D.reqIds=(D.reqIds||[]).filter(z=>z!==id);return draw()}
  const rAtv=reqActiveRent(x);
  if(rAtv)return show(`Não é possível excluir: existe vínculo com a locação ativa #${rAtv.id}.`);
  if(IS_ADMIN){
    confirmAdminDelete({title:`Excluir a solicitação #${x.id}?`,sub:`${x.cat} — ${x.desc}. Essa ação remove do sistema e não pode ser desfeita.`,onConfirm:async()=>{await API.deleteRequest(x.id);const idx=REQ.findIndex(z=>z.id===x.id);if(idx>=0)REQ.splice(idx,1);NOTIFS=NOTIFS.filter(n=>!(n.tipo==="solicitacao"&&Number(n.refId)===x.id));D.reqIds=(D.reqIds||[]).filter(z=>z!==id);updNotifBadge();show(`Solicitação #${id} excluída`)}});
  }else{
    if(!confirm(`Cancelar e desvincular a solicitação #${id}?`))return;
    API.updateRequestStatus(x.id,"Cancelado").then(()=>{x.st="Cancelado";D.reqIds=(D.reqIds||[]).filter(z=>z!==id);show(`Solicitação #${id} cancelada`)}).catch(err=>show(err.message));
  }
});
on("#qacan",()=>{QADD.open=false;QADD.err="";draw()});
on("[data-remit]",e=>{const id=e.dataset.remit;D.itens=D.itens.filter(x=>x!==id);draw()});
on("[data-selgo]",e=>{tab=e.dataset.selgo;gtab="all";sz="";corF="";draw()});
on("#clrits",()=>{D.itens=[];draw()});
on("#lktog",()=>{D.lkOpen=!D.lkOpen;draw()});
on("[data-lkdel]",e=>{D.suitLinks.splice(+e.dataset.lkdel,1);D.lkSwap=null;draw();show("Vínculo removido")});
document.querySelectorAll("[data-lkit]").forEach(c=>c.onchange=()=>{const[,pid]=c.dataset.lkit.split(":");if(c.checked){if(!D.itens.includes(pid))D.itens=[...D.itens,pid]}else{D.itens=D.itens.filter(x=>x!==pid)}draw()});
on("[data-lksw]",e=>{const[idxS,sid]=e.dataset.lksw.split(":"),idx=+idxS;D.lkSwap=(D.lkSwap&&D.lkSwap.idx===idx&&D.lkSwap.sid===sid)?null:{idx,sid};draw()});
document.querySelectorAll("[data-lkswsel]").forEach(s=>s.onchange=()=>{
  const[idxS,origId]=s.dataset.lkswsel.split(":"),idx=+idxS,newId=s.value;
  if(!newId)return;
  const l=D.suitLinks[idx];if(!l)return;
  const prevId=(l.swaps&&l.swaps[origId])||origId;
  D.itens=D.itens.filter(x=>x!==prevId);
  if(!D.itens.includes(newId))D.itens=[...D.itens,newId];
  l.swaps={...(l.swaps||{}),[origId]:newId};
  if(String(l.stockId)===String(origId)||String(l.stockId)===String(prevId))l.stockId=newId;
  D.lkSwap=null;
  const np=STOCK.find(z=>z.id===newId);
  show(np?`Peça atualizada: ${np.nome} · Tam. ${np.tam}`:"Peça atualizada");
});
const lkdate=$("#lkdate");
if(lkdate){
  lkdate.oninput=()=>{lkdate.value=maskDT(lkdate.value);const iso=brToIso(lkdate.value);if(iso)setDt("ev",iso);else if(lkdate.value===""){D.evento="";D.retirada="";D.devolucao="";draw()}};
  lkdate.onblur=()=>{if(lkdate.value&&!brToIso(lkdate.value)){show("Data inválida: use o formato dd/mm/aaaa");lkdate.value=D.evento?fd(D.evento):""}};
}
const lkdatep=$("#lkdatep");if(lkdatep){lkdatep.onclick=()=>{try{lkdatep.showPicker&&lkdatep.showPicker()}catch(_){}};lkdatep.onchange=()=>{if(lkdatep.value)setDt("ev",lkdatep.value)}}
const lkws=$("#lkws");
if(lkws){
  const sg=$("#lksug");
  const refClis=CLIENTS.filter(cli=>RENT.some(x=>x.cid===cli.id&&x.id!==D.edit&&x.st!=="cancelado"));
  const pickClient=cid=>{
    D.lkCid=cid;
    const cli=C(cid);
    D.lkQ=cli?cli.nome:"";
    const cliRents=RENT.filter(x=>x.cid===cid&&x.id!==D.edit&&x.st!=="cancelado").slice().sort((a,b)=>(b.criada||"").localeCompare(a.criada||"")||b.id-a.id);
    D.lkRid=cliRents.length===1?cliRents[0].id:0;
    draw();
  };
  const lst=all=>{
    const t=all?"":normTxt(lkws.value).trim(),dig=t.replace(/\D/g,"");
    const hits=refClis.filter(x=>!t||normTxt(x.nome+" "+x.cpf+" "+x.tel).includes(t)||(dig&&((x.cpf||"")+" "+(x.tel||"")).replace(/\D/g,"").includes(dig)));
    sg.innerHTML=hits.length?`<div class="sug">${hits.slice(0,8).map(x=>{const nR=RENT.filter(r=>r.cid===x.id&&r.id!==D.edit&&r.st!=="cancelado").length;return`<button type="button" data-lkw="${x.id}"><span>${esc(x.nome)}</span><span class="mut">${nR} ${nR===1?"locação":"locações"}</span></button>`}).join("")}${hits.length>8?`<div class="mut" style="padding:8px 14px;border-top:1px solid var(--line)">+${hits.length-8} clientes: continue digitando</div>`:""}</div>`:'<p class="mut" style="margin:6px 0 0">Nenhum cliente com locação encontrado.</p>';
    sg.querySelectorAll("[data-lkw]").forEach(b=>b.onmousedown=e=>{e.preventDefault();pickClient(+b.dataset.lkw)});
  };
  lkws.onfocus=()=>{lkws.select();lst(true)};
  lkws.oninput=()=>{D.lkQ=lkws.value;D.lkCid=0;D.lkRid=0;lst(false)};
  lkws.onblur=()=>setTimeout(()=>{if(sg)sg.innerHTML=""},200);
  lkws.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();const b=sg.querySelector("[data-lkw]");if(b)pickClient(+b.dataset.lkw)}};
}
const lkrid=$("#lkrid");
if(lkrid)lkrid.onchange=()=>{D.lkRid=+lkrid.value||0;draw()};
on("#lkadd",()=>{
  const rid=+D.lkRid;if(!rid)return show("Selecione uma locação do cliente primeiro.");
  const refR=RENT.find(z=>z.id===rid);if(!refR)return;
  const mp=mainPieces(refR),added=[];
  if(mp.items.length){
    mp.items.forEach(s=>{
      if(!D.itens.includes(s.id)){D.itens=[...D.itens,s.id];added.push(s)}
      if(!D.suitLinks.some(l=>Number(l.rid)===refR.id&&String(l.stockId)===String(s.id))){
        D.suitLinks=[...D.suitLinks,{rid:refR.id,cid:refR.cid,stockId:s.id}];
      }
    });
    tab=mp.items[0].cat;
    itLinha=mp.items[0].linha||"Adulto";
  }else if(!D.suitLinks.some(l=>Number(l.rid)===refR.id)){
    D.suitLinks=[...D.suitLinks,{rid:refR.id,cid:refR.cid,stockId:""}];
  }
  D.lkCid=0;D.lkRid=0;D.lkQ="";
  const rc=C(refR.cid);
  show(`Vínculo confirmado com ${rc?rc.nome:"locação"} (#${refR.id})${added.length?" · "+added.map(s=>s.nome).join(", ")+" adicionado(s)":""}`,null,"ok");
});
document.querySelectorAll("[data-qa]").forEach(i=>{const k=i.dataset.qa;if(k==="cat")i.onchange=()=>{QADD.cat=i.value;draw()};else{i.oninput=()=>{QADD[k]=i.value;if(k==="cor"&&COLORS[i.value]){QADD.hex=COLORS[i.value];const h=$('[data-qa="hex"]');if(h)h.value=QADD.hex}};if(k==="cor")i.onchange=()=>{if(COLORS[i.value]){QADD.hex=COLORS[i.value];const h=$('[data-qa="hex"]');if(h)h.value=QADD.hex}}}});
on("#qasave",()=>busyRun("#qasave",async()=>{const cat=QADD.cat||tab,linha=QADD.linha||"Adulto",mod=QADD.modelo.trim(),cor=QADD.cor.trim(),tam=QADD.tam.trim(),preco=parseFloat(QADD.preco);
if(!cor){QADD.err="Informe a cor da peça.";return draw()}
if(!tam){QADD.err="Informe o tamanho (ex.: Único, M, 50).";return draw()}
if(QADD.preco===""||!(preco>=0)){QADD.err="Informe o valor do aluguel.";return draw()}
const created=await API.createStock({linha,cat,modelo:mod,tam,preco,cor,qty:1,forn:"Cadastro rápido",est:"Liso",hex:QADD.hex||COLORS[cor]||"#c9a24d",cod:null});
STOCK.push(created);D.itens=[...D.itens,created.id];tab=cat;if(cat==="Gravata")gtab=isBorb(created)?"borb":"norm";
await addNotif({tipo:"estoque",titulo:"Peça inserida na locação",detalhe:`${created.nome} (${created.linha}) · Tam. ${created.tam}`,autor:IS_ADMIN?"Administração":"Atendimento",refId:Number(created.id)});
QADD={open:false,auth:false,linha:"Adulto",cat,modelo:"",cor:"",hex:"#c9a24d",tam:"",preco:"",err:""};
show(`${created.nome} adicionada à locação`)}));
document.querySelectorAll("[data-pm]").forEach(x=>x.onchange=()=>{D.pgs[+x.dataset.pm].m=x.value;if(x.value!=="Crédito")delete D.pgs[+x.dataset.pm].n;else D.pgs[+x.dataset.pm].n=D.pgs[+x.dataset.pm].n||1;draw()});
document.querySelectorAll("[data-pn]").forEach(x=>x.onchange=()=>{D.pgs[+x.dataset.pn].n=+x.value;draw()});
document.querySelectorAll("[data-pv]").forEach(x=>x.onchange=()=>{D.pgs[+x.dataset.pv].v=x.value;draw()});
document.querySelectorAll("[data-pd]").forEach(x=>x.onchange=()=>{const i=+x.dataset.pd,nd=x.value||TODAY;D.pgs[i].d=nd;D.pgs[i].pago=nd<=TODAY;draw()});
document.querySelectorAll("[data-ppago]").forEach(c=>c.onchange=()=>{D.pgs[+c.dataset.ppago].pago=c.checked;draw()});
on("[data-pr]",e=>{D.pgs.splice(+e.dataset.pr,1);draw()});
on("#padd",()=>{D.pgs.push({m:PM.find(m=>!D.pgs.some(p=>p.m===m))||"Pix",v:"",d:TODAY,pago:true});draw()});
on("#paddret",()=>{D.pgs.push({m:"Pix",v:"",d:D.retirada||TODAY,pago:false});draw()});
document.querySelectorAll("[data-aj]").forEach(i=>i.oninput=()=>{const k=i.dataset.aj;if(["manga","calca","cos","perna"].includes(k)||k.endsWith("_cm"))i.value=i.value.replace(/[^\d.,]/g,"");D.aj[k]=i.value});
on("[data-ajs]",e=>{D.aj[e.dataset.ajs]=e.dataset.v;draw()});
const tmi=$("#tm");if(tmi)tmi.onchange=()=>{D.tm=tmi.value;draw()};
on("#tmr",()=>{D.tm="";draw()});
on("#fin",()=>busyRun("#fin",async()=>{if(D.edit?!D.atdNome:(!D.atd||!D.atdNome)){show("Selecione a atendente responsável e confirme o PIN antes de concluir.");return}
if([D.criada,D.evento,D.retirada,D.devolucao].some(d=>!d||+d.slice(0,4)<1900)){show("Confira as datas: o ano parece incorreto");return}
const n=(D.cli.nome||"").trim();if(!n||n.split(/\s+/).length<2){show("Nome completo obrigatório (nome e sobrenome)");return}
const cpfd=(D.cli.cpf||"").replace(/\D/g,"");if(cpfd.length!==11){show("CPF do cliente obrigatório: informe os 11 números");return}
const teld=(D.cli.tel||"").replace(/\D/g,"");if(teld.length<10){show("Telefone do cliente obrigatório: informe DDD + número");return}
const email=(D.cli.email||"").trim();if(email&&!/^\S+@\S+\.\S+$/.test(email)){show("E-mail do cliente inválido");return}
const end=(D.cli.end||"").trim();if(!end){show("Endereço do cliente obrigatório: informe a rua/avenida");return}
const numEnd=(D.cli.numero||"").trim();if(!numEnd){show("Número do endereço do cliente obrigatório");return}
const cepd=(D.cli.cep||"").replace(/\D/g,"");if(cepd.length&&cepd.length!==8){show("CEP do cliente inválido: informe os 8 números ou deixe em branco");return}
if(D.cli.nasc&&D.cli.nasc>TODAY){show("Data de nascimento do cliente não pode ser futura");return}
const respCli=(D.cli.responsavel||"").trim();
if(D.cli.menor){if(!respCli){show("Informe o nome completo do responsável pelo menor");return}if(respCli.split(/\s+/).length<2){show("Nome completo do responsável obrigatório (nome e sobrenome)");return}}
const dupCli=findDupCli(n,cpfd,teld,D.cli.id);
if(dupCli){show(`Já existe outro cliente cadastrado no sistema com esses dados (${dupCli.nome}).`);return}
const savedCli=await API.updateClient(D.cli.id,{...D.cli,nome:n,cpf:D.cli.cpf.trim(),tel:D.cli.tel.trim(),email,end,numero:(D.cli.numero||"").trim(),menor:!!D.cli.menor,responsavel:D.cli.menor?respCli:""});
const cc=C(D.cli.id);if(cc)Object.assign(cc,savedCli);
const t=total(),ef=pgv();
if(ef.reduce((a,b)=>a+b,0)>t+.001){show("A soma dos pagamentos (pagos + a pagar) passa do valor total ("+brl(t)+").");return}
const allRows=D.pgs.map((p,i)=>({m:p.m,v:+ef[i].toFixed(2),d:p.d||TODAY,n:p.m==="Crédito"?(+p.n||1):1,pago:p.pago!==false})).filter(p=>p.v>0);
const L=allRows.filter(p=>p.pago).map(({m,v,d,n})=>({m,v,d,n})),pgsPlan=allRows.filter(p=>!p.pago).map(({m,v,d,n})=>({m,v,d,n}));
const pg=Math.min(t,L.reduce((a,b)=>a+b.v,0));
const curR=D.edit?RENT.find(x=>x.id===D.edit):null,tempR={aj:D.aj,ajHist:curR&&curR.ajHist?[...curR.ajHist]:[],criada:D.criada||TODAY};
recAjHist(tempR,D.atdNome||"Atendente");
const adjDesc=ajPlain(D.aj).join(" · "),its=D.itens.map(i=>STOCK.find(s=>s.id===i)).filter(Boolean),adjStock=its.find(s=>s.cat==="Terno")||its[0];
const liveSnaps=D.itens.map(i=>STOCK.find(s=>s.id===i)).filter(Boolean).map(snapFromStock);
const keepSnaps=(D.keepSnaps||[]).filter(sn=>!liveSnaps.some(x=>x.id===String(sn.id)));
const dados={cid:D.cli.id,evento:D.evento,retirada:D.retirada,retHora:D.retHora||"",devolucao:D.devolucao,devHora:D.devHora||"",criada:tempR.criada,criadaHora:D.criadaHora||"",itens:D.itens,itensSnap:[...liveSnaps,...keepSnaps],base:soma(D.itens)+keepSnaps.reduce((s,x)=>s+Number(x.preco||0),0),total:t,pago:pg,pgsPlan,aj:D.aj,ajHist:tempR.ajHist,suitLinks:D.suitLinks||[],atend:D.atdNome||"",atendId:D.atd||"",atendTs:D.atdTs||""};
const tmpHistR={atend:D.atdNome||"",editHist:curR?[...(curR.editHist||[])]:[]};
dados.editHist=addEditLog(tmpHistR,D.atdNome||(IS_ADMIN?"Administração":"Atendimento"),D.edit?"Edição da locação":"Criação da locação",diffRental(curR,dados,L));
const res=await API.saveRental(D.edit,dados,L,adjDesc,adjStock?adjStock.id:null,prevBiz(D.retirada));
applyAllAdjs(res.allAdjs);
if(D.edit){await addNotif({tipo:"edicao",titulo:`Locação editada #${res.rental.id}`,detalhe:`${D.cli.nome} · Evento ${fd(D.evento)} · ${brl(t)}`,autor:D.atdNome||(IS_ADMIN?"Administração":"Atendimento"),refId:res.rental.id});const idx=RENT.findIndex(x=>x.id===D.edit);if(idx>=0)RENT[idx]=res.rental;view=back||"list";D=blank();show("Locação atualizada")}
else{if(D.reqIds&&D.reqIds.length){for(const reqId of D.reqIds){try{await API.linkRequestRental(reqId,res.rental.id);const rqItem=REQ.find(z=>z.id===reqId);if(rqItem)rqItem.rid=res.rental.id}catch(_){}}}await addNotif({tipo:"locacao",titulo:`Nova locação #${res.rental.id}`,detalhe:`${D.cli.nome} · Evento ${fd(D.evento)} · ${brl(t)}`,autor:D.atdNome||(IS_ADMIN?"Administração":"Atendimento"),refId:res.rental.id});RENT.unshift(res.rental);back="list";D={open:res.rental.id};postModal={kind:"locacao",id:res.rental.id};view="contract";draw();window.scrollTo(0,0)}}))}
on("#ptadmbtn",()=>go("pontoadm"));
on("#ptout",()=>{ptAuth=null;ptConfirm=null;draw()});
on("[data-ptadmtab]",e=>{ptAdmTab=e.dataset.ptadmtab;draw();window.scrollTo(0,0)});
on("[data-ptsum]",e=>{ptSumModo=e.dataset.ptsum;draw()});
const ptAtd=$("#ptatd");if(ptAtd)ptAtd.onchange=async()=>{const a=ATD.find(x=>x.id===ptAtd.value);if(!a){ptAuth=null;ptConfirm=null;draw();return}const p=await askPin({title:"PIN de "+a.nome,sub:"Informe seu PIN de 4 números para registrar o ponto.",check:v=>API.verifyAttendantPin(a.id,v)});if(p){try{PONTO=await API.listPonto()}catch(_){}ptAuth={id:a.id,nome:a.nome,pin:p};ptConfirm=null}else{ptAuth=null}draw()};
on("[data-ptpunch]",el=>busyRun(el,async()=>{
  if(!ptAuth)return;
  const curD=todayStr(),hora=nowTime(),tipo=el.dataset.ptpunch;
  const entry=await API.punchClock(ptAuth.id,ptAuth.pin,curD,hora,tipo);
  try{PONTO=await API.listPonto()}catch(_){PONTO.unshift(entry)}
  const realTipo=entry&&entry.tipo?entry.tipo:tipo,realHora=entry&&entry.hora?entry.hora:hora;
  ptConfirm={nome:ptAuth.nome,tipo:realTipo,hora:realHora};
  show("Ponto batido: "+realTipo+" às "+realHora);
}));
document.querySelectorAll("[data-ptf]").forEach(x=>x.onchange=()=>{const p=x.dataset.ptf;PTF[p]=x.value;if(p==="m"&&x.value==="00")PTF.d="00";const dim=PTF.m==="00"?31:new Date(+PTF.y,+PTF.m,0).getDate();if(PTF.d!=="00"&&+PTF.d>dim)PTF.d=pad(dim);draw()});
on("#ptmadd",()=>busyRun("#ptmadd",async()=>{const aid=$("#ptm-atd").value,a=ATD.find(x=>x.id===aid),d=$("#ptm-d").value,h=$("#ptm-h").value,tipo=$("#ptm-t").value;if(!a)return show("Selecione uma atendente");if(!d||!h)return show("Informe data e horário");const entry=await API.addManualPonto(a.id,a.nome,d,h.length===5?h+":00":h,tipo);PONTO.unshift(entry);show("Registro manual adicionado")}));
on("#hb-add",()=>busyRun("#hb-add",async()=>{
  const aid=$("#hb-atd").value,a=ATD.find(x=>x.id===aid),d=$("#hb-d").value,tipo=$("#hb-tipo").value,hm=($("#hb-hm").value||"").trim(),obs=($("#hb-obs").value||"").trim();
  if(!a)return show("Selecione uma atendente");
  if(!d)return show("Informe a data");
  const m=/^(\d{1,3}):([0-5]\d)$/.exec(hm);
  if(!m)return show("Informe as horas no formato HH:MM (ex.: 01:30)");
  const mins=(+m[1])*60+(+m[2]);if(!(mins>0))return show("Informe um tempo maior que zero");
  const signedMin=tipo==="credito"?mins:-mins;
  const saved=await API.addHourBank({atdId:a.id,atdNome:a.nome,d,min:signedMin,tipo,obs});
  HOUR_BANK.unshift(saved);
  show("Movimentação registrada no Banco de Horas");
}));
on("[data-hbdel]",e=>{const id=+e.dataset.hbdel,b=HOUR_BANK.find(x=>x.id===id);if(!b)return;confirmAdminDelete({title:"Excluir esta movimentação do Banco de Horas?",sub:`${b.atdNome} · ${fmtSignedDur(b.min*60)} (${fd(b.d)}). Essa ação não pode ser desfeita.`,onConfirm:async()=>{await API.deleteHourBank(id);const i=HOUR_BANK.findIndex(x=>x.id===id);if(i>=0)HOUR_BANK.splice(i,1);show("Movimentação excluída")}})});
on("[data-ptedit]",e=>{
  const[inId="",linId="",loutId="",outId=""]=String(e.dataset.ptedit||"").split(":");
  const getR=id=>id?PONTO.find(x=>String(x.id)===id):null;
  const inRec=getR(inId),linRec=getR(linId),loutRec=getR(loutId),outRec=getR(outId),ref=inRec||linRec||loutRec||outRec;
  if(!ref)return;
  ptEdit={inId,linId,loutId,outId,atdId:ref.atdId,atdNome:ref.atdNome,d:ref.d,inHora:inRec?inRec.hora:"",linHora:linRec?linRec.hora:"",loutHora:loutRec?loutRec.hora:"",outHora:outRec?outRec.hora:"",err:""};
  draw();
});
if(ptEdit){
  const pteD=$("#pte-d"),pteIn=$("#pte-in"),pteLin=$("#pte-lin"),pteLout=$("#pte-lout"),pteOut=$("#pte-out");
  if(pteD)pteD.onchange=()=>{ptEdit.d=pteD.value};
  if(pteIn)pteIn.oninput=pteIn.onchange=()=>{ptEdit.inHora=pteIn.value};
  if(pteLin)pteLin.oninput=pteLin.onchange=()=>{ptEdit.linHora=pteLin.value};
  if(pteLout)pteLout.oninput=pteLout.onchange=()=>{ptEdit.loutHora=pteLout.value};
  if(pteOut)pteOut.oninput=pteOut.onchange=()=>{ptEdit.outHora=pteOut.value};
  on("#pte-no",()=>{ptEdit=null;draw()});
  on("#pte-ok",()=>busyRun("#pte-ok",async()=>{
    const normH=h=>{h=String(h||"").trim();return h.length===5?h+":00":h};
    const d=ptEdit.d,hIn=normH(ptEdit.inHora),hLin=normH(ptEdit.linHora),hLout=normH(ptEdit.loutHora),hOut=normH(ptEdit.outHora);
    if(!d){ptEdit.err="Informe a data.";return draw()}
    if(!hIn&&!hLin&&!hLout&&!hOut){ptEdit.err="Informe pelo menos um horário.";return draw()}
    if(hIn&&hOut&&toSec(hOut)<toSec(hIn)){ptEdit.err="A saída não pode ser anterior à entrada.";return draw()}
    if(hLin&&hLout&&toSec(hLout)<toSec(hLin)){ptEdit.err="A volta do almoço não pode ser anterior à saída para almoço.";return draw()}
    const aid=ptEdit.atdId||(ATD.find(a=>normTxt(a.nome)===normTxt(ptEdit.atdNome))||{}).id||"";
    const sync=async(recId,hVal,tipo)=>{
      if(recId){if(hVal)await API.updatePonto(recId,d,hVal);else await API.deletePonto(recId)}
      else if(hVal){if(!aid)throw new Error("Atendente não encontrada.");await API.addManualPonto(aid,ptEdit.atdNome,d,hVal,tipo)}
    };
    await sync(ptEdit.inId,hIn,"Entrada");
    await sync(ptEdit.linId,hLin,"Almoço início");
    await sync(ptEdit.loutId,hLout,"Almoço fim");
    await sync(ptEdit.outId,hOut,"Saída");
    PONTO=await API.listPonto();ptEdit=null;show("Registro de ponto atualizado");
  }));
}
on("[data-ptdel]",e=>{const ids=String(e.dataset.ptdel||"").split(",").filter(Boolean);if(!ids.length)return;confirmAdminDelete({title:ids.length>1?"Tem certeza que deseja excluir este turno de ponto?":"Tem certeza que deseja excluir este registro de ponto?",sub:"Essa ação não pode ser desfeita.",onConfirm:async()=>{await Promise.all(ids.map(id=>API.deletePonto(id)));for(const id of ids){const i=PONTO.findIndex(x=>String(x.id)===id);if(i>=0)PONTO.splice(i,1)}show(ids.length>1?"Turno removido":"Registro removido")}})});
if(notifModalOpen){
  const closeNf=()=>{notifModalOpen=false;lastReqAlertAt=Date.now();reqAlertPending=false;draw()};
  on("#nfclose",closeNf);
  on("#nfclosex",closeNf);
  on("#nfref",()=>openNotifs(notifTab));
  on("#nfgoreq",()=>{notifModalOpen=false;lastReqAlertAt=Date.now();reqAlertPending=false;reqScope="all";rqs="";rq="";go("req")});
  on("[data-nftab]",e=>{notifTab=e.dataset.nftab;draw()});
  on("[data-nflt]",e=>{notifFilter=e.dataset.nflt;draw()});
  on("[data-nfopen]",e=>{
    const x=REQ.find(z=>z.id===+e.dataset.nfopen);
    notifModalOpen=false;lastReqAlertAt=Date.now();reqAlertPending=false;
    if(!x){go("req");return}
    reqScope="all";rqs="";rq="#"+x.id;go("req");
  });
  on("[data-nf]",e=>{
    const n=NOTIFS.find(x=>x.id===+e.dataset.nf);
    notifModalOpen=false;
    if(!n)return draw();
    if(["locacao","edicao","retirada","devolucao","status","pagamento","producao"].includes(n.tipo)){
      const r=n.refId?RENT.find(x=>x.id===n.refId):null;
      if(!r){go("list");return show("Esta locação não foi encontrada (pode ter sido excluída).")}
      const cli=C(r.cid);
      cq=cli?cli.nome:String(r.id);
      sf="";
      LF="";
      go("list");
      rentView=r.id;
      rentTab="cli";
      rentExp=new Set([r.id]);
      draw();
      setTimeout(()=>{const row=document.querySelector(`[data-id="${r.id}"]`);if(row)row.scrollIntoView({behavior:"smooth",block:"center"})},50);
      return;
    }
    if(n.tipo==="estoque"){
      const p=n.refId?STOCK.find(s=>String(s.id)===String(n.refId)):null;
      stsz="";stAllTbl=false;
      if(p){stlF=p.linha||"Adulto";stc=p.cat;stcor=normCor(p.cor);stq=p.cod!=null?String(p.cod):""}
      else{stlF="all";stc="";stcor="";stq=""}
      go("stock");
      return;
    }
    if(n.tipo==="solicitacao"){
      const x=n.refId?REQ.find(z=>z.id===n.refId):null;
      rqs="";
      if(x){const cli=x.quem?C(x.quem):null;rq=cli?cli.nome:x.desc}
      else rq="";
      go("req");
      return;
    }
    draw();
  });
}
if(view==="contract"){
  const doPrint=(cls,ttl)=>{const oldT=document.title;if(ttl)document.title=ttl;if(cls)document.body.classList.add(cls);const off=()=>{if(cls)document.body.classList.remove(cls);document.title=oldT};window.addEventListener("afterprint",off,{once:true});try{window.print()}finally{setTimeout(off,1500)}};
  const rCur=RENT.find(x=>x.id===D.open),cCur=rCur?C(rCur.cid):null,nmFile=safeCliName(cCur);
  on("#pr",()=>doPrint("conly","contrato-"+nmFile));
  on("#praj2",()=>doPrint("","contrato-"+nmFile));
  on("#praj",()=>doPrint("ajonly","ajustes-"+nmFile));
}}

const RS=["Pendente","Encomendado","Solicitação concluída","Cancelado"];
const AS=["A fazer","Em andamento","Em revisão","Concluído"];
const ACOES=["Ajuste / Costura","Lavagem / Lavanderia","Passagem","Contato com cliente","Conferência de peça","Reposição / Compra","Organização / Estoque","Lembrete interno","Outra ação"];
let REQ=[],RF=false,rq="",rqs="",rwho=0,rrid=0,reqView="table",reqScope="all",rkind="solicitacao";
const rwl=()=>rwho?(C(rwho)?C(rwho).nome:""):"Loja (uso interno)";
const qwho=x=>x.quem?esc(C(x.quem)?C(x.quem).nome:"Cliente removido"):"Loja (uso interno)";
const reqStatuses=x=>(x&&x.kind==="aviso")?AS:RS;
const reqStCls=st=>({"Solicitação concluída":"ok","Concluído":"ok",Encomendado:"inf","Em andamento":"inf","Em revisão":"inf",Cancelado:"warn"}[st]||"");
const reqRentOpts=cid=>{const rs=(cid?RENT.filter(r=>r.cid===cid):RENT).slice().sort((a,b)=>b.id-a.id);const emp=cid?"Nenhuma locação deste cliente":"Nenhuma locação cadastrada";return `<option value="0">${rs.length?(cid?"Nenhuma / automática (mais recente)":"Nenhuma (sem vínculo)"):emp}</option>`+rs.map(r=>`<option value="${r.id}" ${rrid===r.id?"selected":""}>#${r.id}${!cid&&C(r.cid)?" · "+esc(C(r.cid).nome):""} · Evento ${fd(r.evento)}</option>`).join("")};
const reqMsg=x=>{const c=x.quem?C(x.quem):null,n=c?c.nome.split(" ")[0]:"";if(x.kind==="aviso")return`Olá, ${n}! Sobre: ${x.cat}${x.desc&&x.desc!==x.cat?" — "+x.desc:""}.`;if(x.st==="Solicitação concluída")return`Olá, ${n}! A peça solicitada (${x.cat} — ${x.desc}) chegou e sua solicitação foi concluída!`;if(x.st==="Encomendado")return`Olá, ${n}! Sua solicitação (${x.cat} — ${x.desc}) já foi encomendada.`;return`Olá, ${n}! Sobre a sua solicitação (${x.cat} — ${x.desc}).`};
const reqRent=x=>x.rid?RENT.find(r=>r.id===x.rid):(x.quem?RENT.filter(r=>r.cid===x.quem).sort((a,b)=>b.evento.localeCompare(a.evento)||b.id-a.id)[0]:null);
const reqActiveRent=x=>{if(!x||!x.rid)return null;const r=RENT.find(z=>z.id===x.rid);return r&&!["cancelado","devolvido"].includes(r.st)?r:null};
const urgIco=`<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5h.01"/></svg>`;
const urgBadge=x=>x.urgente?`<span class="urg-pill" title="Urgente">${urgIco} Urgente</span>`:"";
const tblIco=`<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 4v16"/></svg>`;
const kbnIco=`<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="5" height="14" rx="1"/><rect x="10" y="4" width="5" height="10" rx="1"/><rect x="17" y="4" width="4" height="16" rx="1"/></svg>`;
const rform=()=>{const av=rkind==="aviso";return`<section class="card sec" style="margin-bottom:16px"><h2>${av?"Novo aviso / tarefa":"Nova solicitação"}</h2><div class="g2">
<div><label for="rkind">O que deseja cadastrar?</label><select id="rkind"><option value="solicitacao" ${!av?"selected":""}>Solicitação</option><option value="aviso" ${av?"selected":""}>Aviso</option></select></div>
<div><label for="rws">Quem pediu</label><input id="rws" autocomplete="off" value="${esc(rwl())}" placeholder="Buscar por nome, CPF ou celular"><div id="rsug"></div></div>
<div><label for="rrid">Contrato / locação (opcional)</label><select id="rrid">${reqRentOpts(rwho)}</select></div>
${av?`<div><label for="racao">Ação / Tarefa</label><select id="racao">${ACOES.map(a=>`<option>${esc(a)}</option>`).join("")}</select></div>
<div><label for="rd">Descrição da ação / tarefa</label><input id="rd" placeholder="Ex.: Ligar para confirmar horário da prova"></div>`
:`<div><label for="rc">Tipo</label><select id="rc">${CATS().map(c=>`<option>${esc(c)}</option>`).join("")}</select></div>
<div><label for="rd">Peça (modelo, cor, tamanho)</label><input id="rd" placeholder="Ex.: Terno slim azul royal, nº 48"></div>
<div><label for="rt2">Quantidade</label><input type="number" id="rt2" min="1" value="1" inputmode="numeric"></div>`}
<div><label for="rp">Prazo desejado</label><input type="date" id="rp"></div>
<div><label for="ro">Observações</label><input id="ro" placeholder="Opcional"></div>
<div><label>Prioridade</label><label class="req-urg-chk" for="rurg"><input type="checkbox" id="rurg"><span>${urgIco} Marcar como <b>URGENTE</b></span></label></div></div>
<p class="err" id="rerr" role="alert"></p>
<div style="display:flex;gap:8px;justify-content:flex-end;margin-top:14px"><button class="btn ghost" id="rcan">Cancelar</button><button class="btn" id="rsave">${av?"Salvar aviso":"Salvar solicitação"}</button></div></section>`};
const qaReqModal=()=>`<div class="ov"><div class="mod" role="dialog" aria-modal="true" aria-label="Vincular à solicitação de peça" style="max-width:540px">
<h2>Vincular à solicitação de peça</h2>
<p class="mut" style="margin:4px 0 14px">Crie uma solicitação em <b>Solicitações e avisos</b> para acompanhar esta peça urgente.</p>
<div class="g2">
  <div><label for="qr-quem">Solicitante</label><select id="qr-quem">${D.cli?`<option value="${D.cli.id}" ${qaReq.quem===D.cli.id?"selected":""}>Cliente: ${esc(D.cli.nome)}</option>`:""}<option value="0" ${!qaReq.quem?"selected":""}>Loja (uso interno)</option></select></div>
  <div><label for="qr-cat">Tipo da peça *</label><select id="qr-cat">${CATS().map(c=>`<option ${qaReq.cat===c?"selected":""}>${esc(c)}</option>`).join("")}</select></div>
  <div style="grid-column:1/-1"><label for="qr-desc">Descrição da peça (modelo, cor, tamanho) *</label><input id="qr-desc" value="${esc(qaReq.desc)}" placeholder="Ex.: Terno slim azul royal, nº 48"></div>
  <div><label for="qr-qtd">Quantidade *</label><input id="qr-qtd" type="number" min="1" inputmode="numeric" value="${esc(qaReq.qtd)}"></div>
  <div><label for="qr-prz">Prazo desejado</label><input id="qr-prz" type="date" value="${esc(qaReq.prazo)}"></div>
  <div style="grid-column:1/-1"><label for="qr-obs">Observações</label><input id="qr-obs" value="${esc(qaReq.obs)}" placeholder="Ex.: Peça cadastrada na hora durante a locação"></div>
  <div style="grid-column:1/-1"><label class="req-urg-chk ${qaReq.urgente?"on":""}" for="qr-urg"><input type="checkbox" id="qr-urg" ${qaReq.urgente?"checked":""}><span>${urgIco} Marcar como <b>URGENTE</b></span></label></div>
</div>
${qaReq.err?`<p class="err" role="alert">${esc(qaReq.err)}</p>`:""}
<div style="display:flex;gap:8px;justify-content:flex-end;margin-top:18px"><button type="button" class="btn ghost" id="qr-no">Cancelar</button><button type="button" class="btn" id="qr-ok">Salvar solicitação</button></div>
</div></div>`;
const reqIsHot=x=>x.urgente&&!["Solicitação concluída","Cancelado","Concluído"].includes(x.st);
const reqIsDone=x=>x.st==="Solicitação concluída";
const reqRows=()=>REQ.filter(x=>(reqScope==="all"||(x.kind||"solicitacao")===reqScope)&&(!rqs||x.st===rqs)&&(!rq||normTxt(qwho(x)+" "+(x.quem&&C(x.quem)?C(x.quem).tel:"")+" "+x.cat+" "+x.desc+" "+x.obs+" #"+x.id).includes(normTxt(rq)))).slice().sort((a,b)=>(reqIsHot(b)?1:0)-(reqIsHot(a)?1:0)||b.id-a.id);
const reqKanban=(rows,colsList,kKind)=>`<div class="kanban">${colsList.map(st=>{const cols=rows.filter(x=>x.st===st);return`<section class="kcol" data-kdrop="${st}" data-kkind="${kKind}"><div class="kcol-h"><b>${st}</b><span class="tag">${cols.length}</span></div><div class="kcol-body">${cols.map(x=>{const c=x.quem?C(x.quem):null,av=kKind==="aviso",sts=reqStatuses(x),done=reqIsDone(x);return`<article class="kcard ${av?"kav":""} ${done?"done":x.urgente?"urg":""}" ${IS_ADMIN?`draggable="true" data-kdrag="${x.id}"`:""}>
<div class="kcard-top"><div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap"><b>#${x.id}</b>${done?'<span class="done-pill">✓ Finalizada</span>':urgBadge(x)}</div><button class="btn ghost act" data-a="${x.id}" data-k="r">Ações ▾</button></div>
<div class="kcard-tit">${esc(x.cat)}${x.desc&&x.desc!==x.cat?" — "+esc(x.desc):""}</div>
<div class="kcard-meta">
  <div><b>${x.quem?"Cliente:":"Origem:"}</b> ${c?`<button type="button" class="cli-link" data-h="${c.id}">${esc(c.nome)}</button>${c.tel?" · "+esc(c.tel):""}`:x.quem?"Cliente removido":"Loja (uso interno)"}${x.rid?` · Contrato #${x.rid}`:""}</div>
  <div>${av?"":`<b>Qtde:</b> ${x.qtd} · `}<b>Emissão:</b> ${fd(x.em)}${x.prazo?` · <b>Prazo:</b> ${fd(x.prazo)}`:""}</div>
  ${x.obs?`<div><b>Obs.:</b> ${esc(x.obs)}</div>`:""}
</div>
<div class="kcard-foot">${IS_ADMIN?`<select data-rs="${x.id}" aria-label="Status">${sts.map(s=>`<option ${x.st===s?"selected":""}>${s}</option>`).join("")}</select>`:`<span class="tag ${reqStCls(x.st)}">${esc(x.st)}</span>`}${c?`<a class="wa sm" target="_blank" rel="noopener" href="${wa(c,reqMsg(x))}">WhatsApp</a>`:""}</div>
</article>`}).join("")||'<p class="mut" style="margin:6px 2px">Nenhum item.</p>'}</div></section>`}).join("")}</div>`;
const reqTable=(rows,av)=>`<div class="card scroll"><table><tr><th>Nº</th><th>Origem</th><th>Cliente</th><th>${av?"Ação / Tarefa":"Peça solicitada"}</th>${av?"":"<th>Qtde</th>"}<th>Prazo</th><th>Status</th><th></th></tr>
${rows.map(x=>{const c=x.quem?C(x.quem):null,sts=reqStatuses(x),done=reqIsDone(x);return`<tr class="${done?"req-done":x.urgente?"req-urg":""}"><td><div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap"><span>#${x.id}</span>${done?'<span class="done-pill">✓ Finalizada</span>':urgBadge(x)}</div></td><td><b>${x.quem?"Cliente":"Loja"}</b><div class="mut">${fd(x.em)}${x.rid?` · #${x.rid}`:""}</div></td><td class="td-wrap">${c?`<button type="button" class="cli-link" data-h="${c.id}">${esc(c.nome)}</button><div class="mut">${esc(c.tel||"—")}</div>`:x.quem?`<span class="mut">Cliente removido</span>`:`<span class="mut">—</span>`}</td><td class="td-wrap"><b>${esc(x.cat)}</b>${x.desc&&x.desc!==x.cat?" — "+esc(x.desc):""}${x.obs?`<div class="mut">${esc(x.obs)}</div>`:""}</td>${av?"":`<td>${x.qtd}</td>`}<td>${fd(x.prazo)}</td><td>${IS_ADMIN?`<select data-rs="${x.id}" aria-label="Status" style="min-height:32px;font-size:12.5px">${sts.map(s=>`<option ${x.st===s?"selected":""}>${s}</option>`).join("")}</select>`:`<span class="tag ${reqStCls(x.st)}">${esc(x.st)}</span>`}</td><td><button class="btn ghost act" data-a="${x.id}" data-k="r">Ações ▾</button></td></tr>`}).join("")||`<tr><td colspan="${av?7:8}" class="mut">Nenhum registro encontrado.</td></tr>`}</table></div>`;
function reqs(){
const rows=reqRows(),solRows=rows.filter(x=>(x.kind||"solicitacao")!=="aviso"),avRows=rows.filter(x=>x.kind==="aviso");
const solAll=REQ.filter(x=>(x.kind||"solicitacao")!=="aviso"),avAll=REQ.filter(x=>x.kind==="aviso");
const scopeAll=reqScope==="aviso"?avAll:reqScope==="solicitacao"?solAll:REQ;
const optL=(arr,list)=>arr.map(s=>`<option value="${esc(s)}" ${rqs===s?"selected":""}>${esc(s)} (${list.filter(x=>x.st===s).length})</option>`).join("");
const stMenu=reqScope==="aviso"?optL(AS,avAll):reqScope==="solicitacao"?optL(RS,solAll):`<optgroup label="Solicitações">${optL(RS,solAll)}</optgroup><optgroup label="Avisos">${optL(AS,avAll)}</optgroup>`;
const nUrg=REQ.filter(reqIsHot).length;
const nPend=REQ.filter(x=>["Pendente","A fazer"].includes(x.st)).length;
return `<div class="tbl-screen"><div class="top"><h1>Solicitações e avisos</h1><div class="top-act">${tblBtns("req")}<button class="btn" data-rn>+ Novo cadastro</button></div></div>
<p class="mut" style="margin:-12px 0 16px">Pedidos de peças e avisos/tarefas internas · ${nPend} em aberto${nUrg?` · <span class="urg-pill">${urgIco} ${nUrg} ${nUrg===1?"urgente":"urgentes"}</span>`:""}</p>
${RF?rform():""}
<div class="req-bar">
  <div class="req-flt"><input id="rq" placeholder="Buscar por cliente, peça, tarefa ou nº" value="${esc(rq)}"><select id="rqscope" aria-label="Tipo de visualização"><option value="all" ${reqScope==="all"?"selected":""}>Solicitações e avisos</option><option value="solicitacao" ${reqScope==="solicitacao"?"selected":""}>Somente Solicitações</option><option value="aviso" ${reqScope==="aviso"?"selected":""}>Somente Avisos</option></select><select id="rqs" aria-label="Filtrar por status"><option value="">Todos os status (${scopeAll.length})</option>${stMenu}</select></div>
  <div class="view-sw" role="group" aria-label="Modo de visualização">
    <button type="button" data-rqv="table" class="${reqView==="table"?"on":""}" title="Visualizar em tabela" aria-pressed="${reqView==="table"}">${tblIco}<span>Tabela</span></button>
    <button type="button" data-rqv="kanban" class="${reqView==="kanban"?"on":""}" title="Visualizar em Kanban" aria-pressed="${reqView==="kanban"}">${kbnIco}<span>Kanban</span></button>
  </div>
</div>
${reqScope!=="aviso"?`<section class="req-sec"><div class="req-sh"><h2>Solicitações <span class="tag">${solRows.length}</span></h2></div>${reqView==="kanban"?reqKanban(solRows,RS,"solicitacao"):reqTable(solRows,false)}</section>`:""}
${reqScope!=="solicitacao"?`<section class="req-sec"><div class="req-sh"><h2>Avisos e Tarefas <span class="tag">${avRows.length}</span></h2></div>${reqView==="kanban"?reqKanban(avRows,AS,"aviso"):reqTable(avRows,true)}</section>`:""}
</div>${tblReport(getTbl("req"))}`}
const itLbl=s=>s.nome+(s.cod!=null?" nº "+s.cod:"")+" · tam "+s.tam+" · "+s.cor;
const chkBase=(r,kind)=>{const all=()=>itensOf(r).map(x=>({k:"i"+x.id,txt:itLbl(x),orig:itLbl(x),ok:true}));
if(kind==="in"&&r.chk&&r.chk.out)return r.chk.out.itens.map(x=>({k:x.k,txt:x.txt,orig:x.txt,ok:!!x.ok,na:!x.ok,extra:false}));return all()};
const chkChips=r=>["out","in"].filter(k=>r.chk&&r.chk[k]).map(k=>{const c=r.chk[k],it=c.itens.filter(x=>!x.na),ok=it.filter(x=>x.ok).length,nt=[];
it.forEach(x=>{if(!x.ok)nt.push((k==="out"?"Não levou: ":"Não devolveu: ")+x.txt);else if(x.extra)nt.push("Extra: "+x.txt);else if(x.txt!==x.orig)nt.push(x.orig+" → "+x.txt)});
return `<div class="chkc"><span class="tag ${ok===it.length?"ok":"warn"}">${k==="out"?"Retirada":"Devolução"} ${ok===it.length?"completa":"incompleta"} · ${ok}/${it.length}</span> <span class="mut">${fdt(c.ts)}</span>${nt.map(t=>` <span class="tag">${esc(t)}</span>`).join("")}</div>`}).join("");
function askAtdConfirm(title,sub){return new Promise(res=>{
  if(!ATD.length&&!IS_ADMIN)return res({atdId:"",atdNome:"Atendimento"});
  const ov=document.createElement("div");ov.className="ov ov-top";
  ov.innerHTML=`<div class="pinbox" role="dialog" aria-modal="true" aria-label="${esc(title)}" style="width:min(410px,100%)"><h2>${esc(title)}</h2><p class="mut" style="margin:6px 0 14px">${esc(sub||"")}</p><label for="akad">Responsável *</label><select id="akad" style="margin-bottom:12px"><option value="">Selecione quem assumirá…</option>${ATD.map(a=>`<option value="${a.id}">${esc(a.nome)}</option>`).join("")}${IS_ADMIN?'<option value="__adm__">Administração (PIN admin)</option>':""}</select><label id="akpnl" for="akpn">PIN *</label><input id="akpn" type="password" inputmode="numeric" maxlength="6" placeholder="••••" autocomplete="off"><p class="err" id="akerr" role="alert"></p><div class="pinbt"><button class="btn ghost" id="akno" type="button">Cancelar</button><button class="btn" id="akok" type="button">Confirmar</button></div></div>`;
  document.body.appendChild(ov);
  const sa=ov.querySelector("#akad"),sp=ov.querySelector("#akpn"),pl=ov.querySelector("#akpnl"),er=ov.querySelector("#akerr"),okb=ov.querySelector("#akok"),nob=ov.querySelector("#akno");
  let busy=false;
  const syncLbl=()=>{const adm=sa.value==="__adm__";pl.textContent=adm?"PIN administração *":"PIN da atendente *";sp.maxLength=adm?6:4;er.textContent=""};
  sa.onchange=()=>{syncLbl();if(sa.value)sp.focus()};
  sa.focus();
  const end=v=>{ov.remove();document.removeEventListener("keydown",kd);res(v)};
  const submit=async()=>{
    if(busy)return;
    const isAdm=sa.value==="__adm__",p=sp.value.trim();
    if(!sa.value){er.textContent="Selecione a responsável.";sa.focus();return}
    if(isAdm&&IS_ADMIN){
      if(!/^\d{4,6}$/.test(p)){er.textContent="Informe o PIN da administração (4 a 6 números).";sp.focus();return}
      busy=true;okb.disabled=true;nob.disabled=true;okb.textContent="Verificando…";er.textContent="";
      try{
        const ok=await API.verifyAdminPin(p);
        if(!ok){er.textContent="PIN administração incorreto.";sp.value="";sp.focus();return}
        return end({atdId:"",atdNome:"Administração"});
      }catch(e){er.textContent=e.message||"Erro ao verificar PIN.";return}
      finally{if(ov.isConnected){busy=false;okb.disabled=false;nob.disabled=false;okb.textContent="Confirmar"}}
    }
    const a=ATD.find(x=>x.id===sa.value);
    if(!a){er.textContent="Selecione a atendente responsável.";sa.focus();return}
    if(!/^\d{4}$/.test(p)){er.textContent="Informe o PIN de 4 números da atendente.";sp.focus();return}
    busy=true;okb.disabled=true;nob.disabled=true;okb.textContent="Verificando…";er.textContent="";
    try{
      const ok=await API.verifyAttendantPin(a.id,p);
      if(!ok){er.textContent="PIN incorreto.";sp.value="";sp.focus();return}
      return end({atdId:a.id,atdNome:a.nome});
    }catch(e){er.textContent=e.message||"Erro ao verificar PIN.";return}
    finally{if(ov.isConnected){busy=false;okb.disabled=false;nob.disabled=false;okb.textContent="Confirmar"}}
  };
  const kd=e=>{if(e.key==="Escape"&&!busy){e.stopPropagation();end(null)}if(e.key==="Enter"&&!busy&&document.activeElement===sp){e.preventDefault();submit()}};
  document.addEventListener("keydown",kd);
  sp.oninput=()=>{sp.value=sp.value.replace(/\D/g,"");er.textContent=""};
  nob.onclick=()=>{if(!busy)end(null)};
  okb.onclick=submit;
})}
function askChk({title,sub,items,label,verb,askProva,provouInit}){return new Promise(res=>{const ov=document.createElement("div");ov.className="ov ov-top";let L=items.map(x=>({...x})),xn=0,atdId=IS_ADMIN?"__adm__":"",pin="",err="",provou=!!provouInit;
const done=v=>{ov.remove();document.removeEventListener("keydown",kd);res(v)},kd=e=>{if(e.key==="Escape")done(null)};document.addEventListener("keydown",kd);
const sum=()=>{const it=L.filter(x=>!x.na),ok=it.filter(x=>x.ok).length,el=ov.querySelector("#csum");el.innerHTML=`<b>${ok} de ${it.length}</b> itens marcados`+(ok<it.length?` · ${it.length-ok} ficará como pendente (${verb})`:"");el.className=ok<it.length?"err":"mut"};
const draw2=()=>{const isAdm=atdId==="__adm__";ov.innerHTML=`<div class="chkbox" role="dialog" aria-modal="true" aria-label="${esc(title)}"><h2>${esc(title)}</h2><p class="mut" style="margin:4px 0 12px">${esc(sub)}</p><div class="chkl">${L.map((x,i)=>`<div class="ckr${x.na?" na":""}"><input type="checkbox" data-ci="${i}" ${x.ok?"checked":""} ${x.na?"disabled":""} aria-label="Conferido"><input class="ckt" data-ct="${i}" value="${esc(x.txt)}" ${x.na?"disabled":""} placeholder="Descreva o item" aria-label="Descrição do item">${x.na?'<span class="tag">não retirado</span>':x.extra?`<span class="tag inf">extra</span><button class="btn ghost xs" data-cx="${i}" aria-label="Remover item">✕</button>`:x.txt!==x.orig?'<span class="tag warn">alterado</span>':""}</div>`).join("")}</div><button class="btn ghost xs" id="cadd" style="margin:12px 0 8px">+ Adicionar item</button><button class="btn ghost xs" id="call" style="margin:12px 0 8px 6px">Marcar todos</button>${askProva?`<label class="ck-prova${provou?" on":""}" for="ckprova"><input type="checkbox" id="ckprova" ${provou?"checked":""}><span><b>Cliente experimentou as peças antes de retirar</b><small class="mut">Marque se o cliente vestiu o traje na loja antes de levar</small></span></label>`:""}<p id="csum"></p>
${(ATD.length||IS_ADMIN)?`<div class="ck-atd"><div><label for="ckatd">Responsável *</label><select id="ckatd">${IS_ADMIN?`<option value="__adm__" ${isAdm?"selected":""}>Administração (PIN admin)</option>`:`<option value="">Selecione seu nome…</option>`}${ATD.map(a=>`<option value="${a.id}" ${atdId===a.id?"selected":""}>${esc(a.nome)}</option>`).join("")}</select></div><div><label for="ckpin">${isAdm?"PIN administração *":"PIN da atendente *"}</label><input id="ckpin" type="password" inputmode="numeric" maxlength="${isAdm?6:4}" value="${esc(pin)}" placeholder="••••" autocomplete="off"></div></div>`:'<p class="mut" style="margin:10px 0 0">Nenhuma atendente cadastrada em Configurações.</p>'}
<p class="err" id="ckerr" role="alert">${esc(err)}</p>
<div class="pinbt"><button class="btn ghost" id="cno">Cancelar</button><button class="btn" id="cok">${label}</button></div></div>`;
ov.querySelectorAll("[data-ci]").forEach(b=>b.onchange=()=>{L[+b.dataset.ci].ok=b.checked;sum()});
ov.querySelectorAll("[data-ct]").forEach(b=>b.onchange=()=>{L[+b.dataset.ct].txt=b.value;draw2()});
ov.querySelectorAll("[data-cx]").forEach(b=>b.onclick=()=>{L.splice(+b.dataset.cx,1);draw2()});
ov.querySelector("#cadd").onclick=()=>{L.push({k:"x"+Date.now()+xn++,txt:"",orig:"",ok:true,extra:true});draw2();const t=ov.querySelectorAll(".ckt");t[t.length-1].focus()};
ov.querySelector("#call").onclick=()=>{L.forEach(x=>{if(!x.na)x.ok=true});draw2()};
const pv=ov.querySelector("#ckprova");if(pv)pv.onchange=()=>{provou=pv.checked;const lb=pv.closest(".ck-prova");if(lb)lb.classList.toggle("on",provou)};
const sa=ov.querySelector("#ckatd"),sp=ov.querySelector("#ckpin"),er=ov.querySelector("#ckerr");
if(sa)sa.onchange=()=>{atdId=sa.value;pin="";err="";draw2()};
if(sp)sp.oninput=()=>{sp.value=sp.value.replace(/\D/g,"");pin=sp.value;err="";if(er)er.textContent=""};
ov.querySelector("#cno").onclick=()=>done(null);
ov.querySelector("#cok").onclick=async()=>{
  let aNome=IS_ADMIN?"Administração":"Atendimento",realAtdId="";
  if(atdId==="__adm__"&&IS_ADMIN){
    if(!/^\d{4,6}$/.test(pin)){err="Informe o PIN da administração (4 a 6 números).";er.textContent=err;if(sp)sp.focus();return}
    const btn=ov.querySelector("#cok");btn.disabled=true;btn.textContent="Verificando…";
    try{const ok=await API.verifyAdminPin(pin);if(!ok){err="PIN administração incorreto.";er.textContent=err;pin="";if(sp){sp.value="";sp.focus()}btn.disabled=false;btn.textContent=label;return}aNome="Administração"}
    catch(e){err=e.message||"Erro ao verificar PIN.";er.textContent=err;btn.disabled=false;btn.textContent=label;return}
  }else if(ATD.length){
    const a=ATD.find(x=>x.id===atdId);
    if(!a){err="Selecione a atendente responsável.";er.textContent=err;if(sa)sa.focus();return}
    if(!/^\d{4}$/.test(pin)){err="Informe o PIN de 4 números da atendente.";er.textContent=err;if(sp)sp.focus();return}
    const btn=ov.querySelector("#cok");btn.disabled=true;btn.textContent="Verificando…";
    try{const ok=await API.verifyAttendantPin(a.id,pin);if(!ok){err="PIN da atendente incorreto.";er.textContent=err;pin="";if(sp){sp.value="";sp.focus()}btn.disabled=false;btn.textContent=label;return}aNome=a.nome;realAtdId=a.id}
    catch(e){err=e.message||"Erro ao verificar PIN.";er.textContent=err;btn.disabled=false;btn.textContent=label;return}
  }
  done({items:L.filter(x=>!(x.extra&&!x.txt.trim())).map(x=>({k:x.k,txt:x.txt.trim()||x.orig,orig:x.orig,ok:!!x.ok&&!x.na,na:!!x.na,extra:!!x.extra})),atdId:realAtdId,atdNome:aNome,...(askProva?{provou:!!provou}:{})});
};sum()};
document.body.appendChild(ov);draw2()})}
async function maybeCleanupTempStock(r){
  if(!r||!isFinalizada(r))return[];
  const tempIds=r.itens.filter(id=>isTempStock(STOCK.find(s=>s.id===id)));
  if(!tempIds.length)return[];
  try{
    const removed=await API.cleanupTempStock(r.id);
    if(!removed||!removed.length)return[];
    const remSet=new Set(removed.map(String));
    r.itensSnap=r.itensSnap||[];
    removed.forEach(sid=>{
      const idStr=String(sid),p=STOCK.find(s=>s.id===idStr);
      if(p){
        if(!r.itensSnap.some(x=>String(x.id)===idStr))r.itensSnap.push(snapFromStock(p));
        const idx=STOCK.findIndex(s=>s.id===idStr);
        if(idx>=0)STOCK.splice(idx,1);
      }
    });
    RENT.forEach(x=>{if(x.itens.some(i=>remSet.has(String(i))))x.itens=x.itens.filter(i=>!remSet.has(String(i)))});
    return removed;
  }catch(e){console.warn("[Limpeza item temporário]",e);return[]}
}
async function openChk(r,kind,k){const out=kind==="out",res=await askChk({title:(out?"Conferência de retirada":"Conferência de devolução")+" · #"+r.id,sub:(C(r.cid)?C(r.cid).nome+" · ":"")+(out?"Marque o que o cliente está levando. Se trocou tamanho ou cor, edite a descrição.":"Marque o que o cliente está devolvendo. Edite se algo voltou diferente."),items:chkBase(r,kind),label:out?"Confirmar retirada":"Confirmar devolução",verb:out?"não levado":"não devolvido",askProva:out,provouInit:false});
if(!res)return;const it=res.items,next=JSON.parse(JSON.stringify(r.chk||{}));next[kind]={ts:new Date().toISOString(),itens:it,atdId:res.atdId,atdNome:res.atdNome,...(out?{provou:!!res.provou}:{})};const nextPT={...(r.prodTasks||{})};if(res.atdId)nextPT[k]={atdId:res.atdId,atdNome:res.atdNome,ts:new Date().toISOString(),by:res.atdNome};const t=it.filter(x=>!x.na),ok=t.filter(x=>x.ok).length,mud=[`${ok}/${t.length} itens conferidos`];if(out)mud.push(res.provou?"Prova antes de retirar: Sim":"Prova antes de retirar: Não");const nextEH=addEditLog({...r},res.atdNome,out?"Conferência de retirada":"Conferência de devolução",mud);
try{await API.updateRentalChk(r.id,next,k,nextEH,nextPT);r.chk=next;r.st=k;r.prodTasks=nextPT;r.editHist=nextEH;
let tempRem=[];if(!out)tempRem=await maybeCleanupTempStock(r);
await addNotif({tipo:out?"retirada":"devolucao",titulo:`${out?"Retirada":"Devolução"} ${ok===t.length?"confirmada":"parcial"} · #${r.id}`,detalhe:`${(C(r.cid)||{}).nome||"Cliente"} · ${ok}/${t.length} itens`,autor:res.atdNome,refId:r.id});
if(!out)postModal={kind:"devolucao",id:r.id,ok,total:t.length};draw();show((out?"Retirada":"Devolução")+" confirmada: "+ok+"/"+t.length+" itens"+(tempRem.length?" · item temporário removido do estoque":""))}catch(e){show(e.message)}}
const phs=(r,k)=>{const c=r.chk&&r.chk[k];if(!c)return null;const it=c.itens.filter(x=>!x.na),ok=it.filter(x=>x.ok).length;return{c,it,ok,inc:ok<it.length}};
const incR=r=>{if(r.st==="cancelado")return false;const p=phs(r,"out");return !!p&&p.inc},incD=r=>{if(r.st==="cancelado")return false;const p=phs(r,"in");return !!p&&p.inc};
const chkTags=r=>["out","in"].map(k=>{const p=phs(r,k);if(!p)return"";const lb=k==="out"?"Retirada":"Devolução";return `<span class="tag ${p.inc?"warn":"ok"}" title="${lb} ${p.inc?"incompleta":"completa"} · ${p.ok}/${p.it.length}">${k==="out"?"Ret.":"Dev."} ${p.ok}/${p.it.length}${p.inc?" ⚠":""}</span>`}).join("")||'<span class="mut">—</span>';
const chkPanel=r=>{const hasIn=r.st==="devolvido"||!!phs(r,"in"),hasOut=hasIn||r.st==="retirado"||!!phs(r,"out");const ph=k=>{const lab=k==="out"?"Retirada":"Devolução",p=phs(r,k),doneK=k==="out"?hasOut:hasIn,canRev=k==="in"?hasIn:(hasOut&&!hasIn);
if(!p)return `<div class="ckp"><div class="ckh"><b>${lab}</b><span class="tag">${doneK?"sem conferência":"aguardando"}</span></div>${doneK?`<div class="cka"><button class="btn ghost xs" data-chkedit="${r.id}:${k}">Editar ${k==="out"?"retirada":"devolução"}</button>${canRev?`<button class="btn ghost xs" data-chkrev="${r.id}:${k}" style="color:var(--warn)">Reverter ${k==="out"?"retirada":"devolução"}</button>`:""}</div>`:""}</div>`;
const c=p.c,pvTag=(k==="out"&&typeof c.provou==="boolean")?(c.provou?'<span class="tag ok">✓ Provou na retirada</span>':'<span class="tag">Não provou na retirada</span>'):"";return `<div class="ckp ${p.inc?"inc":""}"><div class="ckh"><b>${lab}</b><span class="tag ${p.inc?"warn":"ok"}">${lab} ${p.inc?"incompleta":"completa"} · ${p.ok}/${p.it.length}</span></div>${pvTag?`<div style="margin:4px 0">${pvTag}</div>`:""}<div class="mut" style="font-size:12px">${fdt(c.ts)}${c.atdNome?` · Por <b>${esc(c.atdNome)}</b>`:""}${c.upd?" · editada em "+fdt(c.upd)+(c.updBy?" por <b>"+esc(c.updBy)+"</b>":""):""}</div>
<ul class="cki">${c.itens.map(x=>`<li class="${x.na?"na":x.ok?"y":"n"}"><span class="ico">${x.na?"–":x.ok?"✓":"✗"}</span><span>${esc(x.txt)}${x.extra?' <span class="tag inf">extra</span>':!x.na&&x.ok&&x.txt!==x.orig?' <span class="tag warn">alterado</span>':""}${x.na?' <span class="mut">(não retirado)</span>':!x.na&&!x.ok?` <span class="mut">(${k==="out"?"ainda não retirado":"ainda não devolvido"})</span>`:""}</span></li>`).join("")}</ul>
<div class="cka">${p.inc?`<button class="btn xs" data-chkall="${r.id}:${k}">${k==="out"?"Retirou o restante":"Devolveu o restante"}</button>`:""}<button class="btn ghost xs" data-chkedit="${r.id}:${k}">${k==="out"?"Editar retirada":"Editar devolução"}</button>${canRev?`<button class="btn ghost xs" data-chkrev="${r.id}:${k}" style="color:var(--warn)">${k==="out"?"Reverter retirada":"Reverter devolução"}</button>`:""}</div></div>`};
return `<div class="itl chkw"><b>Conferência</b><div class="ckg">${ph("out")}${ph("in")}</div></div>`};
const chkCascObj=chk=>{if(!(chk&&chk.out&&chk.in))return;chk.in.itens.forEach(x=>{const o=chk.out.itens.find(z=>z.k===x.k);if(o){if(o.ok&&x.na){x.na=false;x.ok=false}else if(!o.ok&&!x.na){x.na=true;x.ok=false}}})};
async function chkMore(r,k){const out=k==="out",c=r.chk&&r.chk[k],items=c?c.itens.map(x=>({...x})):chkBase(r,k);
const res=await askChk({title:(out?"Editar conferência de retirada":"Editar conferência de devolução")+" · #"+r.id,sub:(C(r.cid)?C(r.cid).nome+" · ":"")+"Marque, desmarque ou edite os itens desta "+(out?"retirada":"devolução")+".",items,label:"Salvar alterações",verb:out?"não levado":"não devolvido",askProva:out,provouInit:!!(c&&c.provou)});if(!res)return;
const next=JSON.parse(JSON.stringify(r.chk||{}));
next[k]={ts:c&&c.ts?c.ts:new Date().toISOString(),atdId:c&&c.atdId?c.atdId:res.atdId,atdNome:c&&c.atdNome?c.atdNome:res.atdNome,itens:res.items,upd:new Date().toISOString(),updBy:res.atdNome,...(out?{provou:!!res.provou}:{})};
if(out)chkCascObj(next);
const it=next[k].itens.filter(x=>!x.na),ok=it.filter(x=>x.ok).length,mud=[`${ok}/${it.length} itens conferidos`];if(out)mud.push(res.provou?"Prova antes de retirar: Sim":"Prova antes de retirar: Não");const nextEH=addEditLog({...r},res.atdNome,(out?"Retirada":"Devolução")+" editada",mud);
try{await API.updateRentalChk(r.id,next,null,nextEH);r.chk=next;r.editHist=nextEH;
let tempRem=[];if(!out)tempRem=await maybeCleanupTempStock(r);
await addNotif({tipo:out?"retirada":"devolucao",titulo:`${out?"Retirada":"Devolução"} editada · #${r.id}`,detalhe:`${(C(r.cid)||{}).nome||"Cliente"} · ${ok}/${it.length} itens`,autor:res.atdNome,refId:r.id});
if(!out&&ok===it.length)postModal={kind:"devolucao",id:r.id,ok,total:it.length};draw();show("Conferência de "+(out?"retirada":"devolução")+" atualizada"+(tempRem.length?" · item temporário removido do estoque":""))}catch(e){show(e.message)}}
function askRevert({r,k,targetSt}){return new Promise(res=>{const out=k==="out",ov=document.createElement("div");ov.className="ov ov-top";
let stNew=out?(targetSt||"pronto"):"retirado",motivo="",atdId=IS_ADMIN?"__adm__":"",pin="",err="";
const preSts=ST.filter(([s])=>!["retirado","devolvido"].includes(s));
const done=v=>{ov.remove();document.removeEventListener("keydown",kd);res(v)},kd=e=>{if(e.key==="Escape")done(null)};document.addEventListener("keydown",kd);
const draw2=()=>{const isAdm=atdId==="__adm__";ov.innerHTML=`<div class="pinbox" role="dialog" aria-modal="true" aria-label="Reverter baixa" style="width:min(440px,100%)"><h2>${out?"Reverter retirada":"Reverter devolução"} · #${r.id}</h2>
<p class="mut" style="margin:6px 0 14px">${nm(r)} · ${out?"A baixa de retirada será removida e a locação voltará para aguardando retirada.":"A baixa de devolução será removida e a locação voltará para Retirado."}</p>
${out?`<div style="margin-bottom:12px"><label for="rv-st">Novo status após reverter</label><select id="rv-st">${preSts.map(([s,l])=>`<option value="${s}" ${stNew===s?"selected":""}>${esc(l)}</option>`).join("")}</select></div>`:""}
<div style="margin-bottom:12px"><label for="rv-mot">Motivo (opcional)</label><input id="rv-mot" value="${esc(motivo)}" placeholder="Ex.: baixa lançada por engano"></div>
${(ATD.length||IS_ADMIN)?`<div style="margin-bottom:12px"><label for="rv-atd">Responsável pela reversão *</label><select id="rv-atd">${IS_ADMIN?`<option value="__adm__" ${isAdm?"selected":""}>Administração (PIN admin)</option>`:`<option value="">Selecione seu nome…</option>`}${ATD.map(a=>`<option value="${a.id}" ${atdId===a.id?"selected":""}>${esc(a.nome)}</option>`).join("")}</select></div><div><label for="rv-pin">${isAdm?"PIN administração *":"PIN da atendente *"}</label><input id="rv-pin" type="password" inputmode="numeric" maxlength="${isAdm?6:4}" value="${esc(pin)}" placeholder="••••" autocomplete="off"></div>`:""}
<p class="err" id="rv-err" role="alert">${esc(err)}</p>
<div class="pinbt"><button class="btn ghost" id="rv-no" type="button">Cancelar</button><button class="btn" id="rv-ok" type="button" style="background:var(--warn);color:#fff">Confirmar reversão</button></div></div>`;
const rs=ov.querySelector("#rv-st"),rm=ov.querySelector("#rv-mot"),ra=ov.querySelector("#rv-atd"),rp=ov.querySelector("#rv-pin"),re=ov.querySelector("#rv-err"),okb=ov.querySelector("#rv-ok");
if(rs)rs.onchange=()=>{stNew=rs.value};
if(rm)rm.oninput=()=>{motivo=rm.value};
if(ra)ra.onchange=()=>{atdId=ra.value;pin="";err="";draw2()};
if(rp)rp.oninput=()=>{rp.value=rp.value.replace(/\D/g,"");pin=rp.value;err="";if(re)re.textContent=""};
ov.querySelector("#rv-no").onclick=()=>done(null);
okb.onclick=async()=>{
  let aNome=IS_ADMIN?"Administração":"Atendimento";
  if(atdId==="__adm__"&&IS_ADMIN){
    if(!/^\d{4,6}$/.test(pin)){err="Informe o PIN da administração (4 a 6 números).";re.textContent=err;if(rp)rp.focus();return}
    okb.disabled=true;okb.textContent="Revertendo…";
    try{const ok=await API.verifyAdminPin(pin);if(!ok){err="PIN administração incorreto.";re.textContent=err;pin="";if(rp){rp.value="";rp.focus()}okb.disabled=false;okb.textContent="Confirmar reversão";return}aNome="Administração"}
    catch(e){err=e.message||"Erro ao verificar PIN.";re.textContent=err;okb.disabled=false;okb.textContent="Confirmar reversão";return}
  }else if(ATD.length){
    const a=ATD.find(x=>x.id===atdId);
    if(!a){err="Selecione a atendente responsável.";re.textContent=err;if(ra)ra.focus();return}
    if(!/^\d{4}$/.test(pin)){err="Informe o PIN de 4 números da atendente.";re.textContent=err;if(rp)rp.focus();return}
    okb.disabled=true;okb.textContent="Revertendo…";
    try{const ok=await API.verifyAttendantPin(a.id,pin);if(!ok){err="PIN da atendente incorreto.";re.textContent=err;pin="";if(rp){rp.value="";rp.focus()}okb.disabled=false;okb.textContent="Confirmar reversão";return}aNome=a.nome}
    catch(e){err=e.message||"Erro ao verificar PIN.";re.textContent=err;okb.disabled=false;okb.textContent="Confirmar reversão";return}
  }
  done({stNew,motivo:motivo.trim(),by:aNome});
};};
document.body.appendChild(ov);draw2()})}
async function revertChk(r,k,targetSt){const out=k==="out";
if(out&&(r.st==="devolvido"||(r.chk&&r.chk.in)))return show("Esta locação já teve devolução registrada. Reverta a devolução primeiro.");
const res=await askRevert({r,k,targetSt});if(!res)return;
const next=JSON.parse(JSON.stringify(r.chk||{}));delete next[k];
const oldLbl=(ST.find(z=>z[0]===r.st)||["",r.st])[1],newLbl=(ST.find(z=>z[0]===res.stNew)||["",res.stNew])[1];
const mud=[out?"Baixa de retirada revertida":"Baixa de devolução revertida",`${oldLbl} → ${newLbl}`];
if(res.motivo)mud.push("Motivo: "+res.motivo);
const nextEH=addEditLog({...r},res.by,out?"Reversão de retirada":"Reversão de devolução",mud);
try{await API.updateRentalChk(r.id,next,res.stNew,nextEH);
r.chk=Object.keys(next).length?next:undefined;r.st=res.stNew;r.editHist=nextEH;
await addNotif({tipo:out?"retirada":"devolucao",titulo:`${out?"Retirada":"Devolução"} revertida · #${r.id}`,detalhe:`${(C(r.cid)||{}).nome||"Cliente"} · ${oldLbl} → ${newLbl}`,autor:res.by,refId:r.id});
draw();show((out?"Retirada":"Devolução")+" revertida: "+newLbl)}catch(e){show(e.message)}}
async function setSt(r,k){if(k===r.st){draw();return}if(k==="cancelado"){draw();openCancelModal(r.id);return}const pre=["prep","lavagem","pronto"];if(r.st==="devolvido"&&pre.includes(k)){draw();return show("Reverta a devolução primeiro antes de voltar para antes da retirada.")}if(r.st==="devolvido"&&k==="retirado"){draw();return revertChk(r,"in","retirado")}if(r.st==="retirado"&&pre.includes(k)){draw();return revertChk(r,"out",k)}if(k==="retirado"&&r.total-r.pago>.001){draw();return show("Pagamento integral é exigido antes da retirada: falta "+brl(r.total-r.pago)+". Use Registrar pagamento.")}if(k==="retirado"||k==="devolvido"){draw();openChk(r,k==="retirado"?"out":"in",k);return}
const oldLbl=(ST.find(z=>z[0]===r.st)||["","Cancelado"])[1],newLbl=(ST.find(z=>z[0]===k)||["",k])[1];
const oldIdx=PROD_COLS.findIndex(z=>z[0]===r.st),newIdx=PROD_COLS.findIndex(z=>z[0]===k),backMove=oldIdx>=0&&newIdx>=0&&newIdx<oldIdx;
menu=null;draw();
const atd=await askAtdConfirm((backMove?"Voltar para ":"Mover para ")+`"${newLbl}" · #${r.id}`,`${(C(r.cid)||{}).nome||"Cliente"} · ${oldLbl} → ${newLbl}. Selecione quem assumirá e confirme o PIN.`);
if(!atd){draw();return}
const nextPT={...(r.prodTasks||{})};
if(atd.atdId)nextPT[k]={atdId:atd.atdId,atdNome:atd.atdNome,ts:new Date().toISOString(),by:atd.atdNome};
const nextEH=addEditLog({...r},atd.atdNome,backMove?"Retorno de etapa":"Alteração de status",[`${oldLbl} → ${newLbl}`,`Responsável: ${atd.atdNome}`]);
try{await API.updateRentalStatus(r.id,k,nextEH,nextPT);r.st=k;r.prodTasks=nextPT;r.editHist=nextEH;await addNotif({tipo:"producao",titulo:`${backMove?"Retorno na produção":"Produção"} · #${r.id}`,detalhe:`${(C(r.cid)||{}).nome||"Cliente"} · ${oldLbl} → ${newLbl}`,autor:atd.atdNome,refId:r.id});draw();show(`${newLbl} · ${atd.atdNome}`)}catch(e){draw();show(e.message)}}
const urgH=()=>{if(!D.evento||D.edit||!D.itens.length||D.evento>add(TODAY,7))return"";return `<div class="hint">⚠ Evento em até 7 dias: o contrato prevê taxa de urgência de R$ 50,00. Para incluir, digite <b>${brl(soma(D.itens)+50)}</b> em Valor total.</div>`};
let LOGGED=false,fails=0,lockUntil=0;
const applyAllAdjs=allAdjs=>{STOCK.forEach(s=>{s.hist=allAdjs.filter(a=>Number(a.stock_id)===Number(s.id)).map(a=>({id:Number(a.id),d:a.data,tipo:a.tipo,onde:a.onde,desc:a.descr||"",custo:a.custo!=null?Number(a.custo):null,rid:a.rental_id?Number(a.rental_id):null}))})};
function applyLoaded(d){IS_ADMIN=!!d.isAdmin;ADM_DEFAULT=!!d.admDefault;CLIENTS=d.clients;STOCK=d.stock;RENT=d.rentals;REQ=d.requests;ATD=d.attendants;const stMap={ajuste:"prep",passagem:"lavagem",externo:"prep"};RENT.forEach(r=>{if(stMap[r.st])r.st=stMap[r.st];if(r.prodTasks){const pt=r.prodTasks;if(pt.ajuste&&!pt.prep)pt.prep=pt.ajuste;if(pt.externo&&!pt.prep)pt.prep=pt.externo;if(pt.passagem&&!pt.lavagem)pt.lavagem=pt.passagem}if(!r.atend&&r.atendId){const a=ATD.find(x=>x.id===r.atendId);if(a)r.atend=a.nome}});PONTO=d.ponto;HOUR_BANK=d.hourBank||[];SIGN=d.sign;TPL=cloneTpl(d.contractTpl);TPL_ED=null;MSG_TPL=cloneMsg(d.msgTpl);MSG_ED=null;NOTIFS=d.notifs||[];document.body.classList.toggle("no-adm",!IS_ADMIN);updNotifBadge()}
async function lock(){ADM.until=0;LOGGED=false;IS_ADMIN=false;USER_EMAIL="";CLIENTS=[];STOCK=[];RENT=[];REQ=[];ATD=[];ATD=[];PONTO=[];HOUR_BANK=[];NOTIFS=[];TPL=cloneTpl(DEF_TPL);TPL_ED=null;MSG_TPL=cloneMsg(DEF_MSG);MSG_ED=null;notifModalOpen=false;notifTab="acts";lastReqAlertAt=0;reqAlertPending=false;lastSyncAt=0;syncing=false;refreshPending=false;ptAuth=null;ptConfirm=null;updNotifBadge();try{await API.signOut()}catch(_){}document.body.classList.add("locked");document.body.classList.remove("no-adm");$("#lemail").value="";$("#lpass").value="";$("#lerr").textContent=""}
let bkp=null;
const BK="may-ternos-backup";
const bkData=()=>({formato:BK,versao:1,gerado_em:new Date().toISOString(),dados:{clientes:CLIENTS,estoque:STOCK,locacoes:RENT,solicitacoes:REQ,assinatura:SIGN,contrato:TPL,ponto:PONTO}});
const dlf=(nome,txt,tipo)=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([txt],{type:tipo}));a.download=nome;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1500)};
const fmtKB=n=>n<1024?n+" B":n<1048576?(n/1024).toFixed(1).replace(".",",")+" KB":(n/1048576).toFixed(2).replace(".",",")+" MB";
function exportCSV(k){
const nmC=id=>{const c=CLIENTS.find(x=>x.id===id);return c?c.nome:""},it=r=>itensOf(r).map(p=>`${p.nome}${p.cod!=null?" nº "+p.cod:""} ${p.cor} ${p.tam}${p.temp?" (temporário)":""}`).join(" + ");
let cab,lin,nome;
if(k==="loc"){nome="locacoes";cab=["Nº","Cliente","Atendente","Data do aluguel","Horário do aluguel","Evento","Retirada","Horário Retirada","Devolução","Horário Devolução","Itens","Total","Pago","Falta","Status","Contrato assinado"];lin=RENT.map(r=>[r.id,nmC(r.cid),r.atend||"",r.criada||"",r.criadaHora||"",r.evento,r.retirada,r.retHora||"",r.devolucao,r.devHora||"",it(r),r.total,r.pago,Math.max(0,(r.total||0)-(r.pago||0)),r.st,r.assin?"Sim":"Não"])}
else if(k==="pag"){nome="pagamentos";cab=["Locação","Cliente","Forma","Valor","Data","Parcelas"];lin=RENT.flatMap(r=>pgsOf(r).map(p=>[r.id,nmC(r.cid),p.m,p.v,p.d||"",p.n||1]))}
else{const arr=k==="cli"?CLIENTS:STOCK;nome=k==="cli"?"clientes":"estoque";cab=[...new Set(arr.flatMap(o=>Object.keys(o).filter(x=>o[x]===null||typeof o[x]!=="object")))];lin=arr.map(o=>cab.map(x=>o[x]))}
const cel=v=>{v=v==null?"":String(v);if(/^[=+@]/.test(v)||/^-[^0-9]/.test(v))v="'"+v;return /[;"\n\r]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};
dlf(nome+"-"+TODAY+".csv","\uFEFF"+[cab,...lin].map(l=>l.map(cel).join(";")).join("\r\n"),"text/csv;charset=utf-8");show("Planilha baixada")}
function parseBkp(nome,txt){try{const j=JSON.parse(txt),d=j&&j.dados;
if(!j||j.formato!==BK||!d||!Array.isArray(d.clientes)||!Array.isArray(d.estoque)||!Array.isArray(d.locacoes))return{nome,err:"Este arquivo não parece um backup do sistema."};
const sid=new Set(d.estoque.map(x=>x.id)),cid=new Set(d.clientes.map(x=>x.id));
const bad=d.locacoes.find(r=>(r.cid!=null&&!cid.has(r.cid))||(r.itens||[]).some(i=>!sid.has(i)));
if(bad)return{nome,err:"Backup inconsistente: a locação #"+bad.id+" usa um cliente ou peça que não está no arquivo."};
return{nome,j,d}}catch(_){return{nome,err:"Não foi possível ler o arquivo. Ele pode estar danificado."}}}
function applyData(d){const rp=(a,b)=>{a.length=0;a.push(...b)};rp(CLIENTS,d.clientes);rp(STOCK,d.estoque);rp(RENT,d.locacoes);rp(REQ,d.solicitacoes||[]);if(Array.isArray(d.ponto)){rp(PONTO,d.ponto);stor("ponto",PONTO)}
if(d.assinatura&&d.assinatura.rotulo){SIGN=d.assinatura;stor("sign",SIGN)}
NID=Math.max(430210,...RENT.map(r=>(+r.id||0)+1));SID=Math.max(1,...STOCK.map(x=>/^x\d+$/.test(String(x.id))?+String(x.id).slice(1)+1:1));RN=Math.max(3,...REQ.map(r=>(+r.id||0)+1));hid=null}
function cfgMsgs(){
if(!MSG_ED)MSG_ED=cloneMsg(MSG_TPL);
const m=MSG_ED,exCli={nome:"João Carlos Silva",tel:"(85) 99999-0000"},exIts=[{cod:101,nome:"Terno Slim",tam:"50",cor:"Azul marinho"},{cod:203,nome:"Camisa social",tam:"M",cor:"Branca"}];
const exR={id:430210,evento:TODAY,retirada:prevBiz(TODAY),retHora:"17:00",devolucao:nextBiz(TODAY),total:220,pago:110,atend:"Ana Paula",chk:{in:{atdNome:"Ana Paula",itens:[{txt:"Terno Slim nº 101 · tam 50 · Azul marinho",ok:true},{txt:"Camisa social nº 203 · tam M · Branca",ok:true}]}}};
const tags=["{cliente}","{primeiro_nome}","{numero}","{itens}","{conferencia}","{retirada}","{evento}","{devolucao}","{total}","{pago}","{falta}","{atendente}","{data_hoje}"];
return `<section class="card sec cfg-full">
<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
  <div><h2>Mensagens automáticas do WhatsApp</h2><p class="mut" style="margin:4px 0 0">Personalize os textos oferecidos automaticamente após registrar uma locação ou confirmar a devolução dos itens.</p></div>
  <button type="button" class="btn ghost" id="msgreset">Restaurar mensagens padrão</button>
</div>
<div class="hint" style="margin:12px 0"><b>Variáveis disponíveis:</b> ${tags.map(t=>`<code>${t}</code>`).join(" · ")}</div>
<div class="cols">
  <div>
    <label for="msg-loc">Mensagem pós-locação (comprovante / contrato)</label>
    <textarea id="msg-loc" data-msg="locacao" style="min-height:170px">${esc(m.locacao)}</textarea>
    <div class="sub">Prévia (pós-locação)</div>
    <pre id="msg-prev-loc" style="white-space:pre-wrap;font:13px/1.45 inherit;background:var(--sf2);border:1px solid var(--line);border-radius:var(--r-sm);padding:12px;margin:0">${esc(renderWaMsg(m.locacao,exR,exCli,exIts))}</pre>
  </div>
  <div>
    <label for="msg-dev">Mensagem pós-devolução (comprovante de devolução)</label>
    <textarea id="msg-dev" data-msg="devolucao" style="min-height:170px">${esc(m.devolucao)}</textarea>
    <div class="sub">Prévia (pós-devolução)</div>
    <pre id="msg-prev-dev" style="white-space:pre-wrap;font:13px/1.45 inherit;background:var(--sf2);border:1px solid var(--line);border-radius:var(--r-sm);padding:12px;margin:0">${esc(renderWaMsg(m.devolucao,exR,exCli,exIts))}</pre>
  </div>
</div>
<div style="display:flex;justify-content:flex-end;margin-top:16px">
  <button type="button" class="btn" id="msgsave">Salvar mensagens do WhatsApp</button>
</div>
</section>`}
function cfgBackup(){
const bytes=new Blob([JSON.stringify(bkData())]).size,last=stor("lastbk"),dias=last?Math.round((new Date(TODAY+"T12:00:00")-new Date(last+"T12:00:00"))/864e5):0;
const pg=RENT.reduce((a,r)=>a+pgsOf(r).length,0);
return `<section class="card sec cfg-full"><h2>Armazenamento e backup</h2>
<div class="cols" style="margin-top:16px">
<div><h3 class="cfg-sub">Armazenamento na nuvem</h3><p class="mut" style="margin:0 0 12px">Os contratos não ocupam espaço no banco: cada um é gerado na hora. Só os dados ficam salvos no Supabase.</p>
<div class="row"><span>Clientes</span><b>${CLIENTS.length}</b></div><div class="row"><span>Peças no estoque</span><b>${STOCK.length}</b></div><div class="row"><span>Locações</span><b>${RENT.length}</b></div><div class="row"><span>Pagamentos registrados</span><b>${pg}</b></div><div class="row"><span>Solicitações</span><b>${REQ.length}</b></div><div class="row"><span>Registros de ponto</span><b>${PONTO.length}</b></div><div class="row"><span>Tamanho aproximado</span><b>${fmtKB(bytes)}</b></div></div>
<div><h3 class="cfg-sub">Backup</h3><p style="margin:4px 0 10px">${last?`Último backup baixado: <b>${fd(last)}</b> ${dias>7?'<span class="tag warn">faz mais de 7 dias</span>':'<span class="tag ok">em dia</span>'}`:'<span class="tag warn">Nenhum backup baixado ainda</span>'}</p>
<p class="mut" style="margin:0 0 14px">Guarde o arquivo em local seguro: ele contém dados pessoais dos clientes (sem senhas nem PINs).</p>
<button class="btn" id="bkdl">Baixar backup completo (.json)</button>
<div class="sub">Planilhas para abrir no Excel (.csv)</div>
<div style="display:flex;gap:8px;flex-wrap:wrap">${[["loc","Locações"],["pag","Pagamentos"],["cli","Clientes"],["est","Estoque"]].map(([k,l])=>`<button class="btn ghost" data-csv="${k}">${l}</button>`).join("")}</div>
<div class="hint" style="margin-top:14px">Restauração de emergência é feita diretamente pelo painel do Supabase para manter a integridade do banco.</div>
</div></div></section>`}
let cfgTab="acesso";
function cfg(){
const ci=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const tabs=[
  ["acesso","Acesso e administração",ci('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>')],
  ["atendentes","Atendentes e contrato",ci('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.8c1.9.7 3.2 2.5 3.5 5.2"/>')],
  ["pin","PIN administração"+(ADM_DEFAULT?" ⚠":""),ci('<path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0 3 3L22 7l-3-3m-3.5 3.5L19 4"/>')],
  ["assinatura","Assinatura no contrato",ci('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>')],
  ["contrato","Modelo do contrato (A4)",ci('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/>')],
  ["mensagens","Mensagens automáticas do WhatsApp",ci('<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>')],
  ["backup","Armazenamento e backup",ci('<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3"/>')]
];
const curTitle=(tabs.find(t=>t[0]===cfgTab)||tabs[0])[1].replace(" ⚠","");
const secAcesso=`<section class="card sec"><h2>Acesso e administração</h2><p class="mut" style="margin:6px 0 16px">Login atual: <b>${esc(USER_EMAIL)}</b></p>
<div class="g2"><div><label for="ce">E-mail de login</label><input id="ce" type="email" value="${esc(USER_EMAIL)}" autocomplete="off"></div>
<div><label for="cp0">Senha atual (obrigatória)</label><input id="cp0" type="password" autocomplete="current-password"></div>
<div><label for="cp1">Nova senha</label><input id="cp1" type="password" autocomplete="new-password" placeholder="Em branco = manter"></div>
<div><label for="cp2">Repetir nova senha</label><input id="cp2" type="password" autocomplete="new-password"></div></div>
<p class="err" id="cerr" role="alert"></p>
<div style="margin-top:16px"><button class="btn" id="csave">Salvar alterações</button></div></section>`;
const secPin=`<section class="card sec"><h2>PIN administração</h2>${ADM_DEFAULT?'<p class="err" style="margin:6px 0 14px">O PIN padrão (0000) ainda está em uso. Troque agora.</p>':'<p class="mut" style="margin:6px 0 14px">Protege o Dashboard, Relatório de Ponto, exclusões e Configurações. Bloqueia automaticamente ao sair dessas telas.</p>'}
<div class="g2"><div><label for="ap0">PIN atual</label><input id="ap0" type="password" inputmode="numeric" maxlength="6"></div><div></div><div><label for="ap1">Novo PIN (4 a 6 números)</label><input id="ap1" type="password" inputmode="numeric" maxlength="6" autocomplete="new-password"></div><div><label for="ap2">Repetir novo PIN</label><input id="ap2" type="password" inputmode="numeric" maxlength="6" autocomplete="new-password"></div></div>
<p class="err" id="aperr" role="alert"></p><button class="btn" id="admsave" style="margin-top:8px">Salvar PIN</button></section>`;
const secAtd=`<section class="card sec"><h2>Atendentes e contrato</h2><p class="mut" style="margin:6px 0 14px">Cada atendente usa um PIN de 4 números para confirmar o atendimento, conferências e bater o ponto.</p>
${ATD.map(a=>`<div class="row" style="align-items:center"><b>${esc(a.nome)}</b><span><button class="btn ghost xs" data-atpin="${a.id}">Editar PIN</button> <button class="btn ghost xs" data-atdel="${a.id}">Remover</button></span></div>`).join("")||'<p class="mut">Nenhuma atendente cadastrada.</p>'}
<div class="g2" style="margin-top:14px"><div><label for="atn">Nome da atendente</label><input id="atn" autocomplete="off"></div><div><label for="atp">PIN (4 números)</label><input id="atp" type="password" inputmode="numeric" maxlength="4" autocomplete="new-password"></div></div><p class="err" id="aterr" role="alert"></p><button class="btn" id="atadd" style="margin-top:8px">Cadastrar atendente</button></section>`;
const secSign=`<section class="card sec"><h2>Assinatura no contrato</h2><p class="mut" style="margin:6px 0 14px">O nome da atendente aparece no contrato como assinado digitalmente. O cliente assina presencialmente.</p><label for="sgl">Texto sob a assinatura da loja</label><input id="sgl" value="${esc(SIGN.rotulo)}" maxlength="60"><div class="sigs" style="grid-template-columns:1fr;gap:0;margin:22px 0 0;max-width:280px"><div style="color:#111;background:#fff;border-radius:6px;padding:8px"><span class="dsg">Ana Paula</span><small class="dsm">Assinado digitalmente em 22/11/2026 às 14:32</small>${esc(SIGN.rotulo)}</div></div><button class="btn" id="sgsave" style="margin-top:14px">Salvar</button></section>`;
const body=cfgTab==="atendentes"?secAtd:cfgTab==="pin"?secPin:cfgTab==="assinatura"?secSign:cfgTab==="contrato"?cfgContract():cfgTab==="mensagens"?cfgMsgs():cfgTab==="backup"?cfgBackup():secAcesso;
return `<div class="cfg-shell">
<aside class="cfg-side" aria-label="Menu de configurações">
  <div class="cfg-side-h"><b>Configurações</b><small>Painel administrativo</small></div>
  <div class="cfg-nav">${tabs.map(([k,l,ic])=>`<button type="button" data-cfgtab="${k}" class="${cfgTab===k?"on":""}">${ic}<span>${esc(l)}</span></button>`).join("")}</div>
</aside>
<div class="cfg-main">
  <div class="top"><div><h1>${esc(curTitle)}</h1><p class="mut" style="margin:4px 0 0">Configurações e armazenamento</p></div><button class="btn ghost" id="logout">Sair do sistema</button></div>
  ${body}
</div></div>`}
function cfgContract(){
if(!TPL_ED)TPL_ED=cloneTpl(TPL);
const t=TPL_ED;
return `<section class="card sec cfg-full">
<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
  <div><h2>Modelo do contrato (A4)</h2><p class="mut" style="margin:4px 0 0">Edite cabeçalho, dados da loja e cláusulas. Os campos do cliente, itens, valores, assinatura digital da atendente e assinatura do locatário são preenchidos automaticamente em formato A4.</p></div>
  <button type="button" class="btn ghost" id="tplreset">Restaurar padrão original</button>
</div>
<div class="tpl-wrap">
  <div>
    <div class="sub" style="margin-top:0">Cabeçalho e dados da loja</div>
    <div class="g2">
      <div style="grid-column:1/-1"><label for="tpl-titulo">Título do contrato</label><input id="tpl-titulo" data-tpl="titulo" value="${esc(t.titulo)}"></div>
      <div><label for="tpl-loc">Nome do locador</label><input id="tpl-loc" data-tpl="locador" value="${esc(t.locador)}"></div>
      <div><label for="tpl-cnpj">CNPJ</label><input id="tpl-cnpj" data-tpl="cnpj" value="${esc(t.cnpj)}"></div>
      <div><label for="tpl-end">Endereço</label><input id="tpl-end" data-tpl="endereco" value="${esc(t.endereco)}"></div>
      <div><label for="tpl-con">CEP e telefone</label><input id="tpl-con" data-tpl="contato" value="${esc(t.contato)}"></div>
      <div><label for="tpl-cid">Cidade (linha da data)</label><input id="tpl-cid" data-tpl="cidade" value="${esc(t.cidade)}"></div>
      <div><label for="tpl-ldrot">Rótulo sob assinatura do locador</label><input id="tpl-ldrot" data-tpl="locadorRotulo" value="${esc(t.locadorRotulo||"LOCADOR(A)")}"></div>
      <div><label for="tpl-lrot">Rótulo sob assinatura do locatário</label><input id="tpl-lrot" data-tpl="locatarioRotulo" value="${esc(t.locatarioRotulo)}"></div>
      <div><label for="tpl-tcl">Título da seção de cláusulas</label><input id="tpl-tcl" data-tpl="tituloClausulas" value="${esc(t.tituloClausulas)}"></div>
    </div>
    <div class="sub" style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><span>Cláusulas (${t.clausulas.length})</span><button type="button" class="btn ghost xs" id="tpladd">+ Adicionar cláusula</button></div>
    <div style="display:flex;flex-direction:column;gap:12px">
    ${t.clausulas.map((c,i)=>`<div style="border:1px solid var(--line);border-radius:var(--r-sm);padding:12px;background:var(--sf2)">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;flex-wrap:wrap">
        <b style="font-size:13px">Cláusula ${i+1}</b>
        <div style="display:flex;gap:6px">
          ${i>0?`<button type="button" class="btn ghost xs" data-tplm="${i}:-1" title="Subir">↑</button>`:""}
          ${i<t.clausulas.length-1?`<button type="button" class="btn ghost xs" data-tplm="${i}:1" title="Descer">↓</button>`:""}
          ${t.clausulas.length>1?`<button type="button" class="btn ghost xs" data-tpld="${i}" style="color:var(--warn)">Remover</button>`:""}
        </div>
      </div>
      <label for="tpl-c0-${i}">Título da cláusula (opcional)</label>
      <input id="tpl-c0-${i}" data-tplc="${i}:0" value="${esc(c[0])}" style="margin-bottom:8px">
      <label for="tpl-c1-${i}">Texto da cláusula</label>
      <textarea id="tpl-c1-${i}" data-tplc="${i}:1">${esc(c[1])}</textarea>
    </div>`).join("")}
    </div>
    <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:16px;flex-wrap:wrap">
      <button type="button" class="btn" id="tplsave">Salvar modelo do contrato</button>
    </div>
  </div>
  <div class="tpl-prev-box">
    <div class="tpl-prev-head"><b>Pré-visualização do documento (A4)</b><span class="mut">Atualiza automaticamente ao digitar</span></div>
    <div id="tplprev" class="tpl-prev-scroll">${tplPreviewHtml(t)}</div>
  </div>
</div>
</section>`}
async function enterApp(session){
  USER_EMAIL=session.user.email||"";
  const data=await API.loadAll();
  applyLoaded(data);
  LOGGED=true;
  document.body.classList.remove("locked");
  view="home";
  lastSyncAt=Date.now();
  refreshPending=false;
  lastReqAlertAt=Date.now();
  reqAlertPending=false;
  if(IS_ADMIN&&reqOpenList().length>0){notifTab="open";notifModalOpen=true}
  draw();
}
async function loginInit(){
  const go1=async()=>{
    const er=$("#lerr"),btn=$("#lbtn");
    if(Date.now()<lockUntil){er.textContent="Muitas tentativas. Aguarde alguns segundos.";return}
    const em=$("#lemail").value.trim().toLowerCase(),pw=$("#lpass").value;
    if(!em||!pw){er.textContent="Informe e-mail e senha.";return}
    btn.disabled=true;btn.textContent="Entrando…";er.textContent="";
    try{
      const sess=await API.signIn(em,pw);
      fails=0;$("#lpass").value="";
      await enterApp(sess);
    }catch(err){
      if(++fails>=5){lockUntil=Date.now()+30000;fails=0}
      er.textContent="E-mail ou senha incorretos.";
    }finally{
      btn.disabled=false;btn.textContent="Entrar";
    }
  };
  $("#lbtn").onclick=go1;
  $("#leye").onclick=()=>{const p=$("#lpass");p.type=p.type==="password"?"text":"password"};
  $("#lpass").onkeydown=$("#lemail").onkeydown=e=>{if(e.key==="Enter")go1()};
  $("#logoutn").onclick=lock;
  try{
    const sess=await API.getSession();
    if(sess)await enterApp(sess);
  }catch(err){
    $("#lerr").textContent=err.message||"Erro ao carregar sessão.";
  }
}
loginInit();

(function(){let t="auto";try{t=localStorage.getItem("tema")||"auto"}catch(_){}
const b=document.getElementById("theme"),tx=document.getElementById("themetxt"),L={auto:"Tema: automático",light:"Tema: claro",dark:"Tema: escuro"};
const set=v=>{t=v;if(v==="auto")document.documentElement.removeAttribute("data-theme");else document.documentElement.dataset.theme=v;try{localStorage.setItem("tema",v)}catch(_){}if(tx)tx.textContent=L[v];if(b)b.title=L[v]};
set(t);if(b)b.onclick=()=>set({auto:"light",light:"dark",dark:"auto"}[t])})();
(function(){const nav=$("#nav"),ov=$("#navov"),mm=$("#mmenu"),nc=$("#navcol"),nx=$("#navx");
const openNav=()=>{if(nav)nav.classList.add("open");if(ov)ov.classList.add("open");if(mm)mm.setAttribute("aria-expanded","true")};
if(mm)mm.onclick=()=>nav&&nav.classList.contains("open")?closeNav():openNav();
if(ov)ov.onclick=closeNav;if(nx)nx.onclick=closeNav;
let col=false;try{col=localStorage.getItem("sb")==="1"}catch(_){}
const setCol=v=>{col=!!v;document.body.classList.toggle("sb-col",col);try{localStorage.setItem("sb",col?"1":"0")}catch(_){}if(nc){nc.setAttribute("aria-expanded",col?"false":"true");nc.title=col?"Expandir menu":"Recolher menu"}};
setCol(col);if(nc)nc.onclick=()=>setCol(!col)})();
const nb=$("#notifbtn"),mb=$("#mnotif");if(nb)nb.onclick=e=>{e.stopPropagation();openNotifs()};if(mb)mb.onclick=e=>{e.stopPropagation();openNotifs()};
setInterval(()=>{const c=$("#ptclk");if(c)c.textContent=nowTime()},1000);
setInterval(async()=>{
  if(!LOGGED)return;
  const dueSync=refreshPending||(lastSyncAt&&Date.now()-lastSyncAt>=SYNC_MS);
  const synced=dueSync?await softRefresh():false;
  if(!synced&&!notifModalOpen){try{NOTIFS=await API.listNotifs();updNotifBadge()}catch(_){}}
  if(IS_ADMIN&&Date.now()-lastReqAlertAt>=REQ_ALERT_MS){
    if(!synced){try{REQ=await API.listRequests()}catch(_){}}
    if(reqOpenList().length>0){
      const busyNow=notifModalOpen||!!document.querySelector(".ov")||view==="new"||view==="contract"||view==="req"||adming;
      if(busyNow){reqAlertPending=true}
      else{notifTab="open";notifModalOpen=true;lastReqAlertAt=Date.now();reqAlertPending=false;draw()}
    }else{
      lastReqAlertAt=Date.now();reqAlertPending=false;
    }
  }
},30000);
document.addEventListener("visibilitychange",async()=>{
  if(document.hidden||!LOGGED)return;
  if(refreshPending||(lastSyncAt&&Date.now()-lastSyncAt>=5000)){
    const ok=await softRefresh();
    if(ok)return;
  }
  if(view==="ponto"||view==="pontoadm"){try{PONTO=await API.listPonto();draw()}catch(_){}}
});