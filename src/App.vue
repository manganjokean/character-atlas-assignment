<template>
<div class="app-shell">
  <header class="site-header"><nav class="container-xl navbar navbar-expand" aria-label="Main navigation"><RouterLink class="navbar-brand" to="/anime"><span class="brand-icon">C<span>A</span></span> CHARACTER ATLAS</RouterLink><div class="navbar-nav ms-auto"><RouterLink class="nav-link" to="/anime">Characters</RouterLink><RouterLink class="nav-link" to="/frameworks">Frameworks</RouterLink><RouterLink class="nav-link" to="/survey">Surveys</RouterLink></div></nav></header>
  <main id="main-content"><RouterView v-slot="{Component}"><KeepAlive><component :is="Component" /></KeepAlive></RouterView></main>
  <footer class="container-xl footer"><div><strong>John Manganelli</strong><span>Web technologies assignment · 2026</span></div><p>Styled with <b>Bootstrap 5</b> · Built with <b>Vue 3</b><br>AI assistance: OpenAI ChatGPT/Codex helped with research, code, and testing.</p></footer>
</div>
</template>
