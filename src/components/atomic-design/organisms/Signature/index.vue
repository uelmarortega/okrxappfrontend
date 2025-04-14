<template>
  <Modal ref="modal" title="">
    <div class="bg-white rounded w-[500px] dark:bg-black-700">
      <div class="flex items-center border-b px-4 py-4 dark:border-b-gray-600">
        <p class="text-gray-900 dark:text-white">{{ status }} Signature</p>
        <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer dark:text-black-400" @click="hide" />
      </div>

      <div class="mb-3 min-h-[250px] px-4">
        <div>
          <div class="flex border-b border-gray-200 mt-2 dark:border-b-gray-600">
            <button class="py-2 px-4" :class="{
          'border-b-2 border-blue-500 text-primary text-base font-semibold dark:border-white dark:text-white': activeTab === 'draw',
          'text-gray-500 hover:text-indigo-600 text-base dark:hover:text-white': activeTab !== 'draw'
        }" @click="handleTabClick('draw')">
              Draw
            </button>
            <button class="py-2 px-4" :class="{
          'border-b-2 border-blue-500 font-semibold text-primary text-base dark:border-white dark:text-white': activeTab === 'upload',
          'text-gray-500 hover:text-indigo-600 text-base dark:hover:text-white': activeTab !== 'upload'
        }" @click="handleTabClick('upload')">
              Upload
            </button>
          </div>
          <div class="pt-4">
            <div v-if="activeTab === 'draw'">
              <Signature ref="signatureRef" @signature-added="insert" :authSignature="authSignature"
                :activeTab="activeTab" />
            </div>
            <div v-if="activeTab === 'upload'">
              <Upload ref="uploadRef" @upload-added="insert" :authSignature="authSignature" :activeTab="activeTab" />
            </div>
          </div>


          <div class="text-sm text-gray-500 dark:text-black-400">By signing with an electronic signature, I agree that such signature will
            be as valid as handwritten
            signatures to the extent allowed by local laws.</div>
        </div>
      </div>
      <div class="flex items-center justify-between pb-3 px-4">

        <!-- <button type="button" @click="hide" class="text-danger px-3 py-1.5 text-base rounded hover:bg-danger/[.15]">
          Discard
        </button> -->
        <div class="text-base text-gray-600 dark:text-black-400">Signee: <span class="font-semibold text-gray-800 dark:text-white">{{ signee }}</span></div>
        <div class="ml-auto">

          <div class="inline-block" v-if="activeTab == 'draw'">
            <button type="button" @click="remove" :class="isRemoveDrawHidden" v-if="authSignature?.type == 'draw'"
              class="text-danger px-3 py-[0.32rem] text-base rounded hover:bg-danger/[.15] border border-red-400 mr-1">
              Remove
            </button>
            <button type="button" @click="clear" :class="isClearDrawHidden" v-else
              class="text-primary px-3 py-[0.32rem] text-base rounded hover:bg-primary/[.15] border border-primary-400 mr-1 dark:border-gray-600 dark:text-white dark:hover:bg-black-700">
              Clear
            </button>
          </div>


          <div class="inline-block" v-else>
            <button type="button" @click="remove" :class="isRemoveUploadHidden" v-if="authSignature?.type == 'upload'"
              class="text-danger px-3 py-[0.32rem] text-base rounded hover:bg-danger/[.15] border border-red-400 mr-1">
              Remove
            </button>
            <button type="button" @click="clear" :class="isClearUploadHidden" v-else
              class="text-primary px-3 py-[0.32rem] text-base rounded hover:bg-primary/[.15] border border-primary-400 mr-1 dark:border-gray-600 dark:text-white dark:hover:bg-black-700">
              Clear
            </button>
          </div>


          <Button type="button" size="sm" class=" text-white bg-primary rounded-[5px] py-[7px]" @click="submit"
            :disabled="isSubmitDisabled">
            Submit
          </button>
        </div>
      </div>
    </div>
  </Modal>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, nextTick } from 'vue'
import { Button } from 'flowbite-vue'

// store
import { authStore } from '@/stores/auth'
import { userSignatureStore } from '@/stores/user_signature/user_signature'

// lib
import Form from '@/lib/Form'

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'

// relative components
import Signature from './components/Signature.vue'
import Upload from './components/Upload.vue'


const props = defineProps({
  userSignatureAuth: {
    type: Object
  },
})

const emits = defineEmits(['trulySigned'])
const form = ref(new Form({
  user_id: null,
  signature: null,
  type: null,
}))

const modal: any = ref(null)
const activeTab = ref('draw')
const signatureBase64 = ref(null)
const signatureRef: any = ref(null)
const uploadBase64 = ref(null)
const uploadRef: any = ref(null)

const authSignature = computed(() => userSignatureStore().entries.find((i) => i.user_id == authStore().user_id))
const currentSignatureDrawn = computed(() => userSignatureStore().currentSignature)
const currentImgUpload = computed(() => userSignatureStore().currentImgUploaded)

const signee = computed(() => authStore().user?.profile?.full_name)
const isClearDrawHidden = computed(() => {
  if (activeTab.value == "draw" && !signatureBase64.value && authSignature?.value?.signature) {
    return "hidden"
  } else {
    return "inline-block"
  }
})

const isClearUploadHidden = computed(() => {
  if (activeTab.value == "upload" && !uploadBase64.value) {
    return "hidden"
  } else {
    return "inline-block"
  }
})

const isRemoveDrawHidden = computed(() => {
  if (activeTab.value == 'draw' && authSignature?.value?.type == 'draw' && authSignature?.value?.signature) {
    return "inline-block"
  } else {
    return "hidden"
  }
})

const isRemoveUploadHidden = computed(() => {
  if (activeTab.value == 'upload' && authSignature?.value?.type == 'upload' && authSignature?.value?.signature) {
    return "inline-block"
  } else {
    return "hidden"
  }
})


const status = computed(() => {
  if (props.userSignatureAuth) {
    return "Edit"
  } else {
    return "Add"
  }
})

const isSubmitDisabled = computed(() => {
  if (activeTab.value == 'upload') {
    if (authSignature?.value?.type == 'upload' && authSignature?.value?.signature) {
      return false;
    } else if (!uploadBase64.value) {
      return true
    }
  }

  if (activeTab.value == 'draw') {
    if (authSignature?.value?.type == 'draw' && authSignature?.value?.signature) {
      return false;
    } else if (!signatureBase64.value) {
      return true
    }
  }

  return
});

function handleTabClick(tabName: any) {
  if (currentSignatureDrawn.value && tabName === 'upload') {
    if (confirm('A signature exists. Proceeding will erase your current signature. \nDo you want to continue?')) {
      activeTab.value = tabName;
      signatureBase64.value = null;
      userSignatureStore().currentSignature = null
    }
  } else if (currentImgUpload.value && tabName === 'draw') {
    if (confirm('An upload exists. Proceeding will erase your current signature. \nDo you want to continue?')) {
      activeTab.value = tabName;
      uploadBase64.value = null;
      userSignatureStore().currentImgUploaded = null

      setTimeout(() => {
        signatureBase64.value = null;
      }, 100);
    }
  } else {
    activeTab.value = tabName;
  }
}


function insert(signature: any) {
  if (activeTab.value == 'draw') {
    signatureBase64.value = signature
  } else {
    uploadBase64.value = signature
    userSignatureStore().currentImgUploaded = signature
  }
}

function clear() {
  if (activeTab.value == 'draw') {
    signatureRef.value.clear()
    signatureBase64.value = null
    userSignatureStore().currentSignature = null
  } else {
    uploadRef.value.clear()
    uploadBase64.value = null
  }
}

function remove() {
  Swal.fire({
    title: `Remove Signature`,
    text: 'Are you sure you want to remove this signature?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Confirm',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading()
  }).then((result) => {
    if (result.isConfirmed) {

      Swal.close()
      hide() // hide modal

      // remove signature
      userSignatureStore().delete(authSignature.value.signature_id).then(() => {
        toast.success('Signature has been deleted successfully', {
          position: 'top-right',
        })
        setTimeout(() => {

          show() // re-init modal
          nextTick(() => {
            signatureRef.value.clearedSignature() // cleared local canvas
          })
        }, 500)
      })
    }
  })
}
function submit() {

  // re-init type
  form.value.type = activeTab.value == 'draw' ? 'draw' : 'upload'
  form.value.user_id = authStore().user_id

  setTimeout(() => {
    if (authSignature.value) {
      if (authSignature.value.type == activeTab.value) {
        form.value.signature = authSignature.value.signature
      } else {
        form.value.signature = activeTab.value == 'draw' ? signatureBase64.value : uploadBase64.value
      }
      userSignatureStore().patch(authSignature.value.signature_id, form.value).then(() => {
        toast.success('Signature has been updated successfully', {
          position: 'top-right',
        })
      })
    } else {
      form.value.signature = activeTab.value == 'draw' ? signatureBase64.value : uploadBase64.value
      userSignatureStore().post(form.value).then(() => {
        toast.success('Signature has been added successfully', {
          position: 'top-right',
        })
      })
    }
    form.value.reset()
    emits('trulySigned')

    //reset signatures back to default null
    signatureBase64.value = null
    uploadBase64.value = null
    userSignatureStore().currentImgUploaded = null
    userSignatureStore().currentSignature = null
  }, 100)

  hide()
}


function show() {
  modal.value.show()

  if (authSignature.value) {
    if (authSignature?.value.type == 'draw') {
      activeTab.value = 'draw'
    } else {
      activeTab.value = 'upload'
    }
  }
}

function hide() {
  if (modal.value) {
    modal.value.hide()
  }
}

defineExpose({
  show,
  hide
})
</script>