const ROLES=['plataforma','proprietario','gerente','corretor','captador','atendimento','financeiro','dono','cliente'];
const BROKER='broker1', OWNER='owner1', CLIENT='lead1';
const STAGES=['Novo lead','Aguardando atendimento','Tentativa de contato','Contato realizado','Qualificação','Seleção de imóveis','Visita agendada','Visita realizada','Proposta apresentada','Negociação','Aguardando documentação','Reserva','Contrato em preparação','Negócio fechado','Negócio perdido'];
const KINDS=['property','owner','lead','opportunity','visit','proposal','reservation','document','contract','commission','finance','key','development','unit','capture','task','message','goal','notification','automation','settings','team','audit','favorite','comparison','simulation','selection','integration'];
const WRITE={plataforma:KINDS,proprietario:KINDS,gerente:KINDS.filter(k=>!['settings','finance','commission'].includes(k)),corretor:['lead','opportunity','visit','proposal','task','message','capture','property','key','selection','document','favorite','comparison','simulation'],captador:['owner','property','capture','document','visit','task'],atendimento:['lead','visit','message','task','opportunity'],financeiro:['finance','commission','contract','document','task'],dono:['proposal','document','task'],cliente:['favorite','comparison','visit','proposal','document','simulation','task','message']};
const READ={plataforma:KINDS,proprietario:KINDS,gerente:KINDS,corretor:['property','owner','lead','opportunity','visit','proposal','reservation','document','contract','commission','key','development','unit','capture','task','message','goal','notification','favorite','comparison','selection'],captador:['property','owner','capture','document','visit','task','notification'],atendimento:['property','lead','opportunity','visit','message','task','notification'],financeiro:['property','contract','proposal','commission','finance','document','task','notification'],dono:['property','proposal','visit','document','contract','task','notification'],cliente:['property','lead','opportunity','visit','proposal','document','contract','favorite','comparison','simulation','task','message','notification']};
const TYPES=['Apartamento','Casa','Cobertura','Terreno','Studio','Sala comercial','Chácara','Galpão','Loja','Casa em condomínio'];
const NEIGH=['Manaíra','Tambaú','Cabo Branco','Bessa','Altiplano','Aeroclube','Bancários','Intermares'];
const TITLES=['Vista do Atlântico','Casa dos Ipês','Terraço Jardim','Horizonte Mar','Residencial Aurora','Jardins do Cabo','Lote Parque Verde','Office Atlântico','Casa do Vale','Galeria Nobre','Suíte Horizonte','Pavilhão Norte','Casa Brisa','Apartamento Amendoeira','Mirante Urbano','Loft Estação','Terreno Costeiro','Sítio das Oliveiras','Casa Pedra Clara','Espaço Café','Centro Empresarial','Studio Sol','Vila das Palmeiras','Duplex Bela Vista'];
// Accounts exist only in isolated demonstration workspaces.
function demoAccount(role,tenant){return {email:role+'@'+(tenant==='A'?'atlantica':'marealta')+'.terrenca.example',password:'Terrenca@Demo2026'}}
function uid(){return crypto.randomUUID()}
function now(){return new Date().toISOString()}
function dateOffset(n,h=10){const d=new Date(); d.setUTCDate(d.getUTCDate()+n);d.setUTCHours(h,0,0,0);return d.toISOString()}
function json(data,status=200,extra={}){return new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store',...extra}})}
function fail(message,status=400){throw Object.assign(new Error(message),{status})}
async function hash(s){return [...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))].map(x=>x.toString(16).padStart(2,'0')).join('')}
function stmt(db,sql,...args){return db.prepare(sql).bind(...args)}
function insert(db,w,t,k,id,data,status='',assigned='',owner='',client='',parent=''){
 return stmt(db,'INSERT INTO records(workspace,tenant,kind,id,status,assigned,owner,client,parent,data,updated) VALUES(?,?,?,?,?,?,?,?,?,?,?)',w,t,k,id,status,assigned,owner,client,parent,JSON.stringify(data),now())
}
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const photoGroups=[range(72,87),range(104,119),range(152,167),range(136,151),range(120,135),range(88,103),range(8,71)];
const photoOrder=[0,1,2,3,4,5,6,7];for(let i=0;i<64;i++)for(const group of photoGroups)if(group[i]!==undefined&&![26,29,45].includes(group[i]))photoOrder.push(group[i]);
function photoType(n){
 if(n<24)return ['Apartamento','Casa','Studio','Cobertura','Casa','Apartamento','Terreno','Sala comercial','Chácara','Loja','Apartamento','Galpão','Casa em condomínio','Apartamento','Apartamento','Apartamento','Terreno','Chácara','Casa','Loja','Sala comercial','Studio','Casa em condomínio','Apartamento'][n];
 if(n<40)return 'Apartamento';if(n<56)return 'Casa';
 if(n<72)return ['Sala comercial','Chácara','Terreno','Studio','Galpão','Terreno','Loja','Chácara','Sala comercial','Terreno','Chácara','Apartamento','Loja','Terreno','Terreno','Sala comercial'][n-56];
 if(n<88)return 'Apartamento';if(n<104)return n%3?'Apartamento':'Cobertura';if(n<120)return 'Casa';if(n<136)return 'Studio';if(n<152)return ['Sala comercial','Loja','Galpão'][n%3];return n%3?'Chácara':'Terreno';
}
function prop(i,t){
 const index=photoOrder[(t==='A'?0:120)+i]??0,type=photoType(index),purpose=i%5<3?'Venda':'Aluguel',neighborhood=NEIGH[i%8];
 const names={'Apartamento':'Vista do Atlântico','Casa':'Casa dos Ipês','Studio':'Studio Aurora','Cobertura':'Terraço Horizonte','Terreno':'Lote Parque Verde','Sala comercial':'Office Atlântico','Chácara':'Casa do Vale','Loja':'Galeria Nobre','Galpão':'Pavilhão Norte','Casa em condomínio':'Vila das Palmeiras'};
 const title=(names[type]||type)+' · '+neighborhood+(i>7?' '+(i+1):''),image='/assets/property-'+String(index).padStart(2,'0')+'.avif';
 return {title,type,purpose,city:'João Pessoa',neighborhood,address:'Rua demonstrativa '+(i+10),publicLocation:'Bairro',price:i===0?500000:purpose==='Aluguel'?1800+(i%12)*350:310000+(i%24)*38500,area:52+(i%18)*9,rooms:['Terreno','Galpão','Loja','Sala comercial'].includes(type)?0:i===0?3:2+i%3,suites:i%3,baths:2+i%2,parking:1+i%3,amenities:['Varanda',...(i%2?['Piscina']:['Elevador']),...(i%3?['Aceita animais']:['Jardim'])],image,gallery:[image],description:'Imóvel com ambientes bem iluminados, em região com serviços e acesso facilitado. Consulte as condições comerciais e agende uma visita.',published:i%7!==6,commissionRate:5,code:(t==='A'?'JP':'IM')+'-'+String(i+1).padStart(4,'0'),updatedAt:dateOffset(-(i%35)),lat:-7.09-(i%8)*.006-(i%3)*.0005,lng:-34.82+(i%6)*.003+(i%4)*.0003};
}
async function maintenance(db,s){
 await stmt(db,"UPDATE records SET status='Disponível',updated=? WHERE workspace=? AND tenant=? AND kind='unit' AND status='Reservada' AND json_extract(data,'$.reserveUntil')<?",now(),s.workspace,s.tenant,now()).run();
 const expired=(await stmt(db,'SELECT * FROM reservations WHERE workspace=? AND tenant=? AND expires<=?',s.workspace,s.tenant,Date.now()).all()).results;
 if(!expired.length)return;
 for(const r of expired){
  await db.batch([
   stmt(db,'DELETE FROM reservations WHERE workspace=? AND tenant=? AND property=? AND expires<=?',s.workspace,s.tenant,r.property,Date.now()),
   stmt(db,"UPDATE records SET status='Disponível',updated=? WHERE workspace=? AND tenant=? AND kind='property' AND id=? AND status='Reservado'",now(),s.workspace,s.tenant,r.property),
   stmt(db,"UPDATE records SET status='Cancelada',updated=? WHERE workspace=? AND tenant=? AND kind='reservation' AND id=?",now(),s.workspace,s.tenant,r.id)
  ]);
 }
}
async function followups(db,s){
 if(!['plataforma','proprietario','gerente','corretor','atendimento'].includes(s.role))return;
 const settings=await getRow(db,s,'automation','auto1');if(!settings)return;
 const config=JSON.parse(settings.data);if(!config.enabled)return;
 const cutoff=Date.now()-(numberValue(config.hours,1,720)||24)*3600000;
 const pending=(await stmt(db,"SELECT * FROM records WHERE workspace=? AND tenant=? AND kind='opportunity' AND status IN ('Novo lead','Aguardando atendimento') LIMIT 50",s.workspace,s.tenant).all()).results.filter(r=>Date.parse(JSON.parse(r.data).createdAt||r.updated)<cutoff);
 if(!pending.length)return;
 const items=pending.map(r=>({id:'follow-'+r.id,assigned:r.assigned,client:r.client,title:'Atendimento aguardando retorno',message:'Revise a oportunidade '+r.id}));
 await stmt(db,"INSERT OR IGNORE INTO records(workspace,tenant,kind,id,status,assigned,owner,client,parent,data,updated) SELECT ?,?,'notification',json_extract(value,'$.id'),'Pendente',json_extract(value,'$.assigned'),'',json_extract(value,'$.client'),'',json_object('title',json_extract(value,'$.title'),'message',json_extract(value,'$.message')),? FROM json_each(?)",s.workspace,s.tenant,now(),JSON.stringify(items)).run()
}
async function seed(db,w){
 for(const t of ['A','B']){
  const a=t==='A', list=[];
  const add=(k,id,d,s='',b='',o='',c='',p='')=>list.push({kind:k,id,status:s,assigned:b,owner:o,client:c,parent:p,data:JSON.stringify(d)});
  add('settings','brand',{name:a?'Atlântica Imóveis':'Maré Alta Imóveis',primary:a?'#5635B5':'#285E66',description:'Encontre seu próximo endereço com uma equipe que conhece a região.',city:'João Pessoa',distribution:'Rodízio',responseHours:2,plan:a?'Profissional':'Essencial',active:true});
  for(let i=1;i<=(a?15:2);i++) add('team','broker'+i,{name:['Marina Costa','Rafael Nogueira','Camila Duarte','Pedro Almeida','Lívia Rocha'][((i-1)%5)]+(i>5?' '+i:''),available:true,region:NEIGH[(i-1)%8],goal:12,role:i===1?'corretor':'equipe'},'Ativo','broker'+i);
  for(let i=1;i<=(a?80:25);i++) add('owner','owner'+i,{name:['Ana Ribeiro','Carlos Medeiros','Beatriz Lima','Paulo Andrade'][i%4]+' '+i,email:'proprietario'+i+'@example.test'},'Ativo','','owner'+i);
  for(let i=0;i<(a?120:35);i++){const d=prop(i,t); if(!a)d.code='IM-'+String(i+1).padStart(4,'0');add('property','property'+(i+1),d,i<(a?100:25)?'Disponível':['Em negociação','Reservado','Vendido','Alugado'][i%4],'broker'+(1+i%(a?8:2)),'owner'+(1+i%(a?80:25)))}
  for(let i=1;i<=(a?350:80);i++) add('lead','lead'+i,{name:['Lucas Martins','Juliana Ferreira','Bruno Santos','Fernanda Alves','Isabela Lima'][i%5]+' '+i,email:'cliente'+i+'@example.test',phone:'8399000'+String(i).padStart(4,'0'),purpose:i%3?'Venda':'Aluguel',budget:350000+(i%15)*25000,region:NEIGH[i%8],rooms:2+i%3,origin:['Portal','Indicação','Instagram','Campanha'][i%4],createdAt:dateOffset(-(i%180))},i%5?'Qualificado':'Novo','broker'+(1+(i-1)%(a?8:2)),'','lead'+i);
  for(let i=1;i<=(a?180:30);i++){
   const stage=STAGES[[0,0,1,1,2,3,3,4,4,4,5,6,6,7,8,9,9,10,11,12,13,14][(i-1)%22]];
   add('opportunity','opp'+i,{title:'Negociação '+i,name:'Interessado '+i,property:'property'+(1+(i-1)%(a?100:25)),next:'Retomar contato',due:dateOffset(i%9-3),value:350000+(i%15)*25000,stage,createdAt:dateOffset(-(i%180))},stage,'broker'+(1+(i-1)%(a?8:2)),'owner'+(1+(i-1)%(a?80:25)),'lead'+i,'property'+(1+(i-1)%(a?100:25)));
  }
  for(let i=1;i<=(a?60:12);i++) add('visit','visit'+i,{title:'Visita ao imóvel '+i,property:'property'+i,date:dateOffset(i%14-5,12+i%6),duration:60,feedback:''},i%3?'Confirmada':'Realizada','broker'+(1+(i-1)%(a?8:2)),'owner'+(1+(i-1)%(a?80:25)),'lead'+i,'property'+i);
  const reservationProperties=a?[102,106,110]:[26,30,34],proposalCount=a?35:8;
  for(let i=1;i<=proposalCount;i++){
   const ri=i-(proposalCount-2),pn=ri>=0?reservationProperties[ri]:i,owner='owner'+(1+(pn-1)%(a?80:25)),assigned='broker'+(1+(pn-1)%(a?8:2)),client='lead'+i;
   add('proposal','proposal'+i,{title:'Proposta '+i,property:'property'+pn,value:i===1?450000:410000+i*8000,versions:[],validUntil:dateOffset(7)},ri>=0?'Aceita':'Apresentada',assigned,owner,client,'property'+pn);
   if(ri>=0)add('reservation','reserve'+i,{title:'Reserva · imóvel '+pn,property:'property'+pn,validUntil:new Date(Date.now()+(ri+1)*12*3600000).toISOString()},'Reservado',assigned,owner,client,'property'+pn)
  }
  for(let i=1;i<=8;i++){
   add('key','key'+i,{title:'Chave '+i,property:'property'+i,location:'Armário A'},i%3?'Disponível':'Em uso','broker1','owner'+i,'','property'+i);
   add('task','task'+i,{title:'Retornar contato '+i,due:dateOffset(i-3)},'Pendente','broker'+(1+i%(a?8:2)),'','lead'+i);
   add('commission','commission'+i,{title:'Comissão '+i,volume:470000,rate:5,amount:23500,brokerShare:9400,agencyShare:14100},i%2?'Prevista':'Recebida','broker'+(1+i%(a?8:2)));
   add('finance','finance'+i,{title:i%2?'Intermediação':'Despesa operacional',amount:1200+i*350,type:i%2?'Receita':'Despesa',date:dateOffset(-i)},'Confirmado');
  }
  if(a)for(let i=1;i<=3;i++){
   add('development','dev'+i,{title:['Mirante do Cabo','Parque Atlântico','Vila Horizonte'][i-1],towers:1,floors:5,units:30,location:NEIGH[i],image:'/assets/property-'+String([26,29,45][i-1]).padStart(2,'0')+'.avif'},'Ativo');
   for(let j=1;j<=30;j++)add('unit','unit'+i+'-'+j,{title:'Unidade '+j,floor:Math.ceil(j/6),price:390000+j*4500,area:65+j},j%5===0?'Vendida':j%7===0?'Reservada':'Disponível','','','','dev'+i)
  }
  for(let i=1;i<=4;i++)add('capture','capture'+i,{title:'Captação residencial '+i,description:'Avaliação comercial solicitada',due:dateOffset(i)},['Nova solicitação','Avaliação agendada','Documentação','Em revisão'][i-1],'broker1','owner'+i);
  add('automation','auto1',{title:'Retorno de atendimento',hours:24,enabled:true},'Ativa');
  add('goal','goal1',{title:'Meta mensal de visitas',target:20,achieved:12},'Ativa','broker1');
  add('contract','contract1',{title:'Contrato demonstrativo de intermediação',value:470000},'Em preparação','broker1','owner1','lead1','property1');
  add('document','doc1',{title:'Autorização demonstrativa',category:'Autorização',review:'Pendente'},'Pendente','broker1','owner1','lead1','property1');
  for(let i=0;i<list.length;i+=70){
   const chunk=list.slice(i,i+70); const payload=JSON.stringify(chunk);
   await stmt(db,"INSERT INTO records(workspace,tenant,kind,id,status,assigned,owner,client,parent,data,updated) SELECT ?,?,json_extract(value,'$.kind'),json_extract(value,'$.id'),json_extract(value,'$.status'),json_extract(value,'$.assigned'),json_extract(value,'$.owner'),json_extract(value,'$.client'),json_extract(value,'$.parent'),json_extract(value,'$.data'),? FROM json_each(?)",w,t,now(),payload).run();
  }
  for(let i=0;i<reservationProperties.length;i++)await stmt(db,'INSERT INTO reservations VALUES(?,?,?,?,?)',w,t,'property'+reservationProperties[i],'reserve'+(proposalCount-2+i),Date.now()+(i+1)*12*3600000).run();
 }
}
const TEMPLATE_EPOCH = 1798646660649;
async function cloneTemplate(db,workspace){
 const seconds=Math.floor((Date.now()-TEMPLATE_EPOCH)/1000),shift='+'+seconds+' seconds';
 const dateFields=['createdAt','date','due','validUntil'];
 const patch=dateFields.map(k=>"'"+k+"',CASE WHEN json_type(data,'$."+k+"')='text' THEN strftime('%Y-%m-%dT%H:%M:%fZ',json_extract(data,'$."+k+"'),?) END").join(',');
 await db.batch([
  stmt(db,"INSERT INTO records(workspace,tenant,kind,id,status,assigned,owner,client,parent,data,updated) SELECT ?,tenant,kind,id,status,assigned,owner,client,parent,json_patch(data,json_object("+patch+")),? FROM records WHERE workspace='__template__'",workspace,...dateFields.map(()=>shift),now()),
  stmt(db,"INSERT INTO reservations(workspace,tenant,property,id,expires) SELECT ?,tenant,property,id,expires+? FROM reservations WHERE workspace='__template__'",workspace,Date.now()-TEMPLATE_EPOCH)
 ]);
}
function unpack(r){return {...JSON.parse(r.data),id:r.id,kind:r.kind,status:r.status,assigned:r.assigned,owner:r.owner,client:r.client,parent:r.parent,updated:r.updated}}
const REAL_ROLES=['gerente','corretor','captador','atendimento','financeiro','dono','cliente'];
const enc=new TextEncoder();
function hex(bytes){return [...bytes].map(x=>x.toString(16).padStart(2,'0')).join('')}
function unhex(s){return Uint8Array.from(s.match(/../g)||[],x=>parseInt(x,16))}
async function passwordHash(password,salt=hex(crypto.getRandomValues(new Uint8Array(16)))){
 const key=await crypto.subtle.importKey('raw',enc.encode(password),'PBKDF2',false,['deriveBits']);
 const bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt:unhex(salt),iterations:100000,hash:'SHA-256'},key,256);
 return salt+':'+hex(new Uint8Array(bits))
}
async function checkPassword(password,stored){
 const salt=stored?.split(':')[0]||'00000000000000000000000000000000';
 const actual=await passwordHash(password,salt),expected=stored||'';
 let diff=actual.length^expected.length;for(let i=0;i<actual.length;i++)diff|=actual.charCodeAt(i)^(expected.charCodeAt(i)||0);
 return diff===0
}
function credentials(b){
 const email=textValue(b.email,150).toLowerCase(),password=typeof b.password==='string'?b.password:'';
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||password.length<12||password.length>128)fail('Informe e-mail válido e senha de 12 a 128 caracteres.');
 return {email,password}
}
async function authLimit(req,db,action){
 const ip=req.headers.get('x-nf-client-connection-ip')||req.headers.get('CF-Connecting-IP')||'local';
 const key=await hash(action+':'+ip);
 const r=await stmt(db,'INSERT INTO rate_limits(key,count,expires) VALUES(?,1,?) ON CONFLICT(key) DO UPDATE SET count=CASE WHEN expires<? THEN 1 ELSE count+1 END, expires=CASE WHEN expires<? THEN excluded.expires ELSE expires END RETURNING count',key,Date.now()+900000,Date.now(),Date.now()).first();
 if(r.count>30)fail('Muitas tentativas. Tente novamente em 15 minutos.',429)
}
async function realSession(db,account){
 const token=uid()+uid(),tokenHash=await hash(token);
 await db.batch([stmt(db,'INSERT INTO sessions VALUES(?,?,?,?,?)',tokenHash,account.workspace,'A',account.role,Date.now()+86400000),stmt(db,'INSERT INTO account_sessions VALUES(?,?)',tokenHash,account.id)]);
 return json(await sessionInfo(db,{workspace:account.workspace,tenant:'A',role:account.role}),200,{'set-cookie':cookieHeader(token)})
}
async function registerOrg(req,env,b){
 const db=env.DB;await authLimit(req,db,'register');
 const {email,password}=credentials(b),name=textValue(b.name,100),person=textValue(b.person,100);
 if(!name||!person)fail('Informe a imobiliária e o responsável.');
 if(await stmt(db,'SELECT id FROM accounts WHERE email=?',email).first())fail('E-mail já cadastrado.',409);
 const workspace='org_'+uid(),id=uid(),slug=(name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,45)||'imobiliaria')+'-'+uid().slice(0,8);
 const ph=await passwordHash(password);
 try{await db.batch([
  stmt(db,'INSERT INTO organizations VALUES(?,?,?)',workspace,slug,now()),
  stmt(db,'INSERT INTO accounts(id,workspace,email,password_hash,role,subject) VALUES(?,?,?,?,?,?)',id,workspace,email,ph,'proprietario',''),
  insert(db,workspace,'A','settings','brand',{name,primary:'#5635B5',description:'Conheça os imóveis disponíveis e fale com nossa equipe.',city:'',distribution:'Rodízio',active:true},'Ativo'),
  insert(db,workspace,'A','team','admin',{name:person,email,role:'proprietario',available:true},'Ativo','admin'),
  insert(db,workspace,'A','automation','auto1',{title:'Acompanhamento de atendimento',enabled:false,hours:24},'Ativo')
 ])}catch{fail('Não foi possível criar a imobiliária. Verifique o e-mail.',409)}
 return realSession(db,{id,workspace,role:'proprietario'})
}
async function realLogin(req,env,b){
 const db=env.DB;await authLimit(req,db,'login');
 const email=textValue(b.email,150).toLowerCase(),password=typeof b.password==='string'?b.password.slice(0,129):'';
 const a=await stmt(db,'SELECT * FROM accounts WHERE email=? AND active=1',email).first();
 if(!await checkPassword(password,a?.password_hash)||!a)fail('E-mail ou senha inválidos.',401);
 return realSession(db,a)
}
async function createAccount(req,env,s,b){
 if(!s.workspace.startsWith('org_')||s.role!=='proprietario')fail('Sem permissão.',403);
 const db=env.DB,{email,password}=credentials(b),role=textValue(b.role,30),name=textValue(b.name,100);
 if(!REAL_ROLES.includes(role)||!name)fail('Informe nome e perfil válidos.');
 if(await stmt(db,'SELECT id FROM accounts WHERE email=?',email).first())fail('E-mail já cadastrado.',409);
 let subject='',extra=[];
 if(['dono','cliente'].includes(role)){
  const kind=role==='dono'?'owner':'lead',r=await getRow(db,s,kind,textValue(b.subject,80));
  if(!r)fail('Selecione o cadastro vinculado ao acesso.');subject=r.id
 }else{
  const id=uid();subject=id;
  extra.push(insert(db,s.workspace,s.tenant,'team',id,{name,email,role,available:true},'Ativo',id))
 }
 const id=uid(),ph=await passwordHash(password);
 try{await db.batch([stmt(db,'INSERT INTO accounts(id,workspace,email,password_hash,role,subject) VALUES(?,?,?,?,?,?)',id,s.workspace,email,ph,role,subject),...extra])}catch{fail('Não foi possível criar o acesso.',409)}
 await audit(db,s,'Criação de acesso','team',subject);return json({ok:true})
}
async function portalSession(req,env,b){
 const db=env.DB,org=await stmt(db,'SELECT id FROM organizations WHERE slug=?',textValue(b.slug,80)).first();
 if(!org)fail('Imobiliária não encontrada.',404);
 await authLimit(req,db,'portal');
 const token=uid()+uid();
 await stmt(db,'INSERT INTO sessions VALUES(?,?,?,?,?)',await hash(token),org.id,'A','visitante',Date.now()+86400000).run();
 return json(await sessionInfo(db,{workspace:org.id,tenant:'A',role:'visitante'}),200,{'set-cookie':cookieHeader(token)})
}
async function auth(req,db){
 const cookie=(req.headers.get('cookie')||'').match(/(?:^|;\s*)terrenca=([a-f0-9-]+)/)?.[1];
 if(!cookie)return null;
 const h=await hash(cookie),session=await stmt(db,'SELECT * FROM sessions WHERE token_hash=? AND expires>?',h,Date.now()).first();
 if(!session)return null;
 if(session.workspace.startsWith('org_')&&session.role!=='visitante'){
  const a=await stmt(db,'SELECT a.* FROM account_sessions x JOIN accounts a ON a.id=x.account_id WHERE x.token_hash=? AND a.active=1 AND a.workspace=?',h,session.workspace).first();
  if(!a)return null;return {...session,role:a.role,subject:a.subject,account:a.id}
 }
 return session
}
function visible(s,r){
 if(!READ[s.role]?.includes(r.kind))return false;
 if(['plataforma','proprietario','gerente'].includes(s.role))return true;
 if(s.role==='dono')return r.kind==='property'?r.owner===(s.subject||OWNER):r.owner===(s.subject||OWNER) && (!['message','notification'].includes(r.kind)||r.owner===(s.subject||OWNER));
 if(s.role==='cliente')return r.kind==='property'?r.status==='Disponível'&&JSON.parse(r.data).published:r.client===(s.subject||CLIENT);
 if(s.role==='corretor')return ['property','development','unit'].includes(r.kind)||r.assigned===(s.subject||BROKER);
 if(s.role==='captador')return r.kind==='property'||r.assigned===(s.subject||BROKER)||r.owner===(s.subject||OWNER);
 if(s.role==='financeiro')return ['property','contract','proposal','commission','finance','document','task','notification'].includes(r.kind);
 return ['property','lead','opportunity','visit','message','task','notification'].includes(r.kind)
}
async function audit(db,s,action,kind,id){await insert(db,s.workspace,s.tenant,'audit',uid(),{title:action+' · '+kind,record:id,role:s.role,date:now()},'Registrado').run()}
async function getRow(db,s,k,id){return await stmt(db,'SELECT * FROM records WHERE workspace=? AND tenant=? AND kind=? AND id=?',s.workspace,s.tenant,k,id).first()}
function allowWrite(s,k){if(!WRITE[s.role]?.includes(k))fail('Perfil sem permissão para esta operação.',403)}
async function publicRows(db,s){
 return (await stmt(db,"SELECT * FROM records WHERE workspace=? AND tenant=? AND kind='property' AND status='Disponível' ORDER BY CAST(substr(id,9) AS INTEGER)",s.workspace,s.tenant).all()).results.filter(r=>JSON.parse(r.data).published).map(r=>{const d=unpack(r);delete d.address;delete d.owner;delete d.assigned;delete d.client;delete d.parent;delete d.commissionRate;delete d.minPrice;delete d.notes;return d})
}
function cookieHeader(token){return 'terrenca='+token+'; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=86400'}
async function sessionInfo(db,s){
 const brand=await getRow(db,s,'settings','brand');
 const org=s.workspace.startsWith('org_')?await stmt(db,'SELECT slug FROM organizations WHERE id=?',s.workspace).first():null;
 return {slug:org?.slug||'',role:s.role,tenant:s.tenant,workspace:s.workspace,preview:s.workspace==='__template__',mode:s.workspace.startsWith('org_')?'real':'demo',brand:JSON.parse(brand.data),roles:ROLES,stages:STAGES};
}
async function safeRows(db,s){
 const rows=(await stmt(db,'SELECT * FROM records WHERE workspace=? AND tenant=? ORDER BY kind,id',s.workspace,s.tenant).all()).results;
 return rows.filter(r=>visible(s,r)).map(r=>{
  const d=unpack(r);
  delete d.documentKey;
  if(r.kind==='property'&&['cliente','dono'].includes(s.role)){delete d.address;delete d.minPrice;delete d.notes}
  if(s.role==='dono'){delete d.client;if(r.kind==='proposal'){delete d.assigned;delete d.notes}}
  return d
 })
}
function textValue(v,max=250){return typeof v==='string'?v.trim().slice(0,max):''}
function numberValue(v,min=0,max=1e12){const n=Number(v);return Number.isFinite(n)&&n>=min&&n<=max?n:null}
async function cleanupExpired(db,bucket){
 const expired=(await stmt(db,'SELECT token_hash,workspace FROM sessions WHERE expires<? LIMIT 3',Date.now()).all()).results;
 for(const s of expired){
  if(!s.workspace.startsWith('org_')){
   const docs=(await stmt(db,"SELECT data FROM records WHERE workspace=? AND kind='document'",s.workspace).all()).results;
   const keys=docs.map(r=>JSON.parse(r.data).documentKey).filter(Boolean);
   for(let i=0;i<keys.length;i+=100)await bucket.delete(keys.slice(i,i+100));
   await db.batch([stmt(db,'DELETE FROM records WHERE workspace=?',s.workspace),stmt(db,'DELETE FROM reservations WHERE workspace=?',s.workspace)])
  }
  await db.batch([stmt(db,'DELETE FROM account_sessions WHERE token_hash=?',s.token_hash),stmt(db,'DELETE FROM sessions WHERE token_hash=?',s.token_hash)])
 }
 await stmt(db,'DELETE FROM rate_limits WHERE expires<?',Date.now()).run()
}
async function makeSession(req,env){
 const db=env.DB, token=uid()+uid(), workspace=uid();
 const ip=await hash((req.headers.get('CF-Connecting-IP')||'local')+'terrenca');
 const limit=await stmt(db,'INSERT INTO rate_limits(key,count,expires) VALUES(?,1,?) ON CONFLICT(key) DO UPDATE SET count=CASE WHEN expires<? THEN 1 ELSE count+1 END, expires=CASE WHEN expires<? THEN excluded.expires ELSE expires END RETURNING count',ip,Date.now()+3600000,Date.now(),Date.now()).first();
 if(limit.count>25)fail('Limite de ambientes de demonstração atingido. Tente mais tarde.',429);
 await cloneTemplate(db,workspace);
 const s={workspace,tenant:'A',role:'visitante'};
 await stmt(db,'INSERT INTO sessions VALUES(?,?,?,?,?)',await hash(token),workspace,'A','visitante',Date.now()+86400000).run();
 return json(await sessionInfo(db,s),200,{'set-cookie':cookieHeader(token)})
}
async function mutate(req,env,s,body){
 const db=env.DB, k=textValue(body.kind,30), id=textValue(body.id,80), action=textValue(body.action,30);
 if(!KINDS.includes(k)||['audit','settings','reservation'].includes(k))fail('Recurso inválido.');
 allowWrite(s,k);
 const draftKey=typeof body.draftKey==='string'&&/^draft-[a-f0-9-]{36}$/.test(body.draftKey)?body.draftKey:'';
 if(!id&&draftKey&&await getRow(db,s,k,draftKey))return json({ok:true,id:draftKey});
 const old=id?await getRow(db,s,k,id):null;
 if(id&&(!old||!visible(s,old)))fail('Registro indisponível.',404);
 if(action==='delete'){
  if(!['plataforma','proprietario','gerente'].includes(s.role))fail('Sem permissão.',403);
  if(['property','owner','lead','opportunity','proposal','contract'].includes(k))fail('Arquive o registro pelo status para preservar o histórico.');
  await stmt(db,'DELETE FROM records WHERE workspace=? AND tenant=? AND kind=? AND id=?',s.workspace,s.tenant,k,id).run();
  await audit(db,s,'Exclusão',k,id);return json({ok:true})
 }
 const data=old?JSON.parse(old.data):{};
 const incoming=body.data||{};
 const permitted=['title','name','description','email','phone','city','neighborhood','address','type','purpose','category','property','region','origin','next','due','date','duration','feedback','value','price','area','rooms','suites','baths','parking','budget','location','notes','reason','enabled','hours','target','achieved','rate','amount','volume','floor','floors','units','towers','commissionRate','published','publicLocation','amenities','image','gallery','stage','validUntil','review','distribution','responseHours','primary','plan','active','available','role','latitude','longitude','message','status','start','end','channel','selection','preferences','months','system'];
 for(const key of permitted){
  const val=incoming[key];
  if(typeof val==='string')data[key]=textValue(val,key==='description'||key==='notes'||key==='message'?4000:500);
  else if(typeof val==='number'&&Number.isFinite(val))data[key]=val;
  else if(typeof val==='boolean')data[key]=val;
  else if(['amenities','gallery','selection'].includes(key)&&Array.isArray(val))data[key]=val.slice(0,30).filter(x=>typeof x==='string').map(x=>x.slice(0,300))
 }
 if(k==='selection'&&!Array.isArray(data.selection))fail('Selecione imóveis válidos.');
 if(k==='selection'&&Array.isArray(data.selection)){
  for(const id of data.selection){const p=await getRow(db,s,'property',id);if(!p||!visible(s,p))fail('Imóvel da seleção indisponível.')}
 }
 if(k==='development'&&data.image&&!/^\/assets\/property-\d{2,3}\.(?:avif|webp)$/.test(data.image))fail('Imagem de empreendimento inválida.');
 if(k==='property'){
  if(!data.title||numberValue(data.price)===null)fail('Informe título e preço válidos.');
  if(data.image&&!/^\/assets\/property-\d{2,3}\.(?:avif|webp)$/.test(data.image)&&!/^\/api\/media\/[a-f0-9-]+$/.test(data.image))fail('Imagem inválida.');
 }
 if(['lead','owner','team'].includes(k)&&!data.name)fail('Informe o nome.');
 if(k==='visit'){
  const p=await getRow(db,s,'property',data.property||'');if(!p||p.status==='Arquivado')fail('Imóvel indisponível.');
  if(!data.date||!Number.isFinite(Date.parse(data.date)))fail('Informe uma data válida.');
 }
 let assigned=old?.assigned||s.subject||(s.workspace.startsWith('org_')?'':BROKER), owner=old?.owner||'',client=old?.client||'',parent=old?.parent||'';
 if(['plataforma','proprietario','gerente'].includes(s.role)){
  if(body.assigned){const b=await getRow(db,s,'team',textValue(body.assigned,80));if(!b)fail('Corretor inválido.');assigned=b.assigned||b.id}
  if(body.owner){const o=await getRow(db,s,'owner',textValue(body.owner,80));if(!o)fail('Proprietário inválido.');owner=o.id}
  if(body.client){const c=await getRow(db,s,'lead',textValue(body.client,80));if(!c)fail('Interessado inválido.');client=c.id}
 } 
 if(s.role==='dono')owner=s.subject||OWNER;
 if(s.role==='cliente')client=s.subject||CLIENT;
 if(data.property){
  const p=await getRow(db,s,'property',data.property);if(!p)fail('Imóvel não encontrado.');
  if(s.role==='cliente'&&(p.status!=='Disponível'||!JSON.parse(p.data).published))fail('Imóvel indisponível.',403);
  if(s.role==='dono'&&p.owner!==(s.subject||OWNER))fail('Imóvel indisponível.',403);
  parent=p.id;owner=p.owner;
  if(!old&&!body.assigned)assigned=p.assigned||assigned;
 }
 const allowedStatus=['Disponível','Em captação','Aguardando documentação','Em avaliação','Aguardando aprovação','Em negociação','Reservado','Vendido','Alugado','Temporariamente indisponível','Arquivado','Novo','Qualificado','Pendente','Ativo','Inativo','Confirmada','Realizada','Cancelada','Solicitada','Reagendada','Apresentada','Aceita','Recusada','Em análise','Rascunho','Contraproposta recebida','Em preparação','Concluído','Prevista','Recebida','Paga','Em uso','Em revisão','Aprovado','Rejeitado','Pendente','Ativa','Disponível','Nova solicitação','Rejeitado','Inativo','Confirmado',...STAGES];
 let status=textValue(body.status,80)||old?.status||({property:'Em captação',visit:'Solicitada',proposal:'Apresentada',lead:'Novo',opportunity:'Novo lead',document:'Pendente'}[k]||'Ativo');
 if(!allowedStatus.includes(status))fail('Situação inválida.');
 if(k==='opportunity'){
  if(!STAGES.includes(status))fail('Etapa inválida.');
  if(status==='Negócio fechado'&&old?.status!=='Negócio fechado')fail('Use a conclusão de negócio para registrar contrato e comissão.');
  data.stage=status;
  if(!['Negócio fechado','Negócio perdido'].includes(status)&&(!data.next||!data.due))fail('Informe próxima ação e prazo.');
 }
 if(['dono','cliente'].includes(s.role)&&old&&k==='proposal'){
  const permittedStatus=['Aceita','Recusada','Contraproposta recebida'];
  if(!permittedStatus.includes(status))fail('Decisão inválida.');
  for(const key of Object.keys(data))delete data[key];
  Object.assign(data,JSON.parse(old.data));
  if(status==='Contraproposta recebida'){
   const value=numberValue(incoming.value,1);if(value===null)fail('Informe o valor da contraproposta.');
   data.versions=[...(data.versions||[]),{value:data.value,date:now(),status:old.status}];data.value=value;
  }
 }
 if(k==='proposal'&&old&&!['dono','cliente'].includes(s.role)&&incoming.value!==undefined&&Number(incoming.value)!==JSON.parse(old.data).value){
  const prev=JSON.parse(old.data);data.versions=[...(prev.versions||[]),{value:prev.value,date:now(),status:old.status}]
 }
 const rid=id||draftKey||uid();
 if(k==='visit'&&['Confirmada','Solicitada'].includes(status)){
  const visits=(await stmt(db,"SELECT * FROM records WHERE workspace=? AND tenant=? AND kind='visit' AND status IN ('Confirmada','Solicitada')",s.workspace,s.tenant).all()).results;
  const start=Date.parse(data.date),end=start+(numberValue(data.duration,1,480)||60)*60000;
  if(visits.some(r=>{if(r.id===rid)return false;const v=JSON.parse(r.data),vs=Date.parse(v.date);return (r.assigned===assigned||v.property===data.property)&&start<vs+(v.duration||60)*60000&&end>vs}))fail('Conflito de horário para o corretor ou imóvel.',409)
 }
 if(k==='commission'){
  const volume=numberValue(data.volume),rate=numberValue(data.rate,0,100);
  if(volume===null||rate===null)fail('Informe volume e percentual.');
  data.amount=Math.round(volume*rate)/100;data.brokerShare=Math.round(data.amount*.4*100)/100;data.agencyShare=data.amount-data.brokerShare;
  if(old&&old.status==='Paga'&&status==='Paga')fail('Repasse já registrado.',409)
 }
 if(k==='team'&&!old)assigned=rid;
 const query=old?stmt(db,'UPDATE records SET status=?,assigned=?,owner=?,client=?,parent=?,data=?,updated=? WHERE workspace=? AND tenant=? AND kind=? AND id=?',status,assigned,owner,client,parent,JSON.stringify(data),now(),s.workspace,s.tenant,k,rid):insert(db,s.workspace,s.tenant,k,rid,data,status,assigned,owner,client,parent);
 if(k==='proposal'&&status==='Aceita'&&old?.status!=='Aceita'&&data.property){
  // Unique database key protects against concurrent exclusive reservations.
  const expires=Date.now()+48*3600000;
  await stmt(db,'DELETE FROM reservations WHERE workspace=? AND tenant=? AND expires<?',s.workspace,s.tenant,Date.now()).run();
  const p=await getRow(db,s,'property',data.property);
  if(!p||['Vendido','Alugado','Arquivado'].includes(p.status))fail('Imóvel indisponível.',409);
  try{
   await db.batch([stmt(db,'INSERT INTO reservations VALUES(?,?,?,?,?)',s.workspace,s.tenant,data.property,rid,expires),query,insert(db,s.workspace,s.tenant,'reservation',rid,{title:'Reserva · '+data.property,property:data.property,validUntil:new Date(expires).toISOString()},'Reservado',assigned,owner,client,data.property),stmt(db,"UPDATE records SET status='Reservado',updated=? WHERE workspace=? AND tenant=? AND kind='property' AND id=?",now(),s.workspace,s.tenant,data.property)]);
  }catch{fail('O imóvel já possui uma reserva ativa.',409)}
 }else await query.run();
 await audit(db,s,old?'Alteração':'Criação',k,rid);
 if(k==='opportunity'&&old&&old.assigned!==assigned)await audit(db,s,'Redistribuição',k,rid);
 return json({ok:true,id:rid})
}
async function publicLead(req,env,s,b){
 const db=env.DB, name=textValue(b.name,100),email=textValue(b.email,150),phone=textValue(b.phone,30);
 if(!name||(!email&&!phone))fail('Informe nome e um contato.');
 const p=b.property?await getRow(db,s,'property',textValue(b.property,80)):null;
 if(b.property&&(!p||p.status!=='Disponível'||!JSON.parse(p.data).published))fail('Imóvel indisponível.');
 const leads=(await stmt(db,"SELECT * FROM records WHERE workspace=? AND tenant=? AND kind='lead'",s.workspace,s.tenant).all()).results;
 const existing=leads.find(r=>{const d=JSON.parse(r.data);return email&&d.email?.toLowerCase()===email.toLowerCase()||phone&&d.phone===phone});
 const id=existing?.id||uid();
 const team=(await stmt(db,"SELECT * FROM records WHERE workspace=? AND tenant=? AND kind='team' ORDER BY id",s.workspace,s.tenant).all()).results.filter(r=>{const d=JSON.parse(r.data);return d.available&&(!s.workspace.startsWith('org_')||d.role==='corretor')});
 const brand=JSON.parse((await getRow(db,s,'settings','brand')).data);
 let assigned=team[leads.length%Math.max(team.length,1)]?.assigned||BROKER;
 if(brand.distribution==='Menor carteira'&&team.length){
  const counts=(await stmt(db,"SELECT assigned,COUNT(*) AS n FROM records WHERE workspace=? AND tenant=? AND kind='opportunity' AND status NOT IN ('Negócio fechado','Negócio perdido') GROUP BY assigned",s.workspace,s.tenant).all()).results;
  assigned=[...team].sort((a,b)=>(counts.find(c=>c.assigned===a.assigned)?.n||0)-(counts.find(c=>c.assigned===b.assigned)?.n||0))[0].assigned;
 }else if(brand.distribution==='Região'&&p){
  assigned=team.find(t=>JSON.parse(t.data).region===JSON.parse(p.data).neighborhood)?.assigned||assigned;
 }
 const lead=existing?null:insert(db,s.workspace,s.tenant,'lead',id,{name,email,phone,origin:'Portal',purpose:p?JSON.parse(p.data).purpose:textValue(b.purpose)||'Venda',budget:numberValue(b.budget)||0,region:textValue(b.region),createdAt:now()},'Novo',assigned,'',id);
 const opp=insert(db,s.workspace,s.tenant,'opportunity',uid(),{title:name,name,property:p?.id||'',next:'Realizar primeiro contato',due:new Date(Date.now()+7200000).toISOString(),value:p?JSON.parse(p.data).price:0,stage:'Novo lead'},'Novo lead',assigned,p?.owner||'',id,p?.id||'');
 const notification=insert(db,s.workspace,s.tenant,'notification',uid(),{title:'Novo atendimento recebido',message:name},'Pendente',assigned,'',id);
 const extra=[];
 if(b.type==='visit'&&p){
  const date=textValue(b.date);if(!Number.isFinite(Date.parse(date)))fail('Data de visita inválida.');
  extra.push(insert(db,s.workspace,s.tenant,'visit',uid(),{title:'Visita solicitada · '+name,property:p.id,date:new Date(date).toISOString(),duration:60},'Solicitada',assigned,p.owner,id,p.id));
 }
 if(b.type==='capture')extra.push(insert(db,s.workspace,s.tenant,'capture',uid(),{title:'Solicitação de avaliação · '+name,description:'Tipo: '+textValue(b.region),value:numberValue(b.budget)||0},'Nova solicitação',assigned,'',id));
 await db.batch([...(lead?[lead]:[]),...(b.type==='capture'?[]:[opp]),notification,...extra]);return json({ok:true})
}
async function fileRoute(req,env,s,id){
 const db=env.DB,doc=await getRow(db,s,'document',id);
 if(!doc||!visible(s,doc))fail('Arquivo indisponível.',404);
 const d=JSON.parse(doc.data);if(!d.documentKey)fail('Arquivo demonstrativo sem anexo.',404);
 const obj=await env.BUCKET.get(d.documentKey);if(!obj)fail('Arquivo não encontrado.',404);
 await audit(db,s,'Download','document',id);
 return new Response(obj.body,{headers:{'content-type':d.mime||'application/octet-stream','content-disposition':'attachment; filename="documento"','cache-control':'no-store','x-content-type-options':'nosniff'}})
}
async function reservationAction(env,s,b){
 if(!['plataforma','proprietario','gerente'].includes(s.role))fail('Sem permissão.',403);
 const r=await getRow(env.DB,s,'reservation',textValue(b.id,80));if(!r)fail('Reserva não encontrada.',404);
 const d=JSON.parse(r.data);
 await env.DB.batch([
  stmt(env.DB,'DELETE FROM reservations WHERE workspace=? AND tenant=? AND id=?',s.workspace,s.tenant,r.id),
  stmt(env.DB,"UPDATE records SET status='Cancelada',updated=? WHERE workspace=? AND tenant=? AND kind='reservation' AND id=?",now(),s.workspace,s.tenant,r.id),
  stmt(env.DB,"UPDATE records SET status='Disponível',updated=? WHERE workspace=? AND tenant=? AND kind='property' AND id=? AND status='Reservado'",now(),s.workspace,s.tenant,d.property)
 ]);
 await audit(env.DB,s,'Cancelamento de reserva','reservation',r.id);return json({ok:true})
}
async function closeDeal(env,s,b){
 if(!['plataforma','proprietario','gerente'].includes(s.role))fail('Sem permissão.',403);
 const db=env.DB,opp=await getRow(db,s,'opportunity',textValue(b.id,80));
 if(!opp||opp.status==='Negócio fechado')fail('Negociação indisponível.',409);
 const d=JSON.parse(opp.data),property=d.property||opp.parent,p=await getRow(db,s,'property',property);
 if(!p||p.status!=='Reservado')fail('É necessária uma reserva ativa.',409);
 const related=(await stmt(db,"SELECT * FROM records WHERE workspace=? AND tenant=? AND parent=? AND kind IN ('proposal','contract')",s.workspace,s.tenant,property).all()).results;
 const proposal=related.find(r=>r.kind==='proposal'&&r.status==='Aceita'&&r.client===opp.client);
 const contract=related.find(r=>r.kind==='contract'&&r.status==='Concluído'&&r.client===opp.client);
 if(!proposal||!contract||b.confirmed!==true)fail('Confirme a documentação e registre proposta aceita e contrato concluído.',409);
 const pd=JSON.parse(p.data),value=numberValue(JSON.parse(proposal.data).value,1),rate=numberValue(pd.commissionRate,0,100)??5;
 if(value===null)fail('Valor da proposta inválido.');
 const amount=Math.round(value*rate)/100,brokerShare=Math.round(amount*.4*100)/100,finalStatus=pd.purpose==='Aluguel'?'Alugado':'Vendido';
 try{await db.batch([
  insert(db,s.workspace,s.tenant,'commission','commission-'+opp.id,{title:'Comissão · '+opp.id,volume:value,rate,amount,brokerShare,agencyShare:amount-brokerShare},'Prevista',opp.assigned,opp.owner,opp.client,property),
  stmt(db,"UPDATE records SET status='Negócio fechado',data=?,updated=? WHERE workspace=? AND tenant=? AND kind='opportunity' AND id=?",JSON.stringify({...d,stage:'Negócio fechado'}),now(),s.workspace,s.tenant,opp.id),
  stmt(db,"UPDATE records SET status=?,updated=? WHERE workspace=? AND tenant=? AND kind='property' AND id=?",finalStatus,now(),s.workspace,s.tenant,property),
  stmt(db,'DELETE FROM reservations WHERE workspace=? AND tenant=? AND property=?',s.workspace,s.tenant,property),
  stmt(db,"UPDATE records SET status='Concluído',updated=? WHERE workspace=? AND tenant=? AND kind='reservation' AND parent=?",now(),s.workspace,s.tenant,property)
 ])}catch{fail('A negociação já foi concluída ou está em atualização.',409)}
 await audit(db,s,'Conclusão','opportunity',opp.id);return json({ok:true,amount})
}
async function unitAction(env,s,b){
 if(!['plataforma','proprietario','gerente','corretor'].includes(s.role))fail('Sem permissão.',403);
 const r=await getRow(env.DB,s,'unit',textValue(b.id,80));if(!r)fail('Unidade não encontrada.',404);
 const reserve=b.action==='reserve',release=b.action==='release';
 if(!reserve&&!release)fail('Ação inválida.');
 const d=JSON.parse(r.data),status=reserve?'Reservada':'Disponível',expected=reserve?'Disponível':'Reservada';
 d.reserveUntil=reserve?new Date(Date.now()+48*3600000).toISOString():null;
 const changed=await stmt(env.DB,"UPDATE records SET status=?,data=?,updated=? WHERE workspace=? AND tenant=? AND kind='unit' AND id=? AND status=? RETURNING id",status,JSON.stringify(d),now(),s.workspace,s.tenant,r.id,expected).first();
 if(!changed)fail('A situação da unidade foi alterada. Atualize a tela.',409);
 await audit(env.DB,s,reserve?'Reserva de unidade':'Liberação de unidade','unit',r.id);return json({ok:true})
}
async function mediaRoute(env,s,id){
 const r=await getRow(env.DB,s,'document',id);if(!r)fail('Imagem indisponível.',404);
 const d=JSON.parse(r.data),p=await getRow(env.DB,s,'property',r.parent);
 const publicImage=p&&p.status==='Disponível'&&JSON.parse(p.data).published;
 if(d.category!=='Foto do imóvel'||(!publicImage&&!visible(s,r)))fail('Imagem indisponível.',404);
 const obj=await env.BUCKET.get(d.documentKey);if(!obj)fail('Imagem indisponível.',404);
 return new Response(obj.body,{headers:{'content-type':d.mime,'cache-control':'no-store','x-content-type-options':'nosniff'}})
}
async function uploadMedia(req,env,s){
 if(!['plataforma','proprietario','gerente','corretor','captador'].includes(s.role))fail('Sem permissão.',403);
 const f=await req.formData(),file=f.get('file'),p=await getRow(env.DB,s,'property',textValue(f.get('property'),80));
 if(!p||!visible(s,p)||!file||typeof file.arrayBuffer!=='function'||file.size>5*1024*1024||!['image/jpeg','image/png','image/webp'].includes(file.type))fail('Selecione imóvel e imagem válida de até 5 MB.');
 const bytes=new Uint8Array(await file.arrayBuffer()),m=Array.from(bytes.slice(0,12));
 const valid=file.type==='image/png'?m[0]===137&&m[1]===80&&m[2]===78&&m[3]===71:file.type==='image/jpeg'?m[0]===255&&m[1]===216&&m[2]===255:String.fromCharCode(...m.slice(0,4))==='RIFF'&&String.fromCharCode(...m.slice(8,12))==='WEBP';
 if(!valid)fail('Conteúdo de imagem inválido.');
 const id=uid(),key=s.workspace+'/'+s.tenant+'/'+id,d=JSON.parse(p.data),url='/api/media/'+id;
 await env.BUCKET.put(key,bytes,{httpMetadata:{contentType:file.type}});
 d.gallery=[...(d.gallery||[]),url].slice(-30);if(f.get('principal')==='on')d.image=url;
 try{await env.DB.batch([insert(env.DB,s.workspace,s.tenant,'document',id,{title:textValue(file.name,120),category:'Foto do imóvel',documentKey:key,mime:file.type,size:file.size},'Aprovado',p.assigned,p.owner,'',p.id),stmt(env.DB,"UPDATE records SET data=?,updated=? WHERE workspace=? AND tenant=? AND kind='property' AND id=?",JSON.stringify(d),now(),s.workspace,s.tenant,p.id)])}
 catch(e){await env.BUCKET.delete(key);throw e}
 await audit(env.DB,s,'Upload de imagem','property',p.id);return json({ok:true,id})
}
async function upload(req,env,s){
 if(!WRITE[s.role]?.includes('document'))fail('Sem permissão.',403);
 const form=await req.formData(),file=form.get('file');
 if(!file||typeof file.arrayBuffer!=='function'||file.size>5*1024*1024||!['application/pdf','image/jpeg','image/png','image/webp'].includes(file.type))fail('Envie PDF ou imagem de até 5 MB.');
 const bytes=new Uint8Array(await file.arrayBuffer()),magic=Array.from(bytes.slice(0,12));
 const valid=file.type==='application/pdf'?String.fromCharCode(...magic.slice(0,5))==='%PDF-':file.type==='image/png'?magic[0]===137&&magic[1]===80&&magic[2]===78&&magic[3]===71:file.type==='image/jpeg'?magic[0]===255&&magic[1]===216&&magic[2]===255:String.fromCharCode(...magic.slice(0,4))==='RIFF'&&String.fromCharCode(...magic.slice(8,12))==='WEBP';
 if(!valid)fail('Conteúdo do arquivo inválido.');
 const id=uid(),key=s.workspace+'/'+s.tenant+'/'+id;
 await env.BUCKET.put(key,bytes,{httpMetadata:{contentType:file.type}});
 const owner=s.role==='dono'?(s.subject||OWNER):'',client=s.role==='cliente'?(s.subject||CLIENT):'',assigned=s.subject||BROKER;
 await insert(env.DB,s.workspace,s.tenant,'document',id,{title:textValue(file.name,120),fileName:textValue(file.name,120),documentKey:key,mime:file.type,size:file.size,category:'Anexo'},'Pendente',assigned,owner,client).run();
 await audit(env.DB,s,'Upload','document',id);return json({ok:true,id})
}
function staticAsset(path){
 if(typeof ASSETS==='undefined')return null;
 const a=ASSETS[path]||ASSETS[path.replace(/\.webp$/ ,'.avif')];if(!a)return null;
 const binary=atob(a.base64),bytes=Uint8Array.from(binary,c=>c.charCodeAt(0));
 return new Response(bytes,{headers:{'content-type':a.type,'cache-control':path.startsWith('/assets/')?'public, max-age=86400':'no-cache','x-content-type-options':'nosniff','referrer-policy':'same-origin','content-security-policy':"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob:; connect-src 'self'; worker-src 'self'; manifest-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'"}})
}
export default {async fetch(req,env,ctx){
 try{
  const url=new URL(req.url),path=url.pathname,method=req.method;
  if(path.startsWith('/imovel/')&&method==='GET'&&typeof ASSETS!=='undefined'){
   const s=await auth(req,env.DB),id=path.split('/')[2],p=s?await getRow(env.DB,s,'property',id):null;
   const page=staticAsset('/index.html');
   if(p&&p.status==='Disponível'&&JSON.parse(p.data).published){
    const d=JSON.parse(p.data),safe=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    const html=(await page.text()).replace(/<title>.*?<\/title>/,'<title>'+safe(d.title)+' | Terrença</title>').replace(/<meta name="description" content="[^"]*">/,'<meta name="description" content="'+safe(d.description)+'">');
    return new Response(html,{headers:page.headers})
   }
   return page
  }
  if(!path.startsWith('/api/'))return staticAsset(path==='/'||path.startsWith('/imovel/')?'/index.html':path)||new Response('Not found',{status:404});
  if(method!=='GET'&&method!=='POST')fail('Método inválido.',405);
  if(method==='POST'){
   const origin=req.headers.get('origin');if(!origin||origin!==(env.PUBLIC_ORIGIN||url.origin))fail('Origem inválida.',403);
   if(Number(req.headers.get('content-length')||0)>6*1024*1024)fail('Arquivo muito grande.',413)
  }
  if(method==='POST'&&path==='/api/register')return await registerOrg(req,env,await req.json());
  if(method==='POST'&&path==='/api/login')return await realLogin(req,env,await req.json());
  if(method==='POST'&&path==='/api/portal-session')return await portalSession(req,env,await req.json());
  if(method==='POST'&&path==='/api/logout'){
   const token=(req.headers.get('cookie')||'').match(/(?:^|;\s*)terrenca=([a-f0-9-]+)/)?.[1];
   if(token){const h=await hash(token);await env.DB.batch([stmt(env.DB,'DELETE FROM account_sessions WHERE token_hash=?',h),stmt(env.DB,'DELETE FROM sessions WHERE token_hash=?',h)])}
   return json({ok:true},200,{'set-cookie':'terrenca=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0'})
  }
  let s=await auth(req,env.DB);
  if(path==='/api/bootstrap'&&method==='POST'&&!s){
   if(ctx?.waitUntil)ctx.waitUntil(cleanupExpired(env.DB,env.BUCKET).catch(()=>{}));
   return await makeSession(req,env)
  }
  if(!s&&method==='GET'&&['/api/session','/api/public','/api/showcase'].includes(path))s={workspace:'__template__',tenant:'A',role:'visitante',preview:true};
  if(!s)fail('Sessão expirada. Recarregue a página.',401);
  if(s.workspace!=='__template__'&&['/api/records','/api/public','/api/session'].includes(path))await maintenance(env.DB,s);
  if(path==='/api/session'&&method==='GET')return json(await sessionInfo(env.DB,s));
  if(path==='/api/accounts'&&method==='POST')return await createAccount(req,env,s,await req.json());
  if(path==='/api/accounts'&&method==='GET'){
   if(!s.workspace.startsWith('org_')||s.role!=='proprietario')fail('Sem permissão.',403);
   return json((await stmt(env.DB,'SELECT id,email,role,subject,active FROM accounts WHERE workspace=?',s.workspace).all()).results)
  }
  if(path==='/api/switch'&&method==='POST'){
   if(s.workspace.startsWith('org_'))fail('Saia da conta para trocar de acesso.',403);
   const b=await req.json(),role=textValue(b.role,30),tenant=textValue(b.tenant,1);
   if(!ROLES.includes(role)&&role!=='visitante'||!['A','B'].includes(tenant))fail('Perfil inválido.');
   if(role!=='visitante'){
    const account=demoAccount(role,tenant);
    if(textValue(b.email,150).toLowerCase()!==account.email||b.password!==account.password)fail('Credenciais de demonstração inválidas. Selecione o perfil novamente.',401);
   }
   const token=(req.headers.get('cookie')||'').match(/(?:^|;\s*)terrenca=([a-f0-9-]+)/)?.[1];
   await stmt(env.DB,'UPDATE sessions SET tenant=?,role=? WHERE token_hash=?',tenant,role,await hash(token)).run();
   s={...s,tenant,role};return json(await sessionInfo(env.DB,s))
  }
  if(path==='/api/automation-run'&&method==='POST'){
   if(!['plataforma','proprietario','gerente'].includes(s.role))fail('Sem permissão.',403);
   const b=await req.json(),r=await getRow(env.DB,s,'automation',textValue(b.id,80));
   if(!r||r.id!=='auto1')fail('Automação indisponível.',404);
   const count=async()=>Number((await stmt(env.DB,"SELECT COUNT(*) AS n FROM records WHERE workspace=? AND tenant=? AND kind='notification'",s.workspace,s.tenant).first()).n);
   const before=await count();await followups(env.DB,s);const created=Math.max(0,await count()-before);
   await audit(env.DB,s,'Verificação manual','automation',r.id);return json({ok:true,created})
  }
  if(path==='/api/notification-read'&&method==='POST'){
   const b=await req.json(),r=await getRow(env.DB,s,'notification',textValue(b.id,80));
   if(!r||!visible(s,r))fail('Notificação indisponível.',404);
   await stmt(env.DB,"UPDATE records SET status='Recebida',updated=? WHERE workspace=? AND tenant=? AND kind='notification' AND id=?",now(),s.workspace,s.tenant,r.id).run();
   return json({ok:true})
  }
  if(path==='/api/settings'&&method==='POST'){
   if(!['plataforma','proprietario'].includes(s.role))fail('Sem permissão.',403);
   const b=await req.json(),old=await getRow(env.DB,s,'settings','brand'),d=JSON.parse(old.data);
   if(!textValue(b.name,100)||!/^#[0-9a-fA-F]{6}$/.test(b.primary||''))fail('Nome ou cor inválidos.');
   Object.assign(d,{name:textValue(b.name,100),primary:b.primary,description:textValue(b.description,1000),distribution:['Rodízio','Manual','Região','Menor carteira'].includes(b.distribution)?b.distribution:'Rodízio'});
   await stmt(env.DB,"UPDATE records SET data=?,updated=? WHERE workspace=? AND tenant=? AND kind='settings' AND id='brand'",JSON.stringify(d),now(),s.workspace,s.tenant).run();
   await audit(env.DB,s,'Configuração','settings','brand');return json({ok:true})
  }
  if(path==='/api/reset'&&method==='POST'){
   if(s.workspace.startsWith('org_'))fail('Restauração disponível apenas na demonstração.',403);
   await env.DB.batch([stmt(env.DB,'DELETE FROM records WHERE workspace=?',s.workspace),stmt(env.DB,'DELETE FROM reservations WHERE workspace=?',s.workspace)]);
   await cloneTemplate(env.DB,s.workspace);return json({ok:true})
  }
  if(path==='/api/public'&&method==='GET')return json(await publicRows(env.DB,s));
  if(path==='/api/showcase'&&method==='GET'){
   const list=(await stmt(env.DB,"SELECT * FROM records WHERE workspace=? AND tenant=? AND kind IN ('team','development')",s.workspace,s.tenant).all()).results;
   return json(list.map(r=>{const d=JSON.parse(r.data);return r.kind==='team'?{kind:r.kind,name:d.name,region:d.region}:{kind:r.kind,title:d.title,location:d.location,image:d.image}}))
  }
  if(path==='/api/records'&&method==='GET'){
   if(s.role==='visitante')fail('Selecione um perfil de demonstração.',403);
   await followups(env.DB,s);
   return json(await safeRows(env.DB,s))
  }
  if(path==='/api/mutate'&&method==='POST')return await mutate(req,env,s,await req.json());
  if(path==='/api/lead'&&method==='POST')return await publicLead(req,env,s,await req.json());
  if(path==='/api/upload'&&method==='POST')return await upload(req,env,s);
  if(path==='/api/media-upload'&&method==='POST')return await uploadMedia(req,env,s);
  if(path.startsWith('/api/media/')&&method==='GET')return await mediaRoute(env,s,path.split('/').pop());
  if(path==='/api/reservation-action'&&method==='POST')return await reservationAction(env,s,await req.json());
  if(path==='/api/close-deal'&&method==='POST')return await closeDeal(env,s,await req.json());
  if(path==='/api/unit-action'&&method==='POST')return await unitAction(env,s,await req.json());
  if(path==='/api/assistant-log'&&method==='POST'){
   const b=await req.json(),intent=textValue(b.intent,40);
   if(!['busca','visitas','atendimentos','propostas','comissoes','mensagem'].includes(intent))fail('Intenção inválida.');
   await audit(env.DB,s,'Consulta do assistente',intent,'');return json({ok:true})
  }
  if(path.startsWith('/api/file/')&&method==='GET')return await fileRoute(req,env,s,path.split('/').pop());
  fail('Rota não encontrada.',404)
 }catch(e){return json({error:e.status?e.message:'Não foi possível concluir a operação.'},e.status||500)}
}};
