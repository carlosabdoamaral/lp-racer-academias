<template>
  <footer class="footer">
    <div class="container footer__big" aria-hidden="true">{{ site.empresa.nome }}</div>
    <div class="container footer__grid">
      <div>
        <p class="footer__label">Endereço</p>
        <p>
          {{ site.localizacao.endereco }}<br />{{ site.localizacao.bairro }},
          {{ site.localizacao.cidade }}
        </p>
      </div>
      <div>
        <p class="footer__label">Contato</p>
        <p>
          <span v-if="site.contato.telefone">{{ site.contato.telefone }}<br /></span>
          <a
            v-if="site.contato.instagram"
            :href="site.contato.instagram"
            target="_blank"
            rel="noopener"
            >Instagram</a
          >
        </p>
      </div>
      <div>
        <p class="footer__label">{{ site.empresa.nome }}</p>
        <p>© {{ year }}<br /><RouterLink to="/privacidade">Política de privacidade</RouterLink></p>
      </div>
    </div>
  </footer>
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import { contentStore } from '../../stores/content.store'

@Component
class FooterSection extends Vue {
  get site() {
    return contentStore.site
  }
  year = new Date().getFullYear()
}
export default toNative(FooterSection)
</script>
