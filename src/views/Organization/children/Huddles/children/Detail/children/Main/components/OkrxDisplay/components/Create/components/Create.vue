<template>
  <div>
    <Modal ref="modal">
      <div class="w-[1100px] bg-white rounded dark:bg-black-700">
        <div class="flex items-center border-b dark:border-b-gray-600 px-4 py-4">
          <p class="font-bold dark:text-white">
            Select {{ title }} Scoreboard
          </p>
          <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer dark:text-black-400" @click="hide" />
        </div>
        <div class="relative min-h-[300px] mt-4">
          <div class="p-4">
            <HuddleSearchSelect ref="huddleSelect" id="client" @selectedItem="handleHuddleSelected"
              @clearItem="currentHuddle = null" useSlot>
              <template v-slot:default="item">
                <div class="block space-y-1">
                  <p>{{ item.name }}</p>
                  <p class="text-sm text-gray-500">{{ item.huddle_users.length }} team members</p>
                </div>
              </template>
            </HuddleSearchSelect>
          </div>

          <div v-if="currentHuddle">
            <div class="px-4">
              <label class="text-gray-600 dark:text-white">Select from {{ currentHuddle.name }}'s Scoreboard</label>
              <PerfectScrollbar class="max-h-[60vh] relative px-5">
                <OkrxSelector ref="okrxSelector" :query="{ status: Status.Active }"
                  :okrxable-id="currentHuddle.huddle_id" okrxable-type="huddle" class="mt-4" :form="form" />
              </PerfectScrollbar>
            </div>

            <div class="flex p-4 border-t">
              <div class="ml-auto">
                <button class="mr-5" @click="hide">Cancel</button>
                <Button :disabled="form.busy || !form.okrx_id" @click="submit" variant="primary">
                  <Spinner color="purple" v-if="form.busy" class="inline mr-2" />
                  Submit
                </Button>
              </div>
            </div>
          </div>
          <div v-else class="text-gray-500 px-4" @click="focusHuddleSelect">
            Please <span class="text-primary dark:text-white">select</span> a team first.
          </div>
        </div>
      </div>
    </Modal>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue';
import { Spinner } from 'flowbite-vue';

// custom types
import type { Huddle } from '@/types/Huddle/Huddle';

// stores
import { okrxDisplayStore } from '@/stores/okrx/okrx_display';
import { userStore } from '@/stores/user';
import { sessionStore } from '@/stores/session/session';

// enums
import Model from '@/enum/modules/Model';
import Status from '@/enum/modules/okrx/Status';

// enums
import OkrxDisplayType from '@/enum/modules/okrx/OkrxDisplayType';

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import OkrxSelector from '@/components/atomic-design/molecules/Okrx/OkrxSelector/index.vue'
import HuddleSearchSelect from '@/components/atomic-design/molecules/HuddleSearchSelect.vue'
import Button from '@/components/atomic-design/atoms/Button.vue'

// state
const modal = ref<InstanceType<typeof Modal>>()
const currentHuddle = ref<Huddle | null>(null)

const props = defineProps({
  huddle: {
    type: Object as PropType<Huddle>,
    required: true
  },
})

// state
const type = ref()
const huddleSelect = ref<InstanceType<typeof HuddleSearchSelect>>()
const form = ref(new Form({
  okrx_id: null,
  okrx_displayable_id: null,
  okrx_displayable_type: null,
  type: null,
  order: null,
  eager_loads: ['okrx.okrxEntries', 'okrx.okrxWaypoints'],
}))

// computed
const user = computed(() => userStore().entries.find(i => i.user_id === sessionStore().meta?.current_user_id))
const title = computed(() => type.value === OkrxDisplayType.Reference ? 'Reference' : 'Sub-Team Reference')

const order = computed(() => {
  const reference_scoreboards = okrxDisplayStore().entries.filter(i => i.okrx_displayable_id === props.huddle.huddle_id && i.okrx_displayable_type === Model.Huddle && i.type === OkrxDisplayType.Reference)
    .sort((a, b) => a.order - b.order)

  console.log(reference_scoreboards)

  return reference_scoreboards[0]?.order + 1 || 1
})

// functions
function handleHuddleSelected(data: Huddle) {
  currentHuddle.value = data
}

function show() {
  currentHuddle.value = null
  form.value.okrx_displayable_id = props.huddle.huddle_id
  form.value.okrx_displayable_type = Model.Huddle
  form.value.order = order.value
  form.value.type = type.value

  if (type.value === OkrxDisplayType.SubTeamReference) {
    form.value.owner_id = user.value?.user_id
  }

  modal.value?.show()

  setTimeout(() => {
    focusHuddleSelect()
  }, 200)
}

function hide() {
  if (modal.value) {
    modal.value.hide()
  }
}

function focusHuddleSelect() {
  huddleSelect.value?.focus()
}

function displayType(display_type: OkrxDisplayType) {
  type.value = display_type
}

function submit() {
  okrxDisplayStore().post(form.value)
    .then(() => {
      hide()
    })
}

defineExpose({
  show,
  hide,
  displayType
})
</script>