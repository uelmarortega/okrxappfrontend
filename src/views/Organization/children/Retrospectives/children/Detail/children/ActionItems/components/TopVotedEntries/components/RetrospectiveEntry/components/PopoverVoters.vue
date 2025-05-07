<template>
  <div class="grow flex flex-col">
    <Popper ref="popper" trigger="click-to-open" :referenceProps="referenceProps" placement="top">
      <template #trigger>
        <slot />
      </template>
      <template #default="{ close }">
        <div class="w-[200px]">
          <div class="flex items-center p-2 !py-0 dark:text-black-400">
            <h6 class="mb-0 font-semibold text-ellipsis overflow-hidden whitespace-nowrap dark:text-white">
              Voters
            </h6>
            <div class="ml-auto flex">
              <button @click="close" class="p-2 dark:hover:text-white">
                <Fa :icon="['fal', 'close']" />
              </button>
            </div>
          </div>

          <div v-if="users" class="px-2">
            <PerfectScrollbar id="calendar-scrollbar" class="w-full" :class="{ 'h-[200px]': users.length > 5 }">
              <div v-for="user in users" :key="user.user_id" class="flex mb-2 items-center"
                v-tippy="user.profile?.full_name">
                <div>
                  <UserAvatar :user="user" />
                </div>
                <div class="ml-3 w-[130px]">
                  <div class="text-ellipsis whitespace-nowrap overflow-hidden dark:text-white">{{ user.profile?.full_name }}</div>
                </div>
              </div>
            </PerfectScrollbar>
          </div>
        </div>
      </template>
    </Popper>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, type PropType, computed } from 'vue';
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'

// types
import type { RetrospectiveEntry } from '@/types/Retrospective/RetrospectiveFormat/RetrospectiveEntry'

// stores
import { userStore } from '@/stores/user'
import { emojiReactionStore } from '@/stores/emoji/emoji_reaction'

// common components
import Popper from '@/components/atomic-design/atoms/Popper.vue';
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'

const props = defineProps({
  referenceProps: {
    type: Object,
    default: () => ({})
  },
  retrospectiveEntry: {
    type: Object as PropType<RetrospectiveEntry>,
    required: true
  }
})

// state
const popper = ref<InstanceType<typeof Popper>>()
const emojiReactorUsers = computed(() => emojiReactionStore().entries.filter(i => i.reactionable_id === props.retrospectiveEntry.retrospective_entry_id))
const users = computed(() => userStore().entries.filter(i => emojiReactorUsers.value.find(j => j.user_id === i.user_id)))

</script>