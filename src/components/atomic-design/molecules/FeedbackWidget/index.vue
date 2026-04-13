<template>
  <Teleport to="body">
    <!-- Floating Button -->
    <button
      @click="isOpen = true"
      class="fixed bottom-6 right-6 z-50 flex items-center justify-center bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all duration-300 group overflow-hidden"
      style="height: 56px; padding: 0 16px; min-width: 56px;"
      title="Report Bug or Feature Request"
    >
      <Fa :icon="['fal', 'bug']" class="text-2xl shrink-0" />
      <span class="max-w-0 opacity-0 group-hover:max-w-xs group-hover:opacity-100 group-hover:ml-2 overflow-hidden transition-all duration-300 ease-in-out whitespace-nowrap font-medium">
        Report
      </span>
    </button>

    <!-- Main Modal -->
    <div
      v-show="isOpen && !isAnnotating"
      class="fixed inset-0 flex items-center justify-center"
      style="background-color: rgba(0, 0, 0, 0.5); z-index: 9999;"
      @click.self="isOpen = false"
    >
      <div class="bg-white rounded-lg shadow-xl w-full max-w-4xl p-6 m-4 relative max-h-[90vh] overflow-y-auto">
        <button
          @click="isOpen = false"
          class="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <Fa :icon="['fal', 'times']" />
        </button>

        <h2 class="text-xl font-semibold mb-4 text-gray-800">Submit Feedback</h2>

        <form @submit.prevent="submitFeedback">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div class="mb-6">
                <div class="flex bg-gray-100 p-1 rounded-lg">
                  <button
                    type="button"
                    @click="form.type = 'bug'"
                    class="flex-1 text-sm font-medium py-2 px-4 rounded-md transition-colors"
                    :class="form.type === 'bug' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'"
                  >
                    Bug Report
                  </button>
                  <button
                    type="button"
                    @click="form.type = 'feature_request'"
                    class="flex-1 text-sm font-medium py-2 px-4 rounded-md transition-colors"
                    :class="form.type === 'feature_request' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'"
                  >
                    Feature Request
                  </button>
                </div>
                <HasError :form="form" field="type" />
              </div>

              <div class="mb-4">
                <label class="block text-sm font-medium text-gray-700 mb-2">Priority</label>
                <div class="flex space-x-2">
                  <button
                    type="button"
                    @click="form.priority = 'low'"
                    class="flex-1 py-1.5 px-3 text-sm font-medium rounded-md border transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500"
                    :class="form.priority === 'low' ? 'bg-blue-50 border-blue-200 text-blue-700' : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'"
                  >
                    Low
                  </button>
                  <button
                    type="button"
                    @click="form.priority = 'medium'"
                    class="flex-1 py-1.5 px-3 text-sm font-medium rounded-md border transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500"
                    :class="form.priority === 'medium' ? 'bg-blue-50 border-blue-200 text-blue-700' : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'"
                  >
                    Medium
                  </button>
                  <button
                    type="button"
                    @click="form.priority = 'high'"
                    class="flex-1 py-1.5 px-3 text-sm font-medium rounded-md border transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500"
                    :class="form.priority === 'high' ? 'bg-blue-50 border-blue-200 text-blue-700' : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'"
                  >
                    High
                  </button>
                  <button
                    type="button"
                    @click="form.priority = 'critical'"
                    class="flex-1 py-1.5 px-3 text-sm font-medium rounded-md border transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-red-500"
                    :class="form.priority === 'critical' ? 'bg-red-50 border-red-200 text-red-700' : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'"
                  >
                    Critical
                  </button>
                </div>
                <HasError :form="form" field="priority" />
              </div>

              <div class="mb-4">
                <label class="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <div class="flex flex-wrap gap-2">
                  <button
                    type="button"
                    @click="form.category = 'ui'"
                    class="py-1.5 px-3 text-sm font-medium rounded-md border transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500"
                    :class="form.category === 'ui' ? 'bg-blue-50 border-blue-200 text-blue-700' : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'"
                  >
                    UI
                  </button>
                  <button
                    type="button"
                    @click="form.category = 'backend'"
                    class="py-1.5 px-3 text-sm font-medium rounded-md border transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500"
                    :class="form.category === 'backend' ? 'bg-blue-50 border-blue-200 text-blue-700' : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'"
                  >
                    Backend
                  </button>
                  <button
                    type="button"
                    @click="form.category = 'performance'"
                    class="py-1.5 px-3 text-sm font-medium rounded-md border transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500"
                    :class="form.category === 'performance' ? 'bg-blue-50 border-blue-200 text-blue-700' : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'"
                  >
                    Performance
                  </button>
                  <button
                    type="button"
                    @click="form.category = 'integration'"
                    class="py-1.5 px-3 text-sm font-medium rounded-md border transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500"
                    :class="form.category === 'integration' ? 'bg-blue-50 border-blue-200 text-blue-700' : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'"
                  >
                    Integration
                  </button>
                  <button
                    type="button"
                    @click="form.category = 'other'"
                    class="py-1.5 px-3 text-sm font-medium rounded-md border transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500"
                    :class="form.category === 'other' ? 'bg-blue-50 border-blue-200 text-blue-700' : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'"
                  >
                    Other
                  </button>
                </div>
                <HasError :form="form" field="category" />
              </div>

              <div class="mb-4">
                <label class="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input
                  v-model="form.title"
                  type="text"
                  class="w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Brief summary"
                  :class="{ 'border-red-500': form.errors?.has('title') }"
                />
                <HasError :form="form" field="title" />
              </div>

              <div class="mb-4 flex flex-col h-64">
                <label class="block text-sm font-medium text-gray-700 mb-1 shrink-0">Description</label>
                <div class="border border-gray-300 rounded-md shadow-sm overflow-hidden bg-white flex-1 flex flex-col" :class="{ 'border-red-500': form.errors?.has('description') }">
                  <RichTextEditor
                    v-model="form.description"
                    placeholder="Please provide details..."
                    class="flex-1 overflow-hidden"
                    :auto-scroll="true"
                  />
                </div>
                <HasError :form="form" field="description" />
              </div>
            </div>

            <!-- Screenshot Area -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Screenshot (Optional)</label>
              
              <div v-if="!screenshotDataUrl" class="border-2 border-dashed border-gray-300 rounded-md p-6 text-center h-56 flex flex-col items-center justify-center">
                <template v-if="isCapturing">
                  <Fa :icon="['fas', 'spinner-third']" class="text-3xl text-blue-500 mb-2 animate-spin" />
                  <p class="text-sm text-gray-500 font-medium">Capturing screen...</p>
                </template>
                <template v-else>
                  <Fa :icon="['fal', 'camera']" class="text-3xl text-gray-400 mb-2" />
                  <p class="text-sm text-gray-500 mb-4">Capture your screen to help us understand the issue</p>
                  <button
                    type="button"
                    @click="takeScreenshot"
                    class="px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-md hover:bg-blue-100 focus:outline-none"
                  >
                    Take Screenshot
                  </button>
                </template>
              </div>

              <div v-else class="border border-gray-200 rounded-md overflow-hidden bg-gray-50 flex flex-col items-center justify-center p-4 h-56">
                <img :src="previewImageUrl || screenshotDataUrl" class="max-h-32 object-contain mb-4 shadow border bg-white" />
                <div class="flex space-x-2">
                  <button type="button" @click="isAnnotating = true" class="px-3 py-1.5 text-sm font-medium bg-gray-200 text-gray-700 rounded hover:bg-gray-300 focus:outline-none">
                    <Fa :icon="['fal', 'pen']" class="mr-1" /> Edit
                  </button>
                  <button type="button" @click="screenshotDataUrl = null; previewImageUrl = null; annotatorRef?.clearAnnotations()" class="px-3 py-1.5 text-sm font-medium bg-red-100 text-red-600 rounded hover:bg-red-200 focus:outline-none">
                    <Fa :icon="['fal', 'trash-alt']" class="mr-1" /> Remove
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div class="flex justify-end space-x-3 mt-6 pt-4 border-t border-gray-100">
            <button
              type="button"
              @click="isOpen = false"
              class="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
            >
              Cancel
            </button>
            <button
              type="submit"
              :disabled="form.busy"
              class="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center min-w-[80px]"
            >
              <Fa v-if="form.busy" :icon="['fas', 'spinner-third']" class="animate-spin mr-2" />
              {{ form.busy ? 'Submitting...' : 'Submit' }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Full Screen Annotation Overlay -->
    <ImageAnnotator
      v-model:show="isAnnotating"
      :screenshotUrl="screenshotDataUrl"
      :imgWidth="imgWidth"
      :imgHeight="imgHeight"
      @save="handleSaveAnnotation"
      @cancel="cancelAnnotation"
      @retake="retakeScreenshot"
      ref="annotatorRef"
    />
  </Teleport>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { feedbackStore as useFeedbackStore, type FeedbackType, type FeedbackPriority, type FeedbackCategory } from '@/stores/feedback'
import * as htmlToImage from 'html-to-image'
import RichTextEditor from '@/components/atomic-design/atoms/RichTextEditor/Default.vue'
import ImageAnnotator from './components/ImageAnnotator.vue'
import Form from '@/lib/Form'
//@ts-ignore
import { HasError } from 'vform/src/components/tailwind'
import { usePictureFormatter } from '@/composables/utils/usePictureFormatter'
import { useToast } from 'vue-toast-notification'
import { useFileUploader } from '@/composables/utils/useFileUploader'

const isOpen = ref(false)
const feedbackStore = useFeedbackStore()
const route = useRoute()

const form = ref(new Form({
  type: 'bug' as FeedbackType,
  priority: 'medium' as FeedbackPriority,
  category: 'other' as FeedbackCategory,
  title: '',
  description: ''
}))

// Screenshot & Annotation State
const isCapturing = ref(false)
const isAnnotating = ref(false)
const screenshotDataUrl = ref<string | null>(null)
const previewImageUrl = ref<string | null>(null)
const imgWidth = ref(0)
const imgHeight = ref(0)
const annotatorRef = ref<InstanceType<typeof ImageAnnotator> | null>(null)

// Capture screen using html-to-image
const takeScreenshot = async () => {
  if (isCapturing.value) return
  
  try {
    isCapturing.value = true
    document.body.style.cursor = 'wait'
    
    // Hide modal temporarily so it's not in the screenshot
    isOpen.value = false
    
    // Wait a brief moment for the modal to fully disappear from the DOM
    await new Promise(resolve => setTimeout(resolve, 100))
    
    // Capture the entire document body
    const dataUrl = await htmlToImage.toPng(document.body, {
      backgroundColor: 'transparent',
      // Fallback for any images that fail to load due to CORS
      imagePlaceholder: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=',
      // Filter out elements you don't want or that cause CORS crashes
      filter: (node: HTMLElement | SVGElement) => {
        if (node instanceof HTMLElement) {
          // Don't capture the feedback widget itself if it's somehow still visible
          if (node.classList?.contains('fixed') && node.classList?.contains('z-[60]')) {
            return false;
          }
        }
        
        // Filter out images that are broken, cross-origin, or not fully loaded
        if (node.nodeName === 'IMG') {
          const img = node as HTMLImageElement;
          if (!img.src) return false;
          if (img.src.startsWith('data:')) return true;
          
          // If the image is broken or hasn't loaded, it will crash trying to fetch it
          if (!img.complete || img.naturalWidth === 0) {
            return false;
          }
          
          // Explicitly filter out cross-origin images
          if (!img.src.startsWith(window.location.origin)) {
            return false;
          }
        }
        
        // Also check SVG images
        if (node.nodeName === 'image') {
          const svgImg = node as SVGImageElement;
          const href = svgImg.href?.baseVal || svgImg.getAttribute('href');
          if (href && !href.startsWith('data:') && !href.startsWith(window.location.origin)) {
            return false;
          }
        }
        
        return true;
      }
    })
    
    // Create an image to get the dimensions
    const img = new Image()
    img.onload = () => {
      imgWidth.value = img.width
      imgHeight.value = img.height
      screenshotDataUrl.value = dataUrl
      
      // Re-open modal and show full screen editor
      isOpen.value = true
      isAnnotating.value = true
      isCapturing.value = false
      document.body.style.cursor = ''
    }
    img.src = dataUrl
    
  } catch (err) {
    console.error('Error taking screenshot:', err)
    isOpen.value = true // Ensure modal re-opens if they cancel or it fails
    isCapturing.value = false
    document.body.style.cursor = ''
  }
}

const retakeScreenshot = () => {
  screenshotDataUrl.value = null
  previewImageUrl.value = null
  if (annotatorRef.value) {
    annotatorRef.value.clearAnnotations()
  }
  isAnnotating.value = false
  takeScreenshot()
}

const cancelAnnotation = () => {
  isAnnotating.value = false
}

const submitFeedback = () => {
  const finalScreenshotDataUrl = previewImageUrl.value || screenshotDataUrl.value || undefined
  let file: File | undefined = undefined

  if (finalScreenshotDataUrl) {
    const blob = usePictureFormatter().dataURLToBlob(finalScreenshotDataUrl)
    if (blob) {
      file = new File([blob], `screenshot-${Date.now()}.${blob.type.split('/')[1] || 'png'}`, { type: blob.type })
    }
  }

  form.value.busy = true

  if (file) {
    useFileUploader()
      .uploadHandler(file, {
        progress: () => {}
      })
      .then((response: any) => {
        // Assuming response contains the uploaded file URL
        console.log(response)
        form.value.file_key = response.key
        submitForm()
      })
      .catch((err: any) => {
        console.error(err)
        form.value.busy = false
        useToast().error('Failed to upload screenshot.', { position: 'top-right' })
      })
  } else {
    submitForm()
  }
}

const submitForm = () => {
  feedbackStore.post(form.value)
  .then(() => {
    // Reset form
    form.value.reset()
    form.value.type = 'bug'
    form.value.priority = 'medium'
    form.value.category = 'other'
    screenshotDataUrl.value = null
    previewImageUrl.value = null
    if (annotatorRef.value) {
      annotatorRef.value.clearAnnotations()
    }
    
    isOpen.value = false
    isAnnotating.value = false
    
    if (route.name === 'feedback') {
      feedbackStore.refreshKey++
    }

    useToast().success('Feedback submitted successfully!', { position: 'top-right' })
  })
}

const handleSaveAnnotation = (finalImageUrl: string) => {
  previewImageUrl.value = finalImageUrl
  isAnnotating.value = false
}

const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && !isAnnotating.value && isOpen.value) {
    isOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown)
})
</script>
