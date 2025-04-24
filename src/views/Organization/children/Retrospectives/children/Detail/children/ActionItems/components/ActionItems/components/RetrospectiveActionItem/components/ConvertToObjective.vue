<template>
  <Modal ref="modal">
    <div class="w-[500px] bg-white rounded dark:bg-black-700">
      <div class="flex items-center border-b px-6 py-4 dark:border-b-gray-600">
        <p class="font-bold text-gray-900 dark:text-white">Convert to Objective</p>
        <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer" @click="hide" />
      </div>
      <div class="flex flex-col gap-y-4">
        <form @keydown="form.onKeydown($event)" @submit.prevent="submit">
          <div class="min-h-[400px] max-h-[calc(100vh-300px)] overflow-auto px-6 py-4">
            <div class="mb-3">
              <div class="text-gray-500 mb-1">
                Owner
              </div>
              <div class="text-sm mb-1 dark:text-black-400">
                To whom should this Objective be assigned to?
              </div>
              <div class="flex">
                <div class="mr-5">
                  <Radio v-model="form.okrxable_type" :value="Model.Huddle" label="Huddle" />
                </div>
                <div>
                  <Radio v-model="form.okrxable_type" :value="Model.User" label="Team Member" />
                </div>
              </div>
            </div>
            <div v-if="form.okrxable_type == Model.Huddle" class="mb-3">
              <div class="text-gray-500 mb-1">
                Huddle
              </div>
              <HuddleSearchSelect :inputClass="form.errors.has('okrxable_id') ? 'border-red-500' : ''" @selectedItem="handleHuddleSelected" @clearItem="form.huddle_id = null"/>
              <div v-if="form.errors.has('okrxable_id')" class="text-danger text-sm">Please select a huddle.</div>
            </div>
            <div v-else-if="form.okrxable_type == Model.User" class="mb-3">
              <div class="text-gray-500 mb-1">
                Team Member
              </div>
              <UserSearchSelect :inputClass="form.errors.has('okrxable_id') ? 'border-red-500' : ''"
                @selectedItem="handleUserSelected" @clearItem="form.user_id = null" />
              <div v-if="form.errors.has('okrxable_id')" class="text-danger text-sm">Please select a team member.</div>
            </div>

            <div class="mb-3">
              <div class="text-gray-500">
                Objective and Key Result
              </div>

              <div class="border rounded dark:border-gray-600">
                <div class="relative border-b dark:border-b-gray-600">
                  <div class="absolute left-[10px] top-[10px]">
                    <ObjectiveIcon/>
                  </div>
                  <input placeholder="Objective" class="pl-8 rounded-t outline-none w-full px-3 py-2 text-base focus:ring-2 focus:ring-blue-300 dark:bg-black-800 dark:text-white" v-model="form.objective_statement" />
                </div>
                <div class="relative">
                  <div class="absolute left-[10px] top-[10px]">
                    <KeyResultIcon/>
                  </div>
                  <input placeholder="Key Result" class="rounded-b pl-8 outline-none w-full px-3 py-2 text-base focus:ring-2 focus:ring-blue-300 dark:bg-black-800 dark:text-white" v-model="form.key_result_statement" />
                </div>
              </div>
            </div>
          </div>

          <div class="flex items-center justify-between px-6 py-4 border-t dark:border-t-gray-600">
            <button type="button" @click="hide" :disabled="form.busy"
              class="text-danger px-3 py-1.5 text-base rounded hover:bg-danger/[.15]">
              Discard
            </button>
            <button @click="submit" :disabled="form.busy" class="text-white bg-success px-3 py-1.5 text-base rounded">
              <spinner v-if="form.busy" class="inline-block mr-1" />
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  </Modal>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType } from 'vue'
import { Spinner } from 'flowbite-vue'
import { Radio } from 'flowbite-vue'

// custom types
import type { RetrospectiveActionItem } from '@/types/Retrospective/RetrospectiveFormat/RetrospectiveActionItem'

// lib
import Form from '@/lib/Form'

// enums
import OkrxType from '@/enum/modules/okrx/OkrxType'
import Model from '@/enum/modules/Model'

// store
import { retrospectiveActionItemStore } from '@/stores/retrospective/retrospective_action_item'
import { okrxStore } from '@/stores/okrx/okrx'

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import HuddleSearchSelect from '@/components/atomic-design/molecules/HuddleSearchSelect.vue'
import UserSearchSelect from '@/components/atomic-design/molecules/User/SearchSelect.vue'
import ObjectiveIcon from '@/components/atomic-design/atoms/icons/okrx/Objective.vue'
import KeyResultIcon from '@/components/atomic-design/atoms/icons/okrx/KeyResult.vue'

const props = defineProps({
  retrospectiveActionItem: {
    type: Object as PropType<RetrospectiveActionItem>,
    required: true
  }
})

const modal = ref<InstanceType<typeof Modal>>()
const form = ref(
  new Form({
    objective_statement: null,
    key_result_statement: null,
    okrxable_id: null,
    okrxable_type: Model.Huddle,
    type: OkrxType.Okr,
    order: 0
  })
)

// functions
function show() {
  if (modal.value) {
    modal.value.show()
    form.value.objective_statement = props.retrospectiveActionItem.title
  }
}
function handleHuddleSelected(huddle: any) {
  form.value.okrxable_id = huddle.huddle_id
  form.value.errors.clear('okrxable_id')
}
function handleUserSelected(user: any) {
  form.value.okrxable_id = user.user_id
  form.value.errors.clear('okrxable_id')
}

function hide() {
  if (modal.value) {
    modal.value.hide()
  }
}

function submit() {
  okrxStore()
    .post(form.value)
    .then((data: any) => {
      const _form = new Form({
        action_itemable_id: data.okrx_id,
        action_itemable_type: 'okr',
        title: form.value.objective_statement
      })

      if (form.value.okrxable_type === Model.User) {
        _form.user_id = form.value.okrxable_id
      }

      retrospectiveActionItemStore().patch(props.retrospectiveActionItem.retrospective_action_item_id, _form)

      hide()
    })
}

defineExpose({
  show,
  hide
})
</script>
