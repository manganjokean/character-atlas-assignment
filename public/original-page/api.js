export const TOP_URL='https://api.jikan.moe/v4/top/anime';
export const PICKS=[
 {id:'katakuri',malId:150775,query:'Katakuri',match:'katakuri',name:'Charlotte Katakuri',anime:'One Piece',image:'./images/katakuri.jpg',tag:'THE SWEET COMMANDER',specialty:'Mochi & observation',summary:'A formidable Big Mom Pirates commander whose calm focus makes him an unforgettable rival.',url:'https://myanimelist.net/character/150775/Katakuri_Charlotte',source:'Curated profile'},
 {id:'aizen',malId:1086,query:'Sousuke Aizen',match:'aizen',name:'Sōsuke Aizen',anime:'Bleach',image:'./images/aizen.jpg',tag:'THE MASTER STRATEGIST',specialty:'Illusion & strategy',summary:'An enigmatic Soul Reaper whose intelligence and powers of illusion shape the world of Bleach.',url:'https://myanimelist.net/character/1086/Sousuke_Aizen',source:'Curated profile'},
 {id:'toji',malId:175543,query:'Touji Fushiguro',match:'fushiguro',name:'Toji Fushiguro',anime:'Jujutsu Kaisen',image:'./images/toji.jpg',tag:'THE SORCERER KILLER',specialty:'Physical mastery',summary:'A relentless fighter known for exceptional physical ability and a distinctive arsenal of weapons.',url:'https://myanimelist.net/character/175543/Touji_Fushiguro',source:'Curated profile'},
];
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
export async function getJson(url,{fetcher=fetch,wait=sleep}={}){
 for(let attempt=0;attempt<3;attempt++){
  const response=await fetcher(url,{signal:AbortSignal.timeout(8000),headers:{Accept:'application/json'}});
  if((response.status===429||response.status>=500)&&attempt<2){await wait(1200*(attempt+1));continue;}
  if(!response.ok)throw new Error(`Jikan returned HTTP ${response.status}.`);
  const body=await response.json();
  if(!Array.isArray(body.data))throw new Error('Jikan returned an unexpected response.');
  return body.data;
 }
}
export function selectMatch(entries,pick){
 return entries.find(c=>c.mal_id===pick.malId)||null;
}
export async function loadCollection({fetcher=fetch,wait=sleep,onProgress=()=>{}}={}){
 const topPromise=getJson(TOP_URL,{fetcher,wait}).then(data=>({data:data.slice(0,3),error:''})).catch(()=>({data:[],error:'The top-anime feed is unavailable.'}));
 const cards=[];
 for(const [index,pick] of PICKS.entries()){
  onProgress(`Loading ${pick.name} (${index+1}/3)…`);
  await wait(500);
  try{
   const entries=await getJson(`https://api.jikan.moe/v4/characters?q=${encodeURIComponent(pick.query)}&limit=10`,{fetcher,wait});
   const found=selectMatch(entries,pick);
   if(!found)throw new Error('Character not found.');
   cards.push({...pick,image:found.images?.jpg?.image_url||pick.image,url:found.url||pick.url,
    apiName:found.name,favorites:found.favorites??null,source:'Live Jikan',live:true});
  }catch{cards.push({...pick,live:false});}
 }
 const top=await topPromise;
 return {cards,topAnime:top.data,topError:top.error,liveCount:cards.filter(c=>c.live).length};
}
