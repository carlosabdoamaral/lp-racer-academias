<template>
  <section id="sobre" class="section about">
    <div class="container about__grid">
      <div class="about__media">
        <img
          v-if="site.sobre.imagem"
          class="about__img"
          :src="asset(site.sobre.imagem)"
          :alt="site.sobre.imagemAlt"
          width="1672"
          height="941"
          loading="lazy"
          decoding="async"
        />
        <span v-if="site.empresa.fundacao" class="about__year" aria-hidden="true">{{
          site.empresa.fundacao
        }}</span>
      </div>
      <div>
        <p class="eyebrow">Nossa história</p>
        <h2 class="display">{{ site.sobre.titulo }}</h2>
        <p class="about__text">{{ site.sobre.texto }}</p>
        <p v-if="site.empresa.slogan" class="about__slogan">“{{ site.empresa.slogan }}”</p>
      </div>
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
  asset(p: string) {
    return /^https?:/.test(p) ? p : import.meta.env.BASE_URL + p
  }
}
export default toNative(AboutSection)
</script>
