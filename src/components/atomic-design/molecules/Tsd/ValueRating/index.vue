<template>
  <div v-if="!isHidden" class="bg-white border rounded shadow-sm dark:bg-black-600 dark:border-gray-600">
    <div @click="isExpanded = !isExpanded" class="flex py-2 px-4">
      <div class="flex items-center">
        <div class="mr-3" :class="userResponses.length > 0 ? 'text-amber-300' : 'dark:text-black-400'">
          <Fa :icon="[userResponses.length > 0 ? 'fas' : 'fal', 'star']" />
        </div>
        <div class="dark:text-white">
          Company Values Rating
          <div class="text-gray-400 dark:text-black-400">
            <span v-if="formattedRespondedAt">{{ formattedRespondedAt }}</span>
            <span v-else>-- --</span>
          </div>
        </div>
      </div>
      <div class="ml-auto">
        <UserDetails v-if="user" :user="user" />
        <ClientPocDetails v-else-if="winWinClientPoc" :winWinClientPoc="winWinClientPoc" />
      </div>
      <div class="ml-3">
        <button class="p-3 dark:text-black-400">
          <Fa :icon="['fal', 'chevron-up']" v-if="isExpanded" />
          <Fa :icon="['fal', 'chevron-down']" v-else />
        </button>
      </div>
    </div>

    <div v-if="isExpanded" class="border-t dark:border-t-gray-600">
      <div class="p-4 dark:text-black-400" v-if="userResponses.length > 0 && !editResponse && !readOnly">
        <Fa :icon="['fal', 'check-circle']" class="text-success mr-2" />
        Your response has been submitted.
        <a class="text-primary dark:text-white" @click="editResponse = true" href="javascript:void(0)">
          Edit
        </a>
      </div>
      <div v-else>
        <table class="table-auto w-full">
          <thead class="border-b bg-[#F9FAFC] dark:bg-black-900 dark:border-b-gray-700">
            <tr class="bg-gray-50 text-center th:border-r dark:bg-black-700 dark:text-black-400">
              <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700">Values</th>
              <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:text-black-400 dark:border-r-gray-700" colspan="10">
                <div class="flex">
                  <div class="text-danger">
                    Does not meet expectations
                  </div>
                  <div class="ml-auto text-success">
                    Exceeds expectations
                  </div>
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            <ValueComponent ref="Value" @updated="handleUpdated" v-for="core_value in coreValues"
              :key="core_value.core_value_id" :raterId="raterId" :raterType="raterType" :coreValue="core_value"
              :disabled="userResponses.length > 0 && !editResponse" :userResponses="userResponses"
              :validate="validate" />
          </tbody>
        </table>

        <div v-if="errors.length > 0 && validate" class="text-danger p-3">
          There are missing items. Please complete all items before submitting.
        </div>

        <div v-if="!readOnly" class="flex p-3">
          <div class="ml-auto">
            <Button :disabled="form.busy" @click="submit" class="flex items-center">
              <Spinner color="purple" v-if="form.busy" class="mr-2" />
              Submit
            </Button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref, type PropType } from 'vue';
import { Spinner } from 'flowbite-vue';

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter';

// store
import { coreValueStore } from '@/stores/core_value/core_value'
import { coreValueRatingStore } from '@/stores/core_value/core_value_rating';

// custom types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport';
import type { User } from '@/types/User/User';
import type { WinWinClientPoc } from '@/types/WinWinReport/WinWinClientPoc';

// common components
import Button from '@/components/atomic-design/atoms/Button.vue';
import UserDetails from '@/components/atomic-design/molecules/Tsd/UserDetails.vue'
import ClientPocDetails from '@/components/atomic-design/molecules/Tsd/ClientPocDetails.vue'

// relative components
import ValueComponent from './components/Value.vue'
import { winWinClientPocStore } from '@/stores/win_win/win_win_client_poc';

const props = defineProps({
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  },
  user: {
    type: Object as PropType<User>,
  },
  notExpanded: {
    type: Boolean
  },
  notDisplayedWithoutResponse: {
    type: Boolean
  },
  readOnly: {
    type: Boolean,
  },
  winWinClientPoc: {
    type: Object as PropType<WinWinClientPoc>,
  },
  raterId: {
    type: Number,
    required: true
  },
  raterType: {
    type: String,
    required: true
  },
  organizationId: {
    type: Number,
  },
})

// refs
const editResponse = ref(false)
const validate = ref(false)
const isExpanded = ref(false)
const form = ref(new Form({
  core_value_ratingable_id: null,
  core_value_ratingable_type: null,
  core_values: [],
}))

// computed
const coreValues = computed(() => coreValueStore().entries.filter(i => i.organization_id == (props.organizationId || props.winWinReport.organization_id)).sort((a, b) => a.sort - b.sort))
const errors = computed(() => coreValues.value.filter((i) => form.value.core_values.find((j: any) => j.core_value_id == i.core_value_id && j.value == null)).map(i => ({ title: i.title })))
const userResponses = computed(() => coreValueRatingStore().entries.filter(i => i.core_value_ratingable_id == props.winWinReport.win_win_report_id && i.core_value_ratingable_type == 'win_win_report' && i.rater_id == props.raterId && i.rater_type == props.raterType))
const formattedRespondedAt = computed(() => {
  const responded_at = userResponses.value[0]?.created_at

  if (responded_at) {
    return useDateFormatter().formatDateTime(responded_at)
  }
  return
})
const isHidden = computed(() => {
  if (props.notDisplayedWithoutResponse) {
    return userResponses.value.length == 0
  }
  return
})
const isUnsaved = computed(() => {
  return JSON.stringify(form.value.core_values.filter((i: any) => i.value != null)) != JSON.stringify(userResponses.value.map(i => ({ core_value_id: i.core_value_id, value: i.value }))) && !(userResponses.value.length > 0 && !editResponse.value && !props.readOnly)
})

// functions
function submit() {
  validate.value = true

  if (errors.value.length == 0) {
    if (props.winWinClientPoc) {
      winWinClientPocStore().submitCoreValueRating(props.winWinClientPoc.uuid, form.value)
        .then(() => {
          editResponse.value = false
        })
    } else {
      coreValueRatingStore().bulkStore(form.value)
        .then(() => {
          editResponse.value = false
        })
    }
  }
}
function handleUpdated(data: any) {
  let found_existing = false
  form.value.core_values = form.value.core_values.map((i: any) => {
    if (i.core_value_id == data.core_value_id) {
      found_existing = true
      return data
    }
    return i
  })

  if (!found_existing) {
    form.value.core_values.push(data)
  }
}

onMounted(() => {
  isExpanded.value = !props.notExpanded
  form.value.core_value_ratingable_id = props.winWinReport.win_win_report_id
  form.value.core_value_ratingable_type = 'win_win_report'
})

defineExpose({
  isUnsaved
})
</script>