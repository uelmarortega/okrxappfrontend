<template>
  <div>
    <h6 class="mb-4 font-normal text-gray-900 leading-normal">General Details</h6>
    <div class="space-y-4">
      <div class="space-y-2">
        <label for="huddle_name" class="text-[.875rem] leading-normal text-gray-600 font-normal">
          Huddle Name
        </label>
        <FormInput :form="form" field="name" />
      </div>
      <div class="space-y-2">
        <label for="team_name" class="text-[.875rem] leading-normal text-gray-600 font-normal">
          Team Name
        </label>
        <FormInput :form="form" field="team_name" />
      </div>
      <div class="space-y-2">
        <div class="flex gap-x-6">
          <div class="space-y-2 w-full">
            <label for="department" class="text-[.875rem] leading-normal text-gray-600 font-normal">
              Department
            </label>
            <FormInput :form="form" field="action" />
          </div>
          <div class="space-y-2 w-full">
            <label
              for="leadership_coach"
              class="text-[.875rem] leading-normal text-gray-600 font-normal"
            >
              Leadership Coach
            </label>
            <UserSearchSelect @selected-item="handleSelected" :label="'Coach'" ref="searchSelect" useSlot>
              <template v-slot:default="item">
                <div class="mr-1">
                  <UserAvatar class="rounded-full" :size="32" :user="item" />
                </div>
                <div class="cursor-pointer pl-0">
                  {{ item.profile.full_name }}
                </div>
              </template>
            </UserSearchSelect>
            {{ form.coach_id }}
          </div>
        </div>
      </div>
      <div class="space-y-2 w-1/2">
        <label for="client" class="text-[.875rem] leading-normal text-gray-600 font-normal">
          Client
        </label>
        <FormInput :form="form" field="client" />
      </div>
      <div class="space-y-2 w-1/2">
        <label for="huddle_format" class="text-[.875rem] leading-normal text-gray-600 font-normal">
          Huddle Format
        </label>
        <div class="flex gap-x-4">
          <Radio name="huddle_format" value="top-3" v-model="form.huddle_format">
            <span class="flex items-center gap-x-2">
              <Top3Icon class="muted" />
              Top 3 Daily
            </span>
          </Radio>
          <Radio name="huddle_format" value="1-3-5-model" v-model="form.huddle_format" checked>
            <span class="flex items-center gap-x-2">
              <Task135Icon class="muted" />
              1-3-5 Model
            </span>
          </Radio>
        </div>
      </div>
      <div>
        <h6 class="font-normal text-gray-700">1-3-5 Task Panel Indicator</h6>
        <h6 class="text-gray-500 text-sm">
          Left border color and the subtle background for task cards.
        </h6>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import Radio from '@/components/atomic-design/atoms/Radio.vue'
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import Top3Icon from '@/components/atomic-design/atoms/icons/huddle/Top3.vue'
import Task135Icon from '@/components/atomic-design/atoms/icons/huddle/1-3-5.vue'
import UserSearchSelect from '@/components/atomic-design/molecules/UserSearchSelect/index.vue'
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import { nextTick, ref } from 'vue'

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

function handleSelected(item: any) {
  props.form.coach_id = item.user_id
}
</script>
