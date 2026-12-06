<template>
  <section id="contato" class="section">
    <div class="container narrow center">
      <h2>Fale com a {{ site.empresa.nome }}</h2>
      <p>{{ site.hero.subtitulo }}</p>
      <div class="actions">
        <BaseButton v-if="waLink" :href="waLink" external @click="onWhatsapp">{{
          site.hero.cta
        }}</BaseButton>
        <BaseButton v-if="site.contato.telefone" :href="phone" variant="secondary" @click="onPhone">
          Ligar: {{ site.contato.telefone }}
        </BaseButton>
      </div>
      <form v-if="formAction" class="form" :action="formAction" method="POST" @submit="onSubmit">
        <label>Nome <input name="nome" required autocomplete="name" /></label>
        <label>E-mail <input name="email" type="email" required autocomplete="email" /></label>
        <label>Mensagem <textarea name="mensagem" rows="4" required></textarea></label>
        <button type="submit" class="btn btn--primary">Enviar</button>
      </form>
      <p v-if="site.contato.email">
        E-mail: <a :href="`mailto:${site.contato.email}`">{{ site.contato.email }}</a>
      </p>
    </div>
  </section>
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import { contentStore } from '../../stores/content.store'
import BaseButton from '../ui/BaseButton.vue'
import { currentUtms, formspreeEndpoint, phoneLink, whatsappLink } from '../../services/contact'
import { track } from '../../services/analytics'
@Component({ components: { BaseButton } })
class ContactSection extends Vue {
  get site() {
    return contentStore.site
  }
  utms: string[] = []
  formAction = formspreeEndpoint
  get waLink() {
    const c = this.site.contato
    return c.whatsapp ? whatsappLink(c.whatsapp, c.mensagemWhatsapp, this.utms) : ''
  }
  get phone() {
    return phoneLink(this.site.contato.telefone ?? '')
  }
  mounted() {
    this.utms = currentUtms()
  }
  onWhatsapp() {
    track('click_cta_principal', { origem: 'contato' })
    track('click_whatsapp', { origem: 'contato' })
  }
  onPhone() {
    track('click_phone')
  }
  onSubmit() {
    track('submit_form')
  }
}
export default toNative(ContactSection)
</script>
