/* ===================== DADOS ===================== */
const CACHE_KEY='be-contratos-cache-v2';
const TIPOS=['Empreita de mão de obra','Empreita com material','Locação','Fornecimento com instalação','Prestação de serviço'];
const UNIDS=['m²','m³','m','un','kg','t','vb','mês','dia','h','cj'];
const MOTIVOS=['Quantidade de projeto revisada','Serviço não previsto','Alteração de especificação','Prorrogação de prazo','Reequilíbrio de preço'];
const uid=()=>Math.random().toString(36).slice(2,9);

function planBE09(){
  // Exemplo de linhas da EAP N4 de planejamento por pavimento (ilustrativo)
  const pav=['Térreo','1º pavimento','2º pavimento','3º pavimento','4º pavimento','5º pavimento','6º pavimento','7º pavimento','8º pavimento'];
  const serv=[['03.02.01','Alvenaria de vedação'],['03.02.02','Encunhamento'],['04.01.02','Reboco interno'],['05.01.01','Contrapiso']];
  const L=[];
  serv.forEach(([c,d])=>pav.forEach((p,i)=>L.push({cod:`${c}.${String(i).padStart(2,'0')}`,desc:d,pav:p})));
  L.push({cod:'01.03.02.00',desc:'Equipamentos — andaimes e balancins',pav:'Geral'});
  L.push({cod:'01.03.01.00',desc:'Equipamentos — locação geral',pav:'Geral'});
  return L;
}
function seed(){
  const plan=planBE09();
  const vincPav=(serv,ini,fim)=>{const v=[];for(let i=ini;i<=fim;i++)v.push({linha:`${serv}.${String(i).padStart(2,'0')}`,pct:0});const p=+(100/v.length).toFixed(2);v.forEach(x=>x.pct=p);v[v.length-1].pct=+(100-p*(v.length-1)).toFixed(2);return v};
  const i1={id:'i1',num:'1.1',desc:'Alvenaria de vedação em bloco cerâmico 14 cm',und:'m²',qtd:4800,pu:38.5,vinculos:vincPav('03.02.01',1,8)};
  const i2={id:'i2',num:'1.2',desc:'Reboco interno em argamassa industrializada',und:'m²',qtd:9600,pu:24,vinculos:vincPav('04.01.02',1,8)};
  const i3={id:'i3',num:'1.3',desc:'Encunhamento de alvenaria',und:'m',qtd:2400,pu:9.8,vinculos:vincPav('03.02.02',1,8)};
  const i4={id:'i4',num:'1.4',desc:'Alvenaria de vedação — áreas comuns do térreo',und:'m²',qtd:600,pu:38.5,vinculos:[{linha:'03.02.01.00',pct:100}],origem:'a1'};
  const ct1={id:'c1',emp:'BE09',numUAU:'312',processo:'BE09-SUP-0412',objeto:'Empreita de alvenaria de vedação e reboco interno',tipo:'Empreita de mão de obra',
    fornecedores:[{nome:'Construtora Exemplo Alvenarias Ltda',cnpj:'00.000.000/0001-00'}],responsavel:'Analista de obra (exemplo)',
    inicio:'2026-07-01',termino:'2027-03-31',caucao:10,reajuste:{tem:true,indice:'INCC',base:'2026-01'},
    pagamento:{corte:25,esteira:28,obs:'Pagamento no início do mês (dia 5 ou 6), após aprovação da medição.'},
    itens:[i1,i2,i3,i4],
    aditivos:[{id:'a1',num:1,data:'2026-09-18',tipo:'Valor',motivo:'Quantidade de projeto revisada',justificativa:'Projeto executivo revisado incluiu paredes das áreas comuns do térreo, que não estavam no escopo original. Acréscimo de 600 m² no item 1.4 e de 200 m de encunhamento.',novoTermino:'',ajustes:[{itemId:'i3',delta:200}]}],
    medicoes:[
      {id:'m1',num:1,ini:'2026-07-26',fim:'2026-08-25',status:'Enviada',fotosNA:false,fotosJust:'',linhas:[
        {id:uid(),itemId:'i1',linha:'03.02.01.01',qtd:520},{id:uid(),itemId:'i1',linha:'03.02.01.02',qtd:480}],glosas:[]},
      {id:'m2',num:2,ini:'2026-08-26',fim:'2026-09-25',status:'Enviada',fotosNA:false,fotosJust:'',linhas:[
        {id:uid(),itemId:'i1',linha:'03.02.01.03',qtd:600},{id:uid(),itemId:'i1',linha:'03.02.01.04',qtd:350},
        {id:uid(),itemId:'i2',linha:'04.01.02.01',qtd:900},{id:uid(),itemId:'i3',linha:'03.02.02.01',qtd:300}],glosas:[]},
      {id:'m3',num:3,ini:'2026-09-26',fim:'2026-10-25',status:'Em preenchimento',fotosNA:false,fotosJust:'',linhas:[
        {id:uid(),itemId:'i1',linha:'03.02.01.04',qtd:250},{id:uid(),itemId:'i1',linha:'03.02.01.05',qtd:610},
        {id:uid(),itemId:'i2',linha:'04.01.02.02',qtd:950},{id:uid(),itemId:'i2',linha:'04.01.02.03',qtd:400},
        {id:uid(),itemId:'i4',linha:'03.02.01.00',qtd:180}],
        glosas:[{id:uid(),desc:'Retrabalho de reboco no 1º pavimento (fissuras)',valor:1200}]}
    ]};
  const ct2={id:'c2',emp:'BE09',numUAU:'287',processo:'BE09-SUP-0388',objeto:'Locação de andaime fachadeiro',tipo:'Locação',
    fornecedores:[{nome:'Locadora Exemplo Equipamentos Ltda',cnpj:'00.000.000/0002-00'}],responsavel:'Analista de obra (exemplo)',
    inicio:'2026-08-01',termino:'2027-05-31',caucao:0,reajuste:{tem:false,indice:'',base:''},
    pagamento:{corte:25,esteira:28,obs:'Locação mensal.'},
    itens:[{id:'j1',num:'1.1',desc:'Locação de andaime fachadeiro (conjunto)',und:'mês',qtd:10,pu:8900,vinculos:[{linha:'01.03.02.00',pct:100}]},
           {id:'j2',num:'1.2',desc:'Montagem e desmontagem',und:'vb',qtd:2,pu:4500,vinculos:[{linha:'01.03.02.00',pct:100}]}],
    aditivos:[],
    medicoes:[
      {id:'n1',num:1,ini:'2026-08-01',fim:'2026-08-31',status:'Enviada',fotosNA:true,fotosJust:'Locação: sem avanço físico para fotografar.',linhas:[
        {id:uid(),itemId:'j1',linha:'01.03.02.00',qtd:1},{id:uid(),itemId:'j2',linha:'01.03.02.00',qtd:1}],glosas:[]},
      {id:'n2',num:2,ini:'2026-09-01',fim:'2026-09-30',status:'Enviada',fotosNA:true,fotosJust:'Locação: sem avanço físico para fotografar.',linhas:[
        {id:uid(),itemId:'j1',linha:'01.03.02.00',qtd:1}],glosas:[]}
    ]};
  return {emp:'BE09',plan:{BE09:plan,BE06:[],BE02:[]},
    emps:{BE09:{nome:'BE Dumont',spe:'SPE BE09 (razão social a preencher)',cnpj:'',cidade:'Maringá',uf:'PR'},
          BE06:{nome:'BE São Paulo',spe:'BET06 Empreendimento Imobiliário Ltda',cnpj:'46.702.332/0001-19',cidade:'Maringá',uf:'PR'},
          BE02:{nome:'BE Deodoro',spe:'',cnpj:'',cidade:'Maringá',uf:'PR'}},
    contratos:[ct1,ct2],sel:{ct:'c1',tab:'medicoes',med:'m3'}};
}
let S;
try{const raw=localStorage.getItem(CACHE_KEY);S=raw?JSON.parse(raw):seed()}catch(e){S=seed()}
function save(){try{localStorage.setItem(CACHE_KEY,JSON.stringify(S))}catch(e){}BANCO.salvar(S)}

/* ===================== CÁLCULOS ===================== */
const nf2=new Intl.NumberFormat('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
const nfq=new Intl.NumberFormat('pt-BR',{maximumFractionDigits:3});
const brl=v=>'R$ '+nf2.format(v||0);
const q=v=>nfq.format(v||0);
const pct=v=>nf2.format(v||0)+'%';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dBR=d=>d?d.split('-').reverse().join('/'):'';
const r2=v=>Math.round((v+Number.EPSILON)*100)/100;

const curCt=()=>S.contratos.find(c=>c.id===S.sel.ct);
const plan=()=>S.plan[S.emp]||[];
const linhaInfo=cod=>plan().find(l=>l.cod===cod)||{cod,desc:'Linha não encontrada no planejamento',pav:'—'};

function qtdEf(ct,item){let t=+item.qtd||0;ct.aditivos.forEach(a=>a.ajustes.forEach(j=>{if(j.itemId===item.id)t+=+j.delta||0}));return t}
function valorContrato(ct){return ct.itens.reduce((s,i)=>s+qtdEf(ct,i)*(+i.pu||0),0)}
function valorOriginal(ct){return ct.itens.filter(i=>!i.origem).reduce((s,i)=>s+(+i.qtd||0)*(+i.pu||0),0)}
function medQtd(med,itemId){return med.linhas.filter(l=>l.itemId===itemId).reduce((s,l)=>s+(+l.qtd||0),0)}
function acumAte(ct,num,itemId,incl){return ct.medicoes.filter(m=>incl?m.num<=num:m.num<num).reduce((s,m)=>s+medQtd(m,itemId),0)}
function medidoTotal(ct){return ct.itens.reduce((s,i)=>s+acumAte(ct,1e9,i.id,true)*(+i.pu||0),0)}
function medValor(ct,med){return ct.itens.reduce((s,i)=>s+medQtd(med,i.id)*(+i.pu||0),0)}
function medResumo(ct,med){
  const bruto=medValor(ct,med);const glosa=med.glosas.reduce((s,g)=>s+(+g.valor||0),0);
  const base=bruto-glosa;const caucao=r2(base*(+ct.caucao||0)/100);
  return {bruto,glosa,base,caucao,liquido:base-caucao};
}
function itemProblems(ct,med){
  const out=[];
  ct.itens.forEach(i=>{const ac=acumAte(ct,med.num,i.id,true);const tot=qtdEf(ct,i);
    if(medQtd(med,i.id)>0&&ac>tot+1e-9)out.push({item:i,ac,tot,exc:ac-tot})});
  return out;
}
function vincSum(item){return r2(item.vinculos.reduce((s,v)=>s+(+v.pct||0),0))}
// Espelho: % de cada vínculo usado = qtd da linha / qtd do item na medição; arredonda a 2 casas e ajusta o maior para fechar 100,00
function espelho(ct,med){
  return ct.itens.map(item=>{
    const ls=med.linhas.filter(l=>l.itemId===item.id&&(+l.qtd||0)>0);
    if(!ls.length)return null;
    const por={};ls.forEach(l=>por[l.linha]=(por[l.linha]||0)+(+l.qtd||0));
    const tot=Object.values(por).reduce((a,b)=>a+b,0);
    let keep=Object.entries(por).map(([linha,qt])=>({linha,qtd:qt,pct:r2(qt/tot*100),valor:r2(qt*(+item.pu||0))}));
    const diff=r2(100-keep.reduce((s,k)=>s+k.pct,0));
    if(diff!==0){const mx=keep.reduce((a,b)=>b.qtd>a.qtd?b:a);mx.pct=r2(mx.pct+diff)}
    keep.sort((a,b)=>a.linha.localeCompare(b.linha));
    const used=new Set(keep.map(k=>k.linha));
    const drop=item.vinculos.map(v=>v.linha).filter(l=>!used.has(l));
    const fora=keep.filter(k=>!item.vinculos.some(v=>v.linha===k.linha)).map(k=>k.linha);
    const n=item.vinculos.length;
    return {item,tot,valor:r2(tot*(+item.pu||0)),keep,drop,fora,nVinc:n,pctUAU:n?r2(100/n):0};
  }).filter(Boolean);
}

/* ===================== RENDER ===================== */
function setEmp(){document.documentElement.dataset.emp=S.emp;document.getElementById('emp').value=S.emp}
function render(){setEmp();renderSide();renderMain();save()}

function renderSide(){
  const cts=S.contratos.filter(c=>c.emp===S.emp);
  let h=`<div class="row" style="justify-content:space-between;margin-bottom:10px"><h2 style="margin:0">Contratos</h2><div class="row"><label class="btn" for="impMapa" style="display:inline-flex;align-items:center">Importar cotação</label><button class="btn primary" data-action="novo-ct">+ Novo</button></div></div>
  <input type="file" id="impMapa" accept=".xlsx" hidden>`;
  if(!cts.length)h+=`<p class="note">Nenhum contrato cadastrado neste empreendimento. Use “+ Novo” para criar o primeiro.</p>`;
  cts.forEach(c=>{const v=valorContrato(c),m=medidoTotal(c),p=v?m/v*100:0;
    h+=`<button class="ct" data-action="sel-ct" data-id="${c.id}" aria-current="${c.id===S.sel.ct}">
      <b>CT ${esc(c.numUAU||'—')} · ${esc(c.fornecedores[0]?.nome||'Sem fornecedor')}</b>
      <span class="muted" style="font-size:12px">${esc(c.objeto)}</span>
      <div class="bar"><i style="width:${Math.min(p,100)}%"></i></div>
      <div class="meta"><span>${pct(p)} medido</span><span>${brl(v-m)} saldo</span></div></button>`});
  h+=`<p class="note" style="margin-top:14px">Versão de teste. Os dados ficam numa base compartilhada: o que um altera, todos veem.</p>`;
  document.getElementById('side').innerHTML=h;
}

function renderMain(){
  const el=document.getElementById('main');
  if(IMP){el.innerHTML=tImport();return}
  const ct=curCt();
  if(!ct||ct.emp!==S.emp){el.innerHTML=`<div class="note">Selecione ou crie um contrato.</div>`;return}
  const v=valorContrato(ct),m=medidoTotal(ct);
  const cauc=ct.medicoes.reduce((s,md)=>s+medResumo(ct,md).caucao,0);
  const tabs=[['contrato','Contrato'],['itens','Itens e vínculos'],['aditivos',`Aditivos (${ct.aditivos.length})`],['medicoes',`Medições (${ct.medicoes.length})`]];
  el.innerHTML=`
  <div class="row" style="justify-content:space-between">
    <div><h2 style="margin:0">CT ${esc(ct.numUAU)} · ${esc(ct.objeto)}</h2>
    <span class="muted">${esc(ct.fornecedores.map(f=>f.nome).join(' + '))} · ${esc(ct.tipo)}</span></div>
    <button class="btn" data-action="xls-ct">Gerar Excel do contrato</button>
  </div>
  <div class="kpis">
    <div class="kpi"><span class="lbl">Valor atual</span><b>${brl(v)}</b><small class="muted">Original ${brl(valorOriginal(ct))}</small></div>
    <div class="kpi"><span class="lbl">Medido acumulado</span><b>${brl(m)}</b><small class="muted">${pct(v?m/v*100:0)}</small></div>
    <div class="kpi"><span class="lbl">Saldo</span><b>${brl(v-m)}</b></div>
    <div class="kpi"><span class="lbl">Caução retida</span><b>${brl(cauc)}</b><small class="muted">${ct.caucao}% sobre o líquido de glosas</small></div>
  </div>
  <div class="tabs" role="tablist">${tabs.map(([k,t])=>`<button class="tab" role="tab" aria-selected="${S.sel.tab===k}" data-action="tab" data-tab="${k}">${t}</button>`).join('')}</div>
  <div class="panel">${({contrato:tContrato,itens:tItens,aditivos:tAditivos,medicoes:tMedicoes})[S.sel.tab](ct)}</div>`;
}

const fld=(label,path,val,type='text',extra='')=>`<label class="f"><span class="lbl">${label}</span><input type="${type}" data-bind="${path}" value="${esc(val)}" ${extra}></label>`;

function tContrato(ct){
  const o=ct.origem;
  return `${o?`<section class="card"><h3>Origem: mapa de cotação</h3><p class="muted" style="margin:0;font-size:12.5px">Criado a partir de <b>${esc(o.arquivo)}</b> · processo ${esc(o.processo)} · ${esc(o.revisao)} · fornecedor escolhido: ${esc(o.fornecedor)}. ${o.obs?esc(o.obs):''}</p></section>`:''}
  <section class="card"><h3>Identificação</h3><div class="grid">
    ${fld('Nº contrato (UAU)','numUAU',ct.numUAU)}
    ${fld('Nº processo / mapa de cotação','processo',ct.processo)}
    <label class="f" style="grid-column:span 2"><span class="lbl">Objeto</span><input data-bind="objeto" value="${esc(ct.objeto)}"></label>
    <label class="f"><span class="lbl">Tipo</span><select data-bind="tipo">${TIPOS.map(t=>`<option ${t===ct.tipo?'selected':''}>${t}</option>`).join('')}</select></label>
    ${fld('Responsável na obra','responsavel',ct.responsavel)}
    ${fld('Início','inicio',ct.inicio,'date')}
    ${fld('Término','termino',ct.termino,'date')}
  </div></section>
  <section class="card"><div class="row" style="justify-content:space-between"><h3>Contratada(s)</h3><button class="btn ghost" data-action="add-forn">+ Fornecedor</button></div>
    ${ct.fornecedores.map((f,i)=>`<div class="grid" style="margin-top:6px">${fld('Razão social',`fornecedores.${i}.nome`,f.nome)}${fld('CNPJ',`fornecedores.${i}.cnpj`,f.cnpj)}
      ${ct.fornecedores.length>1?`<div style="align-self:end"><button class="x" title="Remover fornecedor" data-action="del-forn" data-i="${i}">×</button></div>`:''}</div>`).join('')}
  </section>
  <section class="card"><h3>Pagamento e garantias</h3><div class="grid">
    ${fld('Dia de corte da medição','pagamento.corte',ct.pagamento.corte,'number','min="1" max="31"')}
    ${fld('Esteira de pagamento (dias)','pagamento.esteira',ct.pagamento.esteira,'number')}
    ${fld('Caução / retenção técnica (%)','caucao',ct.caucao,'number','step="0.5"')}
    <label class="f"><span class="lbl">Tem reajuste?</span><select data-bind="reajuste.tem" data-type="bool"><option value="false" ${!ct.reajuste.tem?'selected':''}>Não</option><option value="true" ${ct.reajuste.tem?'selected':''}>Sim</option></select></label>
    ${ct.reajuste.tem?fld('Índice','reajuste.indice',ct.reajuste.indice)+fld('Data-base','reajuste.base',ct.reajuste.base,'month'):''}
    <label class="f" style="grid-column:1/-1"><span class="lbl">Observações de pagamento</span><textarea data-bind="pagamento.obs">${esc(ct.pagamento.obs)}</textarea></label>
  </div><p class="muted" style="margin:8px 0 0;font-size:12px">Retenções fiscais (INSS, ISS) ficam fora do modelo e seguem o tratamento do financeiro.</p></section>
  <div class="row"><button class="btn ghost" data-action="del-ct">Excluir contrato</button></div>`;
}

function tItens(ct){
  const opts=sel=>`<option value="">Selecione a linha…</option>`+plan().map(l=>`<option value="${l.cod}" ${l.cod===sel?'selected':''}>${esc(l.cod)} · ${esc(l.desc)} · ${esc(l.pav)}</option>`).join('');
  let h=`<p class="note">Cada item recebe as linhas de planejamento em que ele está alocado e o % de cada uma, do mesmo jeito que no cadastro do contrato no UAU. A soma precisa fechar 100%. Esta aba vira o roteiro de cadastro no Excel do contrato.</p>`;
  ct.itens.forEach((it,ix)=>{
    const s=vincSum(it);const okS=Math.abs(s-100)<0.005;
    const ad=it.origem?ct.aditivos.find(a=>a.id===it.origem):null;
    h+=`<div class="item">
      <div class="head">
        ${fld('Item',`itens.${ix}.num`,it.num)}
        <label class="f"><span class="lbl">Descrição ${ad?`<span class="pill neu">Aditivo ${String(ad.num).padStart(2,'0')}</span>`:''}</span><input data-bind="itens.${ix}.desc" value="${esc(it.desc)}"></label>
        <label class="f"><span class="lbl">Und.</span><select data-bind="itens.${ix}.und">${(UNIDS.includes(it.und)?UNIDS:[it.und,...UNIDS]).map(u=>`<option ${u===it.und?'selected':''}>${u}</option>`).join('')}</select></label>
        ${fld('Quantidade',`itens.${ix}.qtd`,it.qtd,'number','step="any" class="n"')}
        ${fld('Preço unitário',`itens.${ix}.pu`,it.pu,'number','step="any" class="n"')}
        <button class="x" title="Remover item" data-action="del-item" data-i="${ix}">×</button>
      </div>
      <div class="row muted" style="font-size:12px;justify-content:space-between">
        <span>Total ${brl(qtdEf(ct,it)*it.pu)}${qtdEf(ct,it)!==+it.qtd?` · quantidade com aditivos ${q(qtdEf(ct,it))} ${it.und}`:''}</span>
        <span>Vínculos: ${it.vinculos.length} · soma <span class="pill ${okS?'ok':'bad'}">${pct(s)}</span></span>
      </div>
      <div class="vinc">${it.vinculos.map((v,vi)=>`<div class="v">
        <select data-bind="itens.${ix}.vinculos.${vi}.linha">${opts(v.linha)}</select>
        <input type="number" step="0.01" class="n" data-bind="itens.${ix}.vinculos.${vi}.pct" value="${v.pct}" aria-label="% do vínculo">
        <button class="x" title="Remover vínculo" data-action="del-vinc" data-i="${ix}" data-v="${vi}">×</button></div>`).join('')}
      </div>
      <div class="row"><button class="btn ghost" data-action="add-vinc" data-i="${ix}">+ Vínculo</button>
        <button class="btn ghost" data-action="ratear" data-i="${ix}">Ratear igual</button></div>
    </div>`});
  h+=`<div class="row"><button class="btn primary" data-action="add-item">+ Item</button></div>`;
  return h;
}

function tAditivos(ct){
  let h=`<p class="note">O aditivo registra a justificativa e o que muda no contrato. Ajustes de quantidade somam no item existente; itens novos nascem aqui e recebem os vínculos na aba Itens e vínculos.</p>`;
  if(!ct.aditivos.length)h+=`<div class="note">Nenhum aditivo neste contrato.</div>`;
  ct.aditivos.forEach((a,ai)=>{
    const novos=ct.itens.filter(i=>i.origem===a.id);
    const imp=a.ajustes.reduce((s,j)=>{const it=ct.itens.find(i=>i.id===j.itemId);return s+(it?(+j.delta||0)*it.pu:0)},0)+novos.reduce((s,i)=>s+i.qtd*i.pu,0);
    h+=`<section class="card"><div class="row" style="justify-content:space-between"><h3>Aditivo ${String(a.num).padStart(2,'0')} · impacto ${brl(imp)}</h3>
      <div class="row"><button class="btn" data-action="xls-adt" data-i="${ai}">Gerar Excel do aditivo</button><button class="x" title="Excluir aditivo" data-action="del-adt" data-i="${ai}">×</button></div></div>
      <div class="grid">
        ${fld('Data',`aditivos.${ai}.data`,a.data,'date')}
        <label class="f"><span class="lbl">Tipo</span><select data-bind="aditivos.${ai}.tipo">${['Valor','Prazo','Valor e prazo','Escopo'].map(t=>`<option ${t===a.tipo?'selected':''}>${t}</option>`).join('')}</select></label>
        <label class="f"><span class="lbl">Motivo</span><select data-bind="aditivos.${ai}.motivo">${MOTIVOS.map(t=>`<option ${t===a.motivo?'selected':''}>${t}</option>`).join('')}</select></label>
        ${fld('Novo término (se houver)',`aditivos.${ai}.novoTermino`,a.novoTermino,'date')}
        <label class="f" style="grid-column:1/-1"><span class="lbl">Justificativa da necessidade</span><textarea data-bind="aditivos.${ai}.justificativa">${esc(a.justificativa)}</textarea></label>
      </div>
      <h3 style="margin-top:12px">Ajustes em itens existentes</h3>
      <div class="tw"><table><thead><tr><th>Item</th><th class="num">Qtd. antes</th><th class="num">Acréscimo (−/+)</th><th class="num">Valor</th><th></th></tr></thead><tbody>
      ${a.ajustes.map((j,ji)=>{const it=ct.itens.find(i=>i.id===j.itemId);return `<tr>
        <td><select data-bind="aditivos.${ai}.ajustes.${ji}.itemId">${ct.itens.filter(i=>!i.origem||i.origem!==a.id).map(i=>`<option value="${i.id}" ${i.id===j.itemId?'selected':''}>${esc(i.num)} · ${esc(i.desc)}</option>`).join('')}</select></td>
        <td class="num">${it?q(+it.qtd)+' '+it.und:''}</td>
        <td><input type="number" step="any" class="n" data-bind="aditivos.${ai}.ajustes.${ji}.delta" value="${j.delta}"></td>
        <td class="num">${it?brl(j.delta*it.pu):''}</td>
        <td><button class="x" data-action="del-aj" data-i="${ai}" data-j="${ji}">×</button></td></tr>`}).join('')||'<tr><td colspan="5" class="muted">Sem ajustes.</td></tr>'}
      </tbody></table></div>
      <div class="row" style="margin-top:8px"><button class="btn ghost" data-action="add-aj" data-i="${ai}">+ Ajuste de quantidade</button>
        <button class="btn ghost" data-action="add-item-adt" data-i="${ai}">+ Item novo neste aditivo</button></div>
      ${novos.length?`<p class="muted" style="font-size:12px;margin:8px 0 0">Itens novos: ${novos.map(i=>`${esc(i.num)} ${esc(i.desc)} (${brl(i.qtd*i.pu)})`).join('; ')}.</p>`:''}
    </section>`});
  h+=`<div class="row"><button class="btn primary" data-action="add-adt">+ Aditivo</button></div>`;
  return h;
}

function tMedicoes(ct){
  const meds=[...ct.medicoes].sort((a,b)=>a.num-b.num);
  let med=ct.medicoes.find(x=>x.id===S.sel.med)||meds[meds.length-1];
  let h=`<div class="meds">${meds.map(x=>`<button class="medchip" data-action="sel-med" data-id="${x.id}" aria-current="${med&&x.id===med.id}">
    <b>Medição ${String(x.num).padStart(2,'0')}</b><small class="muted">${dBR(x.ini)} a ${dBR(x.fim)}</small><br>
    <span class="pill ${x.status==='Enviada'?'ok':'warn'}">${x.status}</span> <small class="num">${brl(medResumo(ct,x).liquido)}</small></button>`).join('')}
    <button class="btn primary" data-action="nova-med">+ Nova medição</button></div>`;
  if(!med)return h+`<div class="note">Nenhuma medição ainda.</div>`;
  S.sel.med=med.id;
  const mi=ct.medicoes.indexOf(med);const P=`medicoes.${mi}`;
  const probs=itemProblems(ct,med);const res=medResumo(ct,med);const esp=espelho(ct,med);
  const fora=esp.flatMap(e=>e.fora.map(f=>({e,f})));
  const fotoOk=!med.fotosNA||med.fotosJust.trim().length>3;
  const bloqueio=probs.length||fora.length||!fotoOk;

  h+=`<section class="card"><div class="grid">
    ${fld('Nº da medição',`${P}.num`,med.num,'number','min="1"')}
    ${fld('Início do período',`${P}.ini`,med.ini,'date')}
    ${fld('Fim do período',`${P}.fim`,med.fim,'date')}
    <label class="f"><span class="lbl">Situação</span><select data-bind="${P}.status">${['Em preenchimento','Enviada'].map(s=>`<option ${s===med.status?'selected':''}>${s}</option>`).join('')}</select></label>
  </div></section>`;

  // Memória
  const itemOpts=sel=>ct.itens.map(i=>`<option value="${i.id}" ${i.id===sel?'selected':''}>${esc(i.num)} · ${esc(i.desc)}</option>`).join('');
  const linOpts=(item,sel)=>`<option value="">Onde foi executado…</option>`+(item?item.vinculos:[]).map(v=>{const l=linhaInfo(v.linha);return `<option value="${v.linha}" ${v.linha===sel?'selected':''}>${esc(l.pav)} · ${esc(l.cod)}</option>`}).join('');
  h+=`<section><h2>Memória de cálculo</h2>
  <p class="muted" style="margin:0 0 8px;font-size:12px">O analista informa o que mediu e onde. A lista de “onde” mostra só os vínculos do item no contrato.</p>
  <div class="tw"><table><thead><tr><th>Item do contrato</th><th>Onde (linha / pavimento)</th><th class="num">Quantidade</th><th>Und.</th><th class="num">Valor</th><th></th></tr></thead><tbody>
  ${med.linhas.map((l,li)=>{const it=ct.itens.find(i=>i.id===l.itemId);const bad=probs.some(p=>p.item.id===l.itemId);return `<tr class="${bad?'err':''}">
    <td><select data-bind="${P}.linhas.${li}.itemId">${itemOpts(l.itemId)}</select></td>
    <td><select data-bind="${P}.linhas.${li}.linha">${linOpts(it,l.linha)}</select></td>
    <td><input type="number" step="any" class="n" data-bind="${P}.linhas.${li}.qtd" value="${l.qtd}"></td>
    <td>${it?it.und:''}</td><td class="num">${it?brl(l.qtd*it.pu):''}</td>
    <td><button class="x" data-action="del-lin" data-j="${li}">×</button></td></tr>`}).join('')||'<tr><td colspan="6" class="muted">Adicione as linhas medidas.</td></tr>'}
  </tbody></table></div>
  <div class="row" style="margin-top:8px"><button class="btn ghost" data-action="add-lin">+ Linha medida</button></div></section>`;

  // Glosas
  h+=`<section><h3>Glosas e abatimentos</h3><div class="tw"><table><thead><tr><th>Descrição</th><th class="num">Valor a abater</th><th></th></tr></thead><tbody>
  ${med.glosas.map((g,gi)=>`<tr><td><input data-bind="${P}.glosas.${gi}.desc" value="${esc(g.desc)}"></td><td><input type="number" step="any" class="n" data-bind="${P}.glosas.${gi}.valor" value="${g.valor}"></td><td><button class="x" data-action="del-glosa" data-j="${gi}">×</button></td></tr>`).join('')||'<tr><td colspan="3" class="muted">Sem glosas nesta medição.</td></tr>'}
  </tbody></table></div><div class="row" style="margin-top:8px"><button class="btn ghost" data-action="add-glosa">+ Glosa</button></div></section>`;

  // Alertas
  if(probs.length)h+=`<div class="alert"><b>Medição acima do saldo.</b> ${probs.map(p=>`Item ${esc(p.item.num)}: acumulado ${q(p.ac)} ${p.item.und} para ${q(p.tot)} ${p.item.und} contratados (excede ${q(p.exc)}).`).join(' ')} O UAU trava esse lançamento. Corrija a quantidade ou abra um aditivo.</div>`;
  if(fora.length)h+=`<div class="alert"><b>Linha sem vínculo.</b> ${fora.map(x=>`Item ${esc(x.e.item.num)} medido em ${esc(x.f)}, que não está vinculado no contrato.`).join(' ')}</div>`;
  if(!fotoOk)h+=`<div class="alert"><b>Fotos e mapa iluminado.</b> Marque a exceção com uma justificativa ou desmarque para incluir as abas de fotos no Excel.</div>`;

  // Boletim
  h+=`<section><h2>Boletim de medição</h2><div class="tw"><table><thead>
    <tr><th>Item</th><th>Descrição</th><th>Und.</th><th class="num">Qtd. contrato</th><th class="num">P. unit.</th><th class="num">Medição atual</th><th class="num">Valor atual</th><th class="num">Acum. anterior</th><th class="num">Acum. total</th><th class="num">%</th><th class="num">Saldo qtd.</th></tr></thead><tbody>
    ${ct.itens.map(i=>{const tot=qtdEf(ct,i),at=medQtd(med,i.id),an=acumAte(ct,med.num,i.id,false),ac=an+at;const over=ac>tot+1e-9;
      return `<tr class="${over?'err':''}"><td>${esc(i.num)}</td><td>${esc(i.desc)}</td><td>${i.und}</td><td class="num">${q(tot)}</td><td class="num">${nf2.format(i.pu)}</td>
      <td class="num">${at?q(at):'—'}</td><td class="num">${at?nf2.format(at*i.pu):'—'}</td><td class="num">${q(an)}</td><td class="num">${q(ac)}</td><td class="num">${pct(tot?ac/tot*100:0)}</td><td class="num">${q(tot-ac)}</td></tr>`}).join('')}
    <tr class="sub"><td colspan="6">Valor bruto da medição</td><td class="num">${nf2.format(res.bruto)}</td><td colspan="4"></td></tr>
    <tr><td colspan="6">(−) Glosas e abatimentos</td><td class="num">${nf2.format(-res.glosa)}</td><td colspan="4"></td></tr>
    <tr><td colspan="6">(−) Caução ${ct.caucao}%</td><td class="num">${nf2.format(-res.caucao)}</td><td colspan="4"></td></tr>
    <tr class="tot"><td colspan="6">Valor líquido a pagar</td><td class="num">${nf2.format(res.liquido)}</td><td colspan="4"></td></tr>
  </tbody></table></div></section>`;

  // Espelho
  h+=`<section><h2>Espelho de apropriação no UAU</h2>
  <p class="muted" style="margin:0 0 10px;font-size:12px">Para o ADM de obra. Ao lançar o item, o UAU rateia igualmente entre todos os vínculos do contrato. Mantenha só os vínculos abaixo com o % indicado e exclua os demais.</p>
  <div class="esp">${esp.map(e=>`<div class="card">
    <h3><span>Item ${esc(e.item.num)}</span><span class="num">${q(e.tot)} ${e.item.und} · ${brl(e.valor)}</span></h3>
    <div class="muted" style="font-size:12px;margin-bottom:8px">${esc(e.item.desc)}</div>
    <div class="uau"><div class="top">Caixa superior: vem vazia</div><div>Item: ${esc(e.item.num)}</div><div class="r">UAU abre ${e.nVinc} vínculo(s) a ${pct(e.pctUAU)}</div></div>
    <table><thead><tr><th>Manter vínculo</th><th class="num">Qtd.</th><th class="num">%</th></tr></thead><tbody>
      ${e.keep.map(k=>{const l=linhaInfo(k.linha);return `<tr><td><b>${esc(l.pav)}</b><br><small class="muted">${esc(k.linha)} · ${esc(l.desc)}</small></td><td class="num">${q(k.qtd)}</td><td class="num"><b>${pct(k.pct)}</b></td></tr>`}).join('')}
    </tbody></table>
    <div class="drop">${e.drop.length?`Excluir ${e.drop.length} vínculo(s): ${e.drop.map(d=>esc(linhaInfo(d).pav)).join(', ')}.`:'Nenhum vínculo a excluir.'}</div>
  </div>`).join('')||'<div class="note">Sem itens medidos.</div>'}</div></section>`;

  // Fotos
  h+=`<section class="card"><h3>Relatório fotográfico e mapa iluminado</h3>
    <label class="row" style="font-size:13px"><input type="checkbox" data-bind="${P}.fotosNA" data-type="check" ${med.fotosNA?'checked':''}> Não se aplica a esta medição</label>
    ${med.fotosNA?`<label class="f" style="margin-top:8px"><span class="lbl">Justificativa da exceção</span><input data-bind="${P}.fotosJust" value="${esc(med.fotosJust)}"></label>`:
    `<p class="muted" style="font-size:12px;margin:8px 0 0">O Excel sai com as abas Fotos e Mapa iluminado prontas. É só abrir e colar as imagens nos quadros.</p>`}
  </section>`;

  h+=`<div class="row"><button class="btn primary" data-action="xls-med" ${bloqueio?'disabled':''}>Gerar Excel da medição</button>
    ${bloqueio?`<span class="pill bad">Resolva os alertas para liberar</span>`:`<span class="pill ok">Pronto para gerar</span>`}
    <span class="sp" style="flex:1"></span><button class="btn ghost" data-action="del-med">Excluir medição</button></div>`;
  return h;
}

/* ===================== EVENTOS ===================== */
function setPath(obj,path,val){const k=path.split('.');let o=obj;for(let i=0;i<k.length-1;i++)o=o[k[i]];o[k[k.length-1]]=val}
document.addEventListener('change',e=>{
  const t=e.target;
  if(t.id==='emp'){S.emp=t.value;const f=S.contratos.find(c=>c.emp===S.emp);S.sel.ct=f?f.id:null;S.sel.tab='contrato';render();return}
  if(t.id==='impMapa'){const fl=t.files[0];t.value='';if(fl)lerMapa(fl);return}
  if(t.name==='impForn'){IMP.forn=+t.value;IMP.sel=selPadrao(IMP.data,IMP.forn);renderMain();return}
  if(t.dataset.impItem!==undefined){const k=+t.dataset.impItem;t.checked?IMP.sel.add(k):IMP.sel.delete(k);renderMain();return}
  if(t.id==='impEmp'){IMP.emp=t.value;renderMain();return}
  if(t.id==='imp'){const f=t.files[0];if(!f)return;f.text().then(tx=>{try{const d=JSON.parse(tx);if(!d.contratos)throw 0;S=d;render();toast('Backup restaurado na base compartilhada.')}catch(_){toast('Arquivo inválido: use um backup gerado por esta página.')}});t.value='';return}
  const p=t.dataset.bind;if(!p)return;
  const ct=curCt();let v=t.value;
  if(t.dataset.type==='bool')v=v==='true';else if(t.dataset.type==='check')v=t.checked;else if(t.type==='number')v=v===''?0:+v;
  setPath(ct,p,v);
  // trocar o item numa linha de memória limpa o vínculo escolhido
  const mm=p.match(/^medicoes\.(\d+)\.linhas\.(\d+)\.itemId$/);
  if(mm){const ln=ct.medicoes[+mm[1]].linhas[+mm[2]];const it=ct.itens.find(i=>i.id===v);ln.linha=it&&it.vinculos.length===1?it.vinculos[0].linha:''}
  render();
});
document.addEventListener('click',async e=>{
  const b=e.target.closest('[data-action]');if(!b||b.tagName==='SELECT')return;
  const a=b.dataset.action,ct=curCt(),i=+b.dataset.i,j=+b.dataset.j;
  const med=ct&&ct.medicoes.find(m=>m.id===S.sel.med);
  switch(a){
    case 'sel-ct':S.sel.ct=b.dataset.id;S.sel.med=null;break;
    case 'tab':S.sel.tab=b.dataset.tab;break;
    case 'sel-med':S.sel.med=b.dataset.id;break;
    case 'novo-ct':{const c={id:uid(),emp:S.emp,numUAU:'',processo:'',objeto:'Novo contrato',tipo:TIPOS[0],fornecedores:[{nome:'',cnpj:''}],responsavel:'',inicio:'',termino:'',caucao:10,reajuste:{tem:false,indice:'',base:''},pagamento:{corte:25,esteira:28,obs:''},itens:[],aditivos:[],medicoes:[]};S.contratos.push(c);S.sel.ct=c.id;S.sel.tab='contrato';break}
    case 'del-ct':if(b.dataset.confirm!=='1'){b.dataset.confirm='1';b.textContent='Confirmar exclusão';return}S.contratos=S.contratos.filter(c=>c!==ct);S.sel.ct=(S.contratos.find(c=>c.emp===S.emp)||{}).id;break;
    case 'add-forn':ct.fornecedores.push({nome:'',cnpj:''});break;
    case 'del-forn':ct.fornecedores.splice(i,1);break;
    case 'add-item':ct.itens.push({id:uid(),num:`1.${ct.itens.length+1}`,desc:'',und:'m²',qtd:0,pu:0,vinculos:[]});break;
    case 'del-item':{const it=ct.itens[i];if(ct.medicoes.some(m=>m.linhas.some(l=>l.itemId===it.id))){toast('Este item já foi medido e não pode ser removido.');return}ct.itens.splice(i,1);break}
    case 'add-vinc':ct.itens[i].vinculos.push({linha:'',pct:0});break;
    case 'del-vinc':ct.itens[i].vinculos.splice(+b.dataset.v,1);break;
    case 'ratear':{const v=ct.itens[i].vinculos;if(!v.length)return;const p=+(100/v.length).toFixed(2);v.forEach(x=>x.pct=p);v[v.length-1].pct=r2(100-p*(v.length-1));break}
    case 'add-adt':ct.aditivos.push({id:uid(),num:ct.aditivos.length+1,data:new Date().toISOString().slice(0,10),tipo:'Valor',motivo:MOTIVOS[0],justificativa:'',novoTermino:'',ajustes:[]});break;
    case 'del-adt':{const ad=ct.aditivos[i];if(ct.itens.some(it=>it.origem===ad.id&&ct.medicoes.some(m=>m.linhas.some(l=>l.itemId===it.id)))){toast('Este aditivo tem item já medido e não pode ser excluído.');return}ct.itens=ct.itens.filter(it=>it.origem!==ad.id);ct.aditivos.splice(i,1);break}
    case 'add-aj':ct.aditivos[i].ajustes.push({itemId:(ct.itens[0]||{}).id,delta:0});break;
    case 'del-aj':ct.aditivos[i].ajustes.splice(j,1);break;
    case 'add-item-adt':ct.itens.push({id:uid(),num:`1.${ct.itens.length+1}`,desc:'Item novo do aditivo',und:'m²',qtd:0,pu:0,vinculos:[],origem:ct.aditivos[i].id});S.sel.tab='itens';toast('Item criado. Preencha a descrição, a quantidade e os vínculos.');break;
    case 'nova-med':{const last=[...ct.medicoes].sort((x,y)=>y.num-x.num)[0];const n=(last?last.num:0)+1;
      const fim=new Date();fim.setDate(ct.pagamento.corte||25);const ini=new Date(fim);ini.setMonth(ini.getMonth()-1);ini.setDate(ini.getDate()+1);
      const m={id:uid(),num:n,ini:ini.toISOString().slice(0,10),fim:fim.toISOString().slice(0,10),status:'Em preenchimento',fotosNA:ct.tipo==='Locação',fotosJust:ct.tipo==='Locação'?'Locação: sem avanço físico para fotografar.':'',linhas:[],glosas:[]};
      ct.medicoes.push(m);S.sel.med=m.id;break}
    case 'del-med':if(b.dataset.confirm!=='1'){b.dataset.confirm='1';b.textContent='Confirmar exclusão';return}ct.medicoes=ct.medicoes.filter(m=>m!==med);S.sel.med=null;break;
    case 'add-lin':{const it=ct.itens[0];med.linhas.push({id:uid(),itemId:it?it.id:'',linha:it&&it.vinculos.length===1?it.vinculos[0].linha:'',qtd:0});break}
    case 'del-lin':med.linhas.splice(j,1);break;
    case 'add-glosa':med.glosas.push({id:uid(),desc:'',valor:0});break;
    case 'del-glosa':med.glosas.splice(j,1);break;
    case 'backup':offer(`CONTRATOS_BACKUP_${new Date().toISOString().slice(0,10)}.json`,new Blob([JSON.stringify(S,null,1)],{type:'application/json'}));return;
    case 'imp-cancel':IMP=null;break;
    case 'imp-criar':criarDoMapa();break;
    case 'xls-med':await xlsMedicao(ct,med);return;
    case 'xls-ct':await xlsContrato(ct);return;
    case 'xls-adt':await xlsAditivo(ct,ct.aditivos[i]);return;
    default:return;
  }
  render();
});
let tt;function toast(m){const t=document.getElementById('toast');t.textContent=m;t.hidden=false;clearTimeout(tt);tt=setTimeout(()=>t.hidden=true,3800)}

/* ===================== EXPORTAÇÃO ===================== */
function offer(filename,blob){
  const url=URL.createObjectURL(blob);const a=document.createElement('a');
  a.href=url;a.download=filename;document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),2000);toast('Arquivo gerado: '+filename);
}
const short=(s,n)=>String(s||'').split(/\s+/).slice(0,n).join(' ');
const slug=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toUpperCase().replace(/[^A-Z0-9]+/g,'_').replace(/^_|_$/g,'').slice(0,40);
function palXls(){ // sempre a paleta clara do empreendimento
  const P={BE09:['992C1A','F9DCDC','FDF1F1'],BE06:['7247F6','E8D6EB','F5EEF6'],BE02:['F75F01','FFECD2','FFF7EC']}[S.emp]||['111111','C8C8C8','EEEEEE'];
  return {acc:'FF'+P[0],tint:'FF'+P[1],tint2:'FF'+P[2]};
}
const FONT='N27';
function xbase(ws,title,ncols){
  const C=palXls();
  ws.properties.defaultRowHeight=16;
  ws.pageSetup={orientation:'landscape',fitToPage:true,fitToWidth:1,fitToHeight:0,paperSize:9,margins:{left:.4,right:.4,top:.5,bottom:.5,header:.2,footer:.2}};
  ws.mergeCells(1,1,1,ncols);const c=ws.getCell(1,1);
  c.value=title.toUpperCase();c.font={name:FONT,bold:true,size:13,color:{argb:'FFFFFFFF'}};c.fill={type:'pattern',pattern:'solid',fgColor:{argb:C.acc}};c.alignment={vertical:'middle',indent:1};ws.getRow(1).height=26;
  return C;
}
function xinfo(ws,row,pairs,ncols){ // pares rótulo/valor em 2 colunas
  const half=Math.floor(ncols/2);let r=row;
  for(let k=0;k<pairs.length;k+=2){
    [[pairs[k],1],[pairs[k+1],half+1]].forEach(([p,col])=>{if(!p)return;
      const l=ws.getCell(r,col);l.value=p[0].toUpperCase();l.font={name:FONT,bold:true,size:8,color:{argb:'FF4A4A4A'}};l.alignment={wrapText:true,vertical:'middle'};
      ws.mergeCells(r,col+1,r,col+half-1);const v=ws.getCell(r,col+1);v.value=p[1];v.font={name:FONT,size:10};v.alignment={vertical:'middle',wrapText:true};});
    ws.getRow(r).height=24;r++;
  }
  return r+1;
}
function xhead(ws,row,heads,C){
  heads.forEach((h,k)=>{const c=ws.getCell(row,k+1);c.value=h.toUpperCase();c.font={name:FONT,bold:true,size:9};c.fill={type:'pattern',pattern:'solid',fgColor:{argb:C.tint}};c.alignment={vertical:'middle',wrapText:true};c.border={bottom:{style:'thin',color:{argb:C.acc}}}});
  ws.getRow(row).height=28;
}
function xrow(ws,row,vals,fmts){vals.forEach((v,k)=>{const c=ws.getCell(row,k+1);c.value=v;c.font={name:FONT,size:10};if(fmts&&fmts[k])c.numFmt=fmts[k];c.border={bottom:{style:'hair',color:{argb:'FFD9D9D9'}}};c.alignment={vertical:'middle',wrapText:k===1}})}
const F2='#,##0.00',F3='#,##0.###',FR='"R$" #,##0.00',FP='0.00"%"';
function xfooter(ws,row,ncols,labels){
  const w=Math.floor(ncols/labels.length);
  labels.forEach((t,k)=>{const col=1+k*w;if(col+w-2>col)ws.mergeCells(row,col,row,col+w-2);const c=ws.getCell(row,col);c.value='______________________________\n'+t.toUpperCase();c.alignment={wrapText:true,horizontal:'center'};c.font={name:FONT,size:9}});
  ws.getRow(row).height=40;
}
async function finish(wb,name){const buf=await wb.xlsx.writeBuffer();offer(name,new Blob([buf],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}))}
function empInfo(){return S.emps[S.emp]||{}}

async function xlsMedicao(ct,med){
  if(typeof ExcelJS==='undefined'){toast('Biblioteca do Excel não carregou. Recarregue a página.');return}
  const wb=new ExcelJS.Workbook();wb.creator='Contratos e medições BE';const E=empInfo();const res=medResumo(ct,med);const NN=String(med.num).padStart(2,'0');
  // BOLETIM
  let ws=wb.addWorksheet('BOLETIM',{views:[{showGridLines:false}]});const nc=11;const C=xbase(ws,`Boletim de medição nº ${NN} · CT ${ct.numUAU}`,nc);
  ws.columns=[16,40,7,12,12,15,15,12,12,9,12].map(w=>({width:w}));
  let r=xinfo(ws,3,[['Contratante',E.spe],['Empreendimento',`${S.emp} · ${E.nome}`],['Contratada',ct.fornecedores.map(f=>f.nome).join(' + ')],['CNPJ contratada',ct.fornecedores.map(f=>f.cnpj).join(' / ')],
    ['Objeto',ct.objeto],['Nº contrato UAU',ct.numUAU],['Período da medição',`${dBR(med.ini)} a ${dBR(med.fim)}`],['Valor do contrato',brl(valorContrato(ct))]],nc);
  xhead(ws,r,['Item','Descrição','Und.','Qtd. contrato','Preço unit.','Medição atual','Valor atual (R$)','Acum. anterior','Acum. total','% acum.','Saldo qtd.'],C);r++;
  ct.itens.forEach(i=>{const tot=qtdEf(ct,i),at=medQtd(med,i.id),an=acumAte(ct,med.num,i.id,false),ac=an+at;
    xrow(ws,r,[i.num,i.desc,i.und,tot,i.pu,at,{formula:`F${r}*E${r}`,result:at*i.pu},an,{formula:`H${r}+F${r}`,result:ac},{formula:`IF(D${r}=0,0,I${r}/D${r}*100)`,result:tot?ac/tot*100:0},{formula:`D${r}-I${r}`,result:tot-ac}],[null,null,null,F3,F2,F3,F2,F3,F3,FP,F3]);r++});
  const first=r-ct.itens.length,last=r-1;r++;
  const tline=(lab,f,val,bold)=>{ws.mergeCells(r,1,r,6);const l=ws.getCell(r,1);l.value=lab.toUpperCase();l.font={name:FONT,bold:!!bold,size:10};l.alignment={horizontal:'right'};const c=ws.getCell(r,7);c.value={formula:f,result:val};c.numFmt=FR;c.font={name:FONT,bold:!!bold,size:10};if(bold){c.fill={type:'pattern',pattern:'solid',fgColor:{argb:C.tint}};l.fill=c.fill}r++};
  const rb=r;tline('Valor bruto da medição',`SUM(G${first}:G${last})`,res.bruto);
  const rg=r;tline('(−) Glosas e abatimentos',`-'GLOSAS'!B${med.glosas.length+3}`,-res.glosa);
  const rc=r;tline(`(−) Caução ${ct.caucao}%`,`-ROUND((G${rb}+G${rg})*${(+ct.caucao||0)/100},2)`,-res.caucao);
  tline('Valor líquido a pagar',`G${rb}+G${rg}+G${rc}`,res.liquido,true);
  r+=3;xfooter(ws,r,nc,['Analista de obra','Contratada','Gestor do contrato']);
  // MEMÓRIA
  ws=wb.addWorksheet('MEMÓRIA DE CÁLCULO',{views:[{showGridLines:false}]});xbase(ws,`Memória de cálculo · medição ${NN}`,7);
  ws.columns=[8,38,14,22,12,7,15].map(w=>({width:w}));
  xhead(ws,3,['Item','Descrição','Linha planej.','Pavimento','Quantidade','Und.','Valor (R$)'],C);r=4;
  med.linhas.forEach(l=>{const it=ct.itens.find(i=>i.id===l.itemId);const li=linhaInfo(l.linha);if(!it)return;xrow(ws,r,[it.num,it.desc,l.linha,li.pav,+l.qtd,it.und,{formula:`E${r}*${it.pu}`,result:l.qtd*it.pu}],[null,null,null,null,F3,null,F2]);r++});
  // GLOSAS
  ws=wb.addWorksheet('GLOSAS',{views:[{showGridLines:false}]});xbase(ws,`Glosas e abatimentos · medição ${NN}`,2);ws.columns=[{width:70},{width:18}];
  med.glosas.forEach((g,k)=>xrow(ws,2+k,[g.desc,+g.valor],[null,FR]));
  const gt=med.glosas.length+3;ws.getCell(gt,1).value='TOTAL';ws.getCell(gt,1).font={name:FONT,bold:true};ws.getCell(gt,2).value={formula:med.glosas.length?`SUM(B2:B${gt-1})`:'0',result:res.glosa};ws.getCell(gt,2).numFmt=FR;ws.getCell(gt,2).font={name:FONT,bold:true};
  // ESPELHO
  ws=wb.addWorksheet('ESPELHO UAU',{views:[{showGridLines:false}]});xbase(ws,`Espelho de apropriação no UAU · medição ${NN} · CT ${ct.numUAU}`,6);
  ws.columns=[10,30,16,24,12,10].map(w=>({width:w}));
  ws.mergeCells(2,1,2,6);ws.getCell(2,1).value='Ao lançar cada item, o UAU rateia igualmente entre todos os vínculos. Mantenha só os vínculos listados com o % indicado e exclua os demais.';ws.getCell(2,1).font={name:FONT,size:9,italic:true};ws.getCell(2,1).alignment={wrapText:true};ws.getRow(2).height=28;
  r=4;espelho(ct,med).forEach(e=>{
    ws.mergeCells(r,1,r,6);const h=ws.getCell(r,1);h.value=`ITEM ${e.item.num} · ${e.item.desc.toUpperCase()} · ${q(e.tot)} ${e.item.und} · ${brl(e.valor)}`;h.font={name:FONT,bold:true,size:10,color:{argb:'FFFFFFFF'}};h.fill={type:'pattern',pattern:'solid',fgColor:{argb:C.acc}};r++;
    ws.mergeCells(r,1,r,6);ws.getCell(r,1).value=`UAU abre ${e.nVinc} vínculo(s) a ${pct(e.pctUAU)} cada.`;ws.getCell(r,1).font={name:FONT,size:9};r++;
    xhead(ws,r,['Ação','Pavimento','Linha planej.','Descrição da linha','Qtd.','%'],C);r++;
    e.keep.forEach(k=>{const l=linhaInfo(k.linha);xrow(ws,r,['MANTER',l.pav,k.linha,l.desc,k.qtd,k.pct],[null,null,null,null,F3,FP]);ws.getCell(r,1).font={name:FONT,bold:true,size:10,color:{argb:'FF2E7D4F'}};ws.getCell(r,6).font={name:FONT,bold:true,size:10};r++});
    if(e.drop.length){ws.mergeCells(r,2,r,6);ws.getCell(r,1).value='EXCLUIR';ws.getCell(r,1).font={name:FONT,bold:true,size:10,color:{argb:'FFB3261E'}};ws.getCell(r,2).value=e.drop.map(d=>linhaInfo(d).pav).join(', ');ws.getCell(r,2).font={name:FONT,size:10};ws.getCell(r,2).alignment={wrapText:true};r++}
    r++});
  // FOTOS / MAPA
  if(!med.fotosNA){
    ws=wb.addWorksheet('FOTOS',{views:[{showGridLines:false}]});xbase(ws,`Relatório fotográfico · medição ${NN}`,4);ws.columns=[{width:42},{width:4},{width:42},{width:4}];
    r=3;for(let k=0;k<5;k++){[1,3].forEach((col,z)=>{const n=k*2+z+1;ws.mergeCells(r,col,r+11,col);const c=ws.getCell(r,col);c.value=`FOTO ${n}\nCole a imagem aqui`;c.alignment={horizontal:'center',vertical:'middle',wrapText:true};c.font={name:FONT,size:9,color:{argb:'FF9A9A9A'}};c.border={top:{style:'thin',color:{argb:C.acc}},left:{style:'thin',color:{argb:C.acc}},bottom:{style:'thin',color:{argb:C.acc}},right:{style:'thin',color:{argb:C.acc}}};
      const lg=ws.getCell(r+12,col);lg.value=`Legenda da foto ${n}`;lg.font={name:FONT,size:9};lg.fill={type:'pattern',pattern:'solid',fgColor:{argb:C.tint2}}});r+=14}
    ws=wb.addWorksheet('MAPA ILUMINADO',{views:[{showGridLines:false}]});xbase(ws,`Mapa iluminado · medição ${NN}`,1);ws.columns=[{width:110}];
    ws.mergeCells(3,1,30,1);const mc=ws.getCell(3,1);mc.value='Cole aqui o projeto iluminado indicando o que foi executado nesta medição';mc.alignment={horizontal:'center',vertical:'middle',wrapText:true};mc.font={name:FONT,size:10,color:{argb:'FF9A9A9A'}};mc.border={top:{style:'thin',color:{argb:C.acc}},left:{style:'thin',color:{argb:C.acc}},bottom:{style:'thin',color:{argb:C.acc}},right:{style:'thin',color:{argb:C.acc}}};
    ws.getCell(31,1).value='Legenda do mapa';ws.getCell(31,1).font={name:FONT,size:9};
  }else{
    ws=wb.getWorksheet('BOLETIM');const rr=ws.lastRow.number+2;ws.mergeCells(rr,1,rr,11);ws.getCell(rr,1).value='FOTOS E MAPA ILUMINADO: NÃO SE APLICA. '+med.fotosJust;ws.getCell(rr,1).font={name:FONT,size:9,italic:true};
  }
  await finish(wb,`${S.emp}-ENGO-MED${NN}-PLANILHA_${slug(short(ct.fornecedores[0]?.nome,2))}_${slug(short(ct.objeto,3))}-R00.xlsx`);
}

async function xlsContrato(ct){
  if(typeof ExcelJS==='undefined'){toast('Biblioteca do Excel não carregou. Recarregue a página.');return}
  const wb=new ExcelJS.Workbook();const E=empInfo();
  let ws=wb.addWorksheet('CONTRATO',{views:[{showGridLines:false}]});const C=xbase(ws,`Informações do contrato · CT ${ct.numUAU}`,8);
  ws.columns=[20,24,14,14,20,24,14,14].map(w=>({width:w}));
  let r=xinfo(ws,3,[['Contratante',E.spe],['Empreendimento',`${S.emp} · ${E.nome}`],['Nº contrato UAU',ct.numUAU],['Processo / mapa',ct.processo],['Objeto',ct.objeto],['Tipo',ct.tipo],
    ['Início',dBR(ct.inicio)],['Término',dBR(ct.termino)],['Responsável',ct.responsavel],['Caução',ct.caucao+'%'],['Corte da medição','Dia '+ct.pagamento.corte],['Esteira de pagamento',ct.pagamento.esteira+' dias'],
    ['Reajuste',ct.reajuste.tem?`Sim · ${ct.reajuste.indice} · base ${ct.reajuste.base}`:'Não'],['Valor atual',brl(valorContrato(ct))],['Obs. pagamento',ct.pagamento.obs],null],8);
  xhead(ws,r,['Contratada','','','','CNPJ'],C);r++;ct.fornecedores.forEach(f=>{ws.mergeCells(r,1,r,4);ws.getCell(r,1).value=f.nome;ws.getCell(r,1).font={name:FONT,size:10};ws.getCell(r,5).value=f.cnpj;ws.getCell(r,5).font={name:FONT,size:10};r++});
  ws=wb.addWorksheet('ITENS E VÍNCULOS',{views:[{showGridLines:false}]});xbase(ws,`Cadastro no UAU · itens e vínculos · CT ${ct.numUAU}`,9);
  ws.columns=[8,40,7,12,12,15,14,22,9].map(w=>({width:w}));
  xhead(ws,3,['Item','Descrição','Und.','Quantidade','Preço unit.','Total (R$)','Linha planej.','Pavimento','% vínculo'],C);r=4;
  ct.itens.forEach(i=>{const tot=qtdEf(ct,i);const vs=i.vinculos.length?i.vinculos:[{linha:'',pct:0}];
    vs.forEach((v,k)=>{const l=linhaInfo(v.linha);xrow(ws,r,k===0?[i.num,i.desc,i.und,tot,i.pu,{formula:`D${r}*E${r}`,result:tot*i.pu},v.linha,l.pav,v.pct]:['','','','','','',v.linha,l.pav,v.pct],[null,null,null,F3,F2,F2,null,null,FP]);r++});
    ws.getCell(r-1,9).border={bottom:{style:'thin',color:{argb:C.acc}}}});
  await finish(wb,`${S.emp}-ENGO-CT${slug(ct.numUAU)}-CONTRATO_${slug(short(ct.fornecedores[0]?.nome,2))}-R00.xlsx`);
}

async function xlsAditivo(ct,a){
  if(typeof ExcelJS==='undefined'){toast('Biblioteca do Excel não carregou. Recarregue a página.');return}
  const wb=new ExcelJS.Workbook();const E=empInfo();const NN=String(a.num).padStart(2,'0');
  const ws=wb.addWorksheet('ADITIVO',{views:[{showGridLines:false}]});const C=xbase(ws,`Solicitação de aditivo ${NN} · CT ${ct.numUAU}`,7);
  ws.columns=[16,40,7,16,13,13,16].map(w=>({width:w}));
  const novos=ct.itens.filter(i=>i.origem===a.id);
  const imp=a.ajustes.reduce((s,j)=>{const it=ct.itens.find(i=>i.id===j.itemId);return s+(it?j.delta*it.pu:0)},0)+novos.reduce((s,i)=>s+i.qtd*i.pu,0);
  const before=valorContrato(ct)-imp;
  let r=xinfo(ws,3,[['Empreendimento',`${S.emp} · ${E.nome}`],['Nº contrato UAU',ct.numUAU],['Contratada',ct.fornecedores.map(f=>f.nome).join(' + ')],['Data',dBR(a.data)],['Tipo',a.tipo],['Motivo',a.motivo],
    ['Valor antes do aditivo',brl(before)],['Valor após o aditivo',brl(before+imp)],['Término atual',dBR(ct.termino)],['Novo término',dBR(a.novoTermino)||'Sem alteração']],7);
  ws.mergeCells(r,1,r,7);ws.getCell(r,1).value='JUSTIFICATIVA DA NECESSIDADE';ws.getCell(r,1).font={name:FONT,bold:true,size:10,color:{argb:C.acc}};r++;
  ws.mergeCells(r,1,r+3,7);ws.getCell(r,1).value=a.justificativa;ws.getCell(r,1).alignment={wrapText:true,vertical:'top'};ws.getCell(r,1).font={name:FONT,size:10};r+=5;
  xhead(ws,r,['Item','Descrição','Und.','Qtd. antes','Acréscimo','Qtd. depois','Valor (R$)'],C);r++;
  a.ajustes.forEach(j=>{const it=ct.itens.find(i=>i.id===j.itemId);if(!it)return;const antes=qtdEf(ct,it)-j.delta;xrow(ws,r,[it.num,it.desc,it.und,antes,+j.delta,{formula:`D${r}+E${r}`,result:antes+j.delta},{formula:`E${r}*${it.pu}`,result:j.delta*it.pu}],[null,null,null,F3,F3,F3,F2]);r++});
  novos.forEach(it=>{xrow(ws,r,[it.num,it.desc+' (item novo)',it.und,0,+it.qtd,{formula:`D${r}+E${r}`,result:it.qtd},{formula:`E${r}*${it.pu}`,result:it.qtd*it.pu}],[null,null,null,F3,F3,F3,F2]);r++});
  r+=3;xfooter(ws,r,7,['Analista de obra','Gerente de obra','Aprovação']);
  await finish(wb,`${S.emp}-ENGO-CT${slug(ct.numUAU)}-ADITIVO${NN}_${slug(short(ct.fornecedores[0]?.nome,2))}-R00.xlsx`);
}

/* ===================== IMPORTAÇÃO DO MAPA DE COTAÇÃO ===================== */
let IMP=null;
function cv(c){let v=c?c.value:null;if(v==null)return '';
  if(typeof v==='object'&&!(v instanceof Date)){if('result' in v)v=v.result;else if(v.richText)return v.richText.map(t=>t.text).join('');else if('text' in v)return v.text;else return ''}
  if(v instanceof Date)return v.toISOString().slice(0,10);return v==null?'':v}
const numv=v=>{if(typeof v==='number')return v;const t=String(v??'').trim();if(!t)return null;const n=+t.replace(/\./g,'').replace(',','.');return isNaN(n)?null:n};
function parseMapa(wb){
  const im=wb.getWorksheet('_IMPORT');
  if(!im)throw new Error('Este arquivo não é o mapa de cotação padrão. Use o modelo BE-ENGO-SUP-MAPA_COTACAO.');
  const cfg={};im.eachRow(r=>{cfg[String(cv(r.getCell(1)))]=cv(r.getCell(2))});
  if(cfg.MARCADOR!=='MAPA_COTACAO_V1')throw new Error('Versão do mapa de cotação não reconhecida.');
  const ws=wb.getWorksheet(cfg.PLANILHA);if(!ws)throw new Error('A aba “'+cfg.PLANILHA+'” não foi encontrada. Ela foi renomeada?');
  const g=a=>String(cv(ws.getCell(a))).trim();
  const info={emp:g(cfg.CEL_EMPREENDIMENTO).toUpperCase(),processo:g(cfg.CEL_PROCESSO),objeto:g(cfg.CEL_OBJETO),data:g(cfg.CEL_DATA),revisao:g(cfg.CEL_REVISAO)||'R00',
    responsavel:g(cfg.CEL_RESPONSAVEL),destino:g(cfg.CEL_DESTINO),tipo:g(cfg.CEL_TIPO),inicio:g(cfg.CEL_INICIO),termino:g(cfg.CEL_TERMINO),justificativa:g(cfg.CEL_JUSTIFICATIVA)};
  const NF=+cfg.QTD_FORNECEDORES,C0=+cfg.COLUNA_UNIT_FORN1,ST=+cfg.PASSO_FORNECEDOR,RF=+cfg.LINHA_FORN_PRIMEIRO_CAMPO;
  const campos=['nome','cnpj','contato','telefone','email','prazo','condPag','validade','frete'];
  const forn=[];
  for(let k=0;k<NF;k++){const col=C0+k*ST;const o={k};campos.forEach((c,j)=>o[c]=String(cv(ws.getCell(RF+j,col))).trim());
    o.freteValor=numv(cv(ws.getCell(+cfg.LINHA_FRETE,col)))||0;o.desconto=numv(cv(ws.getCell(+cfg.LINHA_DESCONTO,col)))||0;forn.push(o)}
  const itens=[];
  for(let r=+cfg.LINHA_PRIMEIRO_ITEM;r<=+cfg.LINHA_ULTIMO_ITEM;r++){
    const desc=String(cv(ws.getCell(r,2))).trim();if(!desc)continue;
    itens.push({num:String(cv(ws.getCell(r,1))).trim(),desc,und:String(cv(ws.getCell(r,3))).trim()||'un',qtd:numv(cv(ws.getCell(r,4)))||0,
      linhas:String(cv(ws.getCell(r,5))).split(/[;,\s]+/).map(x=>x.trim()).filter(Boolean),orc:numv(cv(ws.getCell(r,6))),
      precos:forn.map(f=>numv(cv(ws.getCell(r,C0+f.k*ST)))),vencedor:String(cv(ws.getCell(r,+cfg.COLUNA_VENCEDOR))).trim()});
  }
  if(!itens.length)throw new Error('O mapa não tem itens preenchidos.');
  return {info,forn:forn.filter(f=>f.nome),itens};
}
function selPadrao(d,k){const f=d.forn.find(x=>x.k===k);const marc=d.itens.some(i=>i.vencedor);
  return new Set(d.itens.map((it,ix)=>[it,ix]).filter(([it])=>marc?it.vencedor===f.nome:it.precos[k]!=null).map(([,ix])=>ix))}
async function lerMapa(file){
  if(typeof ExcelJS==='undefined'){toast('Biblioteca do Excel não carregou. Recarregue a página.');return}
  try{const wb=new ExcelJS.Workbook();await wb.xlsx.load(await file.arrayBuffer());const d=parseMapa(wb);
    if(!d.forn.length)throw new Error('Nenhum proponente com razão social preenchida.');
    const venc=d.forn.map(f=>({k:f.k,n:d.itens.filter(i=>i.vencedor===f.nome).length})).sort((a,b)=>b.n-a.n)[0];
    const k=venc&&venc.n?venc.k:d.forn[0].k;
    IMP={arquivo:file.name,data:d,forn:k,sel:selPadrao(d,k),emp:S.emps[d.info.emp]?d.info.emp:S.emp};renderMain();
  }catch(err){toast(err.message||'Não foi possível ler o arquivo.')}
}
function tImport(){
  const d=IMP.data,f=d.forn.find(x=>x.k===IMP.forn),pl=S.plan[IMP.emp]||[];
  const tot=x=>d.itens.reduce((s,i)=>s+(i.precos[x.k]||0)*i.qtd,0);
  const nAsk=d.itens.filter(i=>i.vencedor).length;
  let h=`<div class="row" style="justify-content:space-between"><div><h2 style="margin:0">Importar mapa de cotação</h2><span class="muted">${esc(IMP.arquivo)}</span></div>
    <button class="btn ghost" data-action="imp-cancel">Cancelar</button></div>
  <section class="card"><div class="grid">
    <div><span class="lbl muted" style="font-size:11px">Processo</span><br><b>${esc(d.info.processo||'—')}</b> · ${esc(d.info.revisao)}</div>
    <div style="grid-column:span 2"><span class="lbl muted" style="font-size:11px">Objeto</span><br><b>${esc(d.info.objeto||'—')}</b></div>
    <div><span class="lbl muted" style="font-size:11px">Tipo · destino</span><br>${esc(d.info.tipo||'—')} · ${esc(d.info.destino||'—')}</div>
    <label class="f"><span class="lbl">Empreendimento do contrato</span><select id="impEmp">${Object.keys(S.emps).map(e=>`<option value="${e}" ${e===IMP.emp?'selected':''}>${e} · ${esc(S.emps[e].nome)}</option>`).join('')}</select></label>
  </div></section>`;
  if(d.info.destino==='Ordem de compra')h+=`<div class="alert">Este mapa está marcado como <b>ordem de compra</b>. Dá para criar o contrato mesmo assim, mas confira se o processo pede minuta.</div>`;
  if(d.info.emp&&d.info.emp!==IMP.emp)h+=`<div class="alert">O mapa indica <b>${esc(d.info.emp)}</b>, mas o contrato será criado em <b>${esc(IMP.emp)}</b>.</div>`;
  h+=`<section><h3>1. Escolha o fornecedor que vira contrato</h3><div class="tw"><table><thead><tr><th></th><th>Fornecedor</th><th>CNPJ</th><th class="num">Itens cotados</th><th class="num">Itens vencidos</th><th class="num">Total cotado</th><th class="num">Frete / desconto</th><th>Pagamento</th></tr></thead><tbody>
  ${d.forn.map(x=>`<tr><td><input type="radio" name="impForn" value="${x.k}" ${x.k===IMP.forn?'checked':''} aria-label="Escolher ${esc(x.nome)}"></td><td><b>${esc(x.nome)}</b></td><td>${esc(x.cnpj)}</td>
    <td class="num">${d.itens.filter(i=>i.precos[x.k]!=null).length} de ${d.itens.length}</td><td class="num">${d.itens.filter(i=>i.vencedor===x.nome).length}</td>
    <td class="num">${brl(tot(x))}</td><td class="num">${brl(x.freteValor)} / ${brl(x.desconto)}</td><td>${esc(x.condPag)}</td></tr>`).join('')}
  </tbody></table></div></section>`;
  let vtot=0;
  h+=`<section><h3>2. Confira os itens que entram no contrato</h3>
  <p class="muted" style="margin:0 0 8px;font-size:12px">${nAsk?'Já vêm marcados os itens em que este fornecedor foi escolhido como vencedor no mapa.':'O mapa não tem vencedor marcado: vêm todos os itens que este fornecedor cotou.'} As linhas de planejamento do pedido viram os vínculos, rateados igualmente.</p>
  <div class="tw"><table><thead><tr><th></th><th>Item</th><th>Descrição</th><th>Und.</th><th class="num">Qtd.</th><th class="num">P. unit.</th><th class="num">Total</th><th>Vencedor no mapa</th><th>Vínculos</th></tr></thead><tbody>
  ${d.itens.map((i,ix)=>{const p=i.precos[f.k];const on=IMP.sel.has(ix);if(on&&p!=null)vtot+=p*i.qtd;
    const ok=i.linhas.filter(l=>pl.some(x=>x.cod===l)).length,bad=i.linhas.length-ok;
    return `<tr class="${on&&p==null?'err':''}"><td><input type="checkbox" data-imp-item="${ix}" ${on?'checked':''} ${p==null?'disabled':''} aria-label="Incluir item ${esc(i.num)}"></td>
    <td>${esc(i.num)}</td><td>${esc(i.desc)}</td><td>${esc(i.und)}</td><td class="num">${q(i.qtd)}</td><td class="num">${p==null?'<span class="muted">Não cotou</span>':nf2.format(p)}</td><td class="num">${p==null?'—':nf2.format(p*i.qtd)}</td>
    <td>${i.vencedor?`<span class="pill ${i.vencedor===f.nome?'ok':'neu'}">${esc(i.vencedor)}</span>`:'<span class="muted">—</span>'}</td>
    <td>${i.linhas.length?`<span class="pill ${bad?'warn':'ok'}">${ok} ok${bad?` · ${bad} não encontrada(s)`:''}</span>`:'<span class="muted">Sem linha</span>'}</td></tr>`}).join('')}
  <tr class="tot"><td colspan="6">Valor dos itens selecionados</td><td class="num">${nf2.format(vtot)}</td><td colspan="2"></td></tr>
  </tbody></table></div></section>`;
  if(d.info.justificativa)h+=`<section class="card"><h3>Justificativa do mapa</h3><p style="margin:0">${esc(d.info.justificativa)}</p></section>`;
  h+=`<div class="row"><button class="btn primary" data-action="imp-criar" ${IMP.sel.size?'':'disabled'}>Criar contrato com ${esc(f.nome)}</button>
    <span class="muted" style="font-size:12px">O nº do contrato no UAU fica em branco para preencher depois do cadastro.</span></div>`;
  return h;
}
function criarDoMapa(){
  const d=IMP.data,f=d.forn.find(x=>x.k===IMP.forn),pl=S.plan[IMP.emp]||[];
  const tipo=TIPOS.includes(d.info.tipo)?d.info.tipo:TIPOS[0];
  const itens=[];let n=0;
  d.itens.forEach((i,ix)=>{if(!IMP.sel.has(ix)||i.precos[f.k]==null)return;n++;
    const ls=i.linhas.filter(l=>pl.some(x=>x.cod===l));const v=ls.map(l=>({linha:l,pct:0}));
    if(v.length){const p=+(100/v.length).toFixed(2);v.forEach(x=>x.pct=p);v[v.length-1].pct=r2(100-p*(v.length-1))}
    itens.push({id:uid(),num:`1.${n}`,ref:i.num,desc:i.desc,und:i.und,qtd:i.qtd,pu:i.precos[f.k],vinculos:v})});
  if(!n){toast('Nenhum item com preço deste fornecedor foi selecionado.');return}
  if(f.freteValor)itens.push({id:uid(),num:`1.${itens.length+1}`,desc:'Frete / mobilização (da proposta)',und:'vb',qtd:1,pu:f.freteValor,vinculos:[]});
  const obs=[f.condPag&&`Condição da proposta: ${f.condPag}.`,f.prazo&&`Prazo: ${f.prazo}.`,f.desconto?`Desconto/acréscimo global na proposta: ${brl(f.desconto)} (não distribuído nos itens).`:''].filter(Boolean).join(' ');
  const c={id:uid(),emp:IMP.emp,numUAU:'',processo:d.info.processo,objeto:d.info.objeto||'Contrato importado',tipo,
    fornecedores:[{nome:f.nome,cnpj:f.cnpj}],responsavel:'',inicio:d.info.inicio,termino:d.info.termino,
    caucao:/Locação|Fornecimento/.test(tipo)?0:10,reajuste:{tem:false,indice:'',base:''},pagamento:{corte:25,esteira:28,obs},
    itens,aditivos:[],medicoes:[],origem:{arquivo:IMP.arquivo,processo:d.info.processo,revisao:d.info.revisao,fornecedor:f.nome,obs:''}};
  S.contratos.push(c);S.emp=IMP.emp;S.sel={ct:c.id,tab:itens.some(x=>!x.vinculos.length)?'itens':'contrato',med:null};
  const semV=itens.filter(x=>!x.vinculos.length).length;
  IMP=null;toast(`Contrato criado com ${n} item(ns).${semV?` ${semV} sem vínculo: complete na aba Itens e vínculos.`:''} Preencha o nº do contrato no UAU.`);
}

/* ===================== INÍCIO ===================== */
if(!S.sel)S.sel={ct:null,tab:'contrato',med:null};
render();
let pendente=false;
BANCO.iniciar({seed,aoReceber:({base,contratos})=>{
  if(base){S.plan=base.plan||S.plan;S.emps=base.emps||S.emps}
  if(contratos){
    S.contratos=contratos;
    if(!S.contratos.some(c=>c.id===S.sel.ct)){const f=S.contratos.find(c=>c.emp===S.emp);S.sel.ct=f?f.id:null}
  }
  // não redesenha enquanto alguém digita; atualiza ao sair do campo
  const a=document.activeElement;
  if(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)&&a.closest('#main')){pendente=true;return}
  render();
}});
document.addEventListener('focusout',()=>{if(pendente){pendente=false;setTimeout(render,0)}});
