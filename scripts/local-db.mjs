import {DatabaseSync} from 'node:sqlite';
import {readFileSync,mkdirSync} from 'node:fs';
import {join} from 'node:path';
export function localDatabase(path=':memory:'){
 const db=new DatabaseSync(path);
 const sql=readFileSync('drizzle/0000_initial.sql','utf8').replaceAll('--> statement-breakpoint','');
 if(!db.prepare("SELECT name FROM sqlite_master WHERE name='sessions'").get())db.exec(sql);
 if(!db.prepare("SELECT 1 FROM records WHERE workspace='__template__' LIMIT 1").get())db.exec(readFileSync('drizzle/0001_demo_template.sql','utf8').replaceAll('--> statement-breakpoint','')); 
 db.exec(readFileSync('drizzle/0002_accounts.sql','utf8'));
 class Statement{
  constructor(sql,args=[]){this.sql=sql;this.args=args}
  bind(...args){return new Statement(this.sql,args)}
  async first(){return db.prepare(this.sql).get(...this.args)||null}
  async all(){return {results:db.prepare(this.sql).all(...this.args)}}
  async run(){return db.prepare(this.sql).run(...this.args)}
 }
 return {prepare:sql=>new Statement(sql),async batch(stmts){db.exec('BEGIN IMMEDIATE');try{const result=[];for(const s of stmts)result.push(await s.run());db.exec('COMMIT');return result}catch(e){db.exec('ROLLBACK');throw e}},close:()=>db.close()};
}
export function localBucket(){
 const dir='.wrangler/terrenca-files';mkdirSync(dir,{recursive:true});
 return {async put(key,bytes){const {writeFileSync}=await import('node:fs');writeFileSync(join(dir,encodeURIComponent(key)),bytes)},async get(key){try{return {body:readFileSync(join(dir,encodeURIComponent(key)))}}catch{return null}}}
}
