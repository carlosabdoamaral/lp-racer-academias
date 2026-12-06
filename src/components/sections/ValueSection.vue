<template>
  <section id="proposta" class="section">
    <div class="container">
      <h2>{{ site.proposta.titulo }}</h2>
      <div class="grid">
        <BaseCard v-for="item in site.proposta.itens" :key="item.titulo" :title="item.titulo">
          <BaseIcon v-if="item.icone" :name="item.icone" />
          <p>{{ item.texto }}</p>
        </BaseCard>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import { contentStore } from '../../stores/content.store'
import BaseCard from '../ui/BaseCard.vue'
import BaseIcon from '../ui/BaseIcon.vue'
@Component({ components: { BaseCard, BaseIcon } })
class ValueSection extends Vue {
  get site() {
    return contentStore.site
  }
}
export default toNative(ValueSection)
</script>
