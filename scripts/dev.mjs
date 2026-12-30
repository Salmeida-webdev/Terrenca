import {createServer} from 'node:http';
import {mkdirSync} from 'node:fs';
import {localDatabase,localBucket} from './local-db.mjs';
mkdirSync('.wrangler',{recursive:true});
const env={DB:localDatabase('.wrangler/terrenca.sqlite'),BUCKET:localBucket()};
const worker=(await import('../dist/server/index.js')).default;
const server=createServer(async(req,res)=>{
 try{
  const chunks=[];let length=0;for await(const chunk of req){length+=chunk.length;if(length>6*1024*1024){res.writeHead(413);res.end();return}chunks.push(chunk)}
  const host=req.headers['x-forwarded-host']||req.headers.host,proto=req.headers['x-forwarded-proto']||'http';
  const url=proto+'://'+host+req.url;
  const request=new Request(url,{method:req.method,headers:req.headers,...(['GET','HEAD'].includes(req.method)?{}:{body:Buffer.concat(chunks)})});
  const response=await worker.fetch(request,env);
  res.writeHead(response.status,Object.fromEntries(response.headers));res.end(Buffer.from(await response.arrayBuffer()));
 }catch(e){console.error(e);res.writeHead(500);res.end('Erro')}
});
server.listen(Number(process.env.PORT||3000),'0.0.0.0',()=>console.log('Terrença preview ready'));
