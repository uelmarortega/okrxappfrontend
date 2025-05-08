<template>
  <Popper ref="popper" trigger="click-to-toggle" :referenceProps="{ class: 'inline-block' }">
    <template #trigger>
      <div class="py-2 cursor-pointer">
        <div class="flex bg-white rounded p-1 px-2 items-center gap-3 dark:bg-black-600 dark:text-white">
          <div v-if="filter.okrxable_type === 'team'">
            <Fa :icon="['fal', 'users']" class="mr-2" />Team Scoreboards
          </div>
          <div v-else-if="user" class="flex items-center">
            <div>
              {{ user.profile?.first_name }}'s Scoreboards
            </div>
          </div>

          <Fa :icon="['fal', 'chevron-down']" />
        </div>
      </div>
    </template>
    <template #default="{ close }">
      <div class="w-[300px] rounded border py-2 dark:border-gray-600">
        <list-group-item @click="setOkrxableType('team'); close();" class="dark:text-white">
          <template #prefix>
            <div class="px-2">
              <Fa :icon="['fal', 'users']"></Fa>
            </div>
          </template>
          Team Scoreboards
        </list-group-item>
        <list-group-item @click="setOkrxableType('user'); close();" v-if="user" class="border-b-0">
          <template #prefix>
            <UserAvatar :user="user" />
          </template>
          <div class="dark:text-white">
            {{ user.profile?.first_name }}'s Scoreboards
            <div class="text-sm text-gray-500 dark:text-black-400">
              {{ user.profile?.role }}
            </div>
          </div>
        </list-group-item>
      </div>
    </template>
  </Popper>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, nextTick, onMounted } from 'vue';
import { ListGroupItem } from 'flowbite-vue'
import { useRoute } from 'vue-router';

// stores
import { sessionStore } from '@/stores/session/session';
import { userStore } from '@/stores/user';

// common components
import Popper from '@/components/atomic-design/atoms/Popper.vue';
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue';


const props = defineProps({
  filter: {
    type: Object,
    required: true
  }
})

const emits = defineEmits(['option-selected'])

const route = useRoute()

// computed
const user = computed(() => userStore().entries.find(i => i.user_id === sessionStore().meta?.current_user_id))

// methods
function setOkrxableType(type: string) {
  props.filter.okrxable_type = type
}

onMounted(() => {
  if (route.query.okrxable_type) {
    setOkrxableType(route.query.okrxable_type.toString() || 'user')
    nextTick(() => {
      emits('option-selected')
    })
  }
})
</script>