<template>
  <section id="servicos" class="section section--alt">
    <div class="container">
      <h2>Serviços</h2>
      <div class="grid">
        <BaseCard v-for="s in site.servicos" :key="s.nome" :title="s.nome">
          <p>{{ s.descricao }}</p>
          <p v-if="s.preco" class="price">{{ s.preco }}</p>
        </BaseCard>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import { contentStore } from '../../stores/content.store'
import BaseCard from '../ui/BaseCard.vue'
@Component({ components: { BaseCard } })
class ServicesSection extends Vue {
  get site() {
    return contentStore.site
  }
}
export default toNative(ServicesSection)
</script>
