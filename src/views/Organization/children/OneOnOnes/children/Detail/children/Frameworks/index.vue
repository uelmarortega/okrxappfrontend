<template>
  <router-view :oneOnOne="oneOnOne" />
</template>
<script setup lang="ts">
// npm dependencies
import { watch, type PropType } from 'vue'
import { useRoute, useRouter } from 'vue-router';

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import { sessionStore } from '@/stores/session/session';
import SessionStatus from '@/enum/modules/session/SessionStatus';

const route = useRoute()
const router = useRouter()

defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  }
})

watch(() => sessionStore().meta?.framework_id, () => {
  if (sessionStore().currentSession?.status == SessionStatus.InProgress) {
    if (route.params?.framework_id != sessionStore().meta?.framework_id) {
      if (sessionStore().meta?.framework_id) {
        router.push({ name: 'one_on_one.frameworks.detail', params: { framework_id: sessionStore().meta?.framework_id } })
      } else {
        router.push({ name: 'one_on_one.frameworks.list' })
      }
    }
  }
}, { immediate: true })
</script>
