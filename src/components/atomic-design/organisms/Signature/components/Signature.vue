<template>
  <div class="mb-3 border border-gray-200 rounded flex items-center dark:border-gray-600">
    <canvas ref="signaturePadCanvas" height="100" width="468"
      v-if="!authSignature || authSignature.type == 'upload' || authSignature.signature == null"></canvas>
    <div class="" v-else>
      <img :src="authSignature.signature" class="signature-format-image rounded w-full" />
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, onMounted, watchEffect } from 'vue'
import SignaturePad from "signature_pad"

// store
import { userSignatureStore } from '@/stores/user_signature/user_signature'

const emits = defineEmits(['signatureAdded'])
const signaturePadCanvas: any = ref(null)
const signaturePad = ref()

defineProps({
  authSignature: {
    type: Object,
  },
  activeTab: {
    type: String
  }
})


function initSignaturePad() {
  const canvas = signaturePadCanvas.value
  if (canvas) {
    signaturePad.value = new SignaturePad(canvas);
  } else {
    console.error("Canvas element not found.");
  }
}

function clear() {
  signaturePad.value.clear() // clear unsaved signature
}

function clearedSignature() {
  signaturePad.value.clear()
  const canvas = signaturePadCanvas.value
  if (canvas) {
    signaturePad.value = new SignaturePad(canvas);
  }
}


onMounted(() => {
  initSignaturePad()
})

watchEffect(() => {
  // emit last stroke
  if (signaturePad.value) {
    signaturePad.value.addEventListener("endStroke", () => {
      emits("signatureAdded", signaturePad.value.toDataURL())
      userSignatureStore().currentSignature = signaturePad.value.toDataURL()
    });
  }
})

defineExpose({
  clearedSignature,
  clear
})
</script>

<style lang="scss" scoped>
.signature-format-image {
  border-top-left-radius: 0.35rem;
  border-bottom-left-radius: 0.35rem;
  width: 100%;
}
</style>