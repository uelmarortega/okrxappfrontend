<template>
  <div class="absolute left-[50%] top-[50%] -translate-x-1/2">
    <div class="-translate-y-1/2">
      <img src="@/assets/logo/okrx-logo.svg" class="mr-8 w-[200px]" />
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
import { onMounted } from 'vue'
//
// store
import { authStore } from '@/stores/auth'

onMounted(async () => {
  const url = await authStore().getRedirectUrl()

  Cookies.set('code_verifier', url.data.code_verifier)
  window.location.href = url.data.url
})
</script>
