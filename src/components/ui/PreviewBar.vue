<template>
  <p v-if="show" class="preview-bar" role="note">{{ text }}</p>
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import config from '../../../site.config.ts'
import { contentStore } from '../../stores/content.store'

// Faixa de demonstração: aparece enquanto o site estiver com noindex (antes da aprovação do cliente).
@Component
class PreviewBar extends Vue {
  get show() {
    return config.noindex
  }
  get text() {
    return contentStore.site.textos.previa
  }
}
export default toNative(PreviewBar)
</script>
