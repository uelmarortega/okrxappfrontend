<template>
  <div class="inline-block relative">
    <Avatar v-if="isBrandUrlLoaded" :value="organization.brand_url" :size="128" @image-loaded="isBrandUrlLoaded = true" />
    <Avatar v-else value="/images/avatar/avatar.svg" :size="128" />
    <div class="absolute right-0 bottom-8">
      <Dropdown text="right" placement="left" class="!absolute right-2">
        <template #trigger>
          <button type="button" class="rounded-full bg-black px-2 py-1 ring ring-white">
            <Fa :icon="['fal', 'camera']" class="text-white"></Fa>
          </button>
        </template>
        <ListGroup class="!w-36 absolute -left-[110px] top-[35px] flex flex-col">
          <ListGroupItem>
            <template #prefix>
              <Fa :icon="['fal', 'upload']"></Fa>
            </template>
            <button type="button" @click="triggerUpload = true">
              Upload Photo
            </button>
          </ListGroupItem>
          <ListGroupItem class="!text-danger" v-if="isBrandUrlLoaded">
            <template #prefix>
              <Fa :icon="['fal', 'trash-alt']"></Fa>
            </template>
            <button type="button" @click="handleRemoveOrganizationLogo">
              Remove
            </button>
          </ListGroupItem>
        </ListGroup>
      </Dropdown>
    </div>
    <AvatarCropper field="img" v-model="triggerUpload" upload-file-field="avatar" output-mime="image/jpeg"
      :uploadHandler="uploadOrganizationLogo" @completed="uploading = false" />
  </div>
</template>

<script setup lang="ts">
//components
import Avatar from '@/components/atomic-design/atoms/Avatar.vue'
import { Dropdown, ListGroup, ListGroupItem } from 'flowbite-vue'

//utils
//@ts-ignore
import AvatarCropper from 'vue-avatar-cropper'
import { ref } from 'vue'
import { useFileUploader } from '@/composables/utils/useFileUploader'
import { usePictureFormatter } from '@/composables/utils/usePictureFormatter'

//store
import { organizationStore } from '@/stores/organization/organization'

defineProps({
  organization: {
    type: Object,
    required: true
  }
})

const triggerUpload = ref(false)
const uploading = ref(false)
const isBrandUrlLoaded = ref(false)

function uploadOrganizationLogo(image: any) {
  uploading.value = true
  let canvas = image.getCroppedCanvas()

  useFileUploader().uploadHandler(
    usePictureFormatter().dataURLToBlob(canvas.toDataURL('image/jpeg')),
    {
      progress: () => { },
    }).then((response: any) => {
      organizationStore().acknowledgeBrand(response.key)
        .then(() => {
          uploading.value = false
        })
    })
}

function handleRemoveOrganizationLogo() {
  Swal.fire({
    title: 'Remove Organization Logo',
    text: 'You are about to remove your organization logo. Are you sure?',
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: '#78cbf2',
    cancelButtonColor: '#e8e8e8',
    confirmButtonText: 'Confirm',
    cancelButtonText: "<p style='color:#555; font-weight: bold'> Cancel </p>",
    customClass: {
      actions: 'my-actions',
      cancelButton: 'order-1 right-gap',
      confirmButton: 'order-2',
    }
  }).then(async (result) => {
    if (result.isConfirmed) {
      organizationStore().removeBrand()
    }
  })
}
</script>