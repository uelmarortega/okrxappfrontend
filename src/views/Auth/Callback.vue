<template>
  <div>Authenticating...</div>
</template>
<script lang="ts">
export default {
  layout: 'basic'
}
</script>
<script setup lang="ts">
// npm dependencies
import Cookies from 'js-cookie'
import { onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

// store
import { authStore } from '@/stores/auth'

const route = useRoute()
const router = useRouter()

onMounted(() => {
  const code_verifier = Cookies.get('code_verifier')

  // @ts-ignore
  authStore()
    .convertAuthCodeToToken(route.query.code + '', code_verifier || '')
    .then(() => {
      router.push({ name: 'organization_selection' })
    })
})
</script>
