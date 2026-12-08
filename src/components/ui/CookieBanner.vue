<template>
  <div v-if="visible" ref="box" class="cookie" role="region" aria-label="Aviso de cookies">
    <p>
      Usamos cookies de análise somente com a sua permissão.
      <RouterLink to="/privacidade">Política de privacidade</RouterLink>
    </p>
    <div class="cookie__actions">
      <button type="button" class="btn btn--secondary" @click="reject">Recusar</button>
      <button type="button" class="btn btn--secondary" @click="accept">Aceitar</button>
    </div>
  </div>
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import { consentStore } from '../../stores/consent.store'

// Aceitar e Recusar têm o mesmo estilo de propósito (LGPD).
@Component
class CookieBanner extends Vue {
  mountedOnClient = false
  get visible() {
    return this.mountedOnClient && !consentStore.state.decided
  }
  observer: ResizeObserver | null = null
  mounted() {
    this.mountedOnClient = true
    this.$nextTick(() => this.reserve())
  }
  beforeUnmount() {
    this.release()
  }
  /** Reserva a altura do aviso no fim da página para ele não cobrir o foco nem o botão flutuante. */
  reserve() {
    const box = this.$refs.box as HTMLElement | undefined
    if (!box || typeof ResizeObserver === 'undefined') return
    const root = document.documentElement
    root.classList.add('has-cookie')
    this.observer = new ResizeObserver(() =>
      root.style.setProperty('--cookie-h', `${box.offsetHeight}px`),
    )
    this.observer.observe(box)
  }
  release() {
    this.observer?.disconnect()
    this.observer = null
    document.documentElement.classList.remove('has-cookie')
  }
  accept() {
    consentStore.accept()
    this.release()
  }
  reject() {
    consentStore.reject()
    this.release()
  }
}
export default toNative(CookieBanner)
</script>
