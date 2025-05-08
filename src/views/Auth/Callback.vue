<template>
  <div v-if="status == null" class="dark:text-black-400">Authenticating...</div>
  <div v-else-if="status == 404" class="text-center flex h-full items-center">
    <div class="mx-auto">
      <div class="text-[100px] text-danger">
        <Fa :icon="['fad', 'road-barrier']" />
      </div>
      <div class="max-w-[500px]">
        <div class="text-xl">
          GoTeam App Support Needed
        </div>
        You are currently not assigned to an organization that is known in OKRx.app. You're account might not be
        configured properly. Please contact the GoTeam App Team for support.
      </div>
    </div>
  </div>
  <div v-else-if="status == 400" class="text-center flex h-full items-center">
    <div class="mx-auto">
      <div class="text-[100px]">
        <Fa :icon="['fad', 'road-barrier']" />
      </div>
      <div class="max-w-[500px]">
        <div class="text-xl">
          Invalid Request
        </div>
        The request you made is invalid. Back to the <router-link class="text-primary" to="/">home page</router-link>.
      </div>
    </div>
  </div>
</template>
<script lang="ts">
export default {
  layout: 'basic'
}
</script>
<script setup lang="ts">
// npm dependencies
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

// store
import { authStore } from '@/stores/auth'

const route = useRoute()
const router = useRouter()

// refs
const status = ref(null)

onMounted(() => {
  authStore()
    .convertAuthCodeToToken(route.query.code?.toString() || '', route.query.state?.toString() || '')
    .then(() => {
      router.push({ name: 'organization_selection' })
    })
    .catch(err => {
      status.value = err.response?.status
    })
})
</script>
