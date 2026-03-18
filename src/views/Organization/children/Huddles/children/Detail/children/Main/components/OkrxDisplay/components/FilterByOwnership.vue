<template>
  <Dropdown dontCloseOnContentClick align="left" width="[250px]">
    <template #trigger>
      <button class="flex border border-gray-300 items-center py-1 px-[8px] hover:bg-gray-300 cursor-pointer dark:border-gray-600 dark:text-black-400 dark:hover:text-white dark:hover:bg-black-600">
        <Fa :icon="['fad', 'bars-filter']" class="w-[14px] h-[11px]" />
        <div class="text-[11px] h-full">Filter By Ownership</div>
      </button>

    </template>

    <template #content>
      <div class="w-[250px]">
        <div v-for="(option, index) in options" :key="index" class="px-2 py-1 "
          :class="index != options.length - 1 ? 'border-b-[1px] dark:border-b-gray-600' : ''">
          <div class="flex text-[14px] gap-2">
            <CheckBox v-model="form.scoreboards_display" :value="option.value" @change="changed()"
              :disabled="form.busy">
              <span :class="{ 'text-gray-600': form.busy }">{{ option.text }}</span>
            </CheckBox>
          </div>
        </div>
      </div>
    </template>
  </Dropdown>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, onMounted, type PropType, watch } from 'vue'

// common components
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'
import CheckBox from '@/components/atomic-design/atoms/Checkbox.vue'

// types
import HuddleScoreboardsDisplay from '@/enum/modules/huddle/HuddleScoreboardsDisplay'

// store
import { huddleStore } from '@/stores/huddle/huddle';

const props = defineProps({
  scoreboardsDisplay: {
    type: Array as PropType<HuddleScoreboardsDisplay[]>,
    required: true
  },
  huddleId: {
    type: Number,
    required: true
  }
})

const form = ref<Form>(new Form({
  scoreboards_display: null,
}))

const options = ref([
  { text: 'Show Reference Scoreboards', value: HuddleScoreboardsDisplay.ReferenceGoals },
  { text: 'Show Sub-Team Reference Scoreboards', value: HuddleScoreboardsDisplay.SubTeamReference },
  { text: 'Show Team Scoreboards', value: HuddleScoreboardsDisplay.Team },
  { text: 'Show Individual Scoreboards', value: HuddleScoreboardsDisplay.Individual },
])

watch(() => props.scoreboardsDisplay, (val) => {
  form.value.scoreboards_display = val
})

function changed() {
  huddleStore().patch(props.huddleId, form.value)
}

onMounted(async () => {
  form.value.scoreboards_display = props.scoreboardsDisplay
})

</script>