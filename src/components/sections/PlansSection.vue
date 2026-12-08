<template>
  <section id="planos" class="section">
    <div class="container">
      <div class="section__head section__head--row">
        <div>
          <p class="eyebrow">Planos</p>
          <h2 class="display">Escolha e<br />feche agora</h2>
        </div>
        <p class="section__lead section__lead--dark">
          Selecione a unidade, escolha o plano e mande a mensagem pronta no WhatsApp.
        </p>
      </div>
      <div class="tabs" role="tablist" aria-label="Unidades">
        <button
          v-for="(u, i) in units"
          :id="`tab-${i}`"
          :key="u.nome"
          type="button"
          role="tab"
          :aria-selected="i === active"
          :aria-controls="`painel-${i}`"
          :tabindex="i === active ? 0 : -1"
          :class="['tab', { 'is-active': i === active }]"
          @click="active = i"
          @keydown="onKey($event, i)"
        >
          {{ u.nome }}
        </button>
      </div>
      <div
        v-for="(u, i) in units"
        v-show="i === active"
        :id="`painel-${i}`"
        :key="u.nome"
        role="tabpanel"
        :aria-labelledby="`tab-${i}`"
        class="plans"
      >
        <article v-for="p in u.planos" :key="p.nome" :class="['plan', { 'plan--hot': p.destaque }]">
          <p v-if="p.destaque" class="plan__badge">{{ textos.planoSelo }}</p>
          <p v-if="p.tipo" class="plan__type">{{ p.tipo }}</p>
          <h3 class="plan__name">{{ p.nome }}</h3>
          <p class="plan__price">
            {{ p.preco }}<small v-if="p.periodo">{{ p.periodo }}</small>
          </p>
          <p class="plan__unit">Unidade {{ u.nome }} · {{ u.cidade }}</p>
          <a
            class="btn btn--lg plan__cta"
            :class="p.destaque ? 'btn--dark' : 'btn--primary'"
            :href="link(u, p)"
            target="_blank"
            rel="noopener noreferrer"
            @click="onPick(u, p)"
            >Quero este plano <span class="btn__arrow" aria-hidden="true">→</span></a
          >
        </article>
      </div>
      <p class="plans__note">{{ textos.planosNota }}</p>
    </div>
  </section>
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import { contentStore } from '../../stores/content.store'
import { currentUtms, fillTemplate, whatsappLink } from '../../services/contact'
import { track } from '../../services/analytics'
import type { Plano, Unidade } from '../../types/content'

@Component
class PlansSection extends Vue {
  active = 0
  utms: string[] = []
  get textos() {
    return contentStore.site.textos
  }
  get units() {
    return (contentStore.site.unidades ?? []).filter((u) => u.planos.length)
  }
  link(u: Unidade, p: Plano) {
    const preco = p.periodo ? `${p.preco} ${p.periodo}` : p.preco
    const msg = fillTemplate(this.textos.mensagemPlano, { plano: p.nome, preco, unidade: u.nome })
    return whatsappLink(u.whatsapp, msg, this.utms)
  }
  mounted() {
    this.utms = currentUtms()
  }
  /** Teclado do padrão ARIA de abas: setas (com volta), Home e End movem foco e seleção. */
  onKey(e: KeyboardEvent, i: number) {
    const n = this.units.length
    const next: Record<string, number> = {
      ArrowRight: (i + 1) % n,
      ArrowLeft: (i - 1 + n) % n,
      Home: 0,
      End: n - 1,
    }
    if (!(e.key in next)) return
    e.preventDefault()
    this.active = next[e.key]
    document.getElementById(`tab-${this.active}`)?.focus()
  }
  onPick(u: Unidade, p: Plano) {
    track('click_cta_principal', { origem: 'planos' })
    track('click_whatsapp', { origem: 'planos', unidade: u.nome, plano: p.nome })
  }
}
export default toNative(PlansSection)
</script>
