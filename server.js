const http=require('http'),fs=require('fs'),{WebSocketServer}=require('ws');
const F={'/':['index.html','text/html'],'/data.json':['data.json','application/json']};
const srv=http.createServer((q,r)=>{const f=F[q.url.split('?')[0]];if(!f){r.writeHead(404);return r.end()}
r.writeHead(200,{'Content-Type':f[1]+';charset=utf-8'});fs.createReadStream(__dirname+'/public/'+f[0]).pipe(r)});
const wss=new WebSocketServer({server:srv,maxPayload:2048});let n=0;
const all=(m,x)=>wss.clients.forEach(c=>c!==x&&c.readyState===1&&c.send(JSON.stringify(m)));
wss.on('connection',ws=>{const id=++n;ws.on('error',()=>{});
ws.on('message',d=>{try{const m=JSON.parse(d);m.id=id;all(m,ws)}catch{}});ws.on('close',()=>all({id,bye:1}))});
srv.listen(process.env.PORT||3000,()=>console.log('http://localhost:'+(process.env.PORT||3000)));
