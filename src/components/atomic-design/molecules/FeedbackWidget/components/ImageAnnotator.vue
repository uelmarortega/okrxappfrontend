<template>
  <!-- Full Screen Annotation Overlay -->
  <div v-show="show" class="fixed inset-0 bg-gray-900 flex flex-col" style="z-index: 10000;">
    <!-- Toolbar -->
    <div class="h-14 bg-white flex items-center justify-between px-4 shadow shrink-0">
      <div class="flex space-x-2 items-center">
        <div class="mr-4 pr-4 border-r border-gray-300">
          <h3 class="text-lg font-medium text-gray-800 tracking-wide">Annotate Screenshot</h3>
        </div>
        
        <button 
          @click="currentTool = 'draw'" 
          class="flex items-center justify-center w-8 h-8 rounded transition-colors" 
          :class="currentTool === 'draw' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-100'"
          v-tippy="{ content: 'Draw', zIndex: 10001 }"
        >
          <Fa :icon="['fal', 'pen']" class="text-lg" />
        </button>
        <button 
          @click="currentTool = 'text'" 
          class="flex items-center justify-center w-8 h-8 rounded transition-colors" 
          :class="currentTool === 'text' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-100'"
          v-tippy="{ content: 'Text', zIndex: 10001 }"
        >
          <Fa :icon="['fal', 'font']" class="text-lg" />
        </button>
        
        <div class="h-6 w-px bg-gray-300 mx-1"></div>
        
        <button 
          @click="currentTool = 'square'" 
          class="flex items-center justify-center w-8 h-8 rounded transition-colors" 
          :class="currentTool === 'square' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-100'"
          v-tippy="{ content: 'Square', zIndex: 10001 }"
        >
          <Fa :icon="['fal', 'square']" class="text-lg" />
        </button>
        <button 
          @click="currentTool = 'circle'" 
          class="flex items-center justify-center w-8 h-8 rounded transition-colors" 
          :class="currentTool === 'circle' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-100'"
          v-tippy="{ content: 'Circle', zIndex: 10001 }"
        >
          <Fa :icon="['fal', 'circle']" class="text-lg" />
        </button>
        <button 
          @click="currentTool = 'arrow'" 
          class="flex items-center justify-center w-8 h-8 rounded transition-colors" 
          :class="currentTool === 'arrow' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-100'"
          v-tippy="{ content: 'Arrow', zIndex: 10001 }"
        >
          <Fa :icon="['fal', 'arrow-right']" class="text-lg" />
        </button>
        
        <div class="h-6 w-px bg-gray-300 mx-1"></div>
        
        <div class="flex space-x-2">
          <button type="button" @click="setBrushColor('#ef4444')" class="w-6 h-6 rounded-full bg-red-500 focus:outline-none ring-2 ring-offset-1" :class="brushColor === '#ef4444' ? 'ring-gray-400' : 'ring-transparent'"></button>
          <button type="button" @click="setBrushColor('#3b82f6')" class="w-6 h-6 rounded-full bg-blue-500 focus:outline-none ring-2 ring-offset-1" :class="brushColor === '#3b82f6' ? 'ring-gray-400' : 'ring-transparent'"></button>
          <button type="button" @click="setBrushColor('#22c55e')" class="w-6 h-6 rounded-full bg-green-500 focus:outline-none ring-2 ring-offset-1" :class="brushColor === '#22c55e' ? 'ring-gray-400' : 'ring-transparent'"></button>
          <button type="button" @click="setBrushColor('#eab308')" class="w-6 h-6 rounded-full bg-yellow-500 focus:outline-none ring-2 ring-offset-1" :class="brushColor === '#eab308' ? 'ring-gray-400' : 'ring-transparent'"></button>
          <button type="button" @click="setBrushColor('#1f2937')" class="w-6 h-6 rounded-full bg-gray-800 focus:outline-none ring-2 ring-offset-1" :class="brushColor === '#1f2937' ? 'ring-gray-400' : 'ring-transparent'"></button>
        </div>

        <div class="h-6 w-px bg-gray-300 mx-1"></div>
        
        <button 
          @click="undo" 
          class="flex items-center justify-center w-8 h-8 rounded transition-colors text-gray-600 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed" 
          :disabled="!canUndo"
          v-tippy="{ content: 'Undo', zIndex: 10001 }"
        >
          <Fa :icon="['fal', 'rotate-left']" class="text-lg" />
        </button>
        <button 
          @click="redo" 
          class="flex items-center justify-center w-8 h-8 rounded transition-colors text-gray-600 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed" 
          :disabled="!canRedo"
          v-tippy="{ content: 'Redo', zIndex: 10001 }"
        >
          <Fa :icon="['fal', 'rotate-right']" class="text-lg" />
        </button>
      </div>
      
      <div class="flex space-x-3 items-center">
        <button @click="cancelAnnotation" class="text-sm font-medium text-gray-600 hover:text-gray-900 px-4 py-1.5 rounded border bg-white shadow-sm">Cancel</button>
        <button @click="clearAnnotations" class="text-sm font-medium text-gray-600 hover:text-gray-900 px-4 py-1.5 rounded border bg-white shadow-sm">Clear</button>
        <button @click="$emit('retake')" class="text-sm font-medium text-red-600 hover:text-red-800 px-4 py-1.5 rounded border bg-white shadow-sm">Retake</button>
        <button @click="finishAnnotation" class="text-sm font-medium bg-blue-600 text-white px-6 py-1.5 rounded hover:bg-blue-700 shadow-sm">Done</button>
      </div>
    </div>
    
    <!-- Workspace -->
    <div class="flex-1 overflow-hidden p-4 md:p-8 flex justify-center items-center bg-gray-900">
      <div class="relative shadow-2xl bg-white flex shrink-0" :style="{ aspectRatio: imgWidth && imgHeight ? `${imgWidth} / ${imgHeight}` : 'auto', maxHeight: '100%', maxWidth: '100%' }">
        <img :src="screenshotUrl || undefined" class="w-full h-full object-contain pointer-events-none" />
        <canvas 
          ref="annotationCanvas" 
          class="absolute inset-0 w-full h-full object-contain"
          :class="{
            'cursor-crosshair': currentTool !== 'text' && currentTool !== 'draw',
            'cursor-text': currentTool === 'text'
          }"
          :style="canvasStyle"
          @mousedown="startDrawing"
          @mousemove="draw"
          @mouseup="stopDrawing"
          @mouseleave="stopDrawing"
          @click="handleCanvasClick"
        ></canvas>
        
        <!-- Text Annotations -->
        <div
          v-for="item in textAnnotations"
          :key="item.id"
          class="absolute group"
          :style="{
            left: item.x + '%',
            top: item.y + '%',
            zIndex: item.isEditing ? 20 : 10
          }"
        >
          <!-- Hover Toolbar -->
          <div 
            v-if="!item.isEditing"
            class="absolute -top-8 left-0 bg-gray-800 text-white text-xs px-2 py-1.5 rounded flex items-center opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg"
          >
            <div 
              class="cursor-move flex items-center pr-2 border-r border-gray-600 hover:text-gray-300"
              @mousedown.prevent.stop="startDraggingExistingText($event, item)"
            >
              <Fa :icon="['fal', 'arrows']" class="mr-1" /> Drag
            </div>
            <button type="button" @click.stop="editText(item)" class="px-2 hover:text-blue-300 transition-colors" title="Edit">
              <Fa :icon="['fal', 'pen']" />
            </button>
            <button type="button" @click.stop="deleteText(item.id)" class="pl-2 hover:text-red-400 transition-colors" title="Delete">
              <Fa :icon="['fal', 'trash-alt']" />
            </button>
          </div>
          
          <!-- Text Display -->
          <div 
            v-if="!item.isEditing"
            class="whitespace-nowrap px-1 border border-transparent group-hover:border-gray-400/50 rounded cursor-pointer"
            :style="{ color: item.color, font: '20px Arial' }"
            @click.stop="editText(item)"
          >
            {{ item.text }}
          </div>

          <!-- Text Input -->
          <input
            v-else
            :id="'annotation-input-' + item.id"
            v-model="item.text"
            class="annotation-input bg-transparent border border-dashed border-gray-500 focus:border-blue-500 outline-none px-1 relative z-10"
            :style="{ color: item.color, font: '20px Arial', minWidth: '150px' }"
            placeholder="Type here..."
            @blur="finishEditingText(item)"
            @keydown.enter="finishEditingText(item)"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, nextTick, computed, watch, onMounted, onUnmounted } from 'vue'

const props = defineProps<{
  show: boolean
  screenshotUrl: string | null
  imgWidth: number
  imgHeight: number
}>()

const emit = defineEmits<{
  (e: 'update:show', value: boolean): void
  (e: 'save', imageUrl: string): void
  (e: 'cancel'): void
  (e: 'retake'): void
}>()

const annotationCanvas = ref<HTMLCanvasElement | null>(null)
const currentTool = ref<'draw' | 'text' | 'square' | 'circle' | 'arrow'>('draw')
const brushColor = ref('#ef4444')

const canvasStyle = computed(() => {
  if (currentTool.value === 'draw') {
    const color = brushColor.value.replace('#', '%23')
    return {
      cursor: `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path></svg>') 2 22, auto`
    }
  }
  return {}
})

// Drawing State
const isDrawing = ref(false)
let ctx: CanvasRenderingContext2D | null = null
let lastX = 0
let lastY = 0
let savedImageData: ImageData | null = null

// Text State
interface TextAnnotation {
  id: string;
  text: string;
  x: number; // percentage
  y: number; // percentage
  color: string;
  isEditing: boolean;
}

const textAnnotations = ref<TextAnnotation[]>([])

// History State for Undo/Redo
interface HistoryState {
  imageData: ImageData | null;
  texts: TextAnnotation[];
}
const historyStack = ref<HistoryState[]>([])
const historyIndex = ref(-1)
let preEditState: HistoryState | null = null

const saveHistoryState = () => {
  if (!ctx || !annotationCanvas.value) return
  
  if (historyIndex.value < historyStack.value.length - 1) {
    historyStack.value = historyStack.value.slice(0, historyIndex.value + 1)
  }
  
  const currentState: HistoryState = {
    imageData: ctx.getImageData(0, 0, annotationCanvas.value.width, annotationCanvas.value.height),
    texts: JSON.parse(JSON.stringify(textAnnotations.value))
  }
  
  historyStack.value.push(currentState)
  historyIndex.value++
}

const canUndo = computed(() => historyIndex.value > 0)
const canRedo = computed(() => historyIndex.value < historyStack.value.length - 1)

const undo = () => {
  if (!canUndo.value || !ctx || !annotationCanvas.value) return
  historyIndex.value--
  restoreState(historyStack.value[historyIndex.value])
}

const redo = () => {
  if (!canRedo.value || !ctx || !annotationCanvas.value) return
  historyIndex.value++
  restoreState(historyStack.value[historyIndex.value])
}

const restoreState = (state: HistoryState) => {
  if (!ctx || !annotationCanvas.value) return
  
  if (state.imageData) {
    ctx.putImageData(state.imageData, 0, 0)
  } else {
    ctx.clearRect(0, 0, annotationCanvas.value.width, annotationCanvas.value.height)
  }
  
  textAnnotations.value = JSON.parse(JSON.stringify(state.texts))
}

const initCanvas = () => {
  if (!annotationCanvas.value) return
  
  if (annotationCanvas.value.width !== props.imgWidth || annotationCanvas.value.height !== props.imgHeight) {
    annotationCanvas.value.width = props.imgWidth
    annotationCanvas.value.height = props.imgHeight
    ctx = annotationCanvas.value.getContext('2d')
    if (ctx) {
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      ctx.lineWidth = 3
      
      historyStack.value = []
      historyIndex.value = -1
      saveHistoryState()
    }
  }
}

const setBrushColor = (color: string) => {
  brushColor.value = color
}

const clearAnnotations = () => {
  if (!ctx || !annotationCanvas.value) return
  ctx.clearRect(0, 0, annotationCanvas.value.width, annotationCanvas.value.height)
  textAnnotations.value = []
  saveHistoryState()
}

// Drawing Logic
const startDrawing = (e: MouseEvent) => {
  if (currentTool.value === 'text') return
  isDrawing.value = true
  const rect = annotationCanvas.value?.getBoundingClientRect()
  if (rect && annotationCanvas.value && ctx) {
    const scaleX = annotationCanvas.value.width / rect.width
    const scaleY = annotationCanvas.value.height / rect.height
    lastX = (e.clientX - rect.left) * scaleX
    lastY = (e.clientY - rect.top) * scaleY
    
    savedImageData = ctx.getImageData(0, 0, annotationCanvas.value.width, annotationCanvas.value.height)
  }
}

const draw = (e: MouseEvent) => {
  if (!isDrawing.value || !ctx || !annotationCanvas.value || currentTool.value === 'text') return
  
  const rect = annotationCanvas.value.getBoundingClientRect()
  const scaleX = annotationCanvas.value.width / rect.width
  const scaleY = annotationCanvas.value.height / rect.height
  const currentX = (e.clientX - rect.left) * scaleX
  const currentY = (e.clientY - rect.top) * scaleY
  
  if (currentTool.value === 'draw') {
    ctx.strokeStyle = brushColor.value
    ctx.beginPath()
    ctx.moveTo(lastX, lastY)
    ctx.lineTo(currentX, currentY)
    ctx.stroke()
    
    lastX = currentX
    lastY = currentY
  } else {
    if (savedImageData) {
      ctx.putImageData(savedImageData, 0, 0)
    }
    
    ctx.strokeStyle = brushColor.value
    ctx.beginPath()
    
    if (currentTool.value === 'square') {
      ctx.rect(lastX, lastY, currentX - lastX, currentY - lastY)
    } else if (currentTool.value === 'circle') {
      const radiusX = Math.abs(currentX - lastX) / 2
      const radiusY = Math.abs(currentY - lastY) / 2
      const centerX = Math.min(lastX, currentX) + radiusX
      const centerY = Math.min(lastY, currentY) + radiusY
      ctx.ellipse(centerX, centerY, radiusX, radiusY, 0, 0, 2 * Math.PI)
    } else if (currentTool.value === 'arrow') {
      const headlen = 15 * Math.max(scaleX, scaleY)
      const dx = currentX - lastX
      const dy = currentY - lastY
      const angle = Math.atan2(dy, dx)
      
      ctx.moveTo(lastX, lastY)
      ctx.lineTo(currentX, currentY)
      ctx.lineTo(currentX - headlen * Math.cos(angle - Math.PI / 6), currentY - headlen * Math.sin(angle - Math.PI / 6))
      ctx.moveTo(currentX, currentY)
      ctx.lineTo(currentX - headlen * Math.cos(angle + Math.PI / 6), currentY - headlen * Math.sin(angle + Math.PI / 6))
    }
    
    ctx.stroke()
  }
}

const stopDrawing = () => {
  if (!isDrawing.value) return
  isDrawing.value = false
  savedImageData = null
  saveHistoryState()
}

// Text Logic
const handleCanvasClick = (e: MouseEvent) => {
  textAnnotations.value.forEach(t => {
    if (t.isEditing) {
      t.isEditing = false
      if (!t.text.trim()) {
        deleteText(t.id)
      }
    }
  })

  if (currentTool.value === 'text') {
    const rect = annotationCanvas.value?.getBoundingClientRect()
    if (rect) {
      const xPct = ((e.clientX - rect.left) / rect.width) * 100
      const yPct = ((e.clientY - rect.top) / rect.height) * 100
      
      const newText: TextAnnotation = {
        id: Math.random().toString(36).substring(2, 9),
        text: '',
        x: xPct,
        y: yPct,
        color: brushColor.value,
        isEditing: true
      }
      
      textAnnotations.value.push(newText)
      
      nextTick(() => {
        const input = document.getElementById(`annotation-input-${newText.id}`) as HTMLInputElement
        if (input) input.focus()
      })
    }
  }
}

const editText = (item: TextAnnotation) => {
  item.isEditing = true
  nextTick(() => {
    const input = document.getElementById(`annotation-input-${item.id}`) as HTMLInputElement
    if (input) input.focus()
  })
}

const finishEditingText = (item: TextAnnotation) => {
  if (!item.isEditing) return
  item.isEditing = false
  if (!item.text.trim()) {
    deleteText(item.id)
  } else {
    saveHistoryState()
  }
}

const deleteText = (id: string) => {
  const exists = textAnnotations.value.some(t => t.id === id)
  if (!exists) return
  textAnnotations.value = textAnnotations.value.filter(t => t.id !== id)
  saveHistoryState()
}

let draggingTextId: string | null = null
let lastClientX = 0
let lastClientY = 0

const startDraggingExistingText = (e: MouseEvent, item: TextAnnotation) => {
  if (item.isEditing) return
  draggingTextId = item.id
  lastClientX = e.clientX
  lastClientY = e.clientY
  document.addEventListener('mousemove', dragExistingText)
  document.addEventListener('mouseup', stopDraggingExistingText)
}

const dragExistingText = (e: MouseEvent) => {
  if (!draggingTextId) return
  const item = textAnnotations.value.find(t => t.id === draggingTextId)
  if (!item) return
  
  const rect = annotationCanvas.value?.getBoundingClientRect()
  if (rect) {
    const dx = e.clientX - lastClientX
    const dy = e.clientY - lastClientY
    
    item.x += (dx / rect.width) * 100
    item.y += (dy / rect.height) * 100
    
    lastClientX = e.clientX
    lastClientY = e.clientY
  }
}

const stopDraggingExistingText = () => {
  if (!draggingTextId) return
  draggingTextId = null
  document.removeEventListener('mousemove', dragExistingText)
  document.removeEventListener('mouseup', stopDraggingExistingText)
  saveHistoryState()
}

const getFinalImage = (): string | undefined => {
  if (!props.screenshotUrl || !annotationCanvas.value) return undefined
  
  const finalCanvas = document.createElement('canvas')
  const finalCtx = finalCanvas.getContext('2d')
  if (!finalCtx) return undefined
  
  const img = new Image()
  img.src = props.screenshotUrl
  
  finalCanvas.width = props.imgWidth
  finalCanvas.height = props.imgHeight
  
  finalCtx.drawImage(img, 0, 0, props.imgWidth, props.imgHeight)
  finalCtx.drawImage(annotationCanvas.value, 0, 0)
  
  const rect = annotationCanvas.value.getBoundingClientRect()
  const scale = props.imgWidth / rect.width
  const fontSize = 20 * scale
  
  textAnnotations.value.forEach(item => {
    if (!item.text.trim()) return
    
    const x = (item.x / 100) * props.imgWidth
    const y = (item.y / 100) * props.imgHeight
    
    finalCtx.font = `${fontSize}px Arial`
    finalCtx.fillStyle = item.color
    finalCtx.textBaseline = 'top'
    finalCtx.fillText(item.text, x + (4 * scale), y + (4 * scale))
  })
  
  return finalCanvas.toDataURL('image/png')
}

const cancelAnnotation = () => {
  if (preEditState) {
    restoreState(preEditState)
    historyStack.value = [preEditState]
    historyIndex.value = 0
    preEditState = null
  }
  emit('cancel')
}

const finishAnnotation = () => {
  textAnnotations.value.forEach(t => {
    if (t.isEditing) {
      t.isEditing = false
      if (!t.text.trim()) {
        deleteText(t.id)
      }
    }
  })
  
  const finalImage = getFinalImage()
  if (finalImage) {
    emit('save', finalImage)
  } else {
    emit('cancel')
  }
}

const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && props.show) {
    const editingText = textAnnotations.value.find(t => t.isEditing)
    if (editingText) {
      finishEditingText(editingText)
      return
    }
    cancelAnnotation()
  }
}

watch(() => props.show, (newVal) => {
  if (newVal) {
    nextTick(() => {
      initCanvas()
      if (ctx && annotationCanvas.value) {
        preEditState = {
          imageData: ctx.getImageData(0, 0, annotationCanvas.value.width, annotationCanvas.value.height),
          texts: JSON.parse(JSON.stringify(textAnnotations.value))
        }
      }
    })
  }
})

onMounted(() => {
  document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown)
})

defineExpose({
  clearAnnotations
})
</script>
