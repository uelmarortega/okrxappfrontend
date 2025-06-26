<template>
  <div class="flex items-center justify-center gap-2">
    <router-link :to="{ name: 'one_on_one.overview', params: { one_on_one_id: oneOnOne.one_on_one_id }, query: { trashed: 'true' } }"
      class="whitespace-nowrap border px-[0.5rem] py-[0.15rem] rounded text-primary bg-white ml-2 font-medium !text-[12px] dark:bg-black-600 dark:border-gray-600 dark:text-white">
      View
      <Fa class="ml-2" :icon="['fal', 'arrow-right']" />
    </router-link>
    <Button @click="restore" :variant="isDark ? 'primary' : 'light'" v-tippy="'Restore'">
      <Fa :icon="['fal', 'trash-can-arrow-up']"/>
    </Button>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';
import { useRouter } from 'vue-router';

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne';

// stores
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one';
import { useThemeStore } from '@/stores/theme/theme';

// common components
import Button from '@/components/atomic-design/atoms/Button.vue';

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  }
})

// state
const router = useRouter()
const isDark = computed(() => useThemeStore().theme === "dark")

// methods
function restore() {
  Swal.fire({
    title: 'Restore 1-on-1 Meetings',
    text: `You are about to restore ${props.oneOnOne.name}. Are you sure?`,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#ffa953',
    confirmButtonText: 'Yes, restore it!',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      return oneOnOneStore().restore(props.oneOnOne.one_on_one_id)
    }
  }).then((result) => {
    if (result.isConfirmed) {
      router.push({ name: 'one_on_one.main', params: { one_on_one_id: props.oneOnOne.one_on_one_id } })
      toast.success('1-on-1 Meetings restored successfully', {
        position: 'top-right',
      })
    }
  })
}
</script>