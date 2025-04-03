<template>
  <table ref="table" class="dark:bg-black-900">
    <tbody class="border-t-none dark:border-t-gray-700">
      <tr class="border-b dark:border-b-gray-700">
        <td class="px-3 py-3 border-x dark:border-x-gray-700 text-base">
          <FormInput
            class="mt-1 w-[225px]"
            :form="form"
            :field="'full_name'"
            :placeholder="'--'"
            :noBorder="true"
            :noPadding="true"
          />
        </td>
        <td class="px-4 py-4 border-x dark:border-x-gray-700 text-base w-[149px]">
          <FormSelect
            :size="'sm'"
            :options="useMemberUtility().relationshipOptions"
            :widthSize="'w-[250px] px-[2px]'"
            :style="2"
            :model-value="convertValue(form.relationship)"
            :for="'add_relationship'"
            @update:modelValueFormSelect="updateAddDependentForm"
          />
        </td>
        <td class="px-4 py-4 border-x dark:border-x-gray-700 text-base w-[229px]">
          <FormInput
            class="mt-1 w-[170px]"
            :form="form"
            :field="'contact_no'"
            :placeholder="'--'"
            :noBorder="true"
            :noPadding="true"
            :type="'number'"
          />
        </td>
        <td class="px-4 py-4 border-x dark:border-x-gray-700 text-base w-[226px]">
          <FormSelect
            :size="'sm'"
            :options="useMemberUtility().emergencyContactOptions"
            :widthSize="'w-[180px] px-[2px]'"
            :style="2"
            :model-value="convertValue(form.as_emergency_contact)"
            :for="'as_emergency_contact'"
            @update:modelValueFormSelect="updateAddDependentForm"
          />
        </td>
        <div class="relative">
          <div class="flex absolute items-center justify-center w-[180px] top-2 h-10">
            <button
              type="button"
              class="text-white mt-3 bg-[#4D11F6] rounded-md py-[1px] px-[10px] disabled:opacity-75"
              @click="addDependent"
              :disabled="allowAdd"
            >
              <Fa :icon="['fal', 'plus']" class="w-[7px]" /><span class="text-[12px]">
                Add Dependent</span
              >
            </button>
            <button
              class="bg-[#fc7285] hover:bg-[#ff1b3a] w-[25px] h-[25px] rounded-full ml-1 mt-3"
              @click="cancel()"
            >
              <Fa :icon="['fal', 'xmark']" class="text-white" />
            </button>
          </div>
        </div>
      </tr>
    </tbody>
  </table>
</template>
<script setup lang="ts">
//npm
import { onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import {useToast} from 'vue-toast-notification';
import 'vue-toast-notification/dist/theme-sugar.css';

//related components
import FormInput from '../../../../../components/FormInput.vue'
import FormSelect from '../../../../../components/FormSelect.vue'

//utility
import useMemberUtility from '@/composables/utils/useMemberUtility'

//store
import { employmentDependentStore } from '@/stores/employment/employment_dependents'

const emits = defineEmits(['closeAddForm', 'showSpiner', 'updateAdded'])

const allowAdd = ref(true)

//route
const route = useRoute()

const form = ref<Form>(
  new Form({
    full_name: '',
    relationship: null,
    contact_number: '',
    as_emergency_contact: null,
    user_id: null
  })
)

function convertValue(value: any) {
  return value === null ? '--' : value
}

function cancel() {
  emits('closeAddForm')
}

function addDependent() {
  emits('showSpiner', true)
  employmentDependentStore().post(form.value).then(() => {
      useToast().success('Dependent has been added successfully.',{position: 'top-right'})
    })
  emits('showSpiner', false)
  form.value.reset()
  emits('updateAdded')
  cancel()
}

function updateAddDependentForm(value: any) {
  if (value.for === 'add_relationship') {
    form.value.relationship = value.value === '--' ? null : value.value
  }
  if (value.for === 'as_emergency_contact') {
    form.value.as_emergency_contact = value.value === '--' ? null : value.value
  }
}

watch(
  () => form.value.full_name,
  (newValue) => {
    allowAdd.value = newValue.length === 0
  }
)

onMounted(async () => {
  form.value.user_id = route.params.member_id
})
</script>
