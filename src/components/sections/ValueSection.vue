<template>
  <section id="proposta" class="section">
    <div class="container">
      <div class="section__head">
        <p class="eyebrow">Por que treinar aqui</p>
        <h2 class="display">{{ site.proposta.titulo }}</h2>
      </div>
      <div class="bento">
        <article
          v-for="(item, i) in site.proposta.itens"
          :key="item.titulo"
          :class="['bento__item', `bento__item--${i}`]"
        >
          <span class="bento__num" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
          <h3>{{ item.titulo }}</h3>
          <p>{{ item.texto }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import { contentStore } from '../../stores/content.store'
@Component
class ValueSection extends Vue {
  get site() {
    return contentStore.site
  }
}
export default toNative(ValueSection)
</script>
