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
import { onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

// store
import { authStore } from '@/stores/auth'

const route = useRoute()
const router = useRouter()

onMounted(() => {
  // @ts-ignore
  authStore()
    .convertAuthCodeToToken(route.query.code?.toString() || '', route.query.state?.toString() || '')
    .then(() => {
      router.push({ name: 'organization_selection' })
    })
})
</script>
