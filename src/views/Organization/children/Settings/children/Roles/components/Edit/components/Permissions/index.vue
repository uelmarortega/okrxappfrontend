<template>
  <div>
    <Permission class="mb-2" v-for="(permission, index) in permissions" :key="index" :permission="permission" :form="form" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed } from 'vue';

// composables
import usePermission from '@/composables/utils/Permission/usePermission';

// relative components
import Permission from './components/Permission/index.vue'

defineProps({
  form: {
    type: Form,
    required: true
  },
})

// computed
const permissions = computed(() => usePermission().getEnabledPermissions())
</script>