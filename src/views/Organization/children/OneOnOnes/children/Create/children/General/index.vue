<template>
  <div>
    <h6 class="mb-4 font-normal text-gray-900">General Details</h6>
    <div class="space-y-4">
      <div class="space-y-2">
        <label for="custom_room_name" class="text-[.875rem] leading-normal text-gray-600 font-normal">
          Custom Room Name
        </label>
        <FormInput :form="form" field="action" />
        <div>
          <CheckBox :checked="true">
            Auto-generate room name format after selecting the participants
          </CheckBox>
        </div>
      </div>
      <div class="space-y-2">
        <label for="description" class="text-[.875rem] leading-normal text-gray-600 font-normal">
          Description
        </label>
        <Textarea />
      </div>
      <div class="space-y-2">
        <label for="Client" class="text-[.875rem] leading-normal text-gray-600 font-normal">Client</label>
        <FormInput :form="form" field="action" />
        <div class="text-gray-500 text-xs">
          This 1-on-1 will appear on the client instance you select
        </div>
      </div>
      <div class="space-y-2">
        <label for="participants" class="text-[.875rem] leading-normal text-gray-600 font-normal">
          Participants
        </label>
        <div class="flex space-x-4">
          <div class="space-y-2 w-full">
            <label for="leader" class="text-[.875rem] leading-normal text-gray-600 font-normal">
              Leader
            </label>
            <FormInput :form="form" field="action" />
          </div>
          <div class="space-y-2 w-full">
            <label for="member" class="text-[.875rem] leading-normal text-gray-600 font-normal">
              Member
            </label>
            <FormInput :form="form" field="action" />
          </div>
        </div>
      </div>
      <div class="space-y-2">
        <label for="observers" class="text-sm text-gray-900 font-normal">
          Observers
        </label>
        <FormInput :form="form" field="action" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import CheckBox from '@/components/atomic-design/atoms/Checkbox.vue'
import Textarea from '@/components/atomic-design/atoms/Textarea.vue'
import Select from '@/components/atomic-design/atoms/Select.vue'

const props = defineProps({
  form: {
    type: Object,
    required: true
  },
})

</script>
