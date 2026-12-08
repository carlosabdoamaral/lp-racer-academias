<template>
  <header class="topbar">
    <div class="container topbar__inner">
      <RouterLink to="/" class="brand">
        <img
          v-if="logo"
          class="brand__logo"
          :src="logo"
          :alt="site.empresa.nome"
          width="1615"
          height="196"
        />
        <template v-else>
          <span class="brand__mark" aria-hidden="true">{{ initial }}</span>
          <span class="brand__name">{{ site.empresa.nome }}</span>
        </template>
      </RouterLink>
      <nav class="topnav" aria-label="Principal">
        <RouterLink :to="{ path: '/', hash: '#servicos' }">Modalidades</RouterLink>
        <RouterLink :to="{ path: '/', hash: '#planos' }">Planos</RouterLink>
        <RouterLink :to="{ path: '/', hash: '#localizacao' }">Unidades</RouterLink>
        <RouterLink :to="{ path: '/', hash: '#faq' }">Dúvidas</RouterLink>
      </nav>
      <a
        v-if="link"
        class="btn btn--primary btn--sm topbar__wa"
        :href="link"
        target="_blank"
        rel="noopener noreferrer"
        @click="onClick"
        >WhatsApp <span class="btn__arrow" aria-hidden="true">→</span></a
      >
    </div>
  </header>
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import { contentStore } from '../../stores/content.store'
import { currentUtms, whatsappLink } from '../../services/contact'
import { track } from '../../services/analytics'

@Component
class SiteHeader extends Vue {
  utms: string[] = []
  get site() {
    return contentStore.site
  }
  get logo() {
    const l = this.site.empresa.logo
    return l ? import.meta.env.BASE_URL + l : ''
  }
  get initial() {
    return this.site.empresa.nome.charAt(0)
  }
  get link() {
    const c = this.site.contato
    return c.whatsapp ? whatsappLink(c.whatsapp, c.mensagemWhatsapp, this.utms) : ''
  }
  mounted() {
    this.utms = currentUtms()
  }
  onClick() {
    track('click_whatsapp', { origem: 'cabecalho' })
  }
}
export default toNative(SiteHeader)
</script>
