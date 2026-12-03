import { createApp } from 'vue';
import { createRouter, createWebHashHistory } from 'vue-router';
import 'bootstrap/dist/css/bootstrap.min.css';
import './style.css';
import App from './App.vue';
import AnimeView from './AnimeView.vue';
import FrameworkView from './FrameworkView.vue';
import SurveyView from './SurveyView.vue';
const router = createRouter({ history: createWebHashHistory(), routes: [
  {path:'/',redirect:'/anime'},
  {path:'/anime',component:AnimeView,meta:{title:'Anime characters'}},
  {path:'/frameworks',component:FrameworkView,meta:{title:'Framework guide'}},
  {path:'/survey',component:SurveyView,meta:{title:'Developer surveys'}},
  {path:'/:pathMatch(.*)*',redirect:'/anime'},
], scrollBehavior:()=>({top:0}) });
router.afterEach(to=>document.title=`${to.meta.title || 'Character Atlas'} · John Manganelli`);
createApp(App).use(router).mount('#app');
