<template>
  <div v-if="user" @click="() => { if (!selectable) return; userSelector.selectUser() }" :class="(userSelector.isSelectedInControlView.value ? 'border-warning border-l-4 shadow-md' : ( userSelector.isSelected.value ? 'border-primary border-l-4 shadow-md' : '' )) + ( selectable ? ' cursor-pointer': '' )"
    class="p-3 rounded border bg-white flex items-center ease-in-out duration-100 hover:shadow-md relative">
    <div v-if="userSelector.inControlView.value" class="absolute top-[1px] left-[1px]" v-tippy="{ content: 'In Control View' }">
      <ControlIcon class="warning h-[15px]" />
    </div>

    <UserAvatar :user="user" :size="32" />
    <div class="ml-3">
      <div class="font-medium">
        {{ user.profile?.full_name }}
      </div>
      <div class="text-slate-400 text-sm text-ellipsis overflow-hidden">
        {{ user.profile?.role || 'Unassigned' }}
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';

// composables
import useUserSelector from '@/composables/utils/Session/useUserSelector';

// store
import { userStore } from '@/stores/user';

// types
import type { HuddleUser } from '@/types/Huddle/HuddleUser';


// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue';
import ControlIcon from '@/components/atomic-design/atoms/icons/videoRoom/Control.vue'

const props = defineProps({
  huddleUser: {
    type: Object as PropType<HuddleUser>,
    required: true
  },
  selectable: {
    type: Boolean,
    default: true
  }
})

// computed
const user = computed(() => userStore().entries.find((i: any) => i.user_id == props.huddleUser.user_id))

// states
const userSelector = useUserSelector(props.huddleUser.user_id)
</script>