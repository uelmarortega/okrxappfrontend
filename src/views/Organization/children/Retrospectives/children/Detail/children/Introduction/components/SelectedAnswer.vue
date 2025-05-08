<template>
  <div>
    <div class="mb-1 text-gray-500 dark:text-black-400">{{ user?.profile?.first_name }}'s Answer</div>
    <div class="border rounded min-h-[100px] p-3 dark:text-black-400 dark:border-gray-600" v-html="responseValue"></div>

    <div class="flex mt-4">
      <div class="flex" v-if="user">
        <UserAvatar :user="user" />
        <div class="ml-3">
          <div class="dark:text-white">{{ user.profile?.full_name }}</div>
          <div class="text-gray-500 text-sm dark:text-black-400">
            {{ user.profile?.role }}
          </div>
        </div>
      </div>
      <Button class="ml-auto" @click="close"> Close </Button>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// types
import { type Form as FormType } from '@/types/Form/Form'

// stores
import { formFieldStore } from '@/stores/form/form_field'
import { formResponseStore } from '@/stores/form/form_response'

// common components
import Button from '@/components/atomic-design/atoms/Button.vue'
import { userStore } from '@/stores/user'
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import { sessionStore } from '@/stores/session/session'

const props = defineProps({
  form: {
    type: Object as PropType<FormType>,
    required: true
  },
  userId: {
    type: Number,
    required: true
  }
})

// computed
const formField = computed(() =>
  formFieldStore().entries.find((i) => i.form_id === props.form.form_id)
)
const formResponse = computed(() =>
  formResponseStore().entries.find(
    (i) => i.form_field_id === formField.value?.form_field_id && i.user_id === props.userId
  )
)
const responseValue = computed(() => (formResponse.value?.value || '').replace(/[\n\r]/g, '<br/>'))
const user = computed(() => userStore().entries.find((i) => i.user_id === props.userId))

// methods
function close() {
  sessionStore().setMeta({ current_user_id: null })
}
</script>
