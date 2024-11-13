<template>
  <Modal ref="modal">
    <div class="w-[50rem] bg-white rounded">
      <div class="flex px-4 py-4">
        <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer" @click="hide" />
      </div>
      <div class="w-full bg-white rounded-b px-6 pb-5">
        <div class="text-md font-semibold mb-4">Template View</div>

        <div class="flex items-center border-b pb-5">
          <div class="mr-auto text-md">{{ template.title }}</div>
          <Button variant="primary" @click="emit('useTemplate', template)">Use Template</Button>
        </div>

        <div class="border-b p-5 mb-4">
          <div class="flex items-center text-md mb-2">
            <div class="flex items-center mr-auto">
              <Fa :icon="['fas', 'sparkles']" class="text-primary mr-3" />
              Post-Meeting Insights for {{ userMember?.profile?.full_name }} -
              {{ userMember?.profile?.role }}

              <div class="flex ml-3 space-x-1">
                <UserAvatar
                  v-if="userLeader"
                  :id="userLeader?.user_id"
                  class="rounded-full hover:ring-2 hover:ring-green-300"
                  :size="32"
                  :user="userLeader"
                  v-tippy="{
                    content: `<span class='capitalize text-sm'>${
                      userLeader?.profile?.full_name
                    } </br>(${
                      userLeader?.profile?.role ? userLeader?.profile.role : 'Unassigned'
                    }) </span>`,
                    placement: 'top'
                  }"
                />
                <UserAvatar
                  v-if="userMember"
                  :id="userMember?.user_id"
                  class="rounded-full hover:ring-2 hover:ring-green-300"
                  :size="32"
                  :user="userMember"
                  v-tippy="{
                    content: `<span class='capitalize text-sm'>${
                      userMember?.profile?.full_name
                    } </br>(${
                      userMember?.profile?.role ? userMember?.profile.role : 'Unassigned'
                    }) </span>`,
                    placement: 'top'
                  }"
                />
              </div>
            </div>
          </div>
          <!-- we use session date here not the 1:1 current date -->
          <span
            class="text-primary font-semibold text-base bg-blue-100 p-1 px-2 rounded"
            v-if="oneOnOne?.schedule"
          >
            {{
              useDateFormatter().formatDate(session?.session_date, 'EEEE, dd MMM yyyy') +
              ` | ${timeSlot}`
            }}
          </span>
        </div>

        <div class="mb-3" v-for="(insight, index) in template.insights" :key="index">
          <div class="flex items-center font-semibold mb-2">
            <Fa :icon="['fal', 'wand-sparkles']" class="text-primary mr-3 animate-pulse" />
            {{ insight.label }}
          </div>
          <ol v-if="!insight.subitems" class="list-disc pl-8">
            <li>
              {{ insight.placeholder }}
            </li>
          </ol>
          <div v-else>
            <div class="mb-2 pl-4" v-for="(item, index) in insight.subitems" :key="index">
              <div>
                {{ item.label }}
              </div>
              <ol class="list-disc pl-8">
                <li>
                  {{ item.placeholder }}
                </li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Modal>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue'
import { Button } from 'flowbite-vue'
import { format } from 'date-fns'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { Session } from '@/types/Session/Session'
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser'

// common libs
import GetZonedTimeToUtc from '@/lib/Schedule/GetZonedTimeToUtc'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// stores
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user'
import { userStore } from '@/stores/user'

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'

const props = defineProps({
  template: {
    type: Object as PropType<{
      type: String
      title: String
      description: String
      icon: String
      insights: [
        {
          label: String
          placeholder: String
          subitems: [
            {
              label: String
              placeholder: String
            }
          ]
        }
      ]
    }>,
    required: true
  },
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  session: {
    type: Object as PropType<Session>,
    required: true
  }
})

// emits
const emit = defineEmits(['useTemplate'])

// refs
const modal = ref<typeof Modal | null>(null)

const oneOnOneUsers = computed(() =>
  oneOnOneUserStore().entries.filter(
    (entry: OneOnOneUser) => entry.one_on_one_id === props.oneOnOne.one_on_one_id
  )
)
const member = computed(() => oneOnOneUsers.value?.find((entry) => entry.role === 'member'))
const leader = computed(() => oneOnOneUsers.value?.find((entry) => entry.role === 'leader'))
const userMember = computed(() =>
  userStore().entries.find((entry: any) => entry.user_id === member.value?.user_id)
)
const userLeader = computed(() =>
  userStore().entries.find((entry: any) => entry.user_id === leader.value?.user_id)
)

const timeSlot = computed(() => {
  var startTime = GetZonedTimeToUtc(props.oneOnOne?.schedule, props.oneOnOne?.schedule?.start_time)
  return format(startTime, 'h:mm a')
})

//functions
function show() {
  if (modal.value) {
    modal.value.show()
  }
}

function hide() {
  modal.value?.hide()
}

defineExpose({
  show,
  hide
})
</script>
