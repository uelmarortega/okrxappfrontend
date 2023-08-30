<template>
  <div class="absolute left-[50%] top-[50%] -translate-x-1/2">
    <div class="-translate-y-1/2">
      <img src="@/assets/logo/okrx-logo.svg" class="mr-8 w-[200px]" />

      <TipTapEditor class="mb-5" />
    </div>
  </div>
</template>

<script lang="ts">
export default {
  layout: 'basic',
  middleware: 'guest'
}
</script>

<script setup lang="ts">
// npm dependencies
import Cookies from 'js-cookie'
import { defineAsyncComponent, ref, onMounted } from 'vue'
//
// store
import { authStore } from '@/stores/auth'

onMounted(async () => {
  const url = await authStore().getRedirectUrl()

  Cookies.set('code_verifier', url.data.code_verifier)
  window.location.href = url.data.url
})

const TipTapEditor = defineAsyncComponent(() => import('@/components/TipTap/index.vue'))

const countries = [
  { value: 'us', label: 'United States' },
  { value: 'ca', label: 'Canada' },
  { value: 'fr', label: 'France' }
]
let selected = ref('')
</script>
