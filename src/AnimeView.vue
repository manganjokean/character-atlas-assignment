<script setup>
import {ref,onMounted} from 'vue';
import {loadCollection,PICKS,TOP_URL} from './api.js';
const cards=ref(PICKS.map(p=>({...p,live:false}))),loading=ref(false),topError=ref(''),topAnime=ref([]),progress=ref('Connecting to Jikan…'),loadedAt=ref(''),liveCount=ref(0),finished=ref(false);
async function refresh(){
 if(loading.value)return;
 loading.value=true;progress.value='Connecting to Jikan…';
 try{const result=await loadCollection({onProgress:value=>progress.value=value});cards.value=result.cards;topAnime.value=result.topAnime;topError.value=result.topError;liveCount.value=result.liveCount;loadedAt.value=new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});finished.value=true;}
 finally{loading.value=false;}
}
function imageFailed(event,card){
 const local=PICKS.find(p=>p.id===card.id).image;
 if(!event.target.src.endsWith(local.slice(1))){event.target.src=local;return;}
 event.target.hidden=true;event.target.parentElement.classList.add('image-unavailable');
}
onMounted(refresh);
</script>
<template>
<section class="hero container-xl"><div class="eyebrow">JOHN MANGANELLI’S CHARACTER COLLECTION</div><div class="row align-items-end g-4"><div class="col-lg-8"><h1>Great stories.<br><em>Unforgettable characters.</em></h1><p class="hero-copy">Katakuri. Aizen. Toji.<br>Three personal favorites. Three extraordinary worlds.</p></div><div class="col-lg-4 hero-aside"><span class="edition">THE SHŌNEN EDITION</span><p>Curated by <strong>John Manganelli</strong><br>CSS: Bootstrap 5 · JavaScript: Vue 3</p></div></div></section>
<section class="container-xl collection"><div class="collection-header"><div><span class="section-kicker">MEET THE CHARACTERS</span><h2>Three picks. Infinite stories.</h2></div><button class="btn btn-outline-dark rounded-pill refresh-btn" @click="refresh" :disabled="loading">{{loading?'Fetching data…':'Refresh API data'}}</button></div>
<p class="selection-note">My three choices, not a popularity ranking. Character profiles are fetched separately from the required top-anime feed.</p>
<div v-if="loading" class="loading-inline" role="status"><span class="spinner-border spinner-border-sm" aria-hidden="true"></span> {{progress}}</div>
<div v-if="finished && liveCount<3" class="api-notice" role="status">Jikan could not load {{3-liveCount}} character {{3-liveCount===1?'profile':'profiles'}}. Curated profiles and saved images are shown instead; no live statistics are invented.</div>
<div class="row g-4">
 <div class="col-md-4" v-for="(card,index) in cards" :key="card.id"><article class="card character-card h-100"><div class="character-image"><img :src="card.image" :alt="card.name+' from '+card.anime" @error="event=>imageFailed(event,card)" referrerpolicy="no-referrer"><span class="image-placeholder">Character image unavailable</span><span class="pick-label">PICK {{String(index+1).padStart(2,'0')}}</span><span class="franchise-badge">{{card.anime}}</span></div><div class="card-body"><div class="character-kicker">{{card.tag}}</div><h3 class="card-title">{{card.name}}</h3><p class="character-summary">{{card.summary}}</p><div class="character-meta"><span>{{card.specialty}}</span></div><div class="profile-source"><span :class="['source-label',{'is-live':card.live}]">{{card.source}}</span><span v-if="card.live && card.favorites!==null">{{card.favorites.toLocaleString()}} favorites</span></div><a class="character-link" :href="card.url" target="_blank" rel="noopener noreferrer">Explore character</a></div></article></div>
</div>
<div class="data-footer"><span>{{loadedAt?`Last API attempt: ${loadedAt}`:'Live Jikan requests begin on page load'}} · {{liveCount}}/3 live character profiles</span><a :href="TOP_URL" target="_blank" rel="noopener noreferrer">Required source API</a></div>
<div class="top-feed"><h3>Top anime · live API feed</h3><div v-if="topAnime.length" class="row g-3"><div class="col-md-4" v-for="anime in topAnime" :key="anime.mal_id"><a :href="anime.url" target="_blank" rel="noopener noreferrer"><span>#{{anime.rank}}</span> {{anime.title_english||anime.title}} <b>{{anime.score??'N/A'}}</b></a></div></div><p v-else>{{loading?'Fetching the top three anime…':topError||'The top-anime feed has not loaded.'}} Your chosen characters are independent of this ranking.</p></div>
</section>
<section class="container-xl how-it-works"><div class="row g-4"><div class="col-lg-4"><div class="eyebrow">BEHIND THE COLLECTION</div><h2>Your choices.<br>Real API requests.</h2></div><div class="col-lg-8"><p>The supplied <code>/v4/top/anime</code> endpoint returns anime, not characters. This page fetches it to display a separate top-three anime feed. It then calls <code>/v4/characters?q=…</code> for Katakuri, Aizen, and Toji, checking their verified MyAnimeList IDs before displaying their images and favorite counts.</p><p>Requests are spaced apart and retry temporary server/rate-limit errors. When the API is unreachable, the page retains labeled editorial profiles with saved portraits. These are not fabricated Jikan responses. <a href="https://docs.api.jikan.moe/" target="_blank" rel="noopener noreferrer">Jikan documentation</a> · <a href="./original-page/index.html" target="_blank" rel="noopener noreferrer">Original standalone page</a> · <a href="./images/credits.json" target="_blank" rel="noopener noreferrer">Image credits</a></p></div></div></section>
</template>
