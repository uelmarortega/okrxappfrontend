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
import type { ReportOut } from '@/types/ReportOut/ReportOut';

// stores
import { reportOutStore } from '@/stores/report_out/report_out';
import { useThemeStore } from '@/stores/theme/theme';

// common components
import Button from '@/components/atomic-design/atoms/Button.vue';

const props = defineProps({
  reportOut: {
    type: Object as PropType<ReportOut>,
    required: true
  }
})

// state
const router = useRouter()
const isDark = computed(() => useThemeStore().theme === "dark")

// methods
function restore() {
  Swal.fire({
    title: 'Restore Report Out',
    text: `You are about to restore ${props.reportOut.name}. Are you sure?`,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#ffa953',
    confirmButtonText: 'Yes, restore it!',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      return reportOutStore().restore(props.reportOut.report_out_id)
    }
  }).then((result) => {
    if (result.isConfirmed) {
      router.push({ name: 'report_outs.wins', params: { report_out_id: props.reportOut.report_out_id } })
      toast.success('Report Out restored successfully', {
        position: 'top-right',
      })
    }
  })
}
</script>