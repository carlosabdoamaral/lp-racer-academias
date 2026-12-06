<template>
  <a class="skip" href="#conteudo">Pular para o conteúdo</a>
  <RouterView />
  <FooterSection />
  <WhatsAppFloat />
  <CookieBanner />
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import FooterSection from './components/sections/FooterSection.vue'
import WhatsAppFloat from './components/ui/WhatsAppFloat.vue'
import CookieBanner from './components/ui/CookieBanner.vue'
import { initAnalytics } from './services/analytics'

@Component({ components: { FooterSection, WhatsAppFloat, CookieBanner } })
class App extends Vue {
  mounted() {
    initAnalytics()
  }
}
export default toNative(App)
</script>
