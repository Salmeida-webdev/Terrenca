const $=s=>document.querySelector(s), app=$('#app'), overlay=$('#overlay');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>Number(n||0).toLocaleString('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0});
const fmt=v=>v?new Date(v).toLocaleDateString('pt-BR'):'—';
const icons={
 menu:'M3 6h18M3 12h18M3 18h18',home:'M3 10l9-7 9 7v10H3z',grid:'M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z',search:'M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM15 15l6 6',heart:'M20 8c0 5-8 12-8 12S4 13 4 8a4 4 0 0 1 8-1 4 4 0 0 1 8 1z',map:'M3 5l6-2 6 3 6-3v16l-6 3-6-3-6 2zM9 3v16M15 6v16',user:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21v-2a8 8 0 0 1 16 0v2',users:'M9 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-2a7 7 0 0 1 14 0v2M16 5a4 4 0 0 1 0 8M18 15a6 6 0 0 1 4 6',chart:'M3 21h18M6 17v-5M12 17V5M18 17V9',calendar:'M3 6h18v15H3zM7 3v6M17 3v6M3 11h18',building:'M4 21V3h12v18M16 9h4v12M8 7h4M8 11h4M8 15h4M2 21h20',file:'M5 2h10l5 5v15H5zM14 2v6h6M8 12h9M8 16h9',key:'M8 14a5 5 0 1 1 4-8 5 5 0 0 1 1 6l8 8-3 2-2-3-2 1-4-5z',message:'M3 4h18v13H9l-5 4v-4H3z',bell:'M5 17h14l-2-4V9a5 5 0 0 0-10 0v4zM10 20h4',plus:'M12 4v16M4 12h16',close:'M5 5l14 14M19 5L5 19',bed:'M3 18V6M3 14h18v5M6 14V9h6v5M12 10h6l3 4',area:'M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6',car:'M3 14l3-7h12l3 7v5h-3v-3H6v3H3zM6 13h2M16 13h2',spark:'M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z',settings:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2',check:'M3 12l6 6L21 5',wallet:'M3 5h17v15H3zM3 9h18M16 13h5v4h-5z',board:'M3 4h18v16H3zM9 4v16M15 4v16',download:'M12 3v12M7 10l5 5 5-5M3 17v4h18v-4',filter:'M3 5h18M6 12h12M9 19h6',clock:'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM12 6v6l4 3'
};
const ico=n=>'<svg aria-hidden="true" class="icon" viewBox="0 0 24 24"><path d="'+(icons[n]||icons.grid)+'"/></svg>';
const iconLabels={close:'Fechar',notifications:'Notificações',sideOpen:'Abrir menu do painel',sideClose:'Fechar menu do painel'};
const btn=(label,act,id='',cls='btn',icon='')=>'<button type="button" class="'+cls+'" data-act="'+act+'" data-id="'+esc(id)+'"'+(!label&&icon?' aria-label="'+esc(iconLabels[act]||'Abrir')+'"':'')+'>'+(icon?ico(icon):'')+esc(label)+'</button>';
const brand=(dark=false)=>'<span class="brand"><img src="/assets/logo-terrenca'+(dark?'-dark':'')+'.png" alt="Terrença"></span>';
const labels={plataforma:'Administrador SaaS',proprietario:'Gestor da imobiliária',gerente:'Gerente comercial',corretor:'Corretor',captador:'Captador',atendimento:'Atendimento',financeiro:'Financeiro',dono:'Proprietário do imóvel',cliente:'Interessado',visitante:'Visitante'};
const modules={reports:['Relatórios','chart'],property:['Imóveis','building'],development:['Empreendimentos','building'],unit:['Unidades','grid'],owner:['Proprietários','users'],lead:['Leads','user'],opportunity:['Funil comercial','board'],visit:['Agenda de visitas','calendar'],proposal:['Propostas','file'],reservation:['Reservas','key'],document:['Documentos','file'],contract:['Contratos','file'],commission:['Comissões','wallet'],finance:['Financeiro','wallet'],key:['Chaves','key'],capture:['Captação','home'],team:['Equipe','users'],goal:['Metas','chart'],task:['Tarefas','check'],message:['Atendimentos','message'],notification:['Notificações','bell'],automation:['Automações','settings'],selection:['Seleções','heart'],audit:['Auditoria','clock'],settings:['White label','settings'],integration:['Integrações','settings'],favorite:['Favoritos','heart'],comparison:['Comparações','grid'],simulation:['Simulações','wallet']};
const allowed={plataforma:Object.keys(modules),proprietario:Object.keys(modules),gerente:['reports','property','development','unit','owner','lead','opportunity','visit','proposal','document','contract','key','capture','team','goal','task','message','notification','automation','selection','audit'],corretor:['reports','property','owner','lead','opportunity','visit','proposal','document','contract','commission','key','development','unit','capture','task','message','goal','notification','selection'],captador:['property','owner','capture','document','visit','task','notification'],atendimento:['property','lead','opportunity','visit','message','task','notification'],financeiro:['reports','property','contract','proposal','commission','finance','document','task','notification'],dono:['property','proposal','visit','document','contract','task','notification'],cliente:['property','lead','opportunity','visit','proposal','document','contract','favorite','comparison','simulation','task','message','notification']};
let voiceRecognition=null,voiceText='';
const state={session:null,properties:[],rows:[],view:'home',module:'overview',filter:{},query:'',page:1,favs:new Set(),compare:new Set(),loginRole:'proprietario',loginTenant:'A',mapZoom:1,mapX:0,mapY:0,mapArea:false,selectedMap:null,calMonth:new Date(),pending:[]};
async function api(path,body,form=false){
 if(body!==undefined&&!['bootstrap','login','register','portal-session','logout'].includes(path)&&state.session?.preview){state.session=await api('bootstrap',{})}
 const r=await fetch('/api/'+path,body===undefined?{}:{method:'POST',headers:form?{}:{'content-type':'application/json'},body:form?body:JSON.stringify(body)});
 const data=await r.json();if(!r.ok)throw Error(data.error||'Falha na operação');return data
}
function toast(msg){const t=$('#toast');t.textContent=msg;t.style.display='block';clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.style.display='none',3500)}
function closeModal(){
 if(voiceRecognition){try{voiceRecognition.abort()}catch{}voiceRecognition=null}
 if('speechSynthesis' in window)window.speechSynthesis.cancel();
 overlay.innerHTML=''
}
function modal(title,html){overlay.innerHTML='<div class="modalshade" data-act="shade"><section class="modal" role="dialog" aria-modal="true" aria-label="'+esc(title)+'"><div class="modalhead"><h2>'+esc(title)+'</h2>'+btn('','close','','iconbtn','close')+'</div>'+html+'</section></div>';setTimeout(()=>overlay.querySelector('input,select,button')?.focus(),30)}
function footer(){return '<footer class="foot"><div class="shell"><span>© '+new Date().getFullYear()+' Terrença'+(state.session?.mode==='real'?'':' · DEMO')+'</span><span>Desenvolvido por LMX Soluções Digitais/Segundo Almeida</span>'+btn('Instalar aplicativo','install','','plain')+'</div></footer>'}
function header(){
 return '<header class="top"><div class="shell nav"><a href="/" data-act="home" aria-label="Terrença, início">'+brand()+'</a><nav id="portal-nav" class="navlinks" aria-label="Portal">'+btn('Imóveis','catalog','','plain')+btn('Mapa','map','','plain')+btn('Favoritos','favorites','','plain')+btn('Anunciar imóvel','capture','','plain')+'</nav><div class="nav-access">'+btn(state.session?.role==='visitante'?'Entrar na imobiliária':'Meu painel',state.session?.role==='visitante'?'login':'module','overview','access-link')+'</div>'+'<button type="button" class="iconbtn mobile" data-act="nav" aria-label="Abrir menu de navegação" aria-expanded="false" aria-controls="portal-nav">'+ico('menu')+'</button>'+'</div></header>'
}
function pill(s){const c=/Disponível|Aceita|Realizada|Ativo|Paga|Recebida/.test(s)?'green':/Pendente|Negociação|Reservad|Análise|Novo/.test(s)?'amber':/Cancel|Recus|Perdid|Inativo/.test(s)?'red':'blue';return '<span class="pill '+c+'">'+esc(s||'Ativo')+'</span>'}
function propertyCard(p){
 const saved=state.favs.has(p.id),compared=state.compare.has(p.id);
 return '<article class="property"><div class="photo"><img loading="lazy" src="'+esc(p.image||'/assets/property-00.avif')+'" alt="'+esc(p.title)+'"><span class="badge">'+esc(p.purpose)+'</span><button type="button" class="photo-save" data-act="favorite" data-id="'+esc(p.id)+'" aria-pressed="'+saved+'">'+(saved?'Salvo':'Salvar')+'</button></div><div class="propbody"><span class="muted">'+esc(p.neighborhood)+' · '+esc(p.city)+'</span><h3>'+esc(p.title)+'</h3><div class="price">'+money(p.price)+(p.purpose==='Aluguel'?' /mês':'')+'</div><div class="features"><span>'+esc(p.area)+' m²</span><span>'+esc(p.rooms)+' quartos</span><span>'+esc(p.parking)+(Number(p.parking)===1?' vaga':' vagas')+'</span></div><div class="propfoot">'+btn('Ver imóvel','property',p.id,'btn small')+'<button type="button" class="compare-btn" data-act="compare" data-id="'+esc(p.id)+'" aria-pressed="'+compared+'">'+(compared?'Comparando':'Comparar')+'</button></div></div></article>'
}
function workspaceProperty(p){
 return '<article class="work-record with-photo"><div class="record-photo"><img loading="lazy" src="'+esc(p.image||'/assets/property-00.avif')+'" alt="'+esc(p.title)+'"></div><div class="record-content"><div class="record-top"><h3>'+esc(p.title)+'</h3></div><div class="record-meta"><span>'+esc(p.code||p.neighborhood)+'</span><span>'+money(p.price)+'</span></div>'+pill(p.status)+btn('Gerenciar imóvel','record',p.id,'record-open')+'</div></article>'
}
function searchForm(){return '<form id="searchForm" class="searchbox"><label>Finalidade<select name="purpose"><option value="">Comprar ou alugar</option><option>Venda</option><option>Aluguel</option></select></label><label>Localização<input name="q" placeholder="Bairro, cidade ou código" value="'+esc(state.query)+'"></label><label>Tipo<select name="type"><option value="">Todos os tipos</option>'+['Apartamento','Casa','Cobertura','Terreno','Studio','Sala comercial','Chácara','Galpão','Loja'].map(t=>'<option>'+t+'</option>').join('')+'</select></label><button class="btn" type="submit">'+ico('search')+'Buscar imóveis</button></form>'}
function portalHome(){
 const all=state.properties,picks=all.slice(0,3),cats=[['Apartamentos','Apartamento',0],['Casas','Casa',1],['Coberturas','Cobertura',2],['Comercial','Sala comercial',3]];
 const developments=(state.showcase||[]).filter(x=>x.kind==='development').slice(0,3);
 const rent=all.filter(p=>p.purpose==='Aluguel'&&!picks.includes(p)).slice(0,3);
 const sale=all.filter(p=>p.purpose==='Venda'&&!picks.includes(p)).slice(0,3);
 const used=new Set([...picks,...rent,...sale].map(p=>p.image));
 developments.forEach(d=>used.add(d.image));
 const neighborhoods=[...new Set(all.map(p=>p.neighborhood))].slice(0,4).map(n=>{
  const photo=all.find(p=>p.neighborhood===n&&!used.has(p.image));if(photo)used.add(photo.image);
  return {name:n,count:all.filter(p=>p.neighborhood===n).length,image:photo?.image};
 });
 const team=(state.showcase||[]).filter(x=>x.kind==='team').slice(0,4);
 const section=(tag,title,body,action='')=>'<section class="portal-section"><div class="portal-section-head"><div><span class="eyebrow">'+tag+'</span><h2>'+title+'</h2></div>'+action+'</div>'+body+'</section>';
 return header()+'<main class="shell portal-layout"><section class="portal-hero"><div class="portal-hero-copy"><span class="eyebrow">Terrença · Portal imobiliário</span><h1>Encontre seu próximo endereço.</h1><p>Explore imóveis, compare opções e organize sua visita com a equipe.</p><div class="actions">'+btn('Explorar imóveis','catalog','','btn')+btn('Ver no mapa','map','','btn light-outline')+'</div></div><div class="hero-photo"><img src="/assets/hero.webp" alt="Residência contemporânea com piscina" fetchpriority="high"></div></section>'+
 '<div class="portal-search">'+searchForm()+'</div>'+
 '<div class="market-summary"><div><span>Carteira disponível</span><b>'+all.length+' imóveis</b></div><div><span>Compra</span><b>'+all.filter(p=>p.purpose==='Venda').length+' opções</b></div><div><span>Locação</span><b>'+all.filter(p=>p.purpose==='Aluguel').length+' opções</b></div><div><span>Atendimento</span><b>'+esc(state.session.brand.name)+'</b></div></div>'+
 section('Seleção da carteira','Imóveis em destaque','<div class="portal-properties">'+picks.map(propertyCard).join('')+'</div>',btn('Ver catálogo','catalog','','btn secondary'))+
 section('Tipos de imóvel','Explore por categoria','<div class="portal-categories">'+cats.map(([n,t,i])=>'<button class="category-row" data-act="category" data-id="'+t+'"><img loading="lazy" src="/assets/editorial-'+i+'.webp" alt=""><b>'+n+'</b><span>Explorar</span></button>').join('')+'</div>')+
 section('Localização','Explore por bairro','<div class="region-gallery">'+neighborhoods.map(n=>'<button class="region-photo" data-act="region" data-id="'+esc(n.name)+'">'+(n.image?'<img loading="lazy" src="'+esc(n.image)+'" alt="">':'')+'<span><b>'+esc(n.name)+'</b><small>'+n.count+' imóveis na carteira</small></span></button>').join('')+'</div>',btn('Abrir mapa','map','','btn secondary'))+
 section('Compra','Imóveis à venda','<div class="portal-properties">'+sale.map(propertyCard).join('')+'</div>',btn('Ver vendas','purpose','Venda','btn secondary'))+
 section('Locação','Imóveis para alugar','<div class="portal-properties">'+rent.map(propertyCard).join('')+'</div>',btn('Ver locações','purpose','Aluguel','btn secondary'))+
 (developments.length?section('Novos projetos','Empreendimentos','<div class="portal-properties">'+developments.map(d=>'<article class="development-tile"><div class="square-photo"><img loading="lazy" src="'+esc(d.image)+'" alt="'+esc(d.title)+'"></div><div><h3>'+esc(d.title)+'</h3><p>'+esc(d.location)+'</p>'+btn('Solicitar informações','contact','','btn secondary small')+'</div></article>').join('')+'</div>'):'')+
 section('Jornada imobiliária','Como podemos ajudar','<div class="service-options">'+[['Comprar','Filtre por bairro, tipo e preço. Compare até quatro opções antes de solicitar uma visita.','purpose','Venda'],['Alugar','Explore a carteira de locação e solicite um horário para conhecer o imóvel.','purpose','Aluguel'],['Anunciar','Informe as características do imóvel para solicitar uma avaliação comercial.','capture','']].map(([t,d,a,id])=>'<article><h3>'+t+'</h3><p>'+d+'</p>'+btn('Começar',a,id,'record-open')+'</article>').join('')+'</div>')+
 (team.length?section('Atendimento','Conheça a equipe','<div class="team-grid">'+team.map(t=>'<article class="team-profile"><span class="initials">'+esc(t.name.split(' ').slice(0,2).map(x=>x[0]).join(''))+'</span><div><h3>'+esc(t.name)+'</h3><p>Atuação em '+esc(t.region)+'</p></div>'+btn('Solicitar atendimento','contact','','record-open')+'</article>').join('')+'</div>'):'')+
 '<section class="portal-section portal-service"><div><span class="eyebrow">Atendimento</span><h2>Precisa de ajuda com um imóvel?</h2><p>Solicite uma avaliação ou converse com a equipe da imobiliária.</p></div><div class="actions">'+btn('Falar com a equipe','contact','','btn')+btn('Anunciar imóvel','capture','','btn light-outline')+btn('Assistente Terrença','assistant','','btn light-outline')+'</div></section>'+
 section('Orientações','Perguntas frequentes','<div class="faq-list">'+[['Como agendar uma visita?','Abra um imóvel e selecione Agendar visita para informar sua preferência de horário.'],['Como anunciar meu imóvel?','Selecione Anunciar imóvel e envie os dados iniciais para avaliação.'],['Como comparar opções?','Selecione até quatro imóveis e abra o comparador no catálogo.'],['O preço de locação é mensal?','Nos imóveis para alugar, o valor anunciado é mensal. Consulte a equipe sobre encargos e condições.'],['Como simular financiamento?','Abra um imóvel e informe entrada, prazo e taxa no simulador. O resultado é uma estimativa.']].map(([q,a])=>'<details><summary>'+q+'</summary><p>'+a+'</p></details>').join('')+'</div>')+'</main>'+footer()
}
function filtered(){let q=state.query.toLowerCase();return state.properties.filter(p=>(!q||[p.title,p.city,p.neighborhood,p.code].join(' ').toLowerCase().includes(q))&&(!state.filter.purpose||p.purpose===state.filter.purpose)&&(!state.filter.type||p.type===state.filter.type)&&(!state.filter.max||p.price<=Number(state.filter.max))&&(!state.filter.rooms||p.rooms>=Number(state.filter.rooms)))}
function catalog(){
 let list=filtered();if(state.view==='favorites')list=state.properties.filter(p=>state.favs.has(p.id));
 if(state.filter.sort==='Menor preço')list.sort((a,b)=>a.price-b.price);if(state.filter.sort==='Maior preço')list.sort((a,b)=>b.price-a.price);
 return header()+'<main class="shell section"><span class="eyebrow">Portal de imóveis</span><div class="sectionhead"><div><h2>'+(state.view==='favorites'?'Seus favoritos':'Explore os imóveis')+'</h2><p class="sub">'+list.length+' imóveis encontrados</p></div><div class="actions">'+btn('Mapa','map','','btn secondary','map')+btn('Comparar ('+state.compare.size+')','compareView','','btn secondary','grid')+'</div></div><form id="filterForm" class="filters"><label>Busca<input name="q" value="'+esc(state.query)+'" placeholder="Bairro ou código"></label><label>Finalidade<select name="purpose"><option value="">Todas</option>'+['Venda','Aluguel'].map(v=>'<option '+(state.filter.purpose===v?'selected':'')+'>'+v+'</option>').join('')+'</select></label><label>Tipo<select name="type"><option value="">Todos</option>'+['Apartamento','Casa','Cobertura','Terreno','Studio','Sala comercial','Chácara','Galpão','Loja','Casa em condomínio'].map(v=>'<option '+(state.filter.type===v?'selected':'')+'>'+v+'</option>').join('')+'</select></label><label>Preço máximo<input type="number" min="0" name="max" value="'+esc(state.filter.max||'')+'"></label><label>Quartos mínimos<input type="number" min="0" name="rooms" value="'+esc(state.filter.rooms||'')+'"></label><label>Ordenar<select name="sort">'+['Mais recentes','Menor preço','Maior preço'].map(v=>'<option '+(state.filter.sort===v?'selected':'')+'>'+v+'</option>').join('')+'</select></label><button class="btn">Filtrar</button></form><div class="cards">'+list.slice(0,state.page*12).map(propertyCard).join('')+'</div>'+(!list.length?'<div class="empty">Nenhum imóvel encontrado para esses filtros.</div>':'')+(list.length>state.page*12?'<div class="actions" style="margin-top:20px">'+btn('Carregar mais','more','','btn secondary')+'</div>':'')+'</main>'+footer()
}
function propertyDetail(id){
 const p=state.properties.find(x=>x.id===id)||state.rows.find(x=>x.kind==='property'&&x.id===id);if(!p)return header()+'<main class="shell section"><div class="empty">Imóvel indisponível.</div></main>'+footer();
 return header()+'<main class="shell section">'+btn('Voltar ao catálogo','catalog','','btn secondary')+'<div class="detailgrid" style="margin-top:20px"><div><img class="detailphoto" src="'+esc(p.image||'/assets/property-00.avif')+'" alt="'+esc(p.title)+'">'+galleryView(p)+'<div class="panel" style="margin-top:16px"><h2>Sobre o imóvel</h2><p class="sub">'+esc(p.description)+'</p><div class="features" style="margin-top:14px">'+(p.amenities||[]).map(a=>'<span class="pill">'+esc(a)+'</span>').join('')+'</div></div></div><div class="panel"><span class="eyebrow">'+esc(p.purpose)+' · '+esc(p.code)+'</span><h1 style="margin:10px 0">'+esc(p.title)+'</h1><p class="muted">'+esc(p.neighborhood)+' · '+esc(p.city)+'</p><div class="price">'+money(p.price)+'</div><div class="features"><span>'+ico('area')+esc(p.area)+' m²</span><span>'+ico('bed')+esc(p.rooms)+' quartos</span><span>'+ico('car')+esc(p.parking)+(Number(p.parking)===1?' vaga':' vagas')+'</span></div><div class="actions" style="margin-top:22px">'+btn('Agendar visita','visitPublic',p.id,'btn','calendar')+btn('Favoritar','favorite',p.id,'btn secondary','heart')+btn('Comparar','compare',p.id,'btn secondary','grid')+btn('Compartilhar','share',p.id,'btn secondary','message')+btn('Simular financiamento','simulate',p.id,'btn secondary','wallet')+btn('Assistente','assistant','','btn secondary','spark')+(state.session.role==='cliente'?btn('Enviar proposta','propose',p.id,'btn','file'):'')+'</div></div></div><section class="section"><div class="sectionhead"><h2>Imóveis semelhantes</h2></div><div class="cards">'+state.properties.filter(x=>x.id!==id&&x.type===p.type).slice(0,4).map(propertyCard).join('')+'</div></section></main>'+footer()
}
const rows=k=>state.rows.filter(r=>r.kind===k);
const record=(k,id)=>state.rows.find(r=>r.kind===k&&r.id===id);
const propertyBy=id=>state.properties.find(p=>p.id===id)||record('property',id);
const nameOf=r=>r.title||r.name||r.id;
function sidebar(){
 const role=state.session.role,groups=[['Visão geral',['overview']],['Operação imobiliária',['property','development','unit','owner','capture','key']],['Comercial',['lead','opportunity','visit','proposal','reservation','message','selection','task']],['Gestão',['team','goal','document','contract','commission','finance','reports']],['Configurações',['notification','automation','integration','settings','audit','favorite','comparison','simulation']]];
 return '<aside class="sidebar"><button class="iconbtn sidebar-close" data-act="sideClose" aria-label="Fechar menu">'+ico('close')+'</button>'+brand(true)+groups.map(([g,ks])=>{const items=ks.filter(k=>k==='overview'||allowed[role]?.includes(k));return items.length?'<div class="sidegroup">'+g+'</div>'+items.map(k=>btn(k==='overview'?'Visão geral':modules[k][0],'module',k,'sidebtn '+(state.module===k?'active':''),k==='overview'?'grid':modules[k][1])).join(''):''}).join('')+'<div class="sidegroup">Terrença</div>'+btn('Portal público','home','','sidebtn','home')+'</aside>'
}
function shellApp(body){
 return '<div class="appframe">'+sidebar()+'<div class="mainarea"><header class="toolbar"><div class="actions">'+btn('','sideOpen','','iconbtn mobile','menu')+'<div><b>'+esc(state.session.brand.name)+'</b><div class="muted" style="font-size:13px">'+esc(labels[state.session.role])+'</div></div></div><div class="actions">'+btn('','notifications','','iconbtn','bell')+btn('Perfil','login','','btn secondary small','user')+'</div></header><main class="workspace">'+(state.session.mode==='real'&&state.session.role==='proprietario'?'<div class="actions" style="margin-bottom:16px">'+btn('Gerenciar acessos','accounts','','btn secondary small')+btn('Link do portal','portalLink','','btn secondary small')+btn('Sair','logout','','btn secondary small')+'</div>':'')+body+'</main>'+footer()+'</div></div>'
}
function metric(label,value,icon,k){
 return '<button class="metric" data-act="module" data-id="'+esc(k)+'"><span class="metric-label">'+esc(label)+'</span><strong>'+esc(value)+'</strong><span class="metric-link">Ver registros</span></button>'
}
function trendChart(){
 const months=Array.from({length:6},(_,i)=>{const d=new Date();d.setDate(1);d.setMonth(d.getMonth()-5+i);return {key:d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0'),label:d.toLocaleDateString('pt-BR',{month:'short'}).replace('.','')}});
 const counts=months.map(m=>rows('lead').filter(r=>String(r.createdAt||'').slice(0,7)===m.key).length),max=Math.max(1,...counts);
 const pts=counts.map((n,i)=>[24+i*90,155-n/max*120]),line=pts.map(p=>p.join(',')).join(' ');
 return '<section class="panel trend"><div class="sectionhead"><div><span class="eyebrow">Evolução comercial</span><h2>Entrada de leads</h2></div>'+btn('Consultar leads','module','lead','btn secondary small')+'</div><svg viewBox="0 0 500 190" role="img" aria-label="Leads por mês">'+
 [35,75,115,155].map(y=>'<path d="M24 '+y+'H474" stroke="#e4ddf2" stroke-dasharray="4 5"/>').join('')+
 '<polygon points="24,155 '+line+' 474,155" fill="#eae2fa"/><polyline points="'+line+'" fill="none" stroke="#5635b5" stroke-width="3" stroke-linejoin="round"/>'+
 pts.map(([x,y],i)=>'<circle cx="'+x+'" cy="'+y+'" r="4.5" fill="#5635b5"/><text x="'+x+'" y="'+(y-10)+'" text-anchor="middle" fill="#392477" font-size="12" font-weight="700">'+counts[i]+'</text><text x="'+x+'" y="181" text-anchor="middle" fill="#685f78" font-size="13">'+months[i].label+'</text>').join('')+'</svg></section>'
}
function dashboard(){
 const props=rows('property'),leads=rows('lead'),visits=rows('visit'),opps=rows('opportunity'),comm=rows('commission'),role=state.session.role;
 const active=props.filter(p=>p.status==='Disponível'),open=opps.filter(p=>!['Negócio fechado','Negócio perdido'].includes(p.status));
 const metrics=role==='dono'?[['Meus imóveis',props.length,'building','property'],['Propostas',rows('proposal').length,'file','proposal'],['Visitas',visits.length,'calendar','visit'],['Documentos',rows('document').length,'file','document']]:
 role==='cliente'?[['Favoritos',state.favs.size,'heart','favorite'],['Visitas',visits.length,'calendar','visit'],['Propostas',rows('proposal').length,'file','proposal'],['Simulações',rows('simulation').length,'wallet','simulation']]:
 [['Imóveis disponíveis',active.length,'building','property'],['Leads recebidos',leads.length,'users','lead'],['Negociações abertas',open.length,'board','opportunity'],['Visitas registradas',visits.length,'calendar','visit']].filter(x=>allowed[role]?.includes(x[3]));
 const stageCounts=state.session.stages.map(st=>[st,opps.filter(o=>o.status===st).length]).filter(x=>x[1]).slice(0,7),max=Math.max(1,...stageCounts.map(x=>x[1]));
 return '<div class="dashboard-intro"><div class="sectionhead"><div><span class="eyebrow">Central de operação</span><h1>Visão geral</h1><p class="sub">Acompanhe a operação de '+esc(state.session.brand.name)+'.</p></div>'+btn('Assistente','assistant','','btn light-outline','spark')+'</div></div><div class="metrics">'+metrics.map(m=>metric(...m)).join('')+'</div>'+
 (leads.length?'<div class="dashboardgrid">'+trendChart()+'<section class="panel"><h2>Distribuição por origem</h2>'+['Portal','Indicação','Instagram','Campanha'].map((origin,i)=>{const n=leads.filter(l=>l.origin===origin).length;return '<button class="chartlink" data-act="module" data-id="lead"><div class="barrow"><span>'+origin+'</span><span class="track"><span class="fill" style="display:block;background:'+['#5635b5','#8167ce','#a28dde','#d3957e'][i]+';width:'+n/Math.max(1,leads.length)*100+'%"></span></span><b>'+n+'</b></div></button>'}).join('')+'</section></div>':'')+
 '<div class="dashboardgrid">'+
 (opps.length?'<section class="panel"><h2>Funil de negociação</h2><p class="sub">Selecione uma etapa para abrir o funil.</p>'+stageCounts.map(([st,n])=>'<button class="chartlink" data-act="stage" data-id="'+esc(st)+'"><div class="barrow"><span>'+esc(st)+'</span><span class="track"><span class="fill" style="display:block;width:'+n/max*100+'%"></span></span><b>'+n+'</b></div></button>').join('')+'</section>':'')+
 '<section class="panel"><h2>Próximas atividades</h2><p class="sub">Visitas e tarefas da operação.</p><div class="rowlist">'+visits.filter(v=>Date.parse(v.date)>Date.now()&&['Confirmada','Solicitada','Reagendada'].includes(v.status)).sort((a,b)=>Date.parse(a.date)-Date.parse(b.date)).slice(0,5).map(v=>listCard(v)).join('')+(!visits.some(v=>Date.parse(v.date)>Date.now()&&['Confirmada','Solicitada','Reagendada'].includes(v.status))?'<div class="empty">Nenhuma visita futura agendada.</div>':'')+'</div></section></div>'+
 (comm.length?'<div class="panel"><h2>Comissões da carteira</h2><div class="metrics">'+metric('Previstas',money(comm.filter(c=>c.status==='Prevista').reduce((s,c)=>s+(c.amount||0),0)),'wallet','commission')+metric('Recebidas',money(comm.filter(c=>c.status==='Recebida').reduce((s,c)=>s+(c.amount||0),0)),'check','commission')+'</div></div>':'')+
 '<section class="section"><div class="sectionhead"><div><span class="eyebrow">Carteira</span><h2>Imóveis em destaque</h2></div>'+btn('Ver carteira','module','property','btn secondary')+'</div><div class="record-list">'+active.slice(0,4).map(workspaceProperty).join('')+'</div></section>'
}
function listCard(r){
 const k=r.kind,p=k==='property'?r:propertyBy(r.property),title=nameOf(r);
 return '<button class="listcard" data-act="record" data-kind="'+esc(k)+'" data-id="'+esc(r.id)+'">'+(p?.image?'<img src="'+esc(p.image)+'" alt="">':'<span class="symbol">'+ico(modules[k]?.[1])+'</span>')+'<span class="grow"><h3>'+esc(title)+'</h3><small>'+esc(r.date?fmt(r.date):r.neighborhood||r.email||modules[k]?.[0]||'')+'</small></span>'+pill(r.status)+'</button>'
}
function recordSummary(r,k){
 const prop=r.property?propertyBy(r.property):null;
 const fields={
  lead:[r.purpose,r.region,r.budget?money(r.budget):''],
  owner:[r.email,r.phone,r.address],proposal:[prop?.code||'',r.value?money(r.value):'',r.validUntil?'Validade '+fmt(r.validUntil):''],
  reservation:[prop?.code||'',r.validUntil?'Até '+fmt(r.validUntil):''],
  contract:[prop?.code||'',r.value?money(r.value):'',r.end?'Término '+fmt(r.end):''],
  commission:[r.volume?'Volume '+money(r.volume):'',r.rate?r.rate+'%':'',r.amount?money(r.amount):''],
  finance:[r.type,r.amount?money(r.amount):'',r.date?fmt(r.date):''],
  task:[r.due?'Prazo '+fmt(r.due):''],capture:[r.due?'Prazo '+fmt(r.due):''],
  team:[r.region,r.email,r.available===true?'Disponível':r.available===false?'Indisponível':''],
  goal:[r.target?'Meta '+r.target:'',r.achieved!==undefined?'Realizado '+r.achieved:''],
  development:[r.location,r.units?r.units+' unidades':'',r.floors?r.floors+' andares':''],key:[prop?.code||'',r.location],
  document:[r.category,r.review],message:[r.date?fmt(r.date):'',r.message?String(r.message).slice(0,100):''],
  notification:[r.date?fmt(r.date):'',r.message?String(r.message).slice(0,100):''],
  automation:[r.hours?'A cada '+r.hours+' horas':'',r.enabled?'Ativa':'Pausada'],
  audit:[r.role,r.date?fmt(r.date):''],simulation:[r.value?'Financiado '+money(r.value):'',r.months?r.months+' meses':'',r.system],
  selection:[Array.isArray(r.selection)?r.selection.length+' imóveis':'']
 }[k]||[];
 return fields.filter(Boolean).slice(0,3).map(x=>'<span>'+esc(x)+'</span>').join('')
}
function workspaceRecord(r,k){
 const p=k==='development'?r:k==='selection'?propertyBy(r.selection?.[0]):propertyBy(r.property||r.parent);
 const photo=p?.image&&['development','proposal','reservation','contract','key','capture','selection'].includes(k);
 const progress=k==='goal'&&Number(r.target)>0?'<div class="goal-track" role="progressbar" aria-label="Meta realizada" aria-valuenow="'+Math.min(100,Math.round(Number(r.achieved||0)/r.target*100))+'" aria-valuemin="0" aria-valuemax="100"><i style="width:'+Math.max(0,Math.min(100,Number(r.achieved||0)/r.target*100))+'%"></i></div>':'';
 return '<article class="work-record '+(photo?'with-photo':'')+'">'+(photo?'<div class="record-photo"><img loading="lazy" src="'+esc(p.image)+'" alt=""></div>':'')+'<div class="record-content"><div class="record-top"><h3>'+esc(nameOf(r))+'</h3>'+pill(r.status)+'</div><div class="record-meta">'+recordSummary(r,k)+'</div>'+progress+btn('Abrir registro','record',r.id,'record-open')+'</div></article>'
}
const moduleGuide={
 property:['Carteira de imóveis','Cadastre características, proprietário e responsável. Revise a situação e a publicação para disponibilizar o imóvel no portal.'],
 development:['Projetos imobiliários','Consulte localização, andares e unidades. Abra um empreendimento para acessar o espelho de vendas.'],
 unit:['Disponibilidade por unidade','Consulte andar, área, preço e situação. A reserva temporária pode ser liberada pelos perfis autorizados.'],
 owner:['Cadastro de proprietários','Mantenha contatos e vínculos dos imóveis. Abra o registro para consultar os dados disponíveis ao seu perfil.'],
 lead:['Relacionamento com interessados','Registre origem, região, finalidade e orçamento. Use esses dados na qualificação e no atendimento.'],
 opportunity:['Funil comercial','Acompanhe a etapa de cada negociação. Abra o cartão para registrar contato e próxima ação com prazo.'],
 visit:['Agenda de visitas','Navegue pelos meses e abra os horários para confirmar, reagendar ou registrar feedback conforme sua permissão.'],
 proposal:['Propostas comerciais','Consulte valores, validade e versões. A aceitação reserva o imóvel com exclusividade por 48 horas.'],
 reservation:['Reservas ativas e encerradas','Confira imóvel e validade. Gestores podem cancelar a reserva e liberar o imóvel.'],
 document:['Documentação da operação','Envie arquivos PDF ou imagens de até 5 MB e consulte a situação dos registros.'],
 contract:['Contratos de intermediação','Acompanhe imóvel, valor, vigência e situação. A conclusão do negócio exige contrato concluído e proposta aceita.'],
 commission:['Comissões comerciais','Consulte volume, percentual e repasses previstos ou recebidos. A comissão é calculada no fechamento.'],
 finance:['Movimentação financeira','Registre receitas e despesas com valor, tipo e data. Consulte os registros autorizados para conciliação.'],
 key:['Controle de chaves','Consulte local de guarda e imóvel. Registre retirada ou devolução quando autorizado.'],
 capture:['Captação imobiliária','Acompanhe solicitações e avaliações. Crie rascunhos no dispositivo e sincronize quando houver conexão.'],
 team:['Equipe da imobiliária','Consulte responsáveis, região e disponibilidade. Use o cadastro para organizar a distribuição.'],
 goal:['Metas comerciais','Compare o objetivo com o realizado em cada registro. Abra uma meta para consultar ou atualizar os dados.'],
 task:['Tarefas da operação','Acompanhe prazos e pendências. Abra cada tarefa para consultar as instruções e atualizar sua situação.'],
 message:['Histórico de atendimentos','Registre o assunto e o conteúdo do atendimento. Os registros respeitam o acesso de cada perfil.'],
 notification:['Avisos da operação','Abra um aviso para consultar seu conteúdo e marcar a leitura.'],
 automation:['Acompanhamento automático','Configure o intervalo de retorno. Ao consultar a operação, o sistema identifica pendências e gera avisos.'],
 selection:['Seleções de imóveis','Monte uma seleção vinculando imóveis da carteira. Abra o registro para consultar os itens escolhidos.'],
 audit:['Trilha de auditoria','Consulte ações registradas, perfil e data. Os eventos são somente leitura.'],
 settings:['Identidade da imobiliária','Ajuste o nome, a cor e a regra de distribuição dos atendimentos deste ambiente.'],
 integration:['Conexões e exportações','Exporte dados autorizados ou abra canais de contato. Sincronização automática externa exige configuração do respectivo provedor.'],
 favorite:['Imóveis salvos','Consulte os imóveis que você salvou no catálogo deste navegador.'],
 comparison:['Comparação de imóveis','Compare preço, área e características de até quatro imóveis selecionados no catálogo.'],
 simulation:['Simulações financeiras','Calcule parcelas no simulador de um imóvel e salve uma estimativa para consulta posterior.'],
 reports:['Indicadores gerenciais','Consulte os indicadores calculados dos registros autorizados e exporte o relatório em CSV ou impressão.']
};
function moduleGuideView(k){
 const g=moduleGuide[k];if(!g)return '';
 return '<details class="module-guide"><summary>'+esc(g[0])+' · Como usar</summary><p>'+esc(g[1])+'</p></details>'
}
function integrationView(head){
 const items=[
  ['Agenda','Baixe os horários autorizados em formato ICS para importar no Google Calendar, Outlook ou Apple Calendar.','calendarExport','Baixar calendário'],
  ['Portais imobiliários','Exporte a carteira publicada em CSV para integração com sistemas externos.','portfolioExport','Exportar carteira'],
  ['WhatsApp','Abra uma conversa com um número informado por você. O envio ocorre no WhatsApp.','channelContact','Abrir conversa'],
  ['E-mail','Prepare uma mensagem no seu aplicativo de e-mail.','channelEmail','Preparar e-mail'],
  ['Assistente Terrença','Consulte registros autorizados por texto ou voz em português.','assistant','Abrir assistente']
 ];
 return head+'<div class="record-list">'+items.map(([n,d,a,l])=>'<article class="work-record"><div class="record-content"><div class="record-top"><h3>'+n+'</h3></div><p class="record-description">'+d+'</p>'+btn(l,a,'','record-open')+'</div></article>').join('')+'</div>'
}
function downloadText(name,text,type){
 const u=URL.createObjectURL(new Blob([text],{type})),a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)
}
function exportCalendar(){
 const stamp=d=>new Date(d).toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
 const clean=v=>String(v||'').replace(/\\/g,'\\\\').replace(/\n/g,'\\n').replace(/[,;]/g,'\\$&');
 const events=rows('visit').filter(v=>Number.isFinite(Date.parse(v.date))&&v.status!=='Cancelada').flatMap(v=>[
 'BEGIN:VEVENT','UID:'+clean(v.id)+'@terrenca.example','DTSTAMP:'+stamp(Date.now()),'DTSTART:'+stamp(v.date),'DTEND:'+stamp(Date.parse(v.date)+(Number(v.duration)||60)*60000),'SUMMARY:'+clean(v.title),'END:VEVENT']);
 if(!events.length)return toast('Nenhuma visita disponível para exportar.');
 downloadText('terrenca-visitas.ics',['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Terrenca//Agenda//PT',...events,'END:VCALENDAR'].join('\r\n'),'text/calendar;charset=utf-8')
}
function exportPortfolio(){
 const quote=v=>'"'+String(v??'').replace(/^[=+@\-]/,"'$&").replaceAll('"','""')+'"';
 const data=state.properties.map(p=>[p.code,p.title,p.type,p.purpose,p.neighborhood,p.city,p.price,p.area].map(quote).join(';'));
 downloadText('terrenca-carteira.csv','\uFEFFCódigo;Título;Tipo;Finalidade;Bairro;Cidade;Preço;Área\n'+data.join('\n'),'text/csv;charset=utf-8')
}
function channelForm(email){
 modal(email?'Preparar e-mail':'Abrir WhatsApp','<form id="channelForm" data-email="'+email+'"><label>'+(email?'E-mail do destinatário':'Número com DDD e código do país')+'<input name="recipient" type="'+(email?'email':'tel')+'" required></label><label style="margin-top:10px">Mensagem<textarea name="message" required></textarea></label><button class="btn" style="margin-top:12px">Abrir aplicativo</button></form>')
}
function moduleView(){
 const k=state.module;if(k==='overview')return dashboard();
 const list=rows(k).filter(r=>!state.moduleQuery||JSON.stringify(r).toLowerCase().includes(state.moduleQuery.toLowerCase()));
 const title=modules[k]?.[0]||k;
 const canAdd=canEdit(k)&&!['audit','notification','reservation','settings','integration','favorite','comparison','simulation','reports'].includes(k);
 let head='<div class="sectionhead"><div><span class="eyebrow">Área de trabalho</span><h1>'+esc(title)+'</h1><p class="sub">'+list.length+' registros disponíveis para este perfil.</p></div><div class="actions">'+(canAdd?btn('Novo registro','new',k,'btn','plus'):'')+(k==='capture'&&canEdit('property')?btn('Rascunho de campo','draft','','btn secondary','plus')+btn('Sincronizar rascunhos','syncDrafts','','btn secondary','download'):'')+(k==='document'?btn('Enviar arquivo','upload','','btn secondary','file'):'')+'</div></div>';
 head+=moduleGuideView(k);
 if(k==='reports')return reportsView()+moduleGuideView(k);
 if(k==='favorite'||k==='comparison'){
  const ids=k==='favorite'?state.favs:state.compare,list=state.properties.filter(p=>ids.has(p.id));
  return head+(list.length?'<div class="portal-properties">'+list.map(propertyCard).join('')+'</div>':'<div class="empty">Selecione imóveis no catálogo para preencher esta seção.</div>')+btn('Explorar catálogo','catalog','','btn secondary')+(k==='comparison'&&list.length?btn('Abrir comparador','compareView','','btn'):'')
 }
 if(k==='simulation')return head+btn('Nova simulação','simulate','','btn')+(list.length?'<div class="record-list">'+list.map(r=>workspaceRecord(r,k)).join('')+'</div>':'<div class="empty">Nenhuma estimativa salva neste perfil.</div>');

 if(k==='settings')return head+'<section class="panel"><h2>Identidade da imobiliária</h2><form id="settingsForm" class="formgrid" style="margin-top:16px"><label>Nome comercial<input name="name" required value="'+esc(state.session.brand.name)+'"></label><label>Cor principal<input name="primary" type="color" value="'+esc(state.session.brand.primary)+'"></label><label class="full">Descrição<textarea name="description">'+esc(state.session.brand.description)+'</textarea></label><label>Distribuição<select name="distribution">'+['Rodízio','Manual','Região','Menor carteira'].map(v=>'<option '+(v===state.session.brand.distribution?'selected':'')+'>'+v+'</option>').join('')+'</select></label><button class="btn">Salvar configurações</button></form></section>';
 if(k==='integration')return integrationView(head);
 if(k==='opportunity')return head+'<div class="filters"><label>Pesquisar<input id="moduleSearch" placeholder="Nome ou imóvel" value="'+esc(state.moduleQuery||'')+'"></label></div><div class="board">'+state.session.stages.filter(st=>!state.stageFilter||st===state.stageFilter).map(st=>{const deals=list.filter(r=>r.status===st);return '<section class="column" data-stage="'+esc(st)+'"><h3>'+esc(st)+' <span class="badge">'+deals.length+'</span></h3>'+deals.map(r=>{const p=propertyBy(r.property||r.parent);return '<article class="deal" draggable="true" data-deal="'+esc(r.id)+'">'+(p?.code?'<span class="deal-code">'+esc(p.code)+'</span>':'')+'<h4>'+esc(r.name||r.title)+'</h4><p>'+money(r.value)+'</p><p>Próxima ação · '+esc(r.next)+'</p>'+btn('Abrir negociação','record',r.id,'btn secondary small')+'</article>'}).join('')+'</section>'}).join('')+'</div>'+(state.stageFilter?btn('Ver todas as etapas','allStages','','btn secondary'):'');
 if(k==='visit')return head+calendarView(list);
 head+='<div class="filters"><label>Pesquisar<input id="moduleSearch" placeholder="Buscar em '+esc(title)+'" value="'+esc(state.moduleQuery||'')+'"></label></div>';
 if(k==='property')return head+'<div class="record-list">'+list.slice(0,state.modulePage*24).map(workspaceProperty).join('')+'</div>'+(list.length>state.modulePage*24?btn('Carregar mais','moduleMore','','btn secondary'):'');
 if(k==='unit')return head+'<div class="record-list">'+list.map(r=>'<article class="work-record"><div class="record-content"><div class="record-top"><h3>'+esc(r.title)+'</h3>'+pill(r.status)+'</div><div class="record-meta"><span>Andar '+esc(r.floor)+'</span><span>'+money(r.price)+'</span></div>'+btn('Consultar unidade','record',r.id,'record-open')+'</div></article>').join('')+'</div>';
 return head+(list.length?'<div class="record-list">'+list.slice(0,state.modulePage*24).map(r=>workspaceRecord(r,k)).join('')+'</div>':'<div class="empty">Nenhum registro neste módulo.</div>')+(list.length>state.modulePage*24?btn('Carregar mais','moduleMore','','btn secondary'):'')
}
function calendarView(list){
 const d=state.calMonth,y=d.getFullYear(),m=d.getMonth(),start=new Date(y,m,1).getDay(),days=new Date(y,m+1,0).getDate();
 const month=list.filter(v=>{const t=new Date(v.date);return t.getFullYear()===y&&t.getMonth()===m}).sort((a,b)=>Date.parse(a.date)-Date.parse(b.date));
 return '<div class="panel"><div class="sectionhead"><h2>'+d.toLocaleDateString('pt-BR',{month:'long',year:'numeric'})+'</h2><div class="actions">'+btn('Anterior','month','-1','btn secondary small')+btn('Próximo','month','1','btn secondary small')+'</div></div><div class="calendar">'+['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'].map(x=>'<b>'+x+'</b>').join('')+Array.from({length:start},()=>'<div></div>').join('')+Array.from({length:days},(_,i)=>{
  const items=month.filter(v=>new Date(v.date).getDate()===i+1);
  return '<div class="day"><b>'+(i+1)+'</b>'+items.slice(0,2).map(v=>'<button class="pill" data-act="record" data-kind="visit" data-id="'+esc(v.id)+'">'+new Date(v.date).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})+'</button>').join('')+(items.length>2?'<small>+'+(items.length-2)+'</small>':'')+'</div>'
 }).join('')+'</div></div><section class="section"><div class="sectionhead"><h2>Visitas do mês</h2></div>'+(month.length?'<div class="rowlist">'+month.map(listCard).join('')+'</div>':'<div class="empty">Nenhuma visita neste mês.</div>')+'</section>'
}
const formFields={
 property:[['title','Título'],['type','Tipo','select:Apartamento,Casa,Cobertura,Terreno,Studio,Sala comercial,Chácara,Galpão,Loja,Casa em condomínio'],['purpose','Finalidade','select:Venda,Aluguel'],['price','Preço','number'],['city','Cidade'],['neighborhood','Bairro'],['address','Endereço privado'],['area','Área m²','number'],['rooms','Quartos','number'],['suites','Suítes','number'],['baths','Banheiros','number'],['parking','Vagas','number'],['description','Descrição','textarea'],['published','Publicar no portal','check']],
 owner:[['name','Nome'],['email','E-mail'],['phone','Telefone'],['address','Endereço']],
 lead:[['name','Nome'],['email','E-mail'],['phone','Telefone'],['purpose','Finalidade','select:Venda,Aluguel'],['budget','Orçamento','number'],['region','Região'],['origin','Origem','select:Portal,Indicação,Instagram,Campanha,Presencial']],
 opportunity:[['title','Título'],['name','Interessado'],['property','Imóvel','property'],['value','Valor estimado','number'],['next','Próxima ação'],['due','Prazo','datetime']],
 visit:[['title','Título'],['property','Imóvel','property'],['date','Data e hora','datetime'],['duration','Duração em minutos','number'],['feedback','Feedback','textarea']],
 proposal:[['title','Título'],['property','Imóvel','property'],['value','Valor oferecido','number'],['validUntil','Validade','datetime'],['notes','Condições','textarea']],
 document:[['title','Título'],['category','Categoria'],['notes','Observações','textarea']],
 contract:[['title','Título'],['property','Imóvel','property'],['value','Valor','number'],['start','Início','datetime'],['end','Término','datetime'],['notes','Condições','textarea']],
 commission:[['title','Título'],['volume','Volume negociado','number'],['rate','Percentual','number']],
 finance:[['title','Descrição'],['amount','Valor','number'],['type','Tipo','select:Receita,Despesa'],['date','Data','datetime']],
 team:[['name','Nome'],['email','E-mail'],['region','Região'],['available','Disponível','check']],
 development:[['title','Nome'],['location','Localização'],['floors','Andares','number'],['units','Unidades','number'],['description','Descrição','textarea']],
 unit:[['title','Identificação'],['floor','Andar','number'],['price','Preço','number'],['area','Área','number']],
 capture:[['title','Título'],['description','Descrição','textarea'],['due','Prazo','datetime']],
 key:[['title','Código'],['property','Imóvel','property'],['location','Local de guarda']],
 task:[['title','Tarefa'],['due','Prazo','datetime'],['notes','Observações','textarea']],
 message:[['title','Assunto'],['message','Mensagem','textarea']],
 goal:[['title','Meta'],['target','Objetivo','number'],['achieved','Realizado','number']],
 automation:[['title','Nome do fluxo'],['hours','Intervalo em horas','number'],['enabled','Ativo','check']],
 selection:[['title','Nome da seleção'],['selection','Imóveis da seleção','properties'],['notes','Observações','textarea']]
};
function field([key,label,type='text'],v){
 let control;
 if(type.startsWith('select:'))control='<select name="'+key+'">'+type.slice(7).split(',').map(x=>'<option '+(v===x?'selected':'')+'>'+esc(x)+'</option>').join('')+'</select>';
 else if(type==='property')control='<select name="'+key+'" required><option value="">Selecione</option>'+rows('property').map(p=>'<option value="'+esc(p.id)+'" '+(v===p.id?'selected':'')+'>'+esc(p.title)+'</option>').join('')+'</select>';
 else if(type==='properties')control='<select name="'+key+'" multiple size="5">'+state.properties.map(p=>'<option value="'+esc(p.id)+'" '+(Array.isArray(v)&&v.includes(p.id)?'selected':'')+'>'+esc(p.code+' · '+p.title)+'</option>').join('')+'</select>';
 else if(type==='textarea')control='<textarea name="'+key+'">'+esc(v||'')+'</textarea>';
 else if(type==='check')control='<input name="'+key+'" type="checkbox" '+(v?'checked':'')+'>';
 else {let val=v??'';if(type==='datetime'&&val){const d=new Date(val);if(!isNaN(d))val=new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,16)}control='<input name="'+key+'" type="'+(type==='datetime'?'datetime-local':type)+'" '+(type==='number'?'min="0" step="any"':'')+' value="'+esc(val)+'">'}
 return '<label class="'+(type==='textarea'?'full':'')+'">'+esc(label)+control+'</label>'
}
function editForm(k,id=''){
 const r=id?record(k,id):{},fields=formFields[k];if(!fields){toast('Este módulo é somente consulta.');return}
 const statuses=k==='opportunity'?state.session.stages:k==='property'?['Em captação','Aguardando documentação','Em avaliação','Aguardando aprovação','Disponível','Em negociação','Reservado','Vendido','Alugado','Temporariamente indisponível','Arquivado']:k==='visit'?['Solicitada','Confirmada','Realizada','Cancelada','Reagendada']:k==='proposal'?['Rascunho','Apresentada','Em análise','Aceita','Recusada','Contraproposta recebida']:k==='commission'?['Prevista','Recebida','Paga']:k==='contract'?['Em preparação','Em revisão','Aprovado','Concluído']:({task:['Pendente','Ativo','Concluído','Cancelada'],lead:['Novo','Qualificado','Inativo'],capture:['Nova solicitação','Em avaliação','Em revisão','Concluído'],document:['Pendente','Em revisão','Aprovado','Rejeitado'],finance:['Pendente','Ativo'],key:['Disponível','Em uso'],goal:['Ativo','Inativo'],automation:['Ativa','Inativo'],selection:['Ativo','Inativo']})[k]||null;
 modal((id?'Editar · ':'Novo · ')+modules[k][0],'<form id="editForm" data-kind="'+k+'" data-id="'+esc(id)+'"><div class="formgrid">'+fields.map(f=>field(f,r?.[f[0]])).join('')+relationshipFields(k,r)+(statuses?'<label>Situação<select name="_status">'+statuses.map(x=>'<option '+(r?.status===x?'selected':'')+'>'+esc(x)+'</option>').join('')+'</select></label>':'')+(['property','development'].includes(k)?'<label>Foto principal<select name="image">'+(r?.image?.startsWith('/api/media/')?'<option selected value="'+esc(r.image)+'">Foto enviada</option>':'')+Array.from({length:168},(_,i)=>{const p='/assets/property-'+String(i).padStart(2,'0')+'.webp';return '<option value="'+p+'" '+(r?.image===p?'selected':'')+'>Imagem '+(i+1)+'</option>'}).join('')+'</select></label>':'')+'</div><div class="actions" style="margin-top:18px"><button class="btn">Salvar registro</button>'+btn('Cancelar','close','','btn secondary')+'</div></form>')
}
function recordDetail(k,id){
 const r=record(k,id);if(!r)return;const p=['property','development'].includes(k)?r:propertyBy(r.property||r.parent);
 const fieldLabels={title:'Título',name:'Nome',status:'Situação',price:'Preço',area:'Área',date:'Data',value:'Valor',next:'Próxima ação',due:'Prazo',description:'Descrição',property:'Imóvel',rooms:'Quartos',parking:'Vagas',type:'Tipo',purpose:'Finalidade',city:'Cidade',neighborhood:'Bairro',address:'Endereço',suites:'Suítes',baths:'Banheiros',amenities:'Características',published:'Publicado',commissionRate:'Comissão (%)',code:'Código',email:'E-mail',phone:'Telefone',region:'Região',origin:'Origem',budget:'Orçamento',duration:'Duração (minutos)',feedback:'Feedback',validUntil:'Validade',notes:'Observações',category:'Categoria',review:'Revisão',start:'Início',end:'Término',volume:'Volume',rate:'Taxa (%)',amount:'Valor',brokerShare:'Repasse ao corretor',agencyShare:'Repasse à imobiliária',location:'Localização',floor:'Andar',floors:'Andares',units:'Unidades',towers:'Torres',target:'Meta',achieved:'Realizado',message:'Mensagem',hours:'Intervalo em horas',enabled:'Ativo',role:'Perfil',createdAt:'Criado em',updatedAt:'Atualizado em',selection:'Imóveis selecionados',system:'Sistema',months:'Prazo em meses'};
 const fields=Object.entries(r).filter(([key,v])=>fieldLabels[key]&&v!==''&&v!==null&&!['selection'].includes(key)).map(([key,v])=>{
  let value=v;if(key==='property')value=propertyBy(v)?.title||v;
  else if(Array.isArray(v))value=v.join(', ');
  else if(typeof v==='boolean')value=v?'Sim':'Não';
  else if(typeof v==='number'&&['price','value','amount','volume','budget','brokerShare','agencyShare'].includes(key))value=money(v);
  else if(typeof v==='string'&&/^\d{4}-\d{2}-\d{2}T/.test(v))value=fmt(v);
  return '<div><span class="muted">'+esc(fieldLabels[key])+'</span><b>'+esc(value)+'</b></div>'
 }).join('');
 const editable=(formFields[k]||[]).length&&canEdit(k);
 modal(nameOf(r),(p?.image?'<img class="detailphoto" style="height:210px" src="'+esc(p.image)+'" alt="">':'')+pill(r.status)+(k==='development'?developmentMirror(r.id):'')+(k==='selection'&&Array.isArray(r.selection)?'<div class="rowlist">'+r.selection.map(propertyBy).filter(Boolean).map(p=>'<button class="listcard" data-act="record" data-kind="property" data-id="'+esc(p.id)+'"><img src="'+esc(p.image)+'" alt=""><span class="grow"><b>'+esc(p.title)+'</b><small>'+money(p.price)+'</small></span></button>').join('')+'</div>':'')+'<div class="detailfields">'+fields+'</div>'+(r.versions?.length?'<h3>Versões anteriores</h3>'+r.versions.map(v=>'<p>'+money(v.value)+' · '+fmt(v.date)+'</p>').join(''):'')+'<div class="actions">'+(editable?'<button class="btn" data-act="edit" data-kind="'+k+'" data-id="'+esc(id)+'">'+ico('settings')+'Editar</button>':'')+(k==='document'?'<a class="btn secondary" href="/api/file/'+encodeURIComponent(id)+'">Baixar arquivo</a>':'')+(k==='unit'&&['plataforma','proprietario','gerente','corretor'].includes(state.session.role)&&['Disponível','Reservada'].includes(r.status)?btn(r.status==='Disponível'?'Reservar unidade':'Liberar unidade','unitAction',id,'btn secondary'):'' )+(k==='automation'&&['plataforma','proprietario','gerente'].includes(state.session.role)?btn('Executar verificação','runAutomation',id,'btn secondary'):'')+(k==='notification'&&r.status==='Pendente'?btn('Marcar como lido','readNotification',id,'btn secondary'):'')+(k==='property'?btn('Compatibilidade','match',id,'btn secondary','spark')+(state.session.role==='dono'?btn('Solicitar alteração','ownerRequest',id,'btn secondary'):'')+(['plataforma','proprietario','gerente','corretor','captador'].includes(state.session.role)?btn('Adicionar foto','media',id,'btn secondary','plus'):''):'')+(k==='reservation'&&['plataforma','proprietario','gerente'].includes(state.session.role)&&r.status==='Reservado'?btn('Cancelar reserva','cancelReservation',id,'btn secondary'):'')+(k==='key'&&canEdit('key')?btn(r.status==='Disponível'?'Registrar retirada':'Registrar devolução','keyToggle',id,'btn secondary','key'):'')+(k==='proposal'&&['dono','cliente'].includes(state.session.role)?btn('Aceitar','decision',id,'btn','check')+btn('Contraproposta','counter',id,'btn secondary')+btn('Recusar','reject',id,'btn secondary'):'')+(k==='opportunity'?btn('Registrar contato','contactLog',id,'btn secondary','message')+(['plataforma','proprietario','gerente'].includes(state.session.role)&&r.status!=='Negócio fechado'?btn('Concluir negócio','closeDeal',id,'btn secondary','check'):''):'')+'</div>')
}
function mapView(){
 const z=state.mapZoom,points=filtered().map(p=>({p,x:((p.lng+34.85)/.06)*900,y:((-7.07-p.lat)/.09)*420})).filter(({x,y})=>{
  const sx=x*z+state.mapX,sy=y*z+state.mapY,b=state.mapBounds;
  return sx>=0&&sx<=900&&sy>=0&&sy<=420&&(!b||(x>=b[0]&&x<=b[1]&&y>=b[2]&&y<=b[3]))
 });
 const list=points.map(x=>x.p),clusters=new Map();
 for(const point of points){const key=Math.floor(point.x*z/65)+'-'+Math.floor(point.y*z/32);if(!clusters.has(key))clusters.set(key,[]);clusters.get(key).push(point)}
 const selected=points.find(x=>x.p.id===state.selectedMap);
 return header()+'<main class="shell section"><div class="sectionhead"><div><span class="eyebrow">Busca geográfica</span><h1>Explore por região</h1><p class="sub">Mapa esquemático demonstrativo · localizações aproximadas.</p></div>'+btn('Catálogo','catalog','','btn secondary')+'</div><div class="map" id="mapSurface"><svg viewBox="0 0 900 420" preserveAspectRatio="none" aria-label="Mapa demonstrativo"><g transform="translate('+state.mapX+' '+state.mapY+') scale('+z+')"><rect x="-1800" y="-1000" width="4500" height="2500" fill="#e6e5e9"/><path d="M690 -800 Q590 100 740 420 L1500 800 1600 -800Z" fill="#bddce6"/><path d="M0 40L180 0 210 110 110 170 0 140Z M340 260l85-35 60 95-90 80z" fill="#c5d9c2">'+
 Array.from({length:20},(_,i)=>'<path d="M'+(i*38-80)+' -80 L'+(i*38+80)+' 500" stroke="#faf9fc" stroke-width="7"/>').join('')+
 Array.from({length:13},(_,i)=>'<path d="M-80 '+(i*36-40)+' L760 '+(i*36+35)+'" stroke="#faf9fc" stroke-width="6"/>').join('')+
 ['Bessa','Manaíra','Tambaú','Cabo Branco','Altiplano','Bancários'].map((n,i)=>'<text x="'+(120+i%3*190)+'" y="'+(80+Math.floor(i/3)*220)+'" fill="#665c76" font-size="17" font-weight="600">'+n+'</text>').join('')+
 [...clusters.values()].map(group=>{const {p,x,y}=group[0];return '<g class="mapmarker" data-act="mapSelect" data-id="'+esc(p.id)+'" transform="translate('+x+' '+y+')"><rect x="-33" y="-13" width="66" height="26" rx="12" fill="'+(group.some(v=>v.p.id===state.selectedMap)?'#27213D':'#5635B5')+'"/><text text-anchor="middle" y="5" font-size="12" fill="white" font-weight="bold">'+(group.length>1?group.length+' imóveis':'R$ '+Math.round(p.price/1000)+'k')+'</text></g>'}).join('')+
 '</g></svg><div class="maptools">'+btn('+','zoom','1','iconbtn')+btn('−','zoom','-1','iconbtn')+btn('Área','areaMode','','btn small')+btn('Recentrar','mapReset','','btn secondary small')+'</div><span class="mapnote">'+(state.mapArea?'Arraste para selecionar uma área':'Arraste para mover o mapa')+'</span></div>'+
 (selected?'<div class="cards" style="margin-top:16px">'+propertyCard(selected.p)+'</div>':'')+'<section class="section"><div class="sectionhead"><h2>Imóveis nesta região</h2>'+btn('Limpar seleção','mapReset','','btn secondary')+'</div><div class="cards">'+list.slice(0,8).map(propertyCard).join('')+'</div></section></main>'+footer()
}
function login(){
 if(state.session?.mode==='real'&&state.session.role!=='visitante'){
  return modal('Minha conta','<p>Acesso de '+esc(labels[state.session.role])+' à imobiliária '+esc(state.session.brand.name)+'.</p>'+btn('Sair da conta','logout','','btn secondary')+(state.session.role==='proprietario'?btn('Gerenciar acessos','accounts','','btn'):''))
 }
 if(state.session){state.loginTenant=state.session.tenant;if(state.session.role!=='visitante')state.loginRole=state.session.role}
 if(state.view==='access'){render();return}
 go('access')
}
function demoAccount(role,tenant){return {email:role+'@'+(tenant==='A'?'atlantica':'marealta')+'.terrenca.example',password:'Terrenca@Demo2026'}}
function fillDemoAccount(){
 const f=$('#loginForm');if(!f)return;
 const a=demoAccount(state.loginRole,f.elements.tenant.value);
 f.elements.email.value=a.email;f.elements.password.value=a.password;
}
function accessPage(){
 if(state.session?.mode==='real'){
  return header()+'<main class="shell access-layout"><section class="access-cover"><img src="/assets/logo-terrenca-dark.png" alt="Terrença"><div><span class="eyebrow">Área profissional</span><h1>'+esc(state.session.brand.name)+'</h1><p>Acesse sua conta para continuar.</p></div></section><section class="access-form"><h2>Acesso à imobiliária</h2>'+btn('Entrar com minha conta','realLogin','','btn')+btn('Voltar ao portal','home','','btn secondary')+'</section></main>'+footer()
 }
 const roles=Object.entries(labels).filter(([k])=>k!=='visitante'),a=demoAccount(state.loginRole,state.loginTenant);
 return header()+'<main class="shell access-layout"><section class="access-cover"><img src="/assets/logo-terrenca-dark.png" alt="Terrença"><div><span class="eyebrow">Área profissional</span><h1>Gestão imobiliária</h1><p>Escolha a imobiliária e o perfil. As credenciais de demonstração são preenchidas automaticamente.</p></div></section><section class="access-form"><div class="access-title"><span class="eyebrow">Acesso à imobiliária</span><h2>Selecionar perfil</h2></div><form id="loginForm"><label>Imobiliária<select name="tenant"><option value="A" '+(state.loginTenant==='A'?'selected':'')+'>Atlântica Imóveis</option><option value="B" '+(state.loginTenant==='B'?'selected':'')+'>Maré Alta Imóveis</option></select></label><div class="rolegrid">'+roles.map(([k,v])=>'<button type="button" class="rolebtn '+(state.loginRole===k?'selected':'')+'" aria-pressed="'+(state.loginRole===k)+'" data-act="chooseRole" data-id="'+k+'">'+esc(v)+'</button>').join('')+'</div><div class="demo-fields"><label>Login preenchido<input name="email" type="email" value="'+esc(a.email)+'" readonly autocomplete="off"></label><label>Senha de demonstração<input name="password" type="password" value="'+esc(a.password)+'" readonly autocomplete="off"></label></div><p class="access-note">Conta demonstrativa com dados isolados neste ambiente.</p><p class="login-error" role="alert" hidden></p><button class="btn login-submit">Entrar na imobiliária</button></form><div class="login-tools">'+btn('Acessar conta cadastrada','realLogin','','btn secondary')+btn('Cadastrar imobiliária','registerOrg','','plain')+btn('Voltar ao portal','home','','plain')+btn('Restaurar dados do ambiente','resetConfirm','','plain')+'</div></section></main>'+footer()
}
function realAccess(register=false){
 modal(register?'Cadastrar imobiliária':'Acessar conta cadastrada','<form id="realAccessForm" data-register="'+register+'"><div class="formgrid">'+(register?'<label class="full">Nome da imobiliária<input name="name" required maxlength="100"></label><label class="full">Nome do responsável<input name="person" required maxlength="100"></label>':'')+'<label class="full">E-mail<input name="email" type="email" required autocomplete="username"></label><label class="full">Senha<input name="password" type="password" required minlength="12" maxlength="128" autocomplete="'+(register?'new-password':'current-password')+'"></label></div><p class="access-note">'+(register?'Use uma senha de pelo menos 12 caracteres.':'Entre com as credenciais da sua imobiliária.')+'</p><button class="btn" type="submit">'+(register?'Criar imobiliária':'Entrar')+'</button></form>')
}
async function accountModal(){
 const accounts=await api('accounts'),owners=rows('owner'),clients=rows('lead');
 modal('Acessos da imobiliária','<p>Contas vinculadas exclusivamente a esta imobiliária.</p><div class="formgrid">'+accounts.map(a=>'<p class="full access-note">'+esc(a.email)+' · '+esc(labels[a.role])+'</p>').join('')+'</div><form id="accountForm"><div class="formgrid"><label>Nome<input name="name" required></label><label>E-mail<input name="email" type="email" required></label><label>Perfil<select name="role">'+['gerente','corretor','captador','atendimento','financeiro','dono','cliente'].map(r=>'<option value="'+r+'">'+esc(labels[r])+'</option>').join('')+'</select></label><label>Cadastro vinculado<select name="subject"><option value="">Selecione para proprietário ou interessado</option>'+owners.map(r=>'<option value="'+esc(r.id)+'" data-kind="dono">'+esc(r.name)+' · Proprietário</option>').join('')+clients.map(r=>'<option value="'+esc(r.id)+'" data-kind="cliente">'+esc(r.name)+' · Interessado</option>').join('')+'</select></label><label class="full">Senha inicial<input name="password" type="password" minlength="12" maxlength="128" required autocomplete="new-password"></label></div><button class="btn" type="submit">Criar acesso</button></form>')
}
function publicForm(type,id=''){
 const capture=type==='capture',visit=type==='visit';
 modal(capture?'Solicitar avaliação do imóvel':visit?'Solicitar visita':'Falar com a equipe','<form id="publicForm" data-type="'+type+'" data-id="'+esc(id)+'"><div class="formgrid"><label class="full">Nome<input name="name" required maxlength="100"></label><label>Telefone<input name="phone" type="tel" required></label><label>E-mail<input name="email" type="email"></label>'+
 (capture?'<label>Tipo de imóvel<select name="region"><option>Casa</option><option>Apartamento</option><option>Terreno</option><option>Comercial</option></select></label><label>Valor pretendido<input name="budget" type="number" min="0"></label>':'')+
 (visit?'<label class="full">Data de preferência<input name="date" type="datetime-local" required></label>':'')+'</div><button class="btn" style="margin-top:16px">Enviar solicitação</button></form>')
}
function compareView(){
 const list=state.properties.filter(p=>state.compare.has(p.id));
 modal('Comparar imóveis',list.length?'<div class="modulegrid">'+list.map(p=>'<article class="modulecard"><img src="'+esc(p.image)+'" style="height:130px;width:100%;object-fit:contain;border-radius:9px"><h3>'+esc(p.title)+'</h3><div class="price">'+money(p.price)+'</div><p>'+esc(p.area)+' m² · '+esc(p.rooms)+' quartos · '+esc(p.parking)+' vagas</p><p>'+money(p.price/(p.area||1))+' /m²</p>'+btn('Remover','compare',p.id,'btn secondary small')+'</article>').join('')+'</div><div class="actions" style="margin-top:12px">'+btn('Solicitar atendimento','contact','','btn')+'</div>':'<div class="empty">Selecione até quatro imóveis no catálogo para comparar.</div>')
}
function simulate(id){
 const p=propertyBy(id);
 modal('Simulador de financiamento','<p class="muted">Simulação matemática demonstrativa. A taxa é informada por você e não representa oferta bancária.</p><form id="simForm"><div class="formgrid"><label>Valor do imóvel<input type="number" name="price" min="1" value="'+(p?.price||500000)+'" required></label><label>Entrada<input type="number" name="down" min="0" value="100000" required></label><label>Prazo em meses<input type="number" name="months" min="1" max="600" value="240" required></label><label>Taxa mensal (%)<input type="number" name="rate" min="0" max="20" step=".01" value="0.8" required></label><label>Sistema<select name="system"><option>SAC</option><option>Price</option></select></label></div><button class="btn" style="margin-top:14px">Calcular</button></form><div id="simResult"></div>')
}
function simResult(form){
 const f=Object.fromEntries(new FormData(form)),principal=Number(f.price)-Number(f.down),n=Number(f.months),r=Number(f.rate)/100;
 if(principal<=0||!Number.isInteger(n)){toast('Confira entrada e prazo.');return}
 let balance=principal,total=0,first=0,last=0,series=[];
 const fixed=r?principal*r/(1-Math.pow(1+r,-n)):principal/n;
 for(let i=0;i<n;i++){const interest=balance*r,amort=f.system==='SAC'?principal/n:fixed-interest,payment=amort+interest;balance=Math.max(0,balance-amort);total+=payment;if(i===0)first=payment;last=payment;if(i%Math.max(1,Math.floor(n/8))===0)series.push(balance)}
 state.lastSimulation={title:'Simulação · '+new Date().toLocaleDateString('pt-BR'),price:Number(f.price),value:principal,amount:total,rate:Number(f.rate),months:n,system:f.system};
 $('#simResult').innerHTML='<div class="notice"><h3>Resultado estimado</h3><p>Financiado '+money(principal)+'</p><p>Primeira parcela '+money(first)+' · Última '+money(last)+'</p><p>Total '+money(total)+' · Juros '+money(total-principal)+'</p><div class="progress" style="margin:10px 0"><i style="width:100%"></i></div>'+btn('Imprimir demonstrativo','print','','btn secondary small')+(state.session.role==='cliente'?btn('Salvar estimativa','saveSimulation','','btn small'):'')+'</div>'
}
function assistant(){
 const Speech=window.SpeechRecognition||window.webkitSpeechRecognition;
 const prompts=[['Buscar apartamentos','apartamentos à venda'],...(state.session.role!=='visitante'?[['Próximas visitas','próximas visitas'],['Propostas pendentes','propostas pendentes'],['Tarefas abertas','tarefas pendentes']]:[])];
 modal('Assistente Terrença','<p class="muted">Consulte imóveis e registros disponíveis ao seu perfil. As respostas são calculadas a partir dos dados do sistema.</p><form id="assistantForm"><label style="margin:12px 0">Sua consulta<input name="question" required maxlength="250" placeholder="Casas em Manaíra até 500 mil"></label><div class="actions"><button class="btn">Consultar</button>'+(Speech?btn('Falar em português','voiceStart','','btn secondary'):'' )+'</div><p class="muted" id="voiceStatus" role="status">'+(Speech?'O microfone só será usado ao clicar em Falar.':'Entrada por voz indisponível neste navegador. Digite a consulta.')+'</p></form><div class="quick-queries">'+prompts.map(([l,q])=>btn(l,'quickQuery',q,'btn secondary small')).join('')+'</div><div id="assistantResult" aria-live="polite"></div>')
}
function startVoice(){
 const Speech=window.SpeechRecognition||window.webkitSpeechRecognition,status=$('#voiceStatus');
 if(!Speech||!status)return;
 if(voiceRecognition){voiceRecognition.stop();return}
 const rec=new Speech();voiceRecognition=rec;rec.lang='pt-BR';rec.interimResults=false;rec.continuous=false;
 rec.onstart=()=>{status.textContent='Ouvindo em português… Clique em Falar para parar.'};
 rec.onresult=e=>{const text=e.results[0][0].transcript;$('#assistantForm [name="question"]').value=text;status.textContent='Consulta transcrita. Clique em Consultar.'};
 rec.onerror=e=>{status.textContent='Não foi possível usar o microfone ('+e.error+'). Você pode digitar a consulta.'};
 rec.onend=()=>{voiceRecognition=null;if(status.textContent.startsWith('Ouvindo'))status.textContent='Escuta encerrada.'};
 try{rec.start()}catch{voiceRecognition=null;status.textContent='Microfone indisponível. Digite a consulta.'}
}
function speakAnswer(){
 if(!('speechSynthesis' in window))return toast('Leitura por voz indisponível neste navegador.');
 const synth=window.speechSynthesis,voice=synth.getVoices().find(v=>/^pt[-_]BR$/i.test(v.lang))||synth.getVoices().find(v=>/^pt(?:-|_)/i.test(v.lang));
 if(!voice)return toast('Nenhuma voz em português disponível neste navegador.');
 synth.cancel();const u=new SpeechSynthesisUtterance(voiceText);u.lang='pt-BR';u.voice=voice;synth.speak(u)
}
function render(){
 if(!state.session)return;
 document.documentElement.style.setProperty('--violet',state.session.brand.primary||'#5635B5');
 if(state.view==='access')app.innerHTML=accessPage();
 else if(state.view==='app')app.innerHTML=shellApp(moduleView());
 else if(state.view==='catalog'||state.view==='favorites')app.innerHTML=catalog();
 else if(state.view==='map')app.innerHTML=mapView();
 else if(state.view==='property')app.innerHTML=propertyDetail(state.propertyId);
 else app.innerHTML=portalHome();
 document.title=(state.view==='property'?(propertyBy(state.propertyId)?.title||'Imóvel'):state.view==='app'?modules[state.module]?.[0]||'Visão geral':'Portal imobiliário')+' | Terrença';
}
function go(view,id=''){
 closeModal();state.view=view;state.page=1;
 const query=state.session?.slug?'?org='+encodeURIComponent(state.session.slug):'';
 if(view==='property'){state.propertyId=id;history.pushState({},'','/imovel/'+encodeURIComponent(id)+query)}
 else history.pushState({},'','/'+query+(view==='home'?'':'#'+(view==='app'?'painel':view==='access'?'acesso':view)));
 render();window.scrollTo(0,0)
}
async function refresh(){
 const slug=new URLSearchParams(location.search).get('org');
 state.session=await api('session');
 if(slug&&state.session.slug!==slug){state.session=await api('portal-session',{slug})}
 const requested=new URLSearchParams(location.search).get('imobiliaria');if(state.session.mode!=='real'&&['A','B'].includes(requested)&&requested!==state.session.tenant){await api('switch',{tenant:requested,role:'visitante'});state.session=await api('session')}
 [state.properties,state.showcase]=await Promise.all([api('public'),api('showcase')]);
 if(state.session.role!=='visitante')state.rows=await api('records');else state.rows=[];
 if(['plataforma','proprietario','gerente','corretor','captador'].includes(state.session.role))localStorage.setItem('terrenca-field-context',JSON.stringify({workspace:state.session.workspace,tenant:state.session.tenant,role:state.session.role}));else localStorage.removeItem('terrenca-field-context');
 const key='terrenca-favs-'+state.session.tenant;
 try{state.favs=new Set(JSON.parse(localStorage.getItem(key)||'[]'))}catch{state.favs=new Set()}
}
function persistFav(){localStorage.setItem('terrenca-favs-'+state.session.tenant,JSON.stringify([...state.favs]))}
async function update(body){await api('mutate',body);await refresh();closeModal();render();toast('Registro salvo com sucesso.')}
document.addEventListener('click',async e=>{
 const el=e.target.closest('[data-act]');if(!el)return;
 const act=el.dataset.act,id=el.dataset.id||'',k=el.dataset.kind||state.module;
 if(act==='shade'){if(e.target===el)closeModal();return}
 e.preventDefault();
 try{
  if(act==='close')return closeModal();
  if(act==='home')return go('home');
  if(act==='nav'){const open=$('.navlinks')?.classList.toggle('open');el.setAttribute('aria-expanded',String(!!open));return}
  if(act==='sideOpen')return $('.sidebar')?.classList.add('open');
  if(act==='sideClose')return $('.sidebar')?.classList.remove('open');
  if(act==='catalog'){state.query='';state.filter={};return go('catalog')}
  if(act==='favorites'){state.query='';state.filter={};return go('favorites')}
  if(act==='purpose'){state.query='';state.filter={purpose:id};return go('catalog')}
  if(act==='category'){state.query='';state.filter={type:id};return go('catalog')}
  if(act==='region'){state.query=id;state.filter={};return go('catalog')}
  if(act==='map'){state.query='';state.filter={};return go('map')}
  if(act==='property')return go('property',id);
  if(act==='favorite'){state.favs.has(id)?state.favs.delete(id):state.favs.add(id);persistFav();render();toast(state.favs.has(id)?'Adicionado aos favoritos.':'Removido dos favoritos.');return}
  if(act==='compare'){if(state.compare.has(id))state.compare.delete(id);else {if(state.compare.size>=4)return toast('Selecione até quatro imóveis.');state.compare.add(id)}render();toast(state.compare.has(id)?'Imóvel selecionado para comparação.':'Imóvel removido da comparação.');return}
  if(act==='compareView')return compareView();
  if(act==='more'){state.page++;render();return}
  if(act==='login')return login();
  if(act==='realLogin')return realAccess();
  if(act==='registerOrg')return realAccess(true);
  if(act==='accounts')return await accountModal();
  if(act==='logout'){await api('logout',{});closeModal();history.replaceState({},'','/');await refresh();go('home');return}
  if(act==='portalLink'){const url=location.origin+'/?org='+encodeURIComponent(state.session.slug);modal('Link do portal','<p>Compartilhe o endereço público da imobiliária.</p><a class="btn" href="'+esc(url)+'">'+esc(url)+'</a>');return}

  if(act==='chooseRole'){
   state.loginRole=id;const f=$('#loginForm');state.loginTenant=f.elements.tenant.value;
   f.querySelectorAll('[data-act="chooseRole"]').forEach(b=>{const on=b.dataset.id===id;b.classList.toggle('selected',on);b.setAttribute('aria-pressed',String(on))});fillDemoAccount();return
  }
  if(act==='module'){if(state.session.role==='visitante')return login();if(id==='overview'){state.module='overview';state.view='app';history.pushState({},'','/#painel');render();window.scrollTo(0,0);return}state.view='app';state.module=id;state.moduleQuery='';state.modulePage=1;state.stageFilter='';history.pushState({},'','/#painel');render();window.scrollTo(0,0);return}
  if(act==='stage'){state.view='app';state.module='opportunity';state.stageFilter=id;render();return}
  if(act==='allStages'){state.stageFilter='';render();return}
  if(act==='moduleMore'){state.modulePage++;render();return}
  if(act==='new')return editForm(id);
  if(act==='edit')return editForm(k,id);
  if(act==='record')return recordDetail(k,id);
  if(act==='month'){state.calMonth=new Date(state.calMonth.getFullYear(),state.calMonth.getMonth()+Number(id),1);render();return}
  if(act==='notifications'){if(state.session.role==='visitante')return login();state.module='notification';state.modulePage=1;state.moduleQuery='';state.view='app';render();return}
  if(act==='capture')return publicForm('capture');
  if(act==='contact')return publicForm('contact');
  if(act==='visitPublic')return publicForm('visit',id);
  if(act==='propose'){modal('Enviar proposta','<form id="proposeForm" data-id="'+esc(id)+'"><label>Valor oferecido<input name="value" type="number" min="1" required></label><label style="margin-top:10px">Condições<textarea name="notes"></textarea></label><button class="btn" style="margin-top:12px">Apresentar proposta</button></form>');return}
  if(act==='ownerRequest'){modal('Solicitar alteração','<form id="ownerRequestForm" data-id="'+esc(id)+'"><label>Solicitação<textarea name="notes" required placeholder="Informe a alteração desejada"></textarea></label><button class="btn" style="margin-top:12px">Registrar solicitação</button></form>');return}
  if(act==='gallery'){modal('Fotografia do imóvel','<img src="'+esc(id)+'" alt="Fotografia ampliada" style="width:100%;border-radius:12px">');return}
  if(act==='share'){const url=location.origin+'/imovel/'+encodeURIComponent(id)+(state.session.slug?'?org='+encodeURIComponent(state.session.slug):'?imobiliaria='+state.session.tenant);if(navigator.share){try{await navigator.share({title:'Imóvel Terrença',url});return}catch(e){if(e.name==='AbortError')return}}modal('Compartilhar imóvel','<label>Link do imóvel<input readonly value="'+esc(url)+'"></label>');return}
  if(act==='simulate')return simulate(id);
  if(act==='assistant')return assistant();
  if(act==='voiceStart')return startVoice();
  if(act==='speakAnswer')return speakAnswer();
  if(act==='quickQuery'){const f=$('#assistantForm');f.elements.question.value=id;return assistResult(id)}

  if(act==='zoom'){state.mapZoom=Math.max(1,Math.min(4,state.mapZoom+Number(id)*.5));render();return}
  if(act==='mapSelect'){state.selectedMap=id;render();return}
  if(act==='areaMode'){state.mapArea=!state.mapArea;render();return}
  if(act==='mapReset'){state.mapZoom=1;state.mapX=0;state.mapY=0;state.mapArea=false;state.mapBounds=null;state.selectedMap=null;state.filter={};state.query='';render();return}
  if(act==='media'){modal('Adicionar foto ao imóvel','<form id="mediaForm"><input type="hidden" name="property" value="'+esc(id)+'"><label>Fotografia<input name="file" type="file" accept="image/jpeg,image/png,image/webp" required></label><label style="margin-top:12px"><input style="width:auto" type="checkbox" name="principal"> Usar como foto principal</label><button class="btn" style="margin-top:14px">Enviar foto</button></form>');return}
  if(act==='closeDeal'){modal('Concluir negociação','<form id="closeDealForm" data-id="'+esc(id)+'"><p>Confirme a conferência documental. O sistema exige proposta aceita, reserva ativa e contrato concluído.</p><label style="margin:12px 0"><input style="width:auto" type="checkbox" required name="confirmed"> Documentação conferida</label><button class="btn">Concluir e calcular comissão prevista</button></form>');return}
  if(act==='cancelReservation'){modal('Cancelar reserva','<p>O imóvel será liberado se ainda estiver reservado.</p>'+btn('Confirmar cancelamento','confirmReservation',id,'btn'));return}
  if(act==='confirmReservation'){await api('reservation-action',{id});await refresh();closeModal();render();toast('Reserva cancelada.');return}
  if(act==='unitAction'){const r=record('unit',id);await api('unit-action',{id,action:r.status==='Disponível'?'reserve':'release'});await refresh();closeModal();render();toast('Unidade atualizada.');return}
  if(act==='keyToggle'){const r=record('key',id);await update({kind:'key',id,status:r.status==='Disponível'?'Em uso':'Disponível',data:{}});return}
  if(act==='draft')return draftForm();
  if(act==='syncDrafts')return syncDrafts();
  if(act==='exportReport')return exportReport();
  if(act==='upload'){modal('Enviar documento','<form id="uploadForm"><label>Arquivo PDF ou imagem, até 5 MB<input type="file" name="file" accept="application/pdf,image/png,image/jpeg,image/webp" required></label><button class="btn" style="margin-top:14px">Enviar arquivo</button></form>');return}
  if(act==='resetConfirm'){modal('Restaurar demonstração','<p>Todos os registros alterados neste ambiente de teste serão substituídos pelos dados iniciais.</p><div class="actions" style="margin-top:15px">'+btn('Restaurar','reset','','btn')+btn('Cancelar','close','','btn secondary')+'</div>');return}
  if(act==='reset'){await api('reset',{});await refresh();closeModal();render();toast('Ambiente restaurado.');return}
  if(act==='decision'||act==='reject'){await update({kind:'proposal',id,status:act==='decision'?'Aceita':'Recusada',data:{}});return}
  if(act==='counter'){modal('Contraproposta','<form id="counterForm" data-id="'+esc(id)+'"><label>Novo valor<input type="number" name="value" min="1" required></label><button class="btn" style="margin-top:14px">Registrar contraproposta</button></form>');return}
  if(act==='contactLog'){modal('Registrar atendimento','<form id="logForm" data-id="'+esc(id)+'"><label>Resumo do contato<textarea name="notes" required></textarea></label><button class="btn" style="margin-top:14px">Registrar</button></form>');return}
  if(act==='match'){
   const p=propertyBy(id),matches=rows('lead').map(l=>({l,score:[l.purpose===p.purpose,Number(l.budget)>=p.price,l.region===p.neighborhood,Number(l.rooms||0)<=p.rooms].filter(Boolean).length})).filter(x=>x.score>=3).sort((a,b)=>b.score-a.score).slice(0,12);
   modal('Interessados compatíveis','<p class="muted">Critérios: finalidade, orçamento, região e quartos.</p><div class="rowlist">'+matches.map(({l,score})=>'<article class="modulecard"><h3>'+esc(l.name)+'</h3><p>'+score+' de 4 critérios atendidos · '+money(l.budget)+'</p></article>').join('')+'</div>'+(!matches.length?'<div class="empty">Nenhum resultado compatível.</div>':''));return
  }
  if(act==='calendarExport')return exportCalendar();
  if(act==='portfolioExport')return exportPortfolio();
  if(act==='channelContact'||act==='channelEmail')return channelForm(act==='channelEmail');
  if(act==='runAutomation'){const result=await api('automation-run',{id});await refresh();closeModal();render();toast(result.created+' novos avisos gerados.');return}
  if(act==='readNotification'){await api('notification-read',{id});await refresh();closeModal();render();toast('Aviso marcado como lido.');return}
  if(act==='saveSimulation'){if(!state.lastSimulation)return;await update({kind:'simulation',data:state.lastSimulation});return}
  if(act==='integration'){modal('Simulação de integração','<p>Conector '+esc(id)+' em modo demonstrativo. Nenhuma conta externa será acessada.</p>'+btn('Registrar simulação','integrationRun',id,'btn'));return}
  if(act==='integrationRun'){await update({kind:'integration',data:{title:id,description:'Simulação local de conexão'}});return}
  if(act==='print'){window.print();return}
  if(act==='install'){if(state.installPrompt){await state.installPrompt.prompt();state.installPrompt=null}else modal('Instalar Terrença','<p>Em um navegador compatível, use a opção “Instalar aplicativo” ou “Adicionar à tela inicial” no menu do navegador.</p>');return}
 }catch(err){toast(err.message)}
});
document.addEventListener('submit',async e=>{
 const f=e.target;if(!(f instanceof HTMLFormElement))return;
 e.preventDefault();const values=Object.fromEntries(new FormData(f)),submit=f.querySelector('button[type=submit],button:not([type])');
 if(submit)submit.disabled=true;
 try{
  if(f.id==='searchForm'||f.id==='filterForm'){state.query=values.q||'';state.filter=values;go('catalog');return}
  if(f.id==='realAccessForm'){
   const data=await api(f.dataset.register==='true'?'register':'login',values);
   state.session=data;closeModal();history.replaceState({},'','/#painel');await refresh();state.module='overview';go('app');return
  }
  if(f.id==='accountForm'){
   const selected=f.elements.subject.selectedOptions[0];
   if(['dono','cliente'].includes(values.role)&&selected?.dataset.kind!==values.role)throw Error('Selecione o cadastro correspondente ao perfil.');
   await api('accounts',values);await refresh();await accountModal();toast('Acesso criado.');return
  }
  if(f.id==='loginForm'){state.loginTenant=values.tenant;submit.textContent='Abrindo painel…';f.querySelector('.login-error').hidden=true;await api('switch',{role:state.loginRole,tenant:values.tenant,email:values.email,password:values.password});state.compare.clear();await refresh();state.module='overview';state.modulePage=1;go('app');return}
  if(f.id==='publicForm'){await api('lead',{...values,property:f.dataset.id,type:f.dataset.type});closeModal();toast('Solicitação registrada para atendimento.');if(state.session.role!=='visitante')await refresh();return}
  if(f.id==='editForm'){
   const k=f.dataset.kind,data={...values};let status=data._status;delete data._status;
   for(const [key,,type] of formFields[k]||[]){if(type==='number'&&data[key]!=='')data[key]=Number(data[key]);if(type==='check')data[key]=!!data[key];if(type==='datetime'&&data[key])data[key]=new Date(data[key]).toISOString()}
   if(k==='selection')data.selection=[...f.elements.selection.selectedOptions].map(o=>o.value);
   if(k==='property'&&!('published'in data))data.published=false;
   await update({kind:k,id:f.dataset.id,status,data,assigned:values._assigned||undefined,owner:values._owner||undefined,client:values._client||undefined});return
  }
  if(f.id==='settingsForm'){await api('settings',values);await refresh();render();toast('Identidade atualizada.');return}
  if(f.id==='draftForm'){await saveDraft(f);return}
  if(f.id==='mediaForm'){await api('media-upload',new FormData(f),true);await refresh();closeModal();render();toast('Imagem adicionada ao imóvel.');return}
  if(f.id==='uploadForm'){await api('upload',new FormData(f),true);await refresh();closeModal();render();toast('Arquivo enviado.');return}
  if(f.id==='proposeForm'){await update({kind:'proposal',status:'Apresentada',data:{title:'Proposta do interessado',property:f.dataset.id,value:Number(values.value),notes:values.notes}});return}
  if(f.id==='ownerRequestForm'){await update({kind:'task',data:{title:'Solicitação do proprietário',property:f.dataset.id,notes:values.notes}});return}
  if(f.id==='closeDealForm'){await api('close-deal',{id:f.dataset.id,confirmed:true});await refresh();closeModal();render();toast('Negociação concluída.');return}
  if(f.id==='counterForm'){await update({kind:'proposal',id:f.dataset.id,status:'Contraproposta recebida',data:{value:Number(values.value)}});return}
  if(f.id==='logForm'){await update({kind:'message',data:{title:'Atendimento registrado',message:values.notes}});return}
  if(f.id==='channelForm'){
   const email=f.dataset.email==='true',recipient=values.recipient.trim(),message=values.message;
   const phone=recipient.replace(/\D/g,'');if(!email&&(phone.length<10||phone.length>15))throw Error('Informe um número válido com código do país.');
   const url=email?'mailto:'+encodeURIComponent(recipient)+'?body='+encodeURIComponent(message):'https://wa.me/'+phone+'?text='+encodeURIComponent(message);
   const link=document.createElement('a');link.href=url;link.target='_blank';link.rel='noopener noreferrer';link.click();return
  }
  if(f.id==='simForm'){simResult(f);return}
  if(f.id==='assistantForm'){assistResult(values.question);return}
 }catch(err){if(f.id==='loginForm'){const el=f.querySelector('.login-error');el.hidden=false;el.textContent=err.message}toast(err.message)}finally{if(submit){submit.disabled=false;if(f.id==='loginForm')submit.textContent='Entrar na imobiliária'}}
});
document.addEventListener('error',e=>{
 const img=e.target;if(!(img instanceof HTMLImageElement))return;
 const placeholder=document.createElement('span');placeholder.className='image-unavailable';placeholder.textContent='Imagem indisponível';img.replaceWith(placeholder);
},true);
document.addEventListener('change',e=>{if(e.target.matches('#loginForm [name="tenant"]')){state.loginTenant=e.target.value;fillDemoAccount()}});
document.addEventListener('input',e=>{
 if(e.target.id==='moduleSearch'){state.moduleQuery=e.target.value;const pos=e.target.selectionStart;render();const input=$('#moduleSearch');input?.focus();input?.setSelectionRange(pos,pos)}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
document.addEventListener('dragstart',e=>{const d=e.target.closest('[data-deal]');if(d)e.dataTransfer.setData('text/plain',d.dataset.deal)});
document.addEventListener('dragover',e=>{if(e.target.closest('[data-stage]'))e.preventDefault()});
document.addEventListener('drop',async e=>{
 const col=e.target.closest('[data-stage]');if(!col)return;e.preventDefault();
 const id=e.dataTransfer.getData('text/plain');if(!record('opportunity',id))return;
 try{await update({kind:'opportunity',id,status:col.dataset.stage,data:{}})}catch(err){toast(err.message)}
});
let drag=null;
document.addEventListener('pointerdown',e=>{const surface=e.target.closest('#mapSurface');if(!surface||e.target.closest('button,[data-act]'))return;drag={x:e.clientX,y:e.clientY,ox:state.mapX,oy:state.mapY};surface.setPointerCapture(e.pointerId)});
document.addEventListener('pointerup',e=>{
 if(!drag)return;const surface=$('#mapSurface');if(!surface){drag=null;return}
 const dx=(e.clientX-drag.x)*900/surface.clientWidth,dy=(e.clientY-drag.y)*420/surface.clientHeight;
 if(state.mapArea){const rect=surface.getBoundingClientRect(),x1=((drag.x-rect.left)*900/rect.width-state.mapX)/state.mapZoom,y1=((drag.y-rect.top)*420/rect.height-state.mapY)/state.mapZoom;state.mapBounds=[Math.min(x1,x1+dx/state.mapZoom),Math.max(x1,x1+dx/state.mapZoom),Math.min(y1,y1+dy/state.mapZoom),Math.max(y1,y1+dy/state.mapZoom)];state.mapArea=false}
 else {state.mapX=drag.ox+dx;state.mapY=drag.oy+dy}
 drag=null;render()
});
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();state.installPrompt=e});
window.addEventListener('popstate',()=>{route();render()});
function route(){
 const p=location.pathname.match(/^\/imovel\/([^/]+)/);
 if(p){state.view='property';state.propertyId=decodeURIComponent(p[1]);return}
 const h=location.hash.slice(1);
 state.view=h==='painel'&&state.session?.role!=='visitante'?'app':h==='acesso'?'access':['catalog','map','favorites'].includes(h)?h:'home';
 if(state.view==='app'&&!state.module){state.module='overview';state.modulePage=1}
}
async function init(){
 try{await refresh();state.modulePage=1;route();render();if('serviceWorker'in navigator)navigator.serviceWorker.register('/sw-v7.js?rev=10').catch(()=>{})}
 catch(err){if(!navigator.onLine&&localStorage.getItem('terrenca-field-context')){offlineScreen();return}app.innerHTML='<main class="shell section"><div class="empty"><h2>Não foi possível abrir o ambiente</h2><p>'+esc(err.message)+'</p><a class="btn" href="/">Tentar novamente</a></div></main>'}
}
init();
function canEdit(k){
 const role=state.session.role;
 const write={plataforma:Object.keys(modules),proprietario:Object.keys(modules),gerente:['property','development','unit','owner','lead','opportunity','visit','proposal','document','contract','key','capture','team','goal','task','message','automation','selection'],corretor:['lead','opportunity','visit','proposal','task','message','capture','property','key','selection','document'],captador:['owner','property','capture','document','visit','task'],atendimento:['lead','visit','message','task','opportunity'],financeiro:['finance','commission','contract','document','task']};
 return !!write[role]?.includes(k)
}
function relationshipFields(k,r){
 if(!['plataforma','proprietario','gerente'].includes(state.session.role))return '';
 const select=(key,label,list,current,field)=>'<label>'+label+'<select name="'+key+'"><option value="">Manter / automático</option>'+list.map(x=>'<option value="'+esc(x[field]||x.id)+'" '+(current===(x[field]||x.id)?'selected':'')+'>'+esc(nameOf(x))+'</option>').join('')+'</select></label>';
 let out='';
 if(['property','opportunity','visit','proposal','contract','key','document'].includes(k))out+=select('_assigned','Responsável',rows('team'),r?.assigned,'assigned');
 if(k==='property')out+=select('_owner','Proprietário',rows('owner'),r?.owner,'id');
 if(['opportunity','visit','proposal','contract'].includes(k))out+=select('_client','Interessado',rows('lead'),r?.client,'id');
 return out
}
function portalSections(){
 const sale=state.properties.filter(p=>p.purpose==='Venda'&&!state.properties.slice(0,8).includes(p)).slice(0,4),rent=state.properties.filter(p=>p.purpose==='Aluguel'&&!state.properties.slice(0,8).includes(p)).slice(0,4);
 const dev=(state.showcase||[]).filter(x=>x.kind==='development'),team=(state.showcase||[]).filter(x=>x.kind==='team').slice(0,3);
 const section=(tag,title,list,filter)=>'<section class="section"><div class="sectionhead"><div><span class="eyebrow">'+tag+'</span><h2>'+title+'</h2></div>'+btn('Ver opções','purpose',filter,'btn secondary')+'</div><div class="cards">'+list.map(propertyCard).join('')+'</div></section>';
 return section('Comprar','Imóveis à venda',sale,'Venda')+section('Alugar','Imóveis para locação',rent,'Aluguel')+
 '<section class="section"><div class="sectionhead"><div><span class="eyebrow">Novos projetos</span><h2>Empreendimentos</h2></div></div><div class="introgrid">'+dev.map(d=>'<article class="property"><div class="photo"><img loading="lazy" src="'+esc(d.image)+'" alt=""></div><div class="propbody"><h3>'+esc(d.title)+'</h3><p class="muted">'+esc(d.location)+'</p>'+btn('Solicitar informações','contact','','btn secondary small')+'</div></article>').join('')+'</div></section>'+
 '<section class="section"><div class="sectionhead"><div><span class="eyebrow">Atendimento</span><h2>Conheça a equipe</h2></div></div><div class="introgrid">'+team.map(t=>'<article class="tile"><span class="symbol">'+ico('user')+'</span><h3>'+esc(t.name)+'</h3><p class="muted">Região de atuação · '+esc(t.region)+'</p>'+btn('Solicitar contato','contact','','btn secondary small')+'</article>').join('')+'</div></section>'+
 '<section class="section"><div class="panel"><span class="eyebrow">Orientação</span><h2>Perguntas frequentes</h2><div class="rowlist">'+[['Como agendar uma visita?','Abra um imóvel e selecione Solicitar visita. A equipe receberá sua preferência de horário.'],['Como anunciar meu imóvel?','Use Anunciar imóvel para enviar os dados iniciais e solicitar uma avaliação.'],['Posso comparar opções?','Selecione até quatro imóveis pelo ícone de comparação e abra o comparador no catálogo.']].map(([q,a])=>'<details class="listcard"><summary style="cursor:pointer;font-weight:700">'+q+'</summary><p class="sub">'+a+'</p></details>').join('')+'</div></div></section>'
}
document.addEventListener('click',e=>{const el=e.target.closest('[data-act="purpose"]');if(!el)return;e.preventDefault();state.query='';state.filter={purpose:el.dataset.id};go('catalog')});
function reportData(){
 return [
  ['Imóveis cadastrados',rows('property').length],['Imóveis disponíveis',rows('property').filter(p=>p.status==='Disponível').length],
  ['Leads',rows('lead').length],['Negociações abertas',rows('opportunity').filter(x=>!['Negócio fechado','Negócio perdido'].includes(x.status)).length],
  ['Visitas realizadas',rows('visit').filter(x=>x.status==='Realizada').length],['Propostas apresentadas',rows('proposal').length],
  ['Comissões previstas',rows('commission').filter(x=>x.status==='Prevista').reduce((a,b)=>a+(b.amount||0),0)],
  ['Comissões recebidas',rows('commission').filter(x=>['Recebida','Paga'].includes(x.status)).reduce((a,b)=>a+(b.amount||0),0)],
  ['Receitas confirmadas',rows('finance').filter(x=>x.type==='Receita').reduce((a,b)=>a+(x.amount||0),0)],
  ['Despesas',rows('finance').filter(x=>x.type==='Despesa').reduce((a,b)=>a+(x.amount||0),0)]
 ]
}
function reportsView(){
 return '<div class="sectionhead"><div><span class="eyebrow">Análise gerencial</span><h1>Relatórios</h1><p class="sub">Indicadores calculados a partir dos registros autorizados.</p></div><div class="actions">'+btn('Exportar CSV','exportReport','','btn','download')+btn('Imprimir / PDF','print','','btn secondary')+'</div></div><div class="metrics">'+reportData().map(([n,v],i)=>'<div class="metric"><span class="metric-label">'+esc(n)+'</span><strong>'+esc(i>5?money(v):v)+'</strong></div>').join('')+'</div>'+trendChart()
}
function exportReport(){
 const csv='\uFEFFIndicador;Valor\n'+reportData().map(([n,v])=>'"'+n.replaceAll('"','""')+'";'+v).join('\n');
 const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'})),a=document.createElement('a');a.href=url;a.download='terrenca-relatorio.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)
}
function draftStore(){
 return new Promise((resolve,reject)=>{const r=indexedDB.open('terrenca-field',1);r.onupgradeneeded=()=>r.result.createObjectStore('drafts',{keyPath:'id'});r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)})
}
async function draftOp(method,value){
 const db=await draftStore();return new Promise((resolve,reject)=>{const tx=db.transaction('drafts',method==='getAll'?'readonly':'readwrite'),r=tx.objectStore('drafts')[method](...(value===undefined?[]:[value]));let result;r.onsuccess=()=>result=r.result;tx.oncomplete=()=>{db.close();resolve(result)};tx.onerror=()=>{db.close();reject(tx.error)}})
}
function draftForm(){
 modal('Rascunho de captação em campo','<p class="muted">Os dados ficam neste dispositivo até a sincronização com o mesmo ambiente.</p><form id="draftForm"><div class="formgrid"><label class="full">Título do imóvel<input name="title" required></label><label>Tipo<select name="type"><option>Casa</option><option>Apartamento</option><option>Terreno</option><option>Studio</option><option>Sala comercial</option></select></label><label>Preço pretendido<input type="number" name="price" min="0" required></label><label>Cidade<input name="city" required></label><label>Bairro<input name="neighborhood" required></label><label class="full">Foto opcional<input type="file" name="photo" accept="image/jpeg,image/png,image/webp" capture="environment"></label><label class="full">Observações<textarea name="description"></textarea></label></div><button class="btn" style="margin-top:15px">Salvar no dispositivo</button></form>')
}
async function saveDraft(form){
 const fd=new FormData(form),photo=fd.get('photo');fd.delete('photo');const ctx=JSON.parse(localStorage.getItem('terrenca-field-context')||'null');
 if(!ctx)throw Error('Entre com um perfil autorizado para salvar rascunhos.');
 if(photo?.size>5*1024*1024)throw Error('A foto deve ter até 5 MB.');
 await draftOp('put',{id:'draft-'+crypto.randomUUID(),context:ctx,data:{...Object.fromEntries(fd),price:Number(fd.get('price')),purpose:'Venda',published:false},photo:photo?.size?photo:null});
 closeModal();toast('Rascunho salvo neste dispositivo.');
}
async function syncDrafts(){
 if(!navigator.onLine||!state.session||!canEdit('property'))return toast('Conecte-se com o perfil autorizado.');
 const drafts=await draftOp('getAll'),ctx=JSON.parse(localStorage.getItem('terrenca-field-context')||'null');let count=0;
 for(const d of drafts){
  if(d.context.workspace!==ctx?.workspace||d.context.tenant!==ctx?.tenant||d.context.role!==ctx?.role)continue;
  if(!d.createdId){const res=await api('mutate',{kind:'property',draftKey:d.id,status:'Em captação',data:d.data});d.createdId=res.id;await draftOp('put',d)}
  if(d.photo){const f=new FormData();f.set('property',d.createdId);f.set('file',d.photo,'captacao.webp');f.set('principal','on');await api('media-upload',f,true)}
  await draftOp('delete',d.id);count++
 }
 await refresh();closeModal();render();toast(count+' rascunhos sincronizados.');
}
function offlineScreen(){
 app.innerHTML='<main class="shell section"><div class="panel">'+brand()+'<h1 style="margin:16px 0">Modo de campo</h1><p class="muted">Sem conexão. Salve um rascunho no dispositivo para sincronizar quando estiver online.</p><div class="actions" style="margin-top:16px">'+btn('Novo rascunho','draft','','btn','plus')+'</div></div></main>';
}
window.addEventListener('online',()=>{if(state.session&&canEdit('property'))toast('Conexão restabelecida. Sincronize os rascunhos na área de captação.')});
function assistResult(q){
 const norm=v=>String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 const s=norm(q),target=$('#assistantResult'),role=state.session.role;
 const rules=[
  ['comiss|repasse','commission','comissoes','comissões',r=>true],
  ['visita|agenda','visit','visitas','visitas',r=>Date.parse(r.date)>=Date.now()&&['Confirmada','Solicitada','Reagendada'].includes(r.status)],
  ['proposta','proposal','propostas','propostas pendentes',r=>!['Recusada','Aceita'].includes(r.status)],
  ['tarefa|pendencia','task','atendimentos','tarefas pendentes',r=>!['Concluído','Cancelada'].includes(r.status)],
  ['sem retorno|lead|atendimento','opportunity','atendimentos','oportunidades aguardando atendimento',r=>['Novo lead','Aguardando atendimento'].includes(r.status)]
 ];
 const rule=rules.find(([re])=>new RegExp(re).test(s));
 let intent='busca',html='',answer='';
 if(rule){
  const [,kind,it,label,filter]=rule;intent=it;
  if(role==='visitante'||!allowed[role]?.includes(kind)){answer='Seu perfil não tem acesso a esse tipo de registro.';html='<p class="notice">'+answer+'</p>'}
  else {
   const list=rows(kind).filter(filter);if(kind==='visit')list.sort((a,b)=>Date.parse(a.date)-Date.parse(b.date));
   answer=list.length+' '+label+' disponíveis para seu perfil.';
   if(kind==='commission')answer+=' Total registrado '+money(list.reduce((n,r)=>n+(r.amount||0),0))+'.';
   html='<p class="notice">'+esc(answer)+'</p><div class="rowlist">'+list.slice(0,8).map(listCard).join('')+'</div>'+btn('Abrir módulo','module',kind,'btn secondary small')
  }
 }else{
  const types=['apartamento','casa','cobertura','terreno','studio','galpao','loja','sala comercial','chacara'];
  const type=types.find(t=>s.includes(t)),neigh=[...new Set(state.properties.map(p=>p.neighborhood))].find(n=>s.includes(norm(n)));
  const m=s.match(/(?:ate|maximo)\s*(?:r\$\s*)?(\d[\d.,]*)\s*(mil|milhao|milhoes)?/);
  const max=m?Number(m[1].replace(/\.(?=\d{3}(?:\D|$))/g,'').replace(',','.'))*(m[2]==='mil'?1000:m[2]?1000000:1):Infinity;
  const rooms=Number(s.match(/(\d+)\s*quartos/)?.[1]||0),purpose=/alug|locac/.test(s)?'Aluguel':/venda|compr/.test(s)?'Venda':'';
  if(!type&&!neigh&&!m&&!rooms&&!purpose&&!/imove|carteira|buscar|busca/.test(s)){
   answer='Informe um tipo, bairro, preço ou consulte visitas, propostas e tarefas.';
   html='<p class="notice">'+answer+'</p>'
  }else{
   const list=state.properties.filter(p=>(!type||norm(p.type).includes(type))&&(!neigh||p.neighborhood===neigh)&&p.price<=max&&p.rooms>=rooms&&(!purpose||p.purpose===purpose));
   answer=list.length+' imóveis encontrados com os filtros informados.';
   html='<p class="notice">'+answer+'</p><div class="rowlist">'+list.slice(0,6).map(p=>'<button class="listcard" data-act="property" data-id="'+esc(p.id)+'"><img src="'+esc(p.image)+'" alt=""><span class="grow"><h3>'+esc(p.title)+'</h3><small>'+money(p.price)+'</small></span></button>').join('')+'</div>'
  }
 }
 voiceText=answer;target.innerHTML=html+('speechSynthesis' in window?btn('Ouvir resposta','speakAnswer','','btn secondary small'):'');
 if(role!=='visitante')api('assistant-log',{intent}).catch(()=>{});
}
function galleryView(p){
 const images=[...new Set([p.image,...(p.gallery||[])].filter(Boolean))];
 return '<div class="actions gallerystrip">'+images.map(url=>'<button class="gallerythumb" data-act="gallery" data-id="'+esc(url)+'" aria-label="Ampliar fotografia"><img src="'+esc(url)+'" alt=""></button>').join('')+'</div>'
}
function developmentMirror(id){
 const units=rows('unit').filter(u=>u.parent===id),floors=[...new Set(units.map(u=>u.floor))].sort((a,b)=>b-a);
 if(!units.length)return '';
 return '<section class="notice"><h3>Espelho de vendas</h3>'+floors.map(f=>'<div class="mirrorfloor"><b>'+f+'º</b>'+units.filter(u=>u.floor===f).map(u=>'<button class="unitbtn '+(u.status==='Disponível'?'available':u.status==='Reservada'?'reserved':'sold')+'" data-act="record" data-kind="unit" data-id="'+esc(u.id)+'">'+esc(u.title)+'<small>'+esc(u.status)+'</small></button>').join('')+'</div>').join('')+'</section>'
}
