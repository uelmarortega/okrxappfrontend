<template>
  <Dropdown dontCloseOnContentClick align="center" width="[300px]">
    <template #trigger>
      <button class="text-primary">
        {{ useDateFormatter().formatDate(oneOnOneStore().currentDate, 'eeee, dd MMM yyyy') }}
      </button>
    </template>

    <template #content>
      <div class="flex">
        <VDatePicker class="mx-auto" borderless v-model="oneOnOneStore().currentDate" mode="date" />
      </div>
    </template>
  </Dropdown>
</template>
<script setup lang="ts">
// npm dependencies
import { onMounted } from 'vue';

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter';

// stores
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one';

// common components
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'

onMounted(() => {
  oneOnOneStore().setCurrentDate(new Date())
})
</script>