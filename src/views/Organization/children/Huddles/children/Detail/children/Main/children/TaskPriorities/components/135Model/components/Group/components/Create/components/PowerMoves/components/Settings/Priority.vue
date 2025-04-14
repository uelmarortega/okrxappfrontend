<template>
  <div>
    <Dropdown align="right" fullWidth>
      <template #trigger>
        <div v-tippy="{ content: currentOption ? currentOption.text : 'Set Priority' }"
          class="inline-block placeholder rounded px-1">
          <img :src="`/src/assets${currentOption.img}`" v-if="currentOption" />
          <img src="/src/assets/images/tasks/1-3-5.svg" v-else />
        </div>
      </template>

      <template #content>
        <list-group>
          <list-group-item v-for="option in options" :key="option.value" @click="selectPriority(option.value)" class="dark:bg-black-600">
            <template #prefix>
              <img class="mr-2" :src="`/src/assets${option.img}`" alt="" />
            </template>
            {{ option.text }}
          </list-group-item>
        </list-group>
      </template>
    </Dropdown>
  </div>
</template>

<script setup lang="ts">

// npm dependencies
import { computed } from 'vue'
import { ListGroup, ListGroupItem } from 'flowbite-vue'

// common components
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'

const props = defineProps({
  formTaskPowerMove: {
    type: Object,
    required: true
  },
  form: {
    type: Object,
    required: true
  }
})

const options = computed(() => {
  return [
    { img: '/images/tasks/1-big.png', value: '1-big', text: 'Big Thing' },
    { img: '/images/tasks/3-medium.png', value: '3-medium', text: 'Medium Thing' },
  ]
})

const currentOption = computed(() => options.value.find(i => i.value == props.formTaskPowerMove.priority))

function selectPriority(priority: string) {
  props.formTaskPowerMove.priority = priority
  props.form.priority = priority
}

</script>