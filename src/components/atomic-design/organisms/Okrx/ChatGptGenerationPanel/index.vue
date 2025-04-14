<template>
  <div class="flex flex-col">
    <div class="border-b p-3 flex items-center dark:border-b-gray-600">
      <ChatGptIcon class="success mr-2 white" width="20" />
      <div class="dark:text-white">
        Chat GPT Suggestions
      </div>
      <div class="ml-auto" v-if="view === 'x-factor'" @click="cancelXFactorGeneration">
        <Button size="sm" v-tippy="'Back to Goals suggestions.'">
          <Fa :icon="['fal', 'arrow-left']"  />
        </Button>
      </div>
    </div>
    <div class="grow">
      <ObjectiveKeyResultGenerator v-show="view == 'okr'" class="grow" :user="user"
        :huddle="huddle" :okrxableType="okrxableType"
        @generateXFactors="generateXFactors" />
      <XFactorGenerator ref="xFactorGenerator" v-show="view == 'x-factor'" class="grow" :user="user"
        :huddle="huddle" :okrxableType="okrxableType" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, computed, onMounted } from 'vue';
import { Button } from 'flowbite-vue'

// custom types
import type { Huddle } from '@/types/Huddle/Huddle';

// stores
import { userStore } from '@/stores/user';
import { sessionStore } from '@/stores/session/session';

// common components
import ChatGptIcon from '@/components/atomic-design/atoms/icons/macro/ChatGpt.vue'

// relative components
import ObjectiveKeyResultGenerator from './components/ObjectiveKeyResultGenerator/index.vue'
import XFactorGenerator from './components/XFactorGenerator/index.vue'
import { okrxStore } from '@/stores/okrx/okrx';

defineProps({
  huddle: {
    type: Object as PropType<Huddle>,
    required: true
  },
  okrxableType: {
    type: String as PropType<'huddle' | 'user'>,
    required: true
  },
})

// states
const view = ref<'okr' | 'x-factor'>('okr')
const xFactorGenerator = ref<InstanceType<typeof XFactorGenerator>>()

// computed
const user = computed(() => {
  return userStore().entries.find(i => i.user_id === sessionStore().meta?.current_user_id)
})

// functions
function generateXFactors(data: any) {
  view.value = 'x-factor'
  xFactorGenerator.value?.generateXFactors(data)
}
function cancelXFactorGeneration() {
  view.value = 'okr'
  xFactorGenerator.value?.cancelCurrentRequest()
}

onMounted(() => {
  okrxStore().setXFactorGeneratorCallback(generateXFactors)
})
</script>