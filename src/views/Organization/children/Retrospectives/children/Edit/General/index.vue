<template>
  <div>
    <h6 class="mb-4 font-normal text-gray-900 leading-normal dark:text-white">Report Overview</h6>
    <div class="space-y-4">
      <div class="space-y-2">
        <label for="retro_name" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
          Retro Name
        </label>
        <FormInput :form="form" field="name" @input="handleEditedName" />
      </div>
      <div class="space-y-2">
        <label for="description" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
          Description (optional)
        </label>
        <Textarea v-model="description" :debounce="700" />
      </div>
      <div class="space-y-2">
        <VSchedule v-if="retrospective" :retrospective="retrospective" :form="form" />
      </div>
      <div class="space-y-2">
        <label for="facilitator" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">Facilitator</label>
        <div class="grid grid-cols-2 items-center gap-1 border border-gray-300 rounded p-1 dark:border-gray-600" v-if="facilitators.length">
          <div class="flex items-center justify-between gap-x-2 bg-gray-200 px-2 py-1.5 rounded cursor-auto dark:bg-black-600"
            v-for="facilitator in facilitators" :key="facilitator.user?.user_id">
            <div class="flex items-center gap-x-1">
              <UserAvatar class="rounded-full" :size="40" :user="facilitator.user" />
              <div>
                <p class="text-base font-normal leading-normal text-gray-600 dark:text-white">
                  {{ facilitator.user?.profile?.full_name }}
                </p>
                <p class="text-sm font-normal leading-normal text-gray-600 dark:text-black-400">
                  {{ facilitator.user?.profile?.role ? facilitator.user.profile.role : 'Unassigned' }}
                </p>
              </div>
            </div>
            <div>
              <Fa :icon="['fal', 'times']" size="lg" class="text-red-500 cursor-pointer"
                @click="removeFacilitator(facilitator)" />
            </div>
          </div>
        </div>
        <SearchSelect ref="facilitatorSelect" label="Facilitators" @selectedItem="handleFacilitatorSelected"
          :exclude-user-ids="form.participants.map((participant: any) => participant.user_id)" />
        <span class="text-gray-400 text-base font-normal dark:text-black-400/80">You can add multiple entries</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
//components
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import Textarea from '@/components/atomic-design/atoms/Textarea.vue'
import SearchSelect from '@/components/atomic-design/molecules/User/SearchSelect.vue'
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'

//dependencies
import { computed, ref, watchEffect, type PropType } from 'vue'
import { useRoute } from 'vue-router'
import { useDebounceFn } from '@vueuse/core'

//types
import type { User } from '@/types/User/User'
import type { RetrospectiveUser } from '@/types/Retrospective/RetrospectiveUser'

//store
import { retrospectiveStore } from '@/stores/retrospective/retrospective'
import { retrospectiveUserStore } from '@/stores/retrospective/retrospective_user'

// relative components
import VSchedule from './components/Schedule/index.vue'

const props = defineProps({
  form: {
    type: Object as PropType<Form>,
    required: true
  }
})

const route = useRoute()
const facilitatorSelect = ref<typeof SearchSelect | null>(null)
const facilitators = ref<RetrospectiveUser[]>([])

// computed
const retrospective = computed(() => retrospectiveStore().entries.find(i => i.retrospective_id === Number(route.params.retrospective_id)))

//function
const handleEditedName = useDebounceFn((name: string) => {
  updateRetroDetails({ name }, 'Name Updated')
}, 700)

const description = computed({
  get() {
    return props.form.description
  },
  set(description) {
    updateRetroDetails({ description }, 'Description Updated')
  }
})

function handleFacilitatorSelected(user: User) {
  retrospectiveUserStore()
    .post(new Form({
      'retrospective_id': route.params.retrospective_id,
      'user_id': user.user_id,
      'role': 'facilitator',
      'order': facilitators.value.length + 1,
      'eager_loads': ['user.profile']
    }))
    .then((result: any) => {
      facilitators.value.push({ ...result })
      props.form.participants.push({ ...result })
      toast.success('Facilitator Added', {
        position: 'top-right',
      })
    })
    .catch(() => {
      toast.error('Something went wrong.', {
        position: 'top-right',
      })
    })
    .finally(() => facilitatorSelect.value?.clear())
}

function removeFacilitator(facilitator: RetrospectiveUser) {
  retrospectiveUserStore()
    .delete(facilitator.retrospective_user_id)
    .then(() => {
      facilitators.value = facilitators.value.filter((f) => f.user_id !== facilitator.user_id)
      props.form.participants = props.form.participants.filter((f: { user_id: number }) => f.user_id !== facilitator.user_id)
      toast.success('Facilitator Removed', {
        position: 'top-right',
      })
    })
    .catch(() => {
      toast.error('Something went wrong.', {
        position: 'top-right',
      })
    })
}

function updateRetroDetails(details: {}, message: string) {
  retrospectiveStore()
    .patch(
      Number(route.params.retrospective_id),
      new Form({ ...details })
    )
    .then(() => {
      toast.success(message, {
        position: 'top-right',
      })
    })
    .catch(() => {
      toast.error('Something went wrong.', {
        position: 'top-right',
      })
    })
}

watchEffect(() => {
  if (props.form.participants) {
    facilitators.value = props.form.participants.filter((participant: { role: string }) => participant.role === 'facilitator')
  }
})
</script>
