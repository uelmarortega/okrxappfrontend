<template>
  <div class="space-y-2">
    <label for="observers" class="text-sm text-gray-900 font-normal dark:text-black-400"> Observers </label>
    <div v-if="observers.length">
      <Observer v-for="observer in observers" :key="observer.one_on_one_user_id" :oneOnOneUser="observer" />
    </div>

    <AddObserver :oneOnOne="oneOnOne" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, computed } from 'vue';

// custom types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne';

// enums
import OneOnOneUserRole from '@/enum/modules/one_on_one/OneOnOneUserRole';

// common components
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user';

// relative components
import Observer from './components/Observer.vue'
import AddObserver from './components/AddObserver.vue'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
})

// computed
const observers = computed(() => oneOnOneUserStore().entries.filter(i => i.one_on_one_id == props.oneOnOne.one_on_one_id && i.role === OneOnOneUserRole.Observer))
</script>