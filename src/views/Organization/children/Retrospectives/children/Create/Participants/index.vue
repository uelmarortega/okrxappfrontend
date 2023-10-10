<template>
  <div>
    <h6 class="font-normal text-gray-900 leading-normal">Participants</h6>
    <h6 class="font-normal text-gray-600 leading-normal mb-4">
      Search a group or specify team members to participate during the retrospective
    </h6>
    <div class="space-y-4">
      <div class="space-y-2">
        <label for="retro_name" class="text-[.875rem] leading-normal text-gray-600 font-normal"
          >Select from Huddle Group
        </label>
        <FormInput :form="form" field="name" />
      </div>
      <div class="space-y-2">
        <label for="retro_name" class="text-[.875rem] leading-normal text-gray-600 font-normal">
          Individual
        </label>
        <div class="p-4 bg-gray-200 flex items-center gap-x-2 rounded-md cursor-pointer" @click="showAddMember = !showAddMember">
          <Fa :icon="['fal', 'user-plus']" class="text-gray-700" />
          <h6 class="text-gray-700">Add Member</h6>
        </div>
        <div v-if="showAddMember">
          <FormInput :form="form" field="name" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import { ref } from 'vue';

defineProps({
  form: {
    type: Object,
    required: true
  }
})

const showAddMember = ref(false)
</script>
