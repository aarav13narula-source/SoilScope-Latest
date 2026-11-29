import http from 'node:http';
import {readFile,realpath,stat} from 'node:fs/promises';
import {dirname,extname,resolve,sep} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import chat from './api/chat.js';

const root=dirname(fileURLToPath(import.meta.url));
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.pdf':'application/pdf','.ico':'image/x-icon','.md':'text/plain; charset=utf-8'};

export async function handleRequest(request,response){
  const json=(status,body)=>{response.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store'});response.end(JSON.stringify(body));};
  let path;
  try{path=decodeURIComponent(new URL(request.url,'http://localhost').pathname);}catch{return json(400,{message:'Invalid address.'});}
  if(path==='/api/chat'){
    if(request.method==='POST'){
      let text='';
      try{
        for await(const chunk of request){text+=chunk;if(Buffer.byteLength(text)>12000)return json(413,{message:'The question is too large.'});}
        request.body=text?JSON.parse(text):{};
      }catch{return json(400,{message:'The question could not be read.'});}
    }
    response.status=code=>{response.statusCode=code;return response;};
    response.json=body=>{response.setHeader('Content-Type','application/json');response.end(JSON.stringify(body));};
    return chat(request,response);
  }
  if(!['GET','HEAD'].includes(request.method))return json(405,{message:'Method not allowed.'});
  if(path.split('/').some(part=>part.startsWith('.'))||path.startsWith('/api/')||path==='/server.mjs')return json(404,{message:'File not found.'});
  try{
    let file=resolve(root,'.'+(path==='/'?'/index.html':path));
    file=await realpath(file);
    if(!file.startsWith(root+sep)||!(await stat(file)).isFile()||!types[extname(file)])return json(404,{message:'File not found.'});
    const bytes=await readFile(file);
    response.writeHead(200,{'Content-Type':types[extname(file)],'Cache-Control':'no-cache'});
    response.end(request.method==='HEAD'?undefined:bytes);
  }catch{return json(404,{message:'File not found.'});}
}

if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const port=Number(process.env.PORT)||5500;
  http.createServer(handleRequest).listen(port,'127.0.0.1',()=>console.log(`SoilScope: http://localhost:${port}`));
}
