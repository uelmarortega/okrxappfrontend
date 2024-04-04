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
import { onMounted } from 'vue'

// store
import { authStore } from '@/stores/auth'
import { useRoute } from 'vue-router';

const route = useRoute()

onMounted(async () => {
  const url = await authStore().getRedirectUrl(import.meta.env.VITE_USE_GOTEAM_APP_LOGIN !== 'true' || route.query.use_fall_back === 'true', route.query.force === 'true')
  window.location.href = url
})
</script>
