<template>
  <div>
    <dropdown text="Bottom">
      <template #trigger>
        <div class="cursor-pointer flex border rounded" :class="storedReel?.status === ReelStatus.Published ? 'border-success text-success' : 'border-warning text-warning'">
          <div class="border-r px-2 py-1" :class="storedReel?.status === ReelStatus.Published ? 'border-success' : 'border-warning'">
            {{ storedReel?.status === ReelStatus.Published ? 'Published' : 'Draft'}}
          </div>
          <div class="px-2 py-1">
            <Fa :icon="['fal', 'chevron-down']"></Fa>
          </div>
        </div>
      </template>
      <list-group>
        <list-group-item @click="changeStatus('published')">
          Publish
        </list-group-item>
        <list-group-item @click="changeStatus('draft')">
          Unpublish
        </list-group-item>
      </list-group>
    </dropdown>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue';
import { Dropdown, ListGroup, ListGroupItem } from 'flowbite-vue'

// types
import type { Reel } from '@/types/Reel/Reel';
import { reelStore } from '@/stores/reel/reel';
import ReelStatus from '@/enum/modules/Reel/ReelStatus';

const props = defineProps({
  reel: {
    type: Object as PropType<Reel>,
    required: true
  },
})

// state
const form = ref<Form>(new Form({
  status: null
}))

// computed
const storedReel = computed(() => reelStore().entries.find(i => i.reel_id === props.reel.reel_id))

// methods
function changeStatus(status: string) {
  if (storedReel.value?.status !== status) {
    form.value.status = status
    Swal.fire({
      title: form.value.status == 'published' ? 'Publish Reel' : 'Unpublish Reel',
      text: 'Are you sure?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#4D11F6',
      cancelButtonColor: '#9ca3af',
      confirmButtonText: `Yes, ${form.value.status == 'published' ? 'Publish' : 'Unpublish'} it!`,
      showLoaderOnConfirm: true,
      allowOutsideClick: () => !Swal.isLoading(),
      preConfirm: () => {
        return reelStore().patch(props.reel.reel_id, form.value)
      }
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire(form.value.status == 'published' ? 'Reel Published' : 'Reel Unpublish', 'Success', 'success')
      }
    })
  }
}
</script>