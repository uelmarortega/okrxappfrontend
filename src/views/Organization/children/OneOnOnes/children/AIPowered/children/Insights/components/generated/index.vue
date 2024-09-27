<template>
  <div>
    <!-- Overview -->
    <div class="border-b py-5">
      <div class="flex items-center mb-2">
        <Fa :icon="['fal', 'wand-sparkles']" class="text-primary mr-3 animate-pulse" /> AI Insights Overview
      </div>

      <div class="text-base">AI generated here</div>
    </div>

    <!-- Emotional Reflection -->
    <div class="border-b py-5">
      <div class="flex items-center mb-2">
        <Fa :icon="['fal', 'wand-sparkles']" class="text-primary mr-3 animate-pulse" /> Emotional Reflection
      </div>

      <div class="text-base">
        <div class="flex gap-4">
          <div class="bg-gradient-to-r from-yellow-300 to-orange-500 rounded-md p-4 w-1/2">
            <span class="bg-[#f0f0f0] text-yellow-300 text-sm font-semibold rounded px-2 py-1 mb-3">
              Release Word
            </span>
            <h2 class="text-xl font-semibold my-3 text-white">Uncertain</h2>
            <div class="flex text-base text-white space-x-2">
              <span class="text-white text-md">
                <Fa :icon="['fal', 'lightbulb-on']" />
              </span>

              <p>It's natural to feel uncertain when balancing multiple tasks.
                Acknowledge it as a sign that more clarity is needed.</p>
            </div>
          </div>
          <div class="bg-gradient-to-r from-blue-400 to-blue-700 rounded-md p-4 w-1/2">
            <span class="bg-[#f0f0f0] text-blue-400 text-sm font-semibold rounded px-2 py-1 mb-3">
              Power Word
            </span>
            <h2 class="text-xl font-semibold my-3 text-white">Assured</h2>
            <div class="flex text-base text-white space-x-2">
              <span class="text-white text-md">
                <Fa :icon="['fal', 'lightbulb-on']" />
              </span>

              <p>By choosing Assured, you reinforce your confidence in
                navigating challenges. This reflects your belief in your ability to
                take charge and resolve any ambiguities.</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Non-Violent Comm.-->
    <div class="border-b py-5">
      <div class="flex items-center mb-2">
        <Fa :icon="['fal', 'wand-sparkles']" class="text-primary mr-3 animate-pulse" /> Non-Violent Communication (NVC)
        Guide
      </div>

      <div class="text-base">AI generated here</div>
    </div>

    <!-- Individual OKRx Scoreboard.-->
    <div class="border-b py-5">
      <div class="flex items-center mb-2">
        <Fa :icon="['fal', 'wand-sparkles']" class="text-primary mr-3 animate-pulse" /> Individual OKRx Scoreboard
        Overview
      </div>

      <div class="text-base">AI generated here</div>
    </div>

    <!-- Key focus areas.-->
    <div class="border-b py-5">
      <div class="flex items-center mb-2">
        <Fa :icon="['fal', 'wand-sparkles']" class="text-primary mr-3 animate-pulse" /> Key Focus Areas
      </div>

      <div>
        <KeyFocusAreas />
      </div>
    </div>

    <!-- Suggested Discussion Topics & Questions.-->
    <div class="border-b py-5">
      <div class="flex items-center mb-2">
        <Fa :icon="['fal', 'wand-sparkles']" class="text-primary mr-3 animate-pulse" /> Suggested Discussion Topics &
        Questions
      </div>

      <div class="text-base">AI generated here</div>
    </div>


  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { type PropType } from 'vue'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { Session } from '@/types/Session/Session'

// relative components
import KeyFocusAreas from './components/KeyFocusAreas/index.vue'

defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  session: {
    type: Object as PropType<Session>,
  }
})

</script>