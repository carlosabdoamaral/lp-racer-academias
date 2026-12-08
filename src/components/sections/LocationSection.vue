<template>
  <section id="localizacao" class="section section--light">
    <div class="container">
      <div class="section__head">
        <p class="eyebrow">Unidades</p>
        <h2 class="display">{{ title }}</h2>
      </div>
      <div class="units">
        <article v-for="(u, i) in units" :key="u.nome" class="unit">
          <span class="unit__num" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
          <h3 class="unit__name">{{ u.nome }}</h3>
          <p v-if="u.destaque" class="unit__tag">{{ u.destaque }}</p>
          <address>
            {{ u.endereco }}<span v-if="u.bairro">, {{ u.bairro }}</span
            ><br />
            {{ u.cidade }}<span v-if="u.uf"> - {{ u.uf }}</span
            ><span v-if="u.cep">, {{ u.cep }}</span>
          </address>
          <ul v-if="u.horarios && u.horarios.length" class="unit__hours">
            <li v-for="h in u.horarios" :key="h.dias">
              <span>{{ h.dias }}</span> <strong>{{ h.abre }} às {{ h.fecha }}</strong>
            </li>
          </ul>
          <p v-if="u.telefone" class="unit__phone">Telefone: {{ u.telefone }}</p>
          <div class="unit__actions">
            <a
              class="btn btn--dark btn--sm"
              :href="wa(u.whatsapp)"
              target="_blank"
              rel="noopener noreferrer"
              @click="onWa(u.nome)"
              >WhatsApp <span class="btn__arrow" aria-hidden="true">→</span></a
            >
            <a
              v-if="u.mapsUrl"
              class="btn btn--outline-dark btn--sm"
              :href="u.mapsUrl"
              target="_blank"
              rel="noopener noreferrer"
              @click="onMaps(u.nome)"
              >Como chegar</a
            >
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import { contentStore } from '../../stores/content.store'
import { currentUtms, whatsappLink } from '../../services/contact'
import { track } from '../../services/analytics'
import type { Unidade } from '../../types/content'
@Component
class LocationSection extends Vue {
  utms: string[] = []
  get title() {
    return contentStore.site.textos.unidadesTitulo
  }
  get units(): Unidade[] {
    const s = contentStore.site
    if (s.unidades?.length) return s.unidades
    const l = s.localizacao
    return [
      {
        ...l,
        nome: l.bairro || l.cidade,
        whatsapp: s.contato.whatsapp,
        horarios: s.horarios,
        planos: [],
      },
    ]
  }
  wa(n: string) {
    return whatsappLink(n, contentStore.site.contato.mensagemWhatsapp, this.utms)
  }
  mounted() {
    this.utms = currentUtms()
  }
  onWa(unidade: string) {
    track('click_whatsapp', { origem: 'unidades', unidade })
  }
  onMaps(unidade: string) {
    track('click_maps', { unidade })
  }
}
export default toNative(LocationSection)
</script>
