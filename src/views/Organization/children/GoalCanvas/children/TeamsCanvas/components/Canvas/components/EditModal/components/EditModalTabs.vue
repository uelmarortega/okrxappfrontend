<template>
  <div class="flex items-center border-b relative w-full dark:border-gray-600 dark:bg-black-800">
    <p v-for="(tab, index) in tabs" :key="index"
      class="cursor-pointer employment-tab mb-0 px-4 py-3 flex items-center font-bold"
      :class="[{ 'border-b-[3px] border-sky-400 dark:border-white bg-gray-50 dark:bg-black-700 dark:text-white': tab.label === labelSelected }, { 'border-b-[2px] border-transparent': tab.label !== labelSelected }]"
      @click="showTabPage(tab.label)">
      <Fa v-if="tab.icon" :icon="tab.icon" class="text-gray-400 "
        :class="[{ 'text-sky-400 dark:text-white': tab.label === labelSelected }]" />
      <span class="px-2 text-[13px] text-gray-400" :class="{ 'text-sky-400 dark:text-white': tab.label === labelSelected }"> {{ tab.label
        }}</span>
    </p>
  </div>
</template>
<script setup lang="ts">
//npm
import { ref, type PropType } from 'vue';
import { useRouter } from 'vue-router';

// custom types
import type { Huddle } from '@/types/Huddle/Huddle';

const props = defineProps({
  huddle: {
    type: Object as PropType<Huddle>,
    required: true
  },
})

const labelSelected = ref('Team Members')
const router = useRouter()

const emits = defineEmits(['setTabPage'])

const tabs = ref([
  {
    label: 'Team Members',
    icon: ['fas', 'user-group'],
  },
  {
    label: 'Scoreboards',
    icon: ['fal', 'arrow-up-right-from-square'],
  },
  {
    label: 'Huddle Info',
    icon: ['fa', 'info-circle'],
  },
])

function showTabPage(selected: any) {
  if (selected !== 'Scoreboards') {
    labelSelected.value = selected
    emits('setTabPage', selected)
  } else {
    const routeData = router.resolve({ name: 'huddle.main.okrxs', params: { huddle_id: props.huddle.huddle_id } });
    window.open(routeData.href, '_blank');
  }
}
</script>