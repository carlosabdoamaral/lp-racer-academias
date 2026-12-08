<template>
  <section id="inicio" :class="['hero', { 'hero--photo': site.hero.imagem }]">
    <img
      v-if="site.hero.imagem"
      class="hero__bg"
      :src="asset(site.hero.imagem)"
      :alt="site.hero.imagemAlt"
      width="1280"
      height="720"
      fetchpriority="high"
    />
    <span class="hero__ghost" aria-hidden="true">{{ ghost }}</span>
    <div class="container hero__inner">
      <p class="eyebrow"><span class="eyebrow__dot" aria-hidden="true"></span>{{ eyebrow }}</p>
      <h1 class="hero__title">
        <span
          v-for="(line, i) in lines"
          :key="i"
          :class="['hero__line', { 'is-accent': i === lines.length - 1 }]"
          >{{ line }}{{ i < lines.length - 1 ? ' ' : '' }}</span
        >
      </h1>
      <p class="hero__subtitle">{{ site.hero.subtitulo }}</p>
      <div class="hero__actions">
        <a :href="ctaHref" class="btn btn--primary btn--lg" @click="onCta"
          >{{ site.hero.cta }} <span class="btn__arrow" aria-hidden="true">→</span></a
        >
        <a href="#localizacao" class="btn btn--ghost btn--lg">Ver unidades</a>
      </div>
      <dl class="hero__facts">
        <div v-if="site.empresa.fundacao">
          <dt>Desde</dt>
          <dd>{{ site.empresa.fundacao }}</dd>
        </div>
        <div v-if="site.horarios[0] && units.length < 2">
          <dt>{{ site.horarios[0].dias }}</dt>
          <dd>{{ site.horarios[0].abre }} às {{ site.horarios[0].fecha }}</dd>
        </div>
        <div v-if="units.length > 1">
          <dt>Unidades</dt>
          <dd>{{ units.length }}</dd>
        </div>
        <div v-if="minPrice">
          <dt>Planos a partir de</dt>
          <dd>{{ minPrice }}</dd>
        </div>
      </dl>
    </div>
  </section>
  <div :class="['marquee', { 'is-paused': paused }]">
    <div class="marquee__track" aria-hidden="true">
      <span v-for="(m, i) in ticker" :key="i">{{ m }}<b>✦</b></span>
    </div>
    <button type="button" class="marquee__toggle" :aria-pressed="paused" @click="paused = !paused">
      {{ paused ? 'Retomar animação' : 'Pausar animação' }}
    </button>
  </div>
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import { contentStore } from '../../stores/content.store'
import { currentUtms, whatsappLink } from '../../services/contact'
import { track } from '../../services/analytics'
@Component
class HeroSection extends Vue {
  get site() {
    return contentStore.site
  }
  utms: string[] = []
  paused = false
  get lines() {
    // Quebra após cada vírgula, mantendo a vírgula no texto.
    return this.site.hero.titulo.split(/(?<=,)\s*/)
  }
  get ghost() {
    return this.site.empresa.nome.split(' ')[0]
  }
  asset(p: string) {
    return /^https?:/.test(p) ? p : import.meta.env.BASE_URL + p
  }
  get units() {
    return this.site.unidades ?? []
  }
  get eyebrow() {
    if (this.units.length > 1) return this.units.map((u) => u.nome).join(' · ')
    const l = this.site.localizacao
    return [l.bairro, l.cidade, l.uf].filter(Boolean).join(' · ')
  }
  get minPrice() {
    const all = this.units.flatMap((u) => u.planos).filter((p) => p.periodo?.startsWith('por mês'))
    const nums = all.map((p) => Number(p.preco.replace(/\D/g, ''))).filter((n) => n > 0)
    return nums.length ? `R$ ${Math.min(...nums)}` : ''
  }
  get ctaHref() {
    return this.units.some((u) => u.planos.length) ? '#planos' : this.link
  }
  get ticker() {
    const names = this.site.servicos.map((s) => s.nome)
    return [...names, ...names]
  }
  get link() {
    const c = this.site.contato
    return c.whatsapp ? whatsappLink(c.whatsapp, c.mensagemWhatsapp, this.utms) : ''
  }
  mounted() {
    this.utms = currentUtms()
  }
  onCta() {
    track('click_cta_principal', { origem: 'hero' })
    // Com planos, o CTA rola até #planos: o clique no WhatsApp é contado lá.
    if (this.ctaHref !== '#planos') track('click_whatsapp', { origem: 'hero' })
  }
}
export default toNative(HeroSection)
</script>
