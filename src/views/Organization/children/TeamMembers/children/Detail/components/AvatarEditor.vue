<template>
  <div>
    <div class="flex justify-center relative">
        <UserAvatar :size="125" :user="user" />
        <div class="absolute right-2 bottom-[-2px]">
          <Dropdown>
            <template #trigger>
              <Fa class="sd text-[28px]" :icon="['fas', 'camera-circle']" @click="show" />
            </template>
            <template #content>
              <div class="pl-6 py-2 hover:bg-gray-100" @click="trigger = true">Upload a Photo</div>
              <div class="pl-6 py-2 text-red-500 hover:bg-gray-100" @click="removeAvatar">Remove</div>
            </template>
          </Dropdown>
        </div>
        <avatar-cropper
          field="img" 
          v-model="trigger" 
          upload-file-field="avatar" 
          output-mime="image/jpeg"
          :labels="uploader.labels"
          :uploadHandler="uploadHandler"
          @completed="uploading = false"
        />
    </div>  
    <div class="mt-2 h-1">
      <div v-if="uploading" class="text-center text-gray-500 text-sm">Uploading...</div> 
      <div v-if="removing" class="text-center text-gray-500 text-sm">Removing...</div> 
    </div>
  
  </div>

</template>
<script setup lang="ts">
//npm 
import { ref, computed } from 'vue';
import AvatarCropper from "vue-avatar-cropper";
import * as $ from 'jquery';
import Swal from 'sweetalert2';
import Vapor from 'laravel-vapor';

//components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue';
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue';

//store
import { authStore } from '@/stores/auth';

//use
import { useDataURLToBlob } from '@/composables/utils/useDataURLToBlob';

//props
defineProps({
  user: Object,
})


const uploader = computed(() =>{
  return {  
    headers: {
      "X-CSRF-TOKEN": $('meta[name="csrf-token"]').attr("content"),
      Authorization: `Bearer ${authStore().token}`,
      Accept: 'application/json'
      },
      labels: {
          submit: "Done",
          cancel: "Cancel",
      },
      method: 'POST' 
     }
})

const showOption = ref(false)
const trigger = ref(false)
const uploading = ref(false)
const removing = ref(false)

function show() {
  showOption.value = !showOption.value
}

function uploadHandler(data: any) {
  uploading.value = true
  var canvas = data.getCroppedCanvas()
  console.log(authStore().token)
  Vapor.store( useDataURLToBlob().dataURLToBlob(canvas.toDataURL('image/jpeg')),
  {
    progress: progress => {
    ///
    },
    headers:{
      common:{
        Authorization:  `Bearer ${authStore().token}`
      }
    },
    signedStorageUrl:`${import.meta.env.VITE_BACKEND_URL}/api/vapor/signed-storage-url`,

  }).then(async response => {
    console.log(response)
  })

  
}


function removeAvatar(){
  Swal.fire({
        title: 'Remove Photo',
        text: 'You are about to remove your photo. Are you sure?',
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
    if(result.isConfirmed){
      removing.value = true
    }
  })
}


</script>