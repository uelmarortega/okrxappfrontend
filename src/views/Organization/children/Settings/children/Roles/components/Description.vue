<template>
  <div>
    {{ storedRole?.description }}
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';

// types
import type { Role } from '@/types/User/Role/Role';
import { roleStore } from '@/stores/role/role';

const props = defineProps({
  role: {
    type: Object as PropType<Role>,
    required: true
  }
})

// computed
const storedRole = computed(() => roleStore().entries.find(i => i.role_id === props.role.role_id))
</script>