<template>
  <div>
    <div class="flex">
      <div class="mb-2">
        <label for="agenda" class="text-base font-medium text-gray-900 dark:text-black-400">
          Agenda
        </label>
        <div class="text-sm text-gray-600 dark:text-black-400">
          What will be discussed in the next session?
        </div>
      </div>
       <!-- <div class="ml-auto">
        <Spinner color="purple" size="10" v-if="form.busy" />
      </div> -->
    </div>

    <div style="max-width: 500px">
      <div>
        <Draggable class="relative" :list="agendas" @sorted="handleSorted" identifier-field="arbitrary_id"
          :group="'agendas'" :disabled="isAcknowledged" :hide-handle="isAcknowledged">
          <template v-slot:body="{ item }">
            <Agenda :agenda="item" @updated-agenda="update" @deleted-agenda="remove" :isAcknowledged="isAcknowledged"/>
          </template>
        </Draggable>
      </div>

      <Input ref="input" v-if="isAdding && !isAcknowledged" :disabled="form.busy" @enter="handleInputEnter" type="text" size="sm"
        v-model="topicText" class="!w-[500px]"/>
      <Button class="py-[0.5rem] mt-2" @click="isAdding = true" :disabled="isAcknowledged" v-else>
        + Add Agenda 
      </Button>
    </div>

  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { type PropType, computed, watch, ref } from 'vue'
import { Button } from 'flowbite-vue'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

// common components
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'
import Input from '@/components/atomic-design/atoms/Input.vue'

// relative components
import Agenda from './components/Agenda.vue';

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  session: {
    type: Object
  },
  form: {
    type: Object,
    required: true
  },
  coachingLog: {
    type: Object
  },
  isAcknowledged: {
    type: Boolean,
    required: true
  }
})
const emits = defineEmits(['storeSession', 'updateSession'])
const agendas = ref([])
const topicText = ref()
const isAdding = ref(false)

const agendaJson = computed(() => {
  if (props.coachingLog) {
    return props.coachingLog.next_agenda_json || []
  }
  return []
})

function handleInputEnter() {
  if (topicText.value) {
    insert(topicText.value)
    topicText.value = null
  }
}

async function insert(data: any) {
  // @ts-ignore
  agendas.value = [...agendas.value, {
    arbitrary_id: new Date().getTime() + Math.random() * 10,
    text: data,
  }];
  await handleChange();
}

function update(data: any) {
  // @ts-ignore
  agendas.value = agendas.value.map((i: any) => {
    if (i.arbitrary_id == data.arbitrary_id) {
      return data
    } else {
      return i
    }
  })
  handleChange()
}

function remove(data: any) {
  // @ts-ignore
  agendas.value = agendas.value.filter((i: { arbitrary_id: number }) => i.arbitrary_id !== data.arbitrary_id);
  handleChange()
}

function handleSorted(data: any) {
  agendas.value = data
  handleChange()
}

function handleChange() {
  if (!props.session) {
    emits('storeSession')
  } else {
    setTimeout(() => {
      props.form.next_agenda_json = agendas.value
      emits('updateSession')
    }, 100)
  }
}

watch(
  () => agendaJson.value,
  () => {
    agendas.value = agendaJson.value
  },
  { immediate: true }
)

</script>