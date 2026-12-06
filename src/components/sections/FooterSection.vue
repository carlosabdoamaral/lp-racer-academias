<template>
  <footer class="footer">
    <div class="container">
      <p>
        <strong>{{ site.empresa.nome }}</strong>
      </p>
      <p>
        {{ site.localizacao.endereco }}, {{ site.localizacao.cidade }}
        <span v-if="site.contato.telefone"> · {{ site.contato.telefone }}</span>
      </p>
      <p><RouterLink to="/privacidade">Política de privacidade</RouterLink></p>
      <p>© {{ year }} {{ site.empresa.nome }}</p>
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
