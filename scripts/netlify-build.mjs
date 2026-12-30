import {readFileSync,writeFileSync,mkdirSync,rmSync,cpSync,existsSync,copyFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
if(!existsSync('assets'))execFileSync('tar',['-xzf','assets.tar.gz']);
rmSync('public',{recursive:true,force:true});mkdirSync('public',{recursive:true});
cpSync('assets','public/assets',{recursive:true});
for(const [src,dst] of [['app.js','app-v7.js'],['style.css','style-v7.css'],['sw.js','sw-v7.js'],['manifest.webmanifest','manifest.webmanifest']])copyFileSync('src/'+src,'public/'+dst);
const sri='sha256-'+createHash('sha256').update(readFileSync('src/app.js')).digest('base64');
let html=readFileSync('src/index.html','utf8').replaceAll('rev=8','rev=9').replace('<script src="/app-v7.js?rev=9" defer>','<script src="/app-v7.js?rev=9" integrity="'+sri+'" crossorigin="anonymous" defer>');
writeFileSync('public/index.html',html);
writeFileSync('public/_headers',`/*
  Content-Security-Policy: default-src 'self'; script-src '${sri}' 'strict-dynamic'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data: blob:; connect-src 'self'; worker-src 'self'; manifest-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'
  X-Content-Type-Options: nosniff
  Referrer-Policy: same-origin
  Permissions-Policy: camera=(), geolocation=(), microphone=(self)
  
/assets/*
  Cache-Control: public, max-age=86400
/sw-v7.js
  Cache-Control: no-cache
`);
writeFileSync('public/_redirects',`/api/* https://terrenca-api.treinador-jhonysmariani-941.workers.dev/api/:splat 200!
/* /index.html 200
`);
