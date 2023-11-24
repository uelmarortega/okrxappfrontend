<template>
  <div>
    <Permission class="mb-2" v-for="(permission, index) in permissions" :key="index" :permission="permission" :form="form" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed } from 'vue';

// constants
import { Permissions } from '@/constants/role/Permission';

// relative components
import Permission from './components/Permission/index.vue'

defineProps({
  form: {
    type: Form,
    required: true
  },
})

// computed
const permissions = computed(() => Permissions)
</script>