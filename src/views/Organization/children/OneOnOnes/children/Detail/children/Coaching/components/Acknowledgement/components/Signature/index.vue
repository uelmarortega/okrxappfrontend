<template>
  <Modal ref="modal" title="">
    <div class="bg-white rounded w-[500px]">
      <div class="flex items-center border-b px-4 py-4">
        <p class="text-gray-900">{{ status }} Signature</p>
        <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer" @click="hide" />
      </div>

      <div class="mb-3 min-h-[200px] px-4">
        <div>
          <Tabs v-model="activeTab" variant="underline" class="pt-4">
            <Tab name="draw" title="Draw" @click="activeTab == 'draw'">
              <Signature ref="signatureRef" @signature-added="insert" :authSignature="authSignature"
                :activeTab="activeTab" />
            </Tab>
            <Tab name="upload" title="Upload" @click="activeTab == 'upload'">
              <Upload ref="uploadRef" @upload-added="insert" :authSignature="authSignature" :activeTab="activeTab" />
            </Tab>
          </Tabs>
        </div>
      </div>
      <div class="flex items-center justify-between pb-3 px-4">

        <button type="button" @click="hide" class="text-danger px-3 py-1.5 text-base rounded hover:bg-danger/[.15]">
          Discard
        </button>
        <div class="ml-auto">

          <div class="inline-block" v-if="activeTab == 'draw'">
            <button type="button" @click="remove" :class="isRemoveDrawHidden" v-if="authSignature?.type == 'draw'"
              class="text-danger px-3 py-[0.32rem] text-base rounded hover:bg-danger/[.15] border border-red-400 mr-1">
              Remove
            </button>
            <button type="button" @click="clear" :class="isClearDrawHidden" v-else
              class="text-primary px-3 py-[0.32rem] text-base rounded hover:bg-primary/[.15] border border-primary-400 mr-1">
              Clear
            </button>
          </div>


          <div class="inline-block" v-else>
            <button type="button" @click="remove" :class="isRemoveUploadHidden" v-if="authSignature?.type == 'upload'"
              class="text-danger px-3 py-[0.32rem] text-base rounded hover:bg-danger/[.15] border border-red-400 mr-1">
              Remove
            </button>
            <button type="button" @click="clear" :class="isClearUploadHidden" v-else
              class="text-primary px-3 py-[0.32rem] text-base rounded hover:bg-primary/[.15] border border-primary-400 mr-1">
              Clear
            </button>
          </div>


          <button class=" text-white bg-primary px-3 py-1.5 text-base rounded" @click="submit">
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
import { Tabs, Tab } from 'flowbite-vue'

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

function insert(signature: any) {
  if (activeTab.value == 'draw') {
    signatureBase64.value = signature
  } else {
    uploadBase64.value = signature
  }
}

function clear() {
  if (activeTab.value == 'draw') {
    signatureRef.value.clear()
  } else {
    uploadRef.value.clear()
  }
}

function remove() {
  Swal.fire({
    title: `Remove Signature`,
    text: 'Are you sure you want to remove this signature?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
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
    // form.value.reset()
    emits('trulySigned')
  }, 100)

  hide()
}


function show() {
  modal.value.show()

  if (authSignature?.value.type == 'draw') {
    activeTab.value = 'draw'
  } else {
    activeTab.value = 'upload'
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