<template>
  <a class="skip" href="#conteudo">Pular para o conteúdo</a>
  <SiteHeader />
  <RouterView />
  <FooterSection />
  <WhatsAppFloat />
  <CookieBanner />
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import SiteHeader from './components/ui/SiteHeader.vue'
import FooterSection from './components/sections/FooterSection.vue'
import WhatsAppFloat from './components/ui/WhatsAppFloat.vue'
import CookieBanner from './components/ui/CookieBanner.vue'
import { initAnalytics } from './services/analytics'

@Component({ components: { SiteHeader, FooterSection, WhatsAppFloat, CookieBanner } })
class App extends Vue {
  mounted() {
    initAnalytics()
  }
}
export default toNative(App)
</script>
