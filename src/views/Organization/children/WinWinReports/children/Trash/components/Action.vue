<template>
  <div class="flex items-center justify-center">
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
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport';

// stores
import { winWinReportStore } from '@/stores/win_win/win_win_report';
import { useThemeStore } from '@/stores/theme/theme';

// common components
import Button from '@/components/atomic-design/atoms/Button.vue';

const props = defineProps({
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  }
})

// state
const router = useRouter()
const isDark = computed(() => useThemeStore().theme === "dark")

// methods
function restore() {
  Swal.fire({
    title: 'Restore WIN:WIN Agreement',
    text: `You are about to restore ${props.winWinReport.name}. Are you sure?`,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#ffa953',
    confirmButtonText: 'Yes, restore it!',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      return winWinReportStore().restore(props.winWinReport.win_win_report_id)
    }
  }).then((result) => {
    if (result.isConfirmed) {
      router.push({ name: 'win_win_report.huddle_statistics', params: { win_win_report_id: props.winWinReport.win_win_report_id } })
      toast.success('WIN:WIN Agreement restored successfully', {
        position: 'top-right',
      })
    }
  })
}
</script>