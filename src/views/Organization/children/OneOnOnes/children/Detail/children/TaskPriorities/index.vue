<template>
  <div>
    <div v-if="isLoaded">
      <div class="p-4">
        <div class="text-lg mb-4 dark:text-white">
          Top Priorities
        </div>
        <HuddleSearchSelect ref="huddleSelect" @selectedItem="handleSelectedHuddle" :query="query" useSlot notClearable>
          <template v-slot:default="item">
            <div class="block space-y-1">
              <p>{{ item.name }}</p>
              <p class="text-sm text-gray-500">{{ item.huddle_users.length }} team members</p>
            </div>
          </template>
        </HuddleSearchSelect>
      </div>
      <div class="p-4 mb-5" v-if="taskPriorityFormat === '1-3-5-model'">
        <V135Model :huddle-id="macro?.meta?.huddle_id" v-if="authHuddleUser" :huddleUser="authHuddleUser"
          :date="format(oneOnOneStore().currentDate, 'yyyy-MM-dd')" />
      </div>
      <div v-else-if="!macro?.meta?.huddle_id" class="text-gray-500 px-4 dark:text-black-400">
        No Huddle Selected. Please select a huddle first.
      </div>
      <div v-else class="text-gray-500 px-4 dark:text-black-400">
        Only 1-3-5 Model is supported at the moment.
      </div>
    </div>
    <div v-else class="p-4">
      <LoaderPlaceholder />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref, type PropType, watch, nextTick } from 'vue';
import { format } from 'date-fns';

// custom types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne';
import type { Huddle } from '@/types/Huddle/Huddle';

// enums
import Model from '@/enum/modules/Model';
import MacroName from '@/enum/modules/macro/MacroName';

// store
import { macrosStore } from '@/stores/macro/macros';
import { huddleStore } from '@/stores/huddle/huddle';
import { huddleUserStore } from '@/stores/huddle/huddle_user';
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one';
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user';

// common components
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'
import HuddleSearchSelect from '@/components/atomic-design/molecules/HuddleSearchSelect.vue'

// module components
import V135Model from '@/views/Organization/children/Huddles/children/Detail/children/Main/children/TaskPriorities/components/135Model/index.vue'
import OneOnOneUserRole from '@/enum/modules/one_on_one/OneOnOneUserRole';

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  }
})

// computed
const memberOneOnOneUser = computed(() => oneOnOneUserStore().entries.find(i => i.one_on_one_id === props.oneOnOne.one_on_one_id && i.role === OneOnOneUserRole.Member))
const macro = computed(() => macrosStore().entries.find(i => i.macroable_id === props.oneOnOne.one_on_one_id &&
  i.macroable_type === Model.OneOnOne &&
  i.name === MacroName.top_priorities))
const authHuddleUser = computed(() => huddleUserStore().entries.find(i => i.huddle_id === macro.value?.meta?.huddle_id && i.user_id === memberOneOnOneUser.value?.user_id))
const query = computed(() => ({ member_user_id: memberOneOnOneUser.value?.user_id }))
const taskPriorityFormat = computed(
  () => authHuddleUser?.value?.task_priority_format || huddleStore().entries.find(i => i.huddle_id === macro.value?.meta?.huddle_id)?.task_priority_format
)

// state
const isLoaded = ref(false)
const huddleSelect = ref<InstanceType<typeof HuddleSearchSelect>>()

// functions
function fetchMacro() {
  isLoaded.value = false
  macrosStore().get({
    params: {
      macroable_id: props.oneOnOne.one_on_one_id,
      macroable_type: Model.OneOnOne,
      name: MacroName.top_priorities
    }, use_fetch_history: true
  })
    .then(async (data) => {
      if (data?.data.length === 0) {
        await createMacro()
      }

      isLoaded.value = true
    })
}
async function createMacro() {
  const form = new Form({
    macroable_id: props.oneOnOne.one_on_one_id,
    macroable_type: Model.OneOnOne,
    name: 'top_priorities',
    is_enabled: true
  })

  await macrosStore().post(form)
}
function handleSelectedHuddle(huddle: Huddle) {
  if (macro.value) {
    const form = new Form({
      meta: {
        ...macro.value?.meta,
        huddle_id: huddle.huddle_id
      }
    })

    macrosStore().patch(macro.value.macro_id, form)
  }
}
function fetchHuddle() {
  if (macro.value?.meta?.huddle_id) {
    huddleStore().find(macro.value.meta.huddle_id, {
      eager_loads: ['currentHuddleUser'],
      user_id: memberOneOnOneUser.value?.user_id
    }, null, true)
      .then((huddle: Huddle) => {
        huddleSelect.value?.select(huddle)
      })
  }
}

onMounted(async () => {
  await macrosStore().listen(props.oneOnOne.one_on_one_id, Model.OneOnOne)
  fetchMacro()
  nextTick(() => {
    fetchHuddle()
  })
})

watch(() => macro.value?.meta?.huddle_id, () => {
  fetchHuddle()
})
</script>
