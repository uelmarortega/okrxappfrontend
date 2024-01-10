<template>
  <nav v-if="meta.last_page !== 1">
    <ul class="flex items-center h-8 gap-x-1 text-base">
      <li>
        <div
          :class="{ 'pointer-events-none': currentPage === 1 }"
          class="group flex items-center justify-center w-8 h-8 ml-0 leading-tight text-gray-500 rounded-md cursor-pointer hover:bg-gray-100 hover:text-gray-700"
          @click="goToPage(1)"
        >
          <svg
            :class="currentPage !== 1 ? 'stroke-gray-600' : 'stroke-gray-300'"
            xmlns="http://www.w3.org/2000/svg"
            width="10.946"
            height="9.032"
            viewBox="0 0 10.946 9.032"
          >
            <g
              id="Icon_feather-arrow-left"
              data-name="Icon feather-arrow-left"
              transform="translate(0.65 0.919)"
            >
              <path
                id="Path_2077"
                data-name="Path 2077"
                d="M17.146,18H7.5"
                transform="translate(-7.5 -14.403)"
                fill="none"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.3"
              />
              <path
                id="Path_2078"
                data-name="Path 2078"
                d="M11.1,14.693,7.5,11.1l3.6-3.6"
                transform="translate(-7.5 -7.5)"
                fill="none"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.3"
              />
            </g>
          </svg>
        </div>
      </li>
      <li>
        <div
          :class="{ 'pointer-events-none': currentPage === 1 }"
          class="flex items-center justify-center px-3 h-8 ml-0 leading-tight text-gray-500 bg-white cursor-pointer hover:bg-gray-100 hover:text-gray-700"
          @click="previousPage"
        >
          <svg
            :class="currentPage !== 1 ? 'stroke-gray-600' : 'stroke-gray-300'"
            class="w-2.5 h-2.5"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 6 10"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="1.5"
              d="M5 1 1 5l4 4"
            />
          </svg>
        </div>
      </li>
      <li v-for="(page, index) in displayedPages" :key="index">
        <div
          class="flex items-center justify-center px-3 w-7 h-7 rounded-md text-gray-700 cursor-pointer hover:bg-gray-100"
          :class="{
            '!text-white !bg-primary font-semibold': page === currentPage,
            'pointer-events-none': page === '...'
          }"
          @click="goToPage(page)"
        >
          {{ page }}
        </div>
      </li>
      <li>
        <div
          :class="{ 'pointer-events-none': currentPage === totalPages }"
          class="group flex items-center justify-center px-3 w-8 h-8 ml-0 leading-tight text-gray-500 rounded-md cursor-pointer hover:bg-gray-100 hover:text-gray-700"
          @click="nextPage"
        >
          <svg
            :class="currentPage !== totalPages ? 'stroke-gray-600' : 'stroke-gray-300'"
            class="w-2.5 h-2.5 group-hover:!stroke-gray-700"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 6 10"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="1.5"
              d="m1 9 4-4-4-4"
            />
          </svg>
        </div>
      </li>
      <li>
        <div
          :class="{ 'pointer-events-none': currentPage === totalPages }"
          class="group flex items-center justify-center w-8 h-8 ml-0 leading-tight text-gray-500 rounded-md cursor-pointer hover:bg-gray-100 hover:text-gray-700"
          @click="goToPage(totalPages)"
        >
          <svg
            :class="currentPage !== totalPages ? 'stroke-gray-600' : 'stroke-gray-300'"
            xmlns="http://www.w3.org/2000/svg"
            width="10.043"
            height="10.583"
            viewBox="0 0 10.043 10.583"
          >
            <g
              id="Icon_feather-arrow-left"
              data-name="Icon feather-arrow-left"
              transform="translate(0.65 0.919)"
            >
              <path
                id="Path_2077"
                data-name="Path 2077"
                d="M7.5,18h8.743"
                transform="translate(-7.5 -13.628)"
                fill="none"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.3"
              />
              <path
                id="Path_2078"
                data-name="Path 2078"
                d="M7.5,16.244l4.372-4.372L7.5,7.5"
                transform="translate(-3.128 -7.5)"
                fill="none"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.3"
              />
            </g>
          </svg>
        </div>
      </li>
    </ul>
  </nav>
</template>

<script setup>
import { ref, watch, onBeforeMount } from 'vue'

const props = defineProps({
  modelValue: {
    type: Number,
    default: null
  },
  meta: {
    type: Object,
    default: null
  },
  showCount: {
    type: Number,
    default: 15
  }
})

const emit = defineEmits(['update:modelValue', 'select'])

const currentPage = ref()

const totalPages = ref()
const displayedPages = ref([])
const showEllipsisAfter = ref(false)

const pagesToShow = calculateDisplayedPages()
displayedPages.value = pagesToShow

onBeforeMount(() => {
  currentPage.value = props.modelValue
  totalPages.value = props.meta.last_page
})

// Calculate the displayed page numbers based on current page and total pages
watch([currentPage, totalPages, props], () => {
  totalPages.value = props.meta.last_page
  const pagesToShow = calculateDisplayedPages()
  displayedPages.value = pagesToShow
})

watch(
  () => props.showCount,
  () => {
    currentPage.value = 1
    emit('update:modelValue', currentPage.value)
  }
)

watch(
  () => props.modelValue,
  () => {
    currentPage.value = props.modelValue
  }
)

// Go to previous page
function previousPage() {
  if (currentPage.value > 1) {
    currentPage.value--

    emit('select', currentPage.value)
  }
}

// Go to next page
function nextPage() {
  if (currentPage.value < totalPages.value) {
    currentPage.value++
    emit('select', currentPage.value)
  }
}

// Go to a specific page
function goToPage(page) {
  if (page !== '...' && page !== currentPage.value) {
    currentPage.value = page
    emit('update:modelValue', page)
    emit('select', page)
  }
}

// Check if ellipsis should be shown after the displayed pages
// function showEllipsis() {
//   return totalPages.value > 5 && currentPage.value <= totalPages.value - 3
// }

// Calculate the displayed page numbers
function calculateDisplayedPages() {
  const pagesToShow = []

  if (totalPages.value <= 5) {
    for (let i = 1; i <= totalPages.value; i++) {
      pagesToShow.push(i)
    }
  } else if (currentPage.value <= 3) {
    for (let i = 1; i <= 4; i++) {
      pagesToShow.push(i)
    }
    pagesToShow.push('...')
    pagesToShow.push(totalPages.value)
    showEllipsisAfter.value = true
  } else if (currentPage.value >= totalPages.value - 2) {
    pagesToShow.push(1)
    pagesToShow.push('...')
    for (let i = totalPages.value - 3; i <= totalPages.value; i++) {
      pagesToShow.push(i)
    }
    showEllipsisAfter.value = false
  } else {
    pagesToShow.push(1)
    pagesToShow.push('...')
    pagesToShow.push(currentPage.value - 1)
    pagesToShow.push(currentPage.value)
    pagesToShow.push(currentPage.value + 1)
    pagesToShow.push('...')
    pagesToShow.push(totalPages.value)
    showEllipsisAfter.value = true
  }

  return pagesToShow
}
</script>
