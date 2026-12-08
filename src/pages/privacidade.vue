<template>
  <main id="conteudo" class="section">
    <div class="container narrow">
      <h1>Política de privacidade</h1>
      <p>
        Esta política explica como {{ site.empresa.nome }} trata dados pessoais neste site, conforme
        a Lei Geral de Proteção de Dados (Lei 13.709/2018).
      </p>
      <h2>Dados coletados</h2>
      <p>
        Não coletamos dados pessoais automaticamente sem a sua permissão. Se você aceitar os cookies
        de análise, usamos o Google Analytics para medir visitas de forma agregada e com IP
        anonimizado.
      </p>
      <p>
        Ao entrar em contato pelo WhatsApp ou telefone, os dados que você enviar são usados apenas
        para responder ao seu pedido.
      </p>
      <h2>Cookies</h2>
      <p>
        Você pode aceitar ou recusar os cookies de análise no aviso exibido na primeira visita. Para
        mudar a decisão, limpe os dados do site no seu navegador.
      </p>
      <h2>Seus direitos</h2>
      <p>
        Você pode pedir acesso, correção ou exclusão dos seus dados a qualquer momento
        <template v-if="site.contato.email">
          pelo e-mail <a :href="`mailto:${site.contato.email}`">{{ site.contato.email }}</a>.
        </template>
        <template v-else>
          pelo WhatsApp
          <a :href="waLink" target="_blank" rel="noopener noreferrer">{{
            site.contato.telefone
          }}</a>.
        </template>
      </p>
      <h2>Controlador</h2>
      <p>
        {{ site.empresa.nome }}, {{ site.localizacao.endereco }}, {{ site.localizacao.cidade }}.
      </p>
      <p><RouterLink to="/">Voltar para a página inicial</RouterLink></p>
    </div>
  </main>
</template>

<script lang="ts">
import { Component, Setup, Vue, toNative } from 'vue-facing-decorator'
import { useHead } from '@unhead/vue'
import { contentStore } from '../stores/content.store'
import { buildHead } from '../services/seo'
import { whatsappLink } from '../services/contact'

@Component
class PrivacidadePage extends Vue {
  @Setup(() =>
    useHead(
      buildHead(
        contentStore.site,
        '/privacidade',
        `Privacidade | ${contentStore.site.empresa.nome}`,
      ),
    ),
  )
  head!: unknown

  get site() {
    return contentStore.site
  }
  get waLink() {
    return whatsappLink(this.site.contato.whatsapp)
  }
}
export default toNative(PrivacidadePage)
</script>
