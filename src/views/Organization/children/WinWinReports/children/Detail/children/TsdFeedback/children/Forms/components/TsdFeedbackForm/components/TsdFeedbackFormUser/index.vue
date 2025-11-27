<template>
  <div class="bg-white rounded hover:shadow p-3 dark:bg-black-800/50">
    <div v-if="user" class="flex mb-3">
      <div class="mr-3">
        <UserAvatar :user="user" />
      </div>
      <div>
        <div class="dark:text-white">
          {{ user.profile?.full_name }}
        </div>
        <div class="text-gray-500 text-sm dark:text-black-400">
          {{ user.profile?.role }}
        </div>
      </div>
      <div v-if="responseDate" class="ml-auto text-sm text-gray-500 dark:text-black-400" v-tippy="'Responded Date'">
        {{ useDateFormatter().formatDateTime(responseDate) }}
      </div>
    </div>

    <FormResponse v-show="responseDate" :form="form"
    :formResponseableId="userId" formResponseableType="user" @emitResponseDate="handleResponseDate" :isAbleToHideResponse="isAbleToHideResponse" />
    <div v-if="!responseDate" class="text-gray-500">No response yet.</div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, computed, ref } from 'vue'

// types
import type { Form as FormType } from '@/types/Form/Form'
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// stores
import { userStore } from '@/stores/user'

// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'

// relative components
import FormResponse from '@/components/atomic-design/molecules/Form/FormResponse/index.vue'

const props = defineProps({
  form: {
    type: Object as PropType<FormType>,
    required: true
  },
  userId: {
    type: Number,
    required: true
  },
  isAbleToHideResponse: {
    type: Boolean,
    default: false
  }
})

// states
const responseDate = ref()

// computed
const user = computed(() => userStore().entries.find((entry) => entry.user_id == props.userId))

// methods
function handleResponseDate(response_date: string) {
  console.log(response_date)
  if (!responseDate.value) {
    responseDate.value = response_date
  }
}
</script>
