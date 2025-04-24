<template>
  <div>
    <div class="border-b p-3 dark:border-b-gray-600">
      <label class="mb-1 text-gray-600 dark:text-black-400">Select Team</label>
      <HuddleSearchSelect ref="huddleSelect" id="client" @selectedItem="handleSelectedItem"
        @clearItem="removeSelectedItem" useSlot>
        <template v-slot:default="item">
          <div class="block space-y-1">
            <p class="dark:text-white">{{ item.name }}</p>
            <p class="text-sm text-gray-500 dark:text-black-400">{{ item.huddle_users.length }} team members</p>
          </div>
        </template>
      </HuddleSearchSelect>
    </div>

    <div v-if="currentHuddle" class="p-3">
      <label class="text-gray-600 dark:text-black-400">Select from {{ currentHuddle.name }}'s Scoreboard</label>
      <BrainstormSelector ref="huddleBrainstorm" :okrxDisplayableId="currentHuddle.huddle_id"
        :okrxDisplayableType="'huddle'" class="mt-4" :okrxDisplayType="OKrxDisplayType.Team" :form="form"
        :paginated="true" />
    </div>
    <div v-else class="p-3 text-muted text-center">
      <div class="p-2 border-dashed rounded bg-light dark:bg-black-800/50 dark:text-black-400">
        Please select a team
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, type PropType, onMounted } from 'vue'

// types
import type { Huddle } from '@/types/Huddle/Huddle';
import OKrxDisplayType from '@/enum/modules/okrx/OkrxDisplayType'

// common components
import HuddleSearchSelect from '@/components/atomic-design/molecules/HuddleSearchSelect.vue'
import BrainstormSelector from '@/views/Organization/children/Huddles/children/Detail/children/Main/children/TaskPriorities/components/135Model/components/Group/components/Create/components/PowerMoves/components/BrainStormSelector/index.vue'

const props = defineProps({
  form: {
    type: Object,
    required: true
  },
  huddle: {
    type: Object as PropType<Huddle>,
  },
})

// state
const currentHuddle: any = ref(null)
const huddleSelect = ref<InstanceType<typeof HuddleSearchSelect>>()

function handleSelectedItem(data: any) {
  currentHuddle.value = data
}

function removeSelectedItem() {
  currentHuddle.value = null
}

onMounted(() => {
  if (props.huddle) {
    huddleSelect.value?.select(props.huddle)
  }
})

</script>