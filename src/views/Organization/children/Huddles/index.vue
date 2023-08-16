<template>
  <div v-permission="'Huddles.view|Huddles.view-owned'">Huddles</div>
</template>
<script setup lang="ts">
// npm dependencies
import { onMounted } from 'vue'

// store
import { okrxStore } from '@/stores/okrx/okrx'

onMounted(() => {
  okrxStore().get()
})
</script>