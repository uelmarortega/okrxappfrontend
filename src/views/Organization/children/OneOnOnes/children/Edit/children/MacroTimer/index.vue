<template>
  <div>
    <h6 class="font-normal text-gray-900 leading-normal dark:text-white">Meeting Macros</h6>
    <h6 class="text-gray-600 font-normal mb-6 dark:text-black-400">
      Set target times for each segment of your meeting to stay on track and manage time effectively
    </h6>

    <div class="flex flex-col space-y-4">
      <div class="flex items-center justify-between w-[410px]">
        <h1 class="font-medium text-[13px] text-gray-800 leading-normal dark:text-black-400">
          Check-in
          <span class="text-sm text-gray-400 dark:text-black-400">
            (minutes)
          </span>
        </h1>
        <input type="number"
          class="h-[33.2px] sm:text-[13px] text-gray-900 border border-gray-300 rounded-md no-focus-visible focus:ring-2 focus:ring-blue-300 disabled:text-slate-400 dark:bg-black-600 dark:text-white dark:border-gray-600"
          v-model="props.form.macros.checkin.default_timer_in_minutes"
          @change="updateTimer('checkin', ($event.target as HTMLInputElement).value)">
      </div>
      <div class="flex items-center justify-between w-[410px]">
        <h1 class="font-medium text-[13px] text-gray-800 leading-normal dark:text-black-400">
          Agenda
          <span class="text-sm text-gray-400 dark:text-black-400">
            (minutes)
          </span>
        </h1>
        <input type="number"
          class="h-[33.2px] sm:text-[13px] text-gray-900 border border-gray-300 rounded-md no-focus-visible focus:ring-2 focus:ring-blue-300 disabled:text-slate-400 dark:bg-black-600 dark:text-white dark:border-gray-600"
          v-model="form.macros.agenda.default_timer_in_minutes"
          @change="updateTimer('agenda', ($event.target as HTMLInputElement).value)">
      </div>
      <div class="flex items-center justify-between w-[410px]">
        <h1 class="font-medium text-[13px] text-gray-800 leading-normal dark:text-black-400">
          OKRx Scoreboards
          <span class="text-sm text-gray-400 dark:text-black-400">
            (minutes)
          </span>
        </h1>
        <input type="number"
          class="h-[33.2px] sm:text-[13px] text-gray-900 border border-gray-300 rounded-md no-focus-visible focus:ring-2 focus:ring-blue-300 disabled:text-slate-400 dark:bg-black-600 dark:text-white dark:border-gray-600"
          v-model="form.macros.scoreboards.default_timer_in_minutes"
          @change="updateTimer('scoreboards', ($event.target as HTMLInputElement).value)">
      </div>
      <!-- <div class="flex items-center justify-between w-[410px]">
        <h1 class="font-medium text-[13px] text-gray-800 leading-normal">
          Action Items
          <span class="text-sm text-gray-400">
            (minutes)
          </span>
        </h1>
        <input type="number"
          class="h-[33.2px] sm:text-[13px] text-gray-900 border border-gray-300 rounded-md no-focus-visible focus:ring-2 focus:ring-blue-300 disabled:text-slate-400"
          v-model="form.macros.action_items.default_timer_in_minutes"
          @change="updateTimer('action_items', ($event.target as HTMLInputElement).value)">
      </div> -->
    </div>
  </div>
</template>

<script setup lang="ts">
// dependencies
import { macrosStore } from '@/stores/macro/macros';
import { useDebounceFn } from '@vueuse/core'

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

const updateTimer = useDebounceFn((name: string, timer: string) => {
  if (!timer) return

  macrosStore().updateMacroTimer(new Form({
    macroable_type: 'one_on_one',
    macroable_id: props.form.id,
    name: name,
    default_timer_in_minutes: timer
  }))
    .then(() => {
      const macro = {
        checkin: 'Check-In',
        agenda: 'Agenda',
        scoreboards: 'Scoreboards',
        // action_items: 'Action Items',
      }

      toast.success(`Default timer for ${macro[name as keyof typeof macro]} successfully updated`, {
        position: 'top-right',
      })
    })
    .catch(() => {
      toast.error('Failed to update Macro Timer')
    })
}, 800)
</script>