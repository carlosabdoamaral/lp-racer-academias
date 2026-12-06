<template>
  <section id="servicos" class="section section--light">
    <div class="container">
      <div class="section__head section__head--row">
        <div>
          <p class="eyebrow">Modalidades</p>
          <h2 class="display">Escolha<br />seu treino</h2>
        </div>
        <p class="section__lead">{{ site.servicos.length }} formas de treinar no mesmo lugar.</p>
      </div>
      <ol class="mods">
        <li v-for="(s, i) in site.servicos" :key="s.nome" class="mod">
          <span class="mod__num" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
          <h3 class="mod__name">{{ s.nome }}</h3>
          <p class="mod__desc">{{ s.descricao }}</p>
          <p v-if="s.preco" class="price">{{ s.preco }}</p>
          <span class="mod__arrow" aria-hidden="true">→</span>
        </li>
      </ol>
    </div>
  </section>
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import { contentStore } from '../../stores/content.store'
@Component
class ServicesSection extends Vue {
  get site() {
    return contentStore.site
  }
}
export default toNative(ServicesSection)
</script>
