<template>
  <HuddleSearchSelect v-if="!isLoading" ref="huddleSelect" @selectedItem="handleSelectedHuddle" :query="query" useSlot notClearable>
    <template v-slot:default="item">
      <div class="block space-y-1">
        <p>{{ item.name }}</p>
        <p class="text-sm text-gray-500">{{ item.huddle_users.length }} team members</p>
      </div>
    </template>
  </HuddleSearchSelect>
  <Spinner color="purple" v-else />
</template>
<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref, watch, type PropType } from 'vue';
import { Spinner } from 'flowbite-vue'

// custom types
import type { Huddle } from '@/types/Huddle/Huddle';
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport';

// common components
import HuddleSearchSelect from '@/components/atomic-design/molecules/HuddleSearchSelect.vue'
import { huddleStore } from '@/stores/huddle/huddle';

const props = defineProps({
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  },
  form: {
    type: Object as PropType<Form>,
    required: true
  },
})

// computed
const query = computed(() => {
  return {
    user_id: props.winWinReport.user_id
  }
})

const huddleSelect = ref<InstanceType <typeof HuddleSearchSelect>>()

// state
const isLoading = ref(false)

// computed
const huddle = computed(() => huddleStore().entries.find(i => i.huddle_id === props.winWinReport.huddle_setting.huddle_id))

// functions
function handleSelectedHuddle(data: Huddle) {
  props.form.huddle_setting.huddle_id = data.huddle_id
}
async function fetchHuddle() {
  if (props.winWinReport.huddle_setting.huddle_id && !huddle.value) {
    isLoading.value = true
    await huddleStore().find(props.winWinReport.huddle_setting.huddle_id)
    isLoading.value = false
  }

  if (huddle.value) {
    huddleSelect.value?.select(huddle.value)
  
  }
}

onMounted(() => {
  fetchHuddle()
})

watch(() => props.winWinReport.huddle_setting.huddle_id, () => {
  fetchHuddle()
})
</script>