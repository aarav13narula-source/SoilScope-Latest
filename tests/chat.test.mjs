import test from 'node:test';
import assert from 'node:assert/strict';
import chat from '../api/chat.js';
import {handleRequest} from '../server.mjs';

function response(){return {headers:{},statusCode:200,body:null,setHeader(k,v){this.headers[k]=v;},status(n){this.statusCode=n;return this;},json(body){this.body=body;return this;},writeHead(n,headers){this.statusCode=n;Object.assign(this.headers,headers);},end(body){this.body=body;}};}
async function withService(callback,fetchMock){
  const key=process.env.SARVAM_API_KEY,original=globalThis.fetch;
  process.env.SARVAM_API_KEY='test-sarvam-subscription-key';
  globalThis.fetch=fetchMock||(()=>{throw new Error('Unexpected network request');});
  try{await callback();}finally{globalThis.fetch=original;if(key===undefined)delete process.env.SARVAM_API_KEY;else process.env.SARVAM_API_KEY=key;}
}
const question={method:'POST',body:{message:'When should I irrigate?',context:'Regional moisture estimate: 30%.',language:'Punjabi'}};

test('Sarvam request uses the subscription header and conversational model',async()=>{
  let sent;
  await withService(async()=>{
    const res=response();await chat(question,res);
    assert.equal(res.statusCode,200);assert.equal(res.body.provider,'Sarvam AI');assert.equal(res.body.reply,'ਪਹਿਲਾਂ ਮਿੱਟੀ ਦੀ ਨਮੀ ਜਾਂਚੋ।');
    assert.equal(sent.url,'https://api.sarvam.ai/v1/chat/completions');
    assert.equal(sent.options.headers['api-subscription-key'],'test-sarvam-subscription-key');
    assert(!('Authorization' in sent.options.headers));
    const payload=JSON.parse(sent.options.body);assert.equal(payload.model,'sarvam-105b-conversations');
    assert.match(payload.messages[0].content,/Punjabi/);assert.match(payload.messages[0].content,/not field measurements/);
    assert(!JSON.stringify(res.body).includes('test-sarvam-subscription-key'));
  },async(url,options)=>{sent={url,options};return {ok:true,json:async()=>({choices:[{message:{content:'ਪਹਿਲਾਂ ਮਿੱਟੀ ਦੀ ਨਮੀ ਜਾਂਚੋ।'}}]})};});
});

test('missing configuration returns an honest status without calling an upstream',async()=>{
  await withService(async()=>{delete process.env.SARVAM_API_KEY;const res=response();await chat(question,res);assert.equal(res.statusCode,503);assert.equal(res.body.error,'SERVICE_NOT_CONFIGURED');});
});

test('invalid methods and oversized questions are rejected before any upstream call',async()=>{
  await withService(async()=>{
    const res=response();await chat({method:'GET'},res);assert.equal(res.statusCode,405);assert.equal(res.headers.Allow,'POST');
    const large=response();await chat({method:'POST',body:{message:'x'.repeat(2001)}},large);assert.equal(large.statusCode,400);
    const invalid=response();await chat({method:'POST',body:'{broken'},invalid);assert.equal(invalid.statusCode,400);
  });
});

test('upstream authentication failure, throttling, and timeout have bounded public errors',async()=>{
  for(const status of [403,429,500])await withService(async()=>{const res=response();await chat(question,res);assert.equal(res.statusCode,status===429?429:502);assert(!JSON.stringify(res.body).includes('test-sarvam'));},async()=>({ok:false,status}));
  await withService(async()=>{const res=response();await chat(question,res);assert.equal(res.statusCode,504);},async()=>{throw new DOMException('timeout','TimeoutError');});
});

test('an empty completion is not presented as a successful answer',async()=>{
  await withService(async()=>{const res=response();await chat(question,res);assert.equal(res.statusCode,502);assert.equal(res.body.error,'EMPTY_REPLY');},async()=>({ok:true,json:async()=>({choices:[{message:{content:null}}]})}));
});

test('local serving includes the map runtime and excludes environment and API source files',async()=>{
  for(const [url,status] of [['/',200],['/map-runtime.js',200],['/.env.example',404],['/api/chat.js',404],['/server.mjs',404],['/..%2F.env.local',404]]){
    const res=response();await handleRequest({url,method:'GET'},res);assert.equal(res.statusCode,status,url);
  }
});

test('the local chat route uses the same Sarvam handler',async()=>{
  await withService(async()=>{
    const res=response();const request={url:'/api/chat',method:'POST',async *[Symbol.asyncIterator](){yield JSON.stringify(question.body);}};
    await handleRequest(request,res);assert.equal(res.statusCode,200);assert.equal(JSON.parse(res.body).provider,'Sarvam AI');
  },async()=>({ok:true,json:async()=>({choices:[{message:{content:'Check the field moisture first.'}}]})}));
});
