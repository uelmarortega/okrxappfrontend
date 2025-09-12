<template>
  <div class="flex items-center justify-between mb-4">
    <h2 class="text-xl font-bold text-gray-800">Meeting Flow</h2>
    <div class="flex space-x-2">
      <button class="p-2 text-gray-600 hover:bg-gray-100 rounded transition-colors">
        <Fa class="w-4 h-4" :icon="['fas', 'share-nodes']" />
      </button>
      <button class="p-2 text-gray-600 hover:bg-gray-100 rounded transition-colors">
        <Fa class="w-4 h-4" :icon="['fas', 'edit']" />
      </button>
    </div>
  </div>

  <div class="space-y-4 text-gray-700 leading-relaxed">
    <div class="bg-gray-50 p-4 rounded-lg">
      <h3 class="font-semibold text-gray-800 mb-3">Meeting Structure</h3>
      <div class="space-y-3">
        <div class="flex items-center space-x-3">
          <div
            class="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-semibold">
            1</div>
          <span>Opening & Check-in (5 mins)</span>
        </div>
        <div class="flex items-center space-x-3">
          <div
            class="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-semibold">
            2</div>
          <span>Goal Review & Updates (10 mins)</span>
        </div>
        <div class="flex items-center space-x-3">
          <div
            class="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-semibold">
            3</div>
          <span>Challenges & Support (15 mins)</span>
        </div>
        <div class="flex items-center space-x-3">
          <div
            class="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-semibold">
            4</div>
          <span>Action Items & Next Steps (5 mins)</span>
        </div>
      </div>
    </div>

    <div class="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
      <h3 class="font-semibold text-yellow-800 mb-2">💡 Pro Tips</h3>
      <ul class="text-sm text-yellow-700 space-y-1">
        <li>• Start with positive energy and appreciation</li>
        <li>• Listen actively and ask open-ended questions</li>
        <li>• Focus on solutions, not just problems</li>
        <li>• End with clear next steps and accountability</li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
</script>