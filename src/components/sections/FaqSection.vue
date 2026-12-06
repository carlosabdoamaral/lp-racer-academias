<template>
  <section id="faq" class="section">
    <div class="container faq__grid">
      <div class="section__head">
        <p class="eyebrow">Dúvidas</p>
        <h2 class="display">Perguntas frequentes</h2>
      </div>
      <div>
        <details v-for="f in site.faq" :key="f.pergunta" class="faq">
          <summary>{{ f.pergunta }}<span class="faq__plus" aria-hidden="true"></span></summary>
          <p>{{ f.resposta }}</p>
        </details>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import { contentStore } from '../../stores/content.store'

@Component
class FaqSection extends Vue {
  get site() {
    return contentStore.site
  }
}
export default toNative(FaqSection)
</script>
