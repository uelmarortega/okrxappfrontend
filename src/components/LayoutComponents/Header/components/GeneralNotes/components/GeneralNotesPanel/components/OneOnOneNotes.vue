<template>
  <div class="text-sm flex border-0 text-left px-3 py-1 dark:text-black-400">
    <div class="border note-one-on-one">
      <div class="flex justify-between">
        <div class="flex items-center">
          <span class="muted mr-1 dark:text-white">1:1</span>
          <span class="text-xs muted mr-2 px-1 rounded bg-[#d276fd42] dark:text-white">{{ privacy }}</span>
        </div>
        <div class="flex">
          <div class="flex items-center">
            <span class="text-sm muted mr-2">{{ dateNote }}</span>
          </div>
          <div>
            <dropdown text="Bottom" placement="left">
              <template #trigger>
                <span class="cursor-pointer px-1 dark:hover:text-white">
                  <Fa :icon="['fas', 'ellipsis-h']"></Fa>
                </span>
              </template>
              <list-group>
                <list-group-item @click="goToOneOnOne">
                  <template #prefix>
                    <Fa :icon="['fal', 'arrow-up-right-from-square']"></Fa>
                  </template>
                  Go to Session
                </list-group-item>
              </list-group>
            </dropdown>
          </div>
        </div>
      </div>
      <div
        class="text-sm font-semibold py-1 h-[25px] w-full text-ellipsis whitespace-nowrap overflow-hidden"
        v-html="note.text"
      ></div>
    </div>
  </div>
</template>

<script setup lang="ts">
//npm
import { type PropType, computed } from 'vue'
import { Dropdown, ListGroup, ListGroupItem } from 'flowbite-vue'
import { useRouter } from 'vue-router'
import Cookies from 'js-cookie'

//type
import type { Note } from '@/types/Note/Note'
import { organizationStore } from '@/stores/organization/organization'
import NotePrivacy from '@/enum/modules/note/NotePrivacy'
import { userStore } from '@/stores/user'
import { authStore } from '@/stores/auth'

const props = defineProps({
  note: {
    type: Object as PropType<Note>,
    required: true
  }
})

const router = useRouter()
const emit = defineEmits(['generalNotesClose'])

const dateNote = computed(() => {
  var currentDate = new Date()
  var noteDate = new Date(props.note.created_at)
  if (currentDate.getDate() === noteDate.getDate()) {
    return 'Today'
  } else if (currentDate.getDate() - 1 === noteDate.getDate()) {
    return 'Yesterday'
  } else {
    return noteDate.toLocaleDateString()
  }
})
const getSaveOrganization = computed(() => {
  return organizationStore().entries.find((i) => i.organization_id == props.note.organization_id)
})
const privacy = computed(() => {
  switch (props.note.privacy) {
    case NotePrivacy.Private:
      return 'Private'
    case NotePrivacy.Shared:
      return 'Shared'
    case NotePrivacy.PrivateSharedWithCoach:
      if (props.note.created_by == authStore().user_id) {
        return 'Shared with Coach'
      } else {
        var creator = userStore().entries.find((i) => i.user_id == props.note.created_by)
        return creator ? `Shared to you by ${creator.profile?.first_name}` : 'Shared to you as Coach'
      }
    default:
      return props.note.privacy
  }
})

function goToOneOnOne() {
  emit('generalNotesClose')
  Cookies.set('note_privacy', props.note.privacy)

  const query: any = { session_date: props.note.session?.session_date }

  if (props.note.privacy === NotePrivacy.PrivateSharedWithCoach && props.note.created_by != authStore().user_id) {
    query.note_id = props.note.note_id
  } else {
    query.privacy = props.note.privacy
  }

  router.push({
    name: 'one_on_one.main',
    params: {
      one_on_one_id: props.note.session?.sessionable_id,
      uuid: getSaveOrganization.value?.uuid
    },
    query
  })
}
</script>
<style lang="scss" scoped>
.note-huddle {
  width: 100%;
  height: 60px;
  border-radius: 5px;
  padding: 10px;
  border: 1px solid var(--primary);
  background: #4d11f62e;

  &:hover {
    box-shadow: -2px 0.125rem 0.25rem 0 rgba(58, 59, 69, 0.2) !important;
  }
}
.note-one-on-one {
  width: 100%;
  height: 60px;
  border-radius: 5px;
  padding: 10px;
  border: 1px solid #c252f6;
  background: #c252f642;

  &:hover {
    box-shadow: -2px 0.125rem 0.25rem 0 rgba(58, 59, 69, 0.2) !important;
  }
}
.note-win-win {
  width: 100%;
  height: 60px;
  border-radius: 5px;
  padding: 10px;
  border: 1px solid #34d188;
  background: #34d18842;

  &:hover {
    box-shadow: -2px 0.125rem 0.25rem 0 rgba(58, 59, 69, 0.2) !important;
  }
}
</style>
