<template>
  <div class="h-full flex flex-col bg-white w-[350px] border-l shadow-lg">
    <div class="flex border-b items-center">
      <div class="flex items-center p-3">

        <Options ref="departmentSelect" id="department" @selected-item="handleSelectItem" @clearItem="handleRemoveItem"
          :member="userMember" useSlot>
          <template v-slot:default="item">
            {{ item.name }}
          </template>
        </Options>

      </div>
      <div class="ml-auto">
        <button class="p-3" @click="$emit('close')">
          <Fa :icon="['fal', 'close']" />
        </button>
      </div>
    </div>

    <div class="grow relative mt-10 px-4">
      <div>
        <div class="flex flex-col items-center justify-center text-center">
          <div>
            <Fa :icon="['fad', 'comments']" class="text-primary text-[8rem]" />
          </div>

          <div class="my-10">
            <div
              class="text-3xl font-semibold bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 bg-clip-text text-transparent">
              Hello, {{ userMember?.profile?.first_name }}
            </div>
            <div class="font-medium text-gray-500 text-xl">How can I help you today?</div>
          </div>

          <div class="space-y-4 w-full">
            <div
              class="cursor-pointer block w-full bg-blue-100 text-center text-gray-700 py-4 rounded hover:bg-blue-200">
              Meeting Overview
            </div>

            <div
              class="cursor-pointer block w-full border border-gray-300 text-center text-gray-700 py-4 rounded hover:bg-gray-100">
              Conversation Guidance
            </div>

            <div
              class="cursor-pointer block w-full border border-gray-300 text-center text-gray-700 py-4 rounded hover:bg-gray-100">
              Action Items Generator
            </div>

            <div
              class="cursor-pointer block w-full border border-gray-300 text-center text-gray-700 py-4 rounded hover:bg-gray-100">
              OKRx Scoreboard Insights
            </div>
          </div>
        </div>
      </div>

    </div>


    <div class="px-4 pb-4">
      <div class="grow relative">
        <div class="relative w-full">
          <!-- Paperclip Icon -->
          <span class="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-600">
            <Fa :icon="['fas', 'paperclip']" />
          </span>

          <!-- Input Field -->
          <input type="text" placeholder="Ask me anything..."
            class="w-full pl-10 pr-10 py-2 border border-gray-300 rounded focus:outline-none placeholder-gray-400 text-sm" />

          <!-- Send Button Icon -->
          <button class="absolute inset-y-0 right-2 flex items-center text-white rounded">
            <span class="bg-primary p-1 px-1.5 rounded ">
              <Fa :icon="['fas', 'paper-plane']" />
            </span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser'

// stores
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user'
import { userStore } from '@/stores/user'

//relative components
import Options from './components/Options.vue'


const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
})


const oneOnOneUsers = computed(() =>
  oneOnOneUserStore().entries.filter(
    (entry: OneOnOneUser) => entry.one_on_one_id === props.oneOnOne.one_on_one_id
  )
)
const member = computed(() => oneOnOneUsers.value?.find((entry) => entry.role === 'member'))
const userMember = computed(() =>
  userStore().entries.find((entry: any) => entry.user_id === member.value?.user_id)
)


function handleSelectItem(item: any) {
  console.log("item selected", item)
}

function handleRemoveItem() {
  console.log("remove")
}

</script>