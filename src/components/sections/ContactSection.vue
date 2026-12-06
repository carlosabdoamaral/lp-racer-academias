<template>
  <section id="contato" class="cta-final">
    <div class="container">
      <p class="eyebrow eyebrow--ink">Bora começar?</p>
      <h2 class="cta-final__title">Fale com a<br />{{ site.empresa.nome }}</h2>
      <div class="actions">
        <a
          v-if="waLink"
          class="btn btn--dark btn--lg"
          :href="waLink"
          target="_blank"
          rel="noopener"
          @click="onWhatsapp"
          >Chamar no WhatsApp <span class="btn__arrow" aria-hidden="true">→</span></a
        >
        <a
          v-if="site.contato.telefone"
          :href="phone"
          class="btn btn--outline-dark btn--lg"
          @click="onPhone"
          >Ligar: {{ site.contato.telefone }}</a
        >
      </div>
      <form v-if="formAction" class="form" :action="formAction" method="POST" @submit="onSubmit">
        <label>Nome <input name="nome" required autocomplete="name" /></label>
        <label>E-mail <input name="email" type="email" required autocomplete="email" /></label>
        <label>Mensagem <textarea name="mensagem" rows="4" required></textarea></label>
        <button type="submit" class="btn btn--dark">Enviar</button>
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
import { currentUtms, formspreeEndpoint, phoneLink, whatsappLink } from '../../services/contact'
import { track } from '../../services/analytics'
@Component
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
