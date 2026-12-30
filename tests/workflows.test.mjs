import test from 'node:test';
import assert from 'node:assert/strict';
import {localDatabase} from '../scripts/local-db.mjs';
import worker from '../dist/server/index.js';
function client(env){
 let cookie='';
 return async (path,body,extra={})=>{
  if(path==='switch'&&body?.role&&body.role!=='visitante'&&!('email' in body)){
   body={...body,email:body.role+'@'+(body.tenant==='A'?'atlantica':'marealta')+'.terrenca.example',password:'Terrenca@Demo2026'};
  }
  const res=await worker.fetch(new Request('https://example.test/api/'+path,{method:body===undefined?'GET':'POST',headers:{...(cookie?{cookie}:{}),...(body===undefined?{}:{origin:'https://example.test','content-type':'application/json'}),...extra},...(body===undefined?{}:{body:JSON.stringify(body)})}),env);
  if(res.headers.get('set-cookie'))cookie=res.headers.get('set-cookie').split(';')[0];
  return {status:res.status,data:await res.json()};
 }
}
test('Portal, negociação, perfis e isolamento entre visitantes e empresas',async()=>{
 const DB=localDatabase(),env={DB,BUCKET:{}},a=client(env),b=client(env);
 assert.equal((await a('bootstrap',{})).status,200);
 assert.equal((await b('bootstrap',{})).status,200);
 const catalog=await a('public');assert.ok(catalog.data.length>50);assert.ok(catalog.data.every(p=>!('address'in p)));
 assert.equal((await a('records')).status,403);
 const prop=catalog.data[0];
 assert.equal((await a('lead',{name:'Pessoa de teste',phone:'83999999999',property:prop.id,type:'visit',date:'2030-05-01T12:00:00Z'})).status,200);
 await a('switch',{tenant:'A',role:'proprietario'});await b('switch',{tenant:'A',role:'proprietario'});
 let rows=(await a('records')).data;
 assert.ok(rows.some(r=>r.kind==='lead'&&r.name==='Pessoa de teste'));
 assert.ok(!(await b('records')).data.some(r=>r.kind==='lead'&&r.name==='Pessoa de teste'));
 const p=rows.find(r=>r.kind==='proposal'&&r.status==='Apresentada');
 assert.equal((await a('mutate',{kind:'proposal',id:p.id,status:'Contraproposta recebida',data:{value:450000}})).status,200);
 assert.equal((await a('mutate',{kind:'proposal',id:p.id,status:'Aceita',data:{}})).status,200);
 rows=(await a('records')).data;assert.ok(rows.some(r=>r.kind==='reservation'&&r.property===p.property));
 assert.equal((await a('switch',{tenant:'B',role:'proprietario'})).status,200);
 assert.ok(!(await a('records')).data.some(r=>r.kind==='lead'&&r.name==='Pessoa de teste'));
 await a('switch',{tenant:'A',role:'corretor'});
 rows=(await a('records')).data;assert.ok(rows.filter(r=>r.kind==='opportunity').every(r=>r.assigned==='broker1'));
 assert.equal((await a('mutate',{kind:'finance',data:{title:'Não permitido'}})).status,403);
 await a('switch',{tenant:'A',role:'dono'});rows=(await a('records')).data;
 assert.ok(rows.filter(r=>r.kind==='property').every(r=>r.owner==='owner1'&&!('address'in r)));
 assert.equal((await a('settings',{name:'X',primary:'#123456'})).status,403);
 await a('switch',{tenant:'A',role:'cliente'});rows=(await a('records')).data;
 assert.ok(rows.filter(r=>r.kind==='proposal').every(r=>r.client==='lead1'));
 assert.equal((await a('mutate',{kind:'finance',data:{title:'Não permitido'}})).status,403);
 DB.close();
});
test('Rejeita gravação de outra origem',async()=>{
 const DB=localDatabase(),env={DB,BUCKET:{}};
 const res=await worker.fetch(new Request('https://example.test/api/bootstrap',{method:'POST',headers:{origin:'https://evil.test'},body:'{}'}),env);
 assert.equal(res.status,403);DB.close();
});
test('Compra, contraproposta, reserva exclusiva e fechamento com comissão',async()=>{
 const DB=localDatabase(),a=client({DB,BUCKET:{}});
 await a('bootstrap',{});await a('switch',{tenant:'A',role:'dono'});
 assert.equal((await a('mutate',{kind:'proposal',id:'proposal1',status:'Contraproposta recebida',data:{value:480000}})).status,200);
 await a('switch',{tenant:'A',role:'cliente'});
 assert.equal((await a('mutate',{kind:'proposal',id:'proposal1',status:'Contraproposta recebida',data:{value:470000}})).status,200);
 assert.equal((await a('mutate',{kind:'proposal',id:'proposal1',status:'Aceita',data:{}})).status,200);
 await a('switch',{tenant:'A',role:'proprietario'});
 assert.equal((await a('mutate',{kind:'proposal',status:'Aceita',data:{title:'Duplicada',property:'property1',value:470000},client:'lead1'})).status,409);
 assert.equal((await a('mutate',{kind:'contract',id:'contract1',status:'Concluído',data:{}})).status,200);
 const closed=await a('close-deal',{id:'opp1',confirmed:true});
 assert.equal(closed.status,200);assert.equal(closed.data.amount,23500);
 const rows=(await a('records')).data;
 assert.equal(rows.find(r=>r.kind==='property'&&r.id==='property1').status,'Vendido');
 const commission=rows.find(r=>r.kind==='commission'&&r.id==='commission-opp1');
 assert.equal(commission.brokerShare,9400);assert.equal(commission.agencyShare,14100);
 assert.equal((await a('close-deal',{id:'opp1',confirmed:true})).status,409);
 DB.close();
});
test('Captação publicada, redistribuição e reserva cancelada',async()=>{
 const DB=localDatabase(),a=client({DB,BUCKET:{}});
 await a('bootstrap',{});
 await a('lead',{name:'Captador Teste',phone:'83988887777',type:'capture',region:'Casa',budget:500000});
 await a('switch',{tenant:'A',role:'proprietario'});
 let rows=(await a('records')).data;assert.ok(rows.some(r=>r.kind==='capture'&&r.title.includes('Captador Teste')));
 const created=await a('mutate',{kind:'property',status:'Disponível',owner:'owner1',data:{title:'Casa nova',price:500000,published:true,type:'Casa',purpose:'Venda'}});
 assert.equal(created.status,200);assert.ok((await a('public')).data.some(p=>p.id===created.data.id));
 assert.equal((await a('mutate',{kind:'opportunity',id:'opp1',assigned:'broker2',data:{}})).status,200);
 await a('switch',{tenant:'A',role:'corretor'});
 assert.ok(!(await a('records')).data.some(r=>r.kind==='opportunity'&&r.id==='opp1'));
 await a('switch',{tenant:'A',role:'gerente'});rows=(await a('records')).data;
 const reservation=rows.find(r=>r.kind==='reservation');
 assert.equal((await a('reservation-action',{id:reservation.id})).status,200);
 assert.equal((await a('records')).data.find(r=>r.kind==='property'&&r.id===reservation.property).status,'Disponível');
 DB.close();
});
test('Rascunho idempotente, marca branca e acesso entre empresas',async()=>{
 const DB=localDatabase(),a=client({DB,BUCKET:{}});
 await a('bootstrap',{});await a('switch',{tenant:'A',role:'corretor'});
 const draftKey='draft-'+crypto.randomUUID(),body={kind:'property',draftKey,status:'Em captação',data:{title:'Rascunho de campo',price:300000,published:false}};
 const one=await a('mutate',body),two=await a('mutate',body);assert.equal(one.data.id,two.data.id);
 await a('switch',{tenant:'B',role:'proprietario'});
 assert.ok(!(await a('records')).data.some(r=>r.id===one.data.id));
 assert.equal((await a('settings',{name:'Marca B',primary:'#123456',description:'Teste',distribution:'Região'})).status,200);
 await a('switch',{tenant:'A',role:'proprietario'});assert.equal((await a('session')).data.brand.name,'Atlântica Imóveis');
 DB.close();
});
test('Entrada pública sem criar sessão ou copiar registros e acesso posterior ao painel',async()=>{
 const DB=localDatabase(),a=client({DB,BUCKET:{}});
 const before=(await DB.prepare('SELECT count(*) AS n FROM records').first()).n;
 const session=await a('session');assert.equal(session.status,200);assert.equal(session.data.preview,true);
 assert.ok((await a('public')).data.length>50);assert.equal((await a('showcase')).status,200);
 assert.equal((await DB.prepare('SELECT count(*) AS n FROM records').first()).n,before);
 assert.equal((await a('bootstrap',{})).status,200);
 assert.equal((await a('switch',{tenant:'A',role:'proprietario'})).status,200);
 assert.ok((await a('records')).data.length>500);
 assert.equal((await DB.prepare("SELECT count(*) AS n FROM records WHERE workspace='__template__'").first()).n,before);
 DB.close();
});

test('Acesso demonstrativo valida perfil, imobiliária e credenciais',async()=>{
 const DB=localDatabase(),a=client({DB,BUCKET:{}});
 await a('bootstrap',{});
 assert.equal((await a('switch',{tenant:'A',role:'proprietario',email:'errado',password:'errada'})).status,401);
 assert.equal((await a('session')).data.role,'visitante');
 assert.equal((await a('switch',{tenant:'B',role:'corretor',email:'corretor@atlantica.terrenca.example',password:'Terrenca@Demo2026'})).status,401);
 assert.equal((await a('switch',{tenant:'B',role:'corretor'})).status,200);
 assert.equal((await a('session')).data.tenant,'B');DB.close();
});
test('Notificação exige acesso ao registro',async()=>{
 const DB=localDatabase(),a=client({DB,BUCKET:{}});
 await a('bootstrap',{});await a('lead',{name:'Contato',phone:'83998887777'});
 await a('switch',{tenant:'A',role:'proprietario'});
 const n=(await a('records')).data.find(r=>r.kind==='notification');
 assert.ok(n);assert.equal((await a('notification-read',{id:n.id})).status,200);
 await a('switch',{tenant:'B',role:'proprietario'});
 assert.equal((await a('notification-read',{id:n.id})).status,404);DB.close();
});

test('Seleções, estimativas e campos privados respeitam o perfil',async()=>{
 const DB=localDatabase(),a=client({DB,BUCKET:{}});
 await a('bootstrap',{});
 const catalog=(await a('public')).data;
 assert.ok(catalog.every(p=>!('commissionRate' in p)&&!('address' in p)));
 await a('switch',{tenant:'A',role:'corretor'});
 const selection=await a('mutate',{kind:'selection',data:{title:'Seleção de teste',selection:catalog.slice(0,2).map(p=>p.id)}});
 assert.equal(selection.status,200);
 assert.equal((await a('mutate',{kind:'selection',data:{title:'Inválida',selection:['inexistente']}})).status,400);
 await a('switch',{tenant:'A',role:'cliente'});
 assert.equal((await a('mutate',{kind:'simulation',data:{title:'Estimativa',value:300000,months:240,system:'SAC',rate:0.8}})).status,200);
 const saved=(await a('records')).data.find(r=>r.kind==='simulation');
 assert.equal(saved.months,240);assert.equal(saved.client,'lead1');
 await a('switch',{tenant:'B',role:'cliente'});
 assert.ok(!(await a('records')).data.some(r=>r.id===saved.id));DB.close();
});
test('Contas reais isoladas, sessões revogáveis e acesso vinculado ao perfil',async()=>{
 const DB=localDatabase(),env={DB,BUCKET:{}},a=client(env),b=client(env),c=client(env);
 const password='Senha segura de teste 123!';
 const ra=await a('register',{name:'Imobiliária A',person:'Ana',email:'ana@example.test',password});
 const rb=await b('register',{name:'Imobiliária B',person:'Bruno',email:'bruno@example.test',password});
 assert.equal(ra.status,200);assert.equal(rb.status,200);assert.notEqual(ra.data.workspace,rb.data.workspace);
 assert.equal((await a('switch',{tenant:'B',role:'proprietario'})).status,403);
 assert.equal((await a('reset',{})).status,403);
 const created=await a('mutate',{kind:'owner',data:{name:'Dona do imóvel'}});assert.equal(created.status,200);
 const rows=(await a('records')).data;const owner=rows.find(r=>r.kind==='owner');
 assert.ok(!(await b('records')).data.some(r=>r.id===owner.id));
 assert.equal((await a('accounts',{name:'Dona',email:'dona@example.test',password,role:'dono',subject:owner.id})).status,200);
 assert.equal((await c('login',{email:'dona@example.test',password:'senha errada'})).status,401);
 const login=await c('login',{email:'dona@example.test',password});assert.equal(login.status,200);assert.equal(login.data.role,'dono');
 assert.equal((await c('accounts')).status,403);
 assert.equal((await c('accounts',{})).status,403);
 assert.equal((await c('logout',{})).status,200);
 assert.equal((await c('records')).status,401);
 const portal=client(env);assert.equal((await portal('portal-session',{slug:ra.data.slug})).status,200);
 assert.equal((await portal('records')).status,403);assert.equal((await portal('switch',{role:'proprietario',tenant:'A'})).status,403);
 DB.close();
});
