<template>
  <section id="diferenciais" class="section section--surface">
    <div class="container">
      <div class="section__head">
        <p class="eyebrow">Estrutura</p>
        <h2 class="display">O que você encontra</h2>
      </div>
      <div
        v-if="site.galeria && site.galeria.length"
        class="gallery"
        tabindex="0"
        role="region"
        aria-label="Fotos da estrutura"
      >
        <img
          v-for="g in site.galeria"
          :key="g.src"
          :src="base + g.src"
          :alt="g.alt"
          width="1672"
          height="941"
          loading="lazy"
          decoding="async"
        />
      </div>
      <ul class="feats">
        <li v-for="d in site.diferenciais" :key="d.texto">
          <span class="feats__icon" aria-hidden="true"><BaseIcon name="check" :size="18" /></span>
          {{ d.texto }}
        </li>
      </ul>
    </div>
  </section>
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import { contentStore } from '../../stores/content.store'
import BaseIcon from '../ui/BaseIcon.vue'
@Component({ components: { BaseIcon } })
class DifferentialsSection extends Vue {
  base = import.meta.env.BASE_URL
  get site() {
    return contentStore.site
  }
}
export default toNative(DifferentialsSection)
</script>
