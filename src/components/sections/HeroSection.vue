<template>
  <section id="inicio" class="hero">
    <div class="container hero__inner">
      <h1 class="hero__title">{{ site.hero.titulo }}</h1>
      <p class="hero__subtitle">{{ site.hero.subtitulo }}</p>
      <BaseButton v-if="link" :href="link" external @click="onCta">{{ site.hero.cta }}</BaseButton>
    </div>
    <img
      v-if="site.hero.imagem"
      class="hero__img"
      :src="site.hero.imagem"
      :alt="site.hero.imagemAlt"
      width="1200"
      height="800"
      fetchpriority="high"
    />
  </section>
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import { contentStore } from '../../stores/content.store'
import BaseButton from '../ui/BaseButton.vue'
import { currentUtms, whatsappLink } from '../../services/contact'
import { track } from '../../services/analytics'
@Component({ components: { BaseButton } })
class HeroSection extends Vue {
  get site() {
    return contentStore.site
  }
  utms: string[] = []
  get link() {
    const c = this.site.contato
    return c.whatsapp ? whatsappLink(c.whatsapp, c.mensagemWhatsapp, this.utms) : ''
  }
  mounted() {
    this.utms = currentUtms()
  }
  onCta() {
    track('click_cta_principal', { origem: 'hero' })
    track('click_whatsapp', { origem: 'hero' })
  }
}
export default toNative(HeroSection)
</script>
