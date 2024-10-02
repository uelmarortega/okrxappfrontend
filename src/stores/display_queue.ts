import { defineStore } from 'pinia'
import { ref } from 'vue'

export const displayQueueStore = defineStore('display_queue', () => {
  const displayedEntries = ref<number[]>([])
  const queue = ref<number[]>([])
  const displayTimeout = ref()

  // functions
  function enqueue(uuid: number) {
    queue.value.push(uuid)

    display()
  }
  function display() {
    if (queue.value.length > 0 && displayTimeout.value == null) {
      const uuid = queue.value.shift() as number
      displayedEntries.value.push(uuid)

      displayTimeout.value = setTimeout(() => {
        displayTimeout.value = null
        if (queue.value.length > 0) {
          display()
        }
      }, 100)
    }
  }
  function remove(uuid: number) {
    const index = displayedEntries.value.indexOf(uuid)
    if (index > -1) {
      displayedEntries.value.splice(index, 1)
    }

    // remove from queue as well
    const queueIndex = queue.value.indexOf(uuid)
    if (queueIndex > -1) {
      queue.value.splice(queueIndex, 1)
    }
  }

  return {
    displayedEntries,

    enqueue,
    remove
  }
})
