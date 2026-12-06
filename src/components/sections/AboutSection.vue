<template>
  <section id="sobre" class="section">
    <div class="container narrow">
      <h2>{{ site.sobre.titulo }}</h2>
      <p>{{ site.sobre.texto }}</p>
    </div>
  </section>
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import { contentStore } from '../../stores/content.store'

@Component
class AboutSection extends Vue {
  get site() {
    return contentStore.site
  }
}
export default toNative(AboutSection)
</script>
