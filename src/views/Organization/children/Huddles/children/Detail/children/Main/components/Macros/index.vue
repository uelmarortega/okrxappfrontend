<template>
  <div>
    <WidgetContainer @close="handleClose" ref="widgetContainer" :macroableId="macroableId"
      :macroableType="macroableType" />
    <PerfectScrollbar class="!absolute w-full h-full p-2">
      <router-link :to="{ name: 'huddle.main.top_priorities' }" custom v-slot="{ isActive, href, navigate, route }">
        <a v-tippy="{ content: 'Task Priorities', placement: 'left' }"
          class="block relative w-full h-[40px] rounded mb-2" :href="href" @click="(evt) => {
            navigate(evt)
            macroControl.updateCurrentPage(route.name)
          }
          "
          :class="macroControl.getClass(route.name) + (isActive ? 'text-primary bg-blue-100 dark:bg-black-600' : '')">
          <TaskPriority class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]"
            :class="isActive ? 'primary white' : 'gray'" width="20" />
        </a>
      </router-link>
      <router-link :to="{ name: 'huddle.main.power_moves' }" custom v-slot="{ isActive, href, navigate, route }">
        <a v-tippy="{ content: 'Power Moves', placement: 'left' }" class="block relative w-full h-[40px] rounded mb-2"
          :href="href" @click="(evt) => {
            navigate(evt)
            macroControl.updateCurrentPage(route.name)
          }
          " :class="macroControl.getClass(route.name) + (isActive ? 'bg-blue-100 dark:bg-black-600' : 'warning')">
          <PowerMove class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]"
            :class="isActive ? 'white' : 'default'" width="50" />
        </a>
      </router-link>
      <router-link v-if="useSubscription().hasSubscriptionTier(Tier.Basic)" :to="{ name: 'huddle.main.kpis' }" custom v-slot="{ isActive, href, navigate, route }">
        <a v-tippy="{ content: 'KPIs', placement: 'left' }" class="block relative w-full h-[40px] rounded mb-2"
          :href="href" @click="(evt) => {
            navigate(evt)
            macroControl.updateCurrentPage(route.name)
          }
          " :class="macroControl.getClass(route.name) + (isActive ? 'bg-blue-100 dark:bg-black-600' : '')">
          <Kpi :is-active="isActive" class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]"
            width="20" />
        </a>
      </router-link>
      <button v-tippy="{ content: 'Team Chat', placement: 'left' }"
        :class="[{ 'text-primary dark:text-white': chatStore().isWidgetExpanded }, `${macroableType}-${macroableId}-chat-indicator`]"
        @click="chatStore().toggleChatWidget()" class="block relative w-full h-[40px] rounded mb-2 text-lg dark:text-black-400">
        <Fa :icon="['fas', 'message-lines']" class="absolute-center" />
        <div v-if="unreadChatsCount > 0"
          class="absolute top-[0px] right-[-0px] rounded text-sm text-white bg-danger px-1">
          {{ unreadChatsCount > 9 ? '9+' : unreadChatsCount }}
        </div>
      </button>
      <button v-tippy="{ content: 'Keep Notes Widget', placement: 'left' }"
        :class="[{ 'text-primary dark:text-white': noteStore().isKeepNoteWidgetExpanded }]" @click="expandNoteWidget()"
        class="block relative w-full h-[40px] rounded mb-2 text-lg dark:text-black-400"
        v-if="hasPermission(authStore().user?.user_id)">
        <Fa :icon="['fas', 'notes']" class="absolute-center" />
      </button>
      <router-link :to="{ name: 'huddle.main.history' }" custom v-slot="{ isActive, href, navigate, route }">
        <a v-tippy="{ content: 'Huddle History', placement: 'left' }"
          class="block relative w-full h-[40px] rounded mb-2 text-lg dark:text-black-400" :href="href" @click="(evt) => {
            navigate(evt)
            macroControl.updateCurrentPage(route.name)
          }
          "
          :class="macroControl.getClass(route.name) + (isActive ? 'text-primary bg-blue-100 dark:bg-black-600 dark:text-white' : '')">
          <Fa :icon="['fas', 'clock']" class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]" />
        </a>
      </router-link>
      <div class="border-t dark:border-t-gray-600"></div>
      <Okrx :macroControl="macroControl" class="mt-2" />
    </PerfectScrollbar>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, watch, onBeforeMount, onMounted } from 'vue'
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'

// composables
import useMacroControl from '@/composables/utils/Session/useMacroControl'

// common components
import TaskPriority from '@/components/atomic-design/atoms/icons/huddle/TaskPriority.vue'
import PowerMove from '@/components/atomic-design/atoms/icons/huddle/PowerMove.vue'
import Kpi from '@/components/atomic-design/atoms/icons/huddle/Kpi.vue'

// stores
import { huddleStore } from '@/stores/huddle/huddle'
import { chatStore } from '@/stores/chat/chat'
import { noteStore } from '@/stores/note/note'
import { huddleUserStore } from '@/stores/huddle/huddle_user'
import { authStore } from '@/stores/auth'

// relative components
import WidgetContainer from './components/WidgetContainer/index.vue'
import Okrx from './components/Okrx.vue'
import useSubscription from '@/composables/utils/Subscription/useSubscription'
import Tier from '@/enum/modules/subscription/Tier'

const props = defineProps({
  macroableId: {
    type: Number,
    required: true
  },
  macroableType: {
    type: String,
    required: true
  }
})

// state
const macroControl = useMacroControl()
const widgetContainer = ref<InstanceType<typeof WidgetContainer>>()

// computed
const unreadChatsCount = computed(() => {
  const count = huddleStore().entries.find(i => i.huddle_id === props.macroableId)?.unread_chats_count ?? 0
  return count
})

const huddleUsers = computed(() =>
  huddleUserStore().entries.filter((i: any) => i.huddle_id == props.macroableId).sort((a: any, b: any) => a.order - b.order)
)

const redirectedFromGeneralNotes = computed(() => noteStore().redirectedFromGeneralNotes)

// methods
function expandNoteWidget() {
  noteStore().toggleKeepNoteWidget()

  widgetContainer.value?.expand(noteStore().isKeepNoteWidgetExpanded)
  widgetContainer.value?.widgetSelection('note')

  if (noteStore().isKeepNoteWidgetExpanded && chatStore().isWidgetExpanded) {
    chatStore().preventDefault()
    chatStore().isWidgetExpanded = false
  }
}

function handleClose() {
  if (widgetContainer.value?.activeWidget === 'chat') {
    chatStore().isWidgetExpanded = false
  } else if (widgetContainer.value?.activeWidget === 'note') {
    noteStore().isKeepNoteWidgetExpanded = false
  }
}

function hasPermission(userId: any) {
  return huddleUsers.value && huddleUsers.value.some(user => user.user_id === userId);
}

watch(() => redirectedFromGeneralNotes.value, (value) => {
  if (value) {
    widgetContainer.value?.expand(value)
    widgetContainer.value?.widgetSelection('note')
  }
})

watch(() => chatStore().isWidgetExpanded, (value) => {
  if (chatStore().isPreventDefault) {
    return
  }

  widgetContainer.value?.expand(value)
  widgetContainer.value?.widgetSelection('chat')

  if (chatStore().isWidgetExpanded && noteStore().isKeepNoteWidgetExpanded) {
    noteStore().isKeepNoteWidgetExpanded = false
  }
})

onBeforeMount(() => {
  // making sure that states reset to false if opened in other huddle
  noteStore().isKeepNoteWidgetExpanded = false
  noteStore().isKeepNoteArchiveExpanded = false
})

onMounted(() => {
  if (redirectedFromGeneralNotes.value) {
    expandNoteWidget()
    noteStore().redirectedFromGeneralNotes = false
  }
})
</script>
