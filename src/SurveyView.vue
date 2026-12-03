<script setup>
import {ref,computed} from 'vue';
import data from './survey-data.json';
import analysis from './survey-analysis.json';
const topic=ref('web'),year=ref('2026'),hidden=ref([]);
const colors=['#165c9c','#c13836','#32806c','#8251ab','#a47700','#bc3979','#597380'];
const names=computed(()=>topic.value==='ai'?['Current AI use','Trust accuracy','Distrust accuracy']:Object.keys(data[topic.value]['2026']));
const series=computed(()=>names.value.map((name,i)=>({name,color:colors[i],values:topic.value==='ai'?[data.ai.currentUse,data.ai.trust,data.ai.distrust][i]:Object.fromEntries(data.years.map(y=>[y,data[topic.value][y][name]]))})));
const activeSeries=computed(()=>series.value.filter(s=>!hidden.value.includes(s.name)));
const max=computed(()=>topic.value==='ai'?100:60);
const snapshots=computed(()=>series.value.map(s=>({...s,value:s.values[year.value]})).filter(s=>s.value!==null&&s.value!==undefined).sort((a,b)=>b.value-a.value));
const fmt=n=>n===null||n===undefined?'N/A':`${n}%`;
const x=y=>50+(y-2020)*110;
const y=v=>300-v/max.value*260;
function path(values){let open=false,d='';for(const yr of data.years){const value=values[yr];if(value===null||value===undefined){open=false;continue;}d+=`${open?'L':'M'}${x(yr)},${y(value)} `;open=true;}return d;}
function switchTopic(value){topic.value=value;hidden.value=[];}
function toggle(name){hidden.value=hidden.value.includes(name)?hidden.value.filter(n=>n!==name):[...hidden.value,name];}
</script>
<template>
<section class="container-xl survey-page"><div class="eyebrow">THE PREVIOUS PAGE, CONVERTED TO VUE</div><h1>Developer trends.<br><em>Seven years of change.</em></h1><p class="hero-copy">Web technologies, databases, and AI in the 2020–2026 Stack Overflow Developer Surveys. All charts and controls are reactive Vue components.</p>
<div class="nav nav-pills guide-tabs" role="group" aria-label="Survey category"><button v-for="[value,label] in [['web','Web technologies'],['databases','Databases'],['ai','AI & developers']]" :key="value" class="nav-link" :class="{active:topic===value}" :aria-pressed="topic===value" @click="switchTopic(value)">{{label}}</button></div>
<section class="survey-chart card"><div class="card-body"><h2>{{topic==='web'?'Web technologies':topic==='databases'?'Database use':'AI adoption and trust'}}</h2><p class="text-secondary">Published All Respondents percentages, using question-specific bases. Technology selections overlap.</p><div class="chart-legend"><button v-for="s in series" :key="s.name" class="btn btn-sm btn-outline-secondary" :aria-pressed="!hidden.includes(s.name)" @click="toggle(s.name)"><span :style="{background:s.color}"></span>{{s.name}}</button></div>
<div class="survey-svg"><svg viewBox="0 0 760 350" role="img" :aria-label="`${topic} percentages, 2020 through 2026; exact values are in the table below`"><g v-for="v in [0,max/4,max/2,max*3/4,max]" :key="v"><line x1="50" :y1="y(v)" x2="710" :y2="y(v)" stroke="#dbe0e6"/><text x="40" :y="y(v)+5" text-anchor="end">{{v}}%</text></g><text v-for="yr in data.years" :key="yr" :x="x(yr)" y="330" text-anchor="middle">{{yr}}</text><g v-for="s in activeSeries" :key="s.name"><path :d="path(s.values)" fill="none" :stroke="s.color" stroke-width="3"/><template v-for="yr in data.years" :key="yr"><circle v-if="s.values[yr]!==null&&s.values[yr]!==undefined" :cx="x(yr)" :cy="y(s.values[yr])" r="5" :fill="s.color"><title>{{s.name}} · {{yr}}: {{fmt(s.values[yr])}}</title></circle></template></g></svg></div>
<p class="chart-caveat" v-if="topic==='web'">Node.js is omitted before 2022 because it was in a different category. Gaps mean unavailable or not comparable, never zero.</p><p class="chart-caveat" v-else-if="topic==='ai'">The dedicated AI series starts in 2023. Questions changed in 2026, so the 2026 value is not connected to these lines.</p>
<div v-if="topic!=='ai'" class="year-snapshot"><label for="survey-year">Year snapshot</label><select id="survey-year" v-model="year" class="form-select"><option v-for="yr in data.years" :key="yr">{{yr}}</option></select><div class="snapshot-grid"><div v-for="s in snapshots" :key="s.name"><span>{{s.name}}</span><b>{{fmt(s.value)}}</b></div></div></div>
<div v-else class="alert alert-light border"><strong>2026: a broader question</strong><p class="mb-0">82.8% used some AI at work (100 − 17.2% nonusers; n = 17,464). Coding assistants/agents: 65.9%. Agents/automated workflows: 26.2%. These categories overlap. <a :href="data.ai.sources['2026']" target="_blank" rel="noopener noreferrer">Source</a></p></div>
<details><summary>Exact values and original sources</summary><div class="table-responsive"><table class="table table-sm"><caption>Published percentages. N/A = unavailable or not comparable.</caption><thead><tr><th scope="col">Metric</th><th scope="col" v-for="yr in data.years" :key="yr">{{yr}}</th></tr></thead><tbody><tr v-for="s in series" :key="s.name"><th scope="row">{{s.name}}</th><td v-for="yr in data.years" :key="yr">{{fmt(s.values[yr])}}</td></tr></tbody></table></div></details><div class="source-years"><a v-for="yr in data.years" :key="yr" :href="topic==='ai'?(data.ai.sources[yr]||data.sources[yr]):data.sources[yr]" target="_blank" rel="noopener noreferrer">{{yr}} source</a><a href="./survey-trends.csv" download>Download CSV</a></div>
</div></section>
<section class="survey-analysis"><article v-for="item in analysis" :key="item.title"><h2>{{item.title}}</h2><div v-html="item.body"></div></article></section>
<section class="survey-method"><h2>Method and limits</h2><p>These voluntary annual surveys describe different respondents each year. Percentages are question-specific usage shares, not a census or market shares. Missing values are not zero. React.js and React are treated as the same product; Angular and AngularJS remain separate. 2026 web n = 10,281; databases n = 12,061. Data was verified December 3, 2026.</p><p>2023–2025 current AI use: 43.78%, 61.8%, 78.5%. Current-use n: 89,184 / 60,907 / 33,662. 2025 combines daily, weekly, and monthly/infrequent use. Trust/distrust combine positive/negative categories; n = 39,042 / 37,302 / 33,244. Published 2023 adoption categories total 98.64%; they are preserved as published, not normalized.</p></section>
</section>
</template>
