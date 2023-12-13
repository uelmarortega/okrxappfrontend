<template>
  <div v-if="storedOneOnOne">
    <div class="content">
      <p class="mb-3">{{ storedOneOnOne.name }}</p>
      <Statistics class="mb-3" :oneOnOne="storedOneOnOne" />
      <Calendar class="mb-3" :oneOnOne="storedOneOnOne" />
    </div>
  </div>
  <div v-else>
    <LoaderPlaceholder />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, onMounted, watchEffect } from 'vue'

// stores
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'
import { useRoute, useRouter } from 'vue-router'

// common components
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue';

// relative components
import Statistics from './components/Statistics/index.vue'
import Calendar from './components/Calendar/index.vue'

const props = defineProps({
  oneOnOne: {
    type: Object,
    required: true
  }
})

const route = useRoute()
const router = useRouter()

const storedOneOnOne = ref()
// const storedOneOnOne
function fetchOne() {
  oneOnOneStore().find(route.params.one_on_one_id.toString(), {
    eager_loads: [
      'oneOnOneUsers.user.profile',
      'oneOnOneUsers.user.positions',
    ],
    eager_load_counts: ['completedOneOnOneSessions', 'missedOneOnOneSessions'],
  })
    .then((data: any) => {
      storedOneOnOne.value = data
    })
}

onMounted(() => fetchOne())

watchEffect(() => {
  if (route.params) {
    fetchOne()
  }
})

</script>