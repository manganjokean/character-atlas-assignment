import test from 'node:test';
import assert from 'node:assert/strict';
import {getJson,loadCollection,selectMatch,PICKS,TOP_URL} from '../src/api.js';
const wait=async()=>{};
const ok=data=>({ok:true,status:200,json:async()=>({data})});
const entries=PICKS.map(p=>({mal_id:p.malId,name:p.name,url:p.url,images:{jpg:{image_url:`https://example.test/${p.id}.jpg`}},favorites:100}));
test('fetches the required top-anime endpoint and maps the three chosen characters',async()=>{
 const urls=[];
 const result=await loadCollection({wait,fetcher:async url=>{urls.push(url);return ok(url===TOP_URL?[{mal_id:1,title:'Test anime'}]:entries);}});
 assert.equal(urls[0],TOP_URL);
 assert.equal(urls.length,4);
 assert.deepEqual(result.cards.map(c=>c.id),['katakuri','aizen','toji']);
 assert.ok(result.cards.every(c=>c.live && c.favorites===100));
 assert.equal(result.topAnime[0].title,'Test anime');
});
test('an unavailable top-anime feed does not prevent successful character results',async()=>{
 const result=await loadCollection({wait,fetcher:async url=>{if(url===TOP_URL)throw new Error('offline');return ok(entries);}});
 assert.equal(result.liveCount,3);assert.deepEqual(result.topAnime,[]);assert.ok(result.topError);
});
test('network failures retain honest curated profiles without fabricated statistics',async()=>{
 const result=await loadCollection({wait,fetcher:async()=>{throw new Error('offline');}});
 assert.equal(result.liveCount,0);
 assert.ok(result.cards.every(c=>!c.live && c.source==='Curated profile' && c.favorites===undefined));
 assert.equal(result.cards[2].name,'Toji Fushiguro');
});
test('verified IDs prevent a similarly named character from being displayed',()=>{
 assert.equal(selectMatch([{mal_id:999,name:'Toji Fushiguro'}],PICKS[2]),null);
 assert.equal(selectMatch(entries,PICKS[2]).mal_id,175543);
});
test('retries HTTP 429 and temporary server errors, then succeeds',async()=>{
 let calls=0;const delays=[];
 const result=await getJson(TOP_URL,{wait:async ms=>delays.push(ms),fetcher:async()=>++calls<3?{ok:false,status:calls===1?429:503}:ok([])});
 assert.deepEqual(result,[]);assert.equal(calls,3);assert.deepEqual(delays,[1200,2400]);
});
test('persistent HTTP errors and malformed data fail instead of inventing results',async()=>{
 await assert.rejects(()=>getJson(TOP_URL,{wait,fetcher:async()=>({ok:false,status:503})}),/HTTP 503/);
 await assert.rejects(()=>getJson(TOP_URL,{wait,fetcher:async()=>({ok:true,json:async()=>({unexpected:[]})})}),/unexpected response/);
});
