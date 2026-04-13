<template>
  <RouterView class="h-full" />
  <FeedbackWidget />
</template>
<script setup>
import FeedbackWidget from '@/components/atomic-design/molecules/FeedbackWidget/index.vue'
</script>
<script>
export default {
  middleware: ['auth', 'check-subscription', 'check-organization']
}
</script>
