<template>
  <div class="flex">
    <Select v-model="selectedGroup" :options="groupOption" size="sm" has-appended />
    <div class="grow">
      <input type="text" v-if="selectedGroup === 'custom'" @keydown.enter.prevent="handleCustomSelect"
        class="block w-full h-[33.2px] px-2 py-1 text-sm text-gray-900 border rounded-r-md focus:border-none focus-visible:outline-none focus:ring-2 focus:ring-blue-300" />

      <SearchSelect v-if="selectedGroup === 'individual'" ref="individualSelect" label="Team Member" size="sm"
        @selectedItem="handleSelectTeamMember" @keydown.enter.prevent="handleSelectTeamMember"
        :exclude-user-ids="selectedUserIds" has-appended />

      <HuddleSearchSelect v-if="selectedGroup === 'huddle'" ref="huddleSelect" id="client"
        @selected-item="handleSelectHuddle" @keydown.enter.prevent="handleSelectHuddle"
        :exclude-huddle-ids="selectedUserIds" useSlot has-appended>
        <template v-slot:default="item">
          <div class="block space-y-1">
            <p class="text-sm">{{ item.name }}</p>
            <p class="text-sm text-gray-500">{{ item.huddle_users.length }} team members</p>
          </div>
        </template>
      </HuddleSearchSelect>

      <DepartmentSearchSelect v-if="selectedGroup === 'department'" ref="departmentSelect" id="department"
        @selected-item="handleSelectDepartment" @keydown.enter.prevent="handleSelectDepartment"
        :exclude-department-ids="selectedDepartmentIds" useSlot has-appended size="lg"
        :eager-load="['huddles.huddleUsers.user.profile']">
        <template v-slot:default="item">
          {{ item.name }}
        </template>
      </DepartmentSearchSelect>
    </div>
  </div>
</template>

<script setup lang="ts">
//components
import SearchSelect from '@/components/atomic-design/molecules/User/SearchSelect.vue'
import HuddleSearchSelect from '@/components/atomic-design/molecules/HuddleSearchSelect.vue'
import DepartmentSearchSelect from '@/components/atomic-design/molecules/DepartmentSearchSelect.vue'
import Select from '@/components/atomic-design/atoms/Select.vue'

//vue
import { computed, nextTick, ref, onMounted } from 'vue'

//types
import type { User } from '@/types/User/User'
import type { Huddle } from '@/types/Huddle/Huddle'
import type { Department } from '@/types/Department/Department'

const props = defineProps({
  except: String,
  excludeUserIds: Array<number>
})

const selectedUserIds = ref<number[]>([])
const selectedHuddleIds = ref<number[]>([])
const selectedDepartmentIds = ref<number[]>([])
const selectedGroup = ref('individual')
const individualSelect = ref<typeof SearchSelect>()
const huddleSelect = ref<typeof HuddleSearchSelect>()
const departmentSelect = ref<typeof DepartmentSearchSelect>()
const groupOption = computed(() => {
  let options = [
    { label: 'Individual', value: 'individual' },
    { label: 'Department', value: 'department' },
    { label: 'Huddle', value: 'huddle' },
    { label: 'Custom', value: 'custom' }
  ]

  if (props.except === 'huddle' || props.except === 'custom-team') {
    return options.filter((option) => option.value === 'individual')
  } else if (props.except === 'department') {
    return options.filter((option) => option.value !== 'department')
  }

  return options
})

const emit = defineEmits(['selected'])

function handleSelectTeamMember(user: User) {
  emit('selected', {
    name: null,
    reporter: user,
    reporter_id: user.user_id,
    reporter_type: 'user'
  })
  selectedUserIds.value.push(user.user_id)
  individualSelect.value?.clear()
}

function handleCustomSelect(event: any) {
  emit('selected', {
    name: event.target.value,
    reporter: null,
    reporter_id: null,
    reporter_type: 'custom_team'
  })

  event.target.value = ''
}

function handleSelectHuddle(huddle: Huddle) {
  const huddle_users = huddle.huddle_users.map((huddle_user, index) => {
    selectedUserIds.value.push(huddle_user.user.user_id)
    return {
      name: null,
      reporter_id: huddle_user.user.user_id,
      reporter_type: 'user',
      reporter: huddle_user.user,
      sort: index + 1
    }
  })

  selectedHuddleIds.value.push(huddle.huddle_id)

  emit('selected', {
    children: huddle_users,
    name: null,
    reporter: huddle,
    reporter_type: 'huddle',
    reporter_id: huddle.huddle_id
  })

  huddleSelect.value?.clear()
}

async function handleSelectDepartment(department: Department) {
  const department_huddles = department.huddles?.map((huddle, huddleIndex) => {
    selectedHuddleIds.value.push(huddle.huddle_id)
    return {
      name: null,
      reporter_id: huddle.huddle_id,
      reporter_type: 'huddle',
      reporter: huddle,
      sort: huddleIndex + 1,
      children: huddle.huddle_users
        .filter((user) => user.role !== 'observer')
        .map((huddle_user, userIndex) => {
          selectedUserIds.value.push(huddle_user.user.user_id)

          return {
            name: null,
            reporter_id: huddle_user.user.user_id,
            reporter_type: 'user',
            reporter: huddle_user.user,
            sort: userIndex + 1
          }
        })
    }
  })

  selectedDepartmentIds.value.push(department.department_id)

  emit('selected', {
    name: null,
    reporter_id: department.department_id,
    reporter_type: 'department',
    reporter: department,
    children: department_huddles
  })

  await nextTick
  departmentSelect.value?.clear()
}

onMounted(() => {
  if( props.excludeUserIds) {
    selectedUserIds.value.push(...props.excludeUserIds)
  }
})
</script>
