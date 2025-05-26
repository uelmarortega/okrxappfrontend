<template>
  <section class="w-full bg-white py-24 dark:bg-black-900">
    <div class="max-w-7xl mx-auto px-6">
      <!-- Section Header -->
      <div class="text-center mb-12 w-full md:w-[60%] mx-auto">
        <h2 class="text-2xl md:text-4xl font-bold text-center mb-8 text-gray-900 dark:text-white">Frequently Asked Questions</h2>
        <p class="text-lg md:text-xl text-gray-900 leading-relaxed dark:text-black-400">
          We're here to answer some of your questions
        </p>
      </div>

      <!-- FAQ Accordion -->
      <div class="w-full">
        <div class="space-y-6">
          <!-- How do I sign-up? -->
          <div class="bg-white rounded-2xl border border-gray-200 dark:bg-black-800 dark:border-black-700" :class="{ 'shadow-lg': activeAccordion === 0 }">
            <button
              type="button"
              class="flex items-start justify-between w-full p-6 md:p-8"
              @click="toggleAccordion(0)"
            >
              <h3 class="text-md md:text-xl font-semibold text-gray-900 dark:text-white">How do I sign-up?</h3>
              <Fa :icon="['fal', activeAccordion === 0 ? 'minus' : 'plus']" class="text-xl transition-transform duration-300 dark:text-black-400" />
            </button>
            <div class="overflow-hidden transition-[height] duration-300 ease-in-out" :style="{ height: activeAccordion === 0 ? 'var(--content-height)' : '0' }">
              <div class="px-6 pb-6 md:px-8 md:pb-8 transition-all duration-300" 
                   :class="activeAccordion === 0 ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform -translate-y-4'"
                   ref="content0">
                <p class="text-gray-900 text-md md:text-lg dark:text-black-400">
                  OKRx app at this moment doesn't accept full user sign ups. But rather we allow everyone to join our 
                  <a href="#" class="text-primary hover:underline dark:text-white">Waitinglist</a>.
                </p>
              </div>
            </div>
          </div>

          <!-- How do you handle security and privacy? -->
          <div class="bg-white rounded-2xl border border-gray-200 dark:bg-black-800 dark:border-black-700" :class="{ 'shadow-lg': activeAccordion === 1 }">
            <button
              type="button"
              class="flex items-start justify-between w-full p-6 md:p-8"
              @click="toggleAccordion(1)"
            >
              <h3 class="text-md md:text-xl text-left font-semibold text-gray-900 dark:text-white">How do you handle security and privacy?</h3>
              <Fa :icon="['fal', activeAccordion === 1 ? 'minus' : 'plus']" class="text-xl transition-transform duration-300 dark:text-black-400" />
            </button>
            <div class="overflow-hidden transition-[height] duration-300 ease-in-out" :style="{ height: activeAccordion === 1 ? 'var(--content-height)' : '0' }">
              <div class="px-6 pb-6 md:px-8 md:pb-8 transition-all duration-300"
                   :class="activeAccordion === 1 ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform -translate-y-4'"
                   ref="content1">
                <p class="text-gray-900 text-md md:text-lg dark:text-black-400">
                  We take security and privacy very seriously. All data is encrypted and stored securely. We follow industry best practices for data protection.
                </p>
              </div>
            </div>
          </div>

          <!-- How does your pricing work? -->
          <div class="bg-white rounded-2xl border border-gray-200 dark:bg-black-800 dark:border-black-700" :class="{ 'shadow-lg': activeAccordion === 2 }">
            <button
              type="button"
              class="flex items-start justify-between w-full p-6 md:p-8"
              @click="toggleAccordion(2)"
            >
              <h3 class="text-md md:text-xl font-semibold text-gray-900 dark:text-white">How does your pricing work?</h3>
              <Fa :icon="['fal', activeAccordion === 2 ? 'minus' : 'plus']" class="text-xl transition-transform duration-300 dark:text-black-400" />
            </button>
            <div class="overflow-hidden transition-[height] duration-300 ease-in-out" :style="{ height: activeAccordion === 2 ? 'var(--content-height)' : '0' }">
              <div class="px-6 pb-6 md:px-8 md:pb-8 transition-all duration-300"
                   :class="activeAccordion === 2 ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform -translate-y-4'"
                   ref="content2">
                <p class="text-gray-900 text-md md:text-lg dark:text-black-400">
                  We offer flexible pricing plans tailored to your organization's needs. Contact us for detailed pricing information.
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Drop us a line section -->
        <div class="mt-12 text-center">
          <div class="flex items-center justify-left gap-4 pl-6 md:pl-8">
            <p class="text-left text-md md:text-xl font-semibold text-gray-900 dark:text-white">If you don't see your question...</p>
            <a href="#" class="inline-flex items-center gap-2 text-white bg-primary hover:bg-primary/90 font-medium rounded-full px-6 py-3">
              <span>Drop us a line</span>
              <Fa :icon="['fal', 'arrow-right']" />
            </a>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, nextTick } from 'vue'

const activeAccordion = ref<number | null>(0)
const content0 = ref<HTMLElement | null>(null)
const content1 = ref<HTMLElement | null>(null)
const content2 = ref<HTMLElement | null>(null)

const updateContentHeight = (index: number) => {
  const contentRefs = [content0, content1, content2]
  const content = contentRefs[index]?.value
  if (content) {
    content.style.setProperty('--content-height', `${content.scrollHeight}px`)
  }
}

onMounted(() => {
  if (activeAccordion.value !== null) {
    updateContentHeight(activeAccordion.value)
  }
})

const toggleAccordion = (index: number) => {
  activeAccordion.value = activeAccordion.value === index ? null : index
  if (activeAccordion.value !== null) {
    // Use nextTick to ensure DOM is updated
    nextTick(() => {
      updateContentHeight(activeAccordion.value!)
    })
  }
}
</script>
