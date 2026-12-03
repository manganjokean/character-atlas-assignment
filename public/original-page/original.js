import {loadCollection,PICKS} from './api.js';
const button=document.querySelector('#refresh');
async function refresh(){
 button.disabled=true;
 const status=document.querySelector('#status');
 try{
  const result=await loadCollection({onProgress:value=>status.textContent=value});
  for(const pick of result.cards){
   const card=document.querySelector(`#card-${pick.id}`);
   const image=card.querySelector('img');
   image.onerror=()=>{image.onerror=null;image.src=PICKS.find(p=>p.id===pick.id).image;};
   image.src=pick.image;
   card.querySelector('.source-label').textContent=pick.source;
   card.querySelector('.source-label').classList.toggle('is-live',pick.live);
   card.querySelector('.favorites').textContent=pick.live&&pick.favorites!==null?`${pick.favorites.toLocaleString()} favorites`:'';
   card.querySelector('.character-link').href=pick.url;
  }
  const feed=document.querySelector('#top-anime');feed.replaceChildren();
  for(const anime of result.topAnime){const p=document.createElement('p'),a=document.createElement('a');a.href=anime.url;a.textContent=`#${anime.rank} ${anime.title_english||anime.title} · ${anime.score??'N/A'}`;a.target='_blank';a.rel='noopener noreferrer';p.append(a);feed.append(p);}
  if(!result.topAnime.length)feed.textContent=result.topError;
  status.textContent=result.liveCount===3?'All three character profiles loaded live from Jikan.':`${result.liveCount}/3 live character profiles. Jikan was unavailable for the remaining profiles; saved curated profiles are shown instead.`;
 }finally{button.disabled=false;}
}
button.addEventListener('click',refresh);refresh();
