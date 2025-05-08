<template>
  <div class="mb-2">
    <div class="mb-2">
      <Observer :observer="observer_user" :observers="observerUsers" v-for="observer_user in observerUsers"
        :key="observer_user.user.user_id" @removeObserver="remove" />
    </div>
    <Button type="button" @click="add" v-if="isAdding == false" outline color="light"
      class="border rounded-[50px] bg-slate-50 hover:bg-slate-100 !px-3 dark:bg-black-600 dark:border-gray-600 dark:text-white">
      <Fa :icon="['fal', 'user-plus']" class="text-gray-600 mr-2 dark:text-white" />Add Observer
    </Button>

    <SearchSelect v-if="isAdding" ref="searchSelect" label="Observer" @selectedItem="handleSelected"
      :exclude-user-ids="form.observer_users.map((observer: any) => observer.user.user_id) && participants.users.map((participant: any) => participant.user.user_id)" />
  </div>
</template>

<script setup lang="ts">
//npm dependencies
import { ref, computed, nextTick } from 'vue'
import { Button } from 'flowbite-vue'

//common components
import SearchSelect from '@/components/atomic-design/molecules/User/SearchSelect.vue'

//relative components
import Observer from './components/Observer.vue'

const isAdding = ref(false)
const searchSelect: any = ref(null)

const props = defineProps({
  form: {
    type: Object,
    required: true
  },
  participants: {
    type: Object,
    required: true
  }
})

const observerUsers = computed(() => {
  return props.form.observer_users
})

function add() {
  isAdding.value = true
  setTimeout(() => {
    //focus here
  }, 100)
}

function remove(observer: any) {
  // clear in participants
  props.participants.users = props.participants.users.filter(
    (i: any) => i.user.user_id !== observer
  )

  // clear in observers
  props.form.observer_users = props.form.observer_users.filter((item: any) => item.user.user_id !== observer)
  props.form.observers = props.form.observers.filter((item: any) => item !== observer)
}

function handleSelected(item: any) {
  props.form.observer_users.push({ user: item })
  props.form.observers.push(item.user_id)

  props.participants.users.push({
    user: item,
    role: 'observer'
  })

  nextTick(() => {
    //clear search result
    searchSelect.value.clear()
  })
}
</script>
