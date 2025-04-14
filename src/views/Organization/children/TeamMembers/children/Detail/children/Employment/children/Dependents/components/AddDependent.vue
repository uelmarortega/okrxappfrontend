<template>
  <div class="flex items-center dark:bg-black-700 gap-4 mt-5 border-t pt-4 dark:border-gray-600">
    
      <div class="flex-1">
        <label for="full_name" class="text-[.875rem] leading-normal text-gray-700 font-normal dark:text-black-400">
          Full Name
        </label>
        <FormInput
          class="mt-2 w-full"
          :form="form"
          :field="'full_name'"
          :placeholder="'--'"
          :noBorder="true"
          :noPadding="true"
        />
      </div>

      <div class="flex-1">
        <label for="relationship" class="text-[.875rem] leading-normal text-gray-700 font-normal dark:text-black-400">
          Relationship
        </label>
        <FormSelect
          :size="'sm'"
          :options="useMemberUtility().relationshipOptions"
          :widthSize="'w-full'"
          :style="2"
          :model-value="convertValue(form.relationship)"
          :for="'add_relationship'"
          @update:modelValueFormSelect="updateAddDependentForm"
        />
      </div>

      <div class="flex-1">
        <label for="contact_no" class="text-[.875rem] leading-normal text-gray-700 font-normal dark:text-black-400">
          Contact Number
        </label>
        <FormInput
          class="mt-2 w-full"
          :form="form"
          :field="'contact_no'"
          :placeholder="'--'"
          :noBorder="true"
          :noPadding="true"
        />
      </div>

      <div class="flex-1 max-w-[130px]">
        <label for="as_emergency_contact" class="text-[.875rem] leading-normal text-gray-700 font-normal dark:text-black-400">
          Emergency Contact
        </label>
        <FormSelect
          class="mt-2 w-full"
          :size="'sm'"
          :options="useMemberUtility().emergencyContactOptions"
          :widthSize="'w-full max-w-[130px]'"
          :style="2"
          :model-value="convertValue(form.as_emergency_contact)"
          :for="'as_emergency_contact'"
          @update:modelValueFormSelect="updateAddDependentForm"
        />
      </div>
      
      <!-- Row 2 -->
      <div class="relative mt-6">
        <div class="flex items-center gap-1">
          <button
            type="button"
            class="text-white bg-[#4D11F6] rounded-md py-[1px] px-[10px] disabled:opacity-75"
            @click="addDependent"
            :disabled="allowAdd"
          >
            <Fa :icon="['fal', 'plus']" class="w-[7px]" /><span class="text-[12px]">
              Add Dependent
            </span>
          </button>
          <button
            class="bg-[#fc7285] hover:bg-[#ff1b3a] w-[25px] h-[25px] rounded-full"
            @click="cancel"
          >
            <Fa :icon="['fal', 'xmark']" class="text-white" />
          </button>
        </div>
      </div>

  </div>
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
