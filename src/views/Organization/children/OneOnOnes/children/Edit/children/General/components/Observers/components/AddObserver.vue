<template>
  <div v-if="!form.busy">
    <div v-if="!showAddObserver" class="p-4 bg-gray-200 flex items-center gap-x-2 rounded-md cursor-pointer dark:bg-black-900/50"
      @click="showAddObserver = !showAddObserver">
      <Fa :icon="['fal', 'user-plus']" class="text-gray-700 dark:text-black-400" />
      <h6 class="text-gray-700 dark:text-black-400">Add Observer</h6>
    </div>

    <SearchSelect v-if="showAddObserver" ref="selectObserver" label="Observer" @selectedItem="addObserver"
      :exclude-user-ids="excludeUserIds" />
  </div>
  <div v-else class="text-gray-500">
    Adding Observer...
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, computed } from 'vue';

// custom types
import type { User } from '@/types/User/User';
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne';

// common components
import SearchSelect from '@/components/atomic-design/molecules/User/SearchSelect.vue'
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user';

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
})

// state
const showAddObserver = ref(false)
const selectObserver = ref<InstanceType<typeof SearchSelect>>()
const form = ref<Form>(new Form({
  user_id: null,
  one_on_one_id: null,
  role: 'observer'
}))

// computed
const excludeUserIds = computed(() => oneOnOneUserStore().entries.filter(i => i.one_on_one_id == props.oneOnOne.one_on_one_id).map(i => i.user_id))

// functions
function addObserver(user: User) {
  selectObserver.value?.clear()

  form.value.user_id = user.user_id
  form.value.one_on_one_id = props.oneOnOne.one_on_one_id

  oneOnOneUserStore().post(form.value)
    .then(() => {
      toast.success('Observer added', {
        position: 'top-right',
      })
    })
}
</script>