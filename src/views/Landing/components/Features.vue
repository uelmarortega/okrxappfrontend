<template>
  <section class="w-full bg-white pt-24 dark:bg-black-900">
    <div class="max-w-7xl mx-auto px-4">
      <div class="text-center mb-12 w-full md:w-[70%] mx-auto">
        <p class="text-lg mb-8 text-gray-700 dark:text-black-400">WE BUILT THE PLATFORM</p>
        <h2 class="text-2xl md:text-4xl font-bold text-center mb-8 text-gray-900 dark:text-white">Become the Productivity Machine</h2>
        <p class="text-md md:text-lg text-gray-900 leading-relaxed dark:text-black-400">
          Our AI-powered platform transforms individuals and the organizations into stewards
          of high performance, data driven, decision making, and meaningful work.
        </p>
      </div>

      <!-- Features Tab Navigation -->
      <div class="flex mt-16 flex-wrap gap-0 justify-center">
        <div
          v-for="tab in tabs" 
          :key="tab.id"
          @click="activeTab = tab.id"
          class="flex flex-col items-center md:items-start group rounded-t-xl p-2 md:p-4 gap-0 cursor-pointer transition-all duration-300 ease-in-out"
          :class="[
            tabBackgroundColor(tab.id),
            'w-[55px] md:w-[207px]'
          ]"
        >
          <div 
            class="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ease-in-out"
            :class="[
              tab.id === 'scoreboards_daily_huddles' ? 'bg-[#FDF0FF]' : '',
              tab.id === 'one_on_one' ? 'bg-[#FFEAD8]' : '',
              tab.id === 'win_win' ? 'bg-[#FFEEC6]' : '',
              tab.id === 'retrospectives' ? 'bg-[#C7E6FF]' : '',
              tab.id === 'goal_canvas' ? 'bg-[#E6E8FF]' : '',
              tab.id === 'reports' ? 'bg-[#EBFAF3]' : '',
              'mb-0 md:mb-4' // Adjust margin for mobile
            ]"
            v-tippy="{
              content: tab.title,
              placement: 'top',
              theme: 'light',
              animation: 'scale',
              class: 'md:hidden'
            }"
          >
            <!-- active icons -->
            <div v-if="activeTab === tab.id" class="flex items-center justify-center">
              <img :src="tab.icon" :alt="tab.title" class="w-12 rounded-full"/>
            </div>

            <div v-else class="flex items-center justify-center">
              <HuddleIconInActive v-if="tab.id === 'scoreboards_daily_huddles'" size="15.5" />
              <OneOnOneIconInActive v-if="tab.id === 'one_on_one'" width="17" />
              <WinWinIconInActive v-if="tab.id === 'win_win'" size="15" />
              <RetrospectiveIconInActive v-if="tab.id === 'retrospectives'" :width="13"  />
              <GoalCanvasIconInActive v-if="tab.id === 'goal_canvas'" size="17" />
              <ReportOutIconInActive v-if="tab.id === 'reports'" width="13" class="text-center" />
            </div>
          </div>
          <span 
            class="text-md font-medium text-left mb-2 transition-all duration-300 ease-in-out hidden md:block md:text-left"
            :class="tabTitleColor(tab.id)">
            {{ tab.title }}
          </span>
          <p class="text-gray-500 text-base text-left dark:text-black-400 transition-all duration-300 ease-in-out hidden md:block md:text-left"
            :class="activeTab === tab.id ? 'text-gray-900 dark:!text-white' : 'text-gray-500 dark:text-black-400'">
            {{ tab.description }}
          </p>
        </div>
      </div>
    </div>
  </section>

  <section class="w-full"
    :class="[
    activeTab === 'scoreboards_daily_huddles' ? 'bg-[#FDF0FF] dark:bg-black-700' : '',
    activeTab === 'one_on_one' ? 'bg-[#FFEAD8] dark:bg-black-700' : '',
    activeTab === 'win_win' ? 'bg-[#FFEEC6] dark:bg-black-700' : '',
    activeTab === 'retrospectives' ? 'bg-[#C7E6FF] dark:bg-black-700' : '',
    activeTab === 'goal_canvas' ? 'bg-[#E6E8FF] dark:bg-black-700' : '',
    activeTab === 'reports' ? 'bg-[#EBFAF3] dark:bg-black-700' : ''
  ]">
    

    <div class="max-w-7xl mx-auto px-8 md:py-24 py-16">

      <div class="flex flex-col md:flex-row gap-8" v-if="activeTab === 'scoreboards_daily_huddles'">
        <div class="w-full md:w-2/5 pr-6">
          <div class="text-2xl font-semibold mb-4 text-gray-900 dark:text-white pr-20">Align teams with Scoreboards and Daily Huddles</div>
          <p class="text-md text-gray-900 dark:text-black-400 leading-relaxed">A daily huddle is a daily check-in for members of a team. It is a method to communicate and measure progress of a team's work plan. Daily huddles allow members to tackle problems prior to missing goals. </p>  
          <br>
          <p class="text-md text-gray-900 dark:text-black-400 leading-relaxed">They also allow the team to review accomplishments from the previous day and to set expectations for the coming day.</p>
        </div>
        <div class="w-full md:w-3/5">
          <img :src="''" alt="''" class="rounded-xl shadow-lg w-full" />
        </div>
      </div>

      <div class="flex flex-col md:flex-row gap-8" v-if="activeTab === 'one_on_one'">
        <div class="w-full md:w-2/5 pr-6">
          <div class="text-2xl font-semibold mb-4 text-gray-900 dark:text-white pr-20">1:1 Meeting with AI Coach</div>
          <p class="text-md text-gray-900 dark:text-black-400 leading-relaxed">The 1:1 Meeting feature provides a private, uncluttered space for you and your leader. It now includes an intelligent AI coach, silently helping to guide conversations and offer smart tips for both of you.</p>  
          <br>
          <p class="text-md text-gray-900 dark:text-black-400 leading-relaxed">This makes every meeting feel more focused and valuable. The simple interface ensures you can easily schedule and jump into discussions, getting the most out of your personal growth time.</p>
        </div>
        <div class="w-full md:w-3/5">
          <img :src="''" alt="''" class="rounded-xl shadow-lg w-full" />
        </div>
      </div>
      
      <div class="flex flex-col md:flex-row gap-8" v-if="activeTab === 'win_win'">
        <div class="w-full md:w-2/5 pr-6">
          <div class="text-2xl font-semibold mb-4 text-gray-900 dark:text-white pr-20">WIN:WIN Agreements</div>
          <p class="text-md text-gray-900 dark:text-black-400 leading-relaxed">WIN:WIN Agreements offer a super simple way to set goals that work for everyone. The interface clearly shows expectations, making it easy to see how your work contributes to big wins.</p>  
          <br>
          <p class="text-md text-gray-900 dark:text-black-400 leading-relaxed">This feature makes setting targets feel fair and exciting. It's designed to inspire you, showing your path to success in a clear, encouraging way.</p>
        </div>
        <div class="w-full md:w-3/5">
          <img :src="''" alt="''" class="rounded-xl shadow-lg w-full" />
        </div>
      </div>

      <div class="flex flex-col md:flex-row gap-8" v-if="activeTab === 'retrospectives'">
        <div class="w-full md:w-2/5 pr-6">
          <div class="text-2xl font-semibold mb-4 text-gray-900 dark:text-white pr-20">Retrospectives</div>
          <p class="text-md text-gray-900 dark:text-black-400 leading-relaxed">Retrospectives give your team an easy space to look back and learn. The design helps you quickly share ideas about what went well and what could be better, making improvements clear and actionable.</p>  
          <br>
          <p class="text-md text-gray-900 dark:text-black-400 leading-relaxed">This feature makes getting better a natural part of your work. It's built for easy sharing and decision-making, turning past experiences into clear steps for a smoother future.</p>
        </div>
        <div class="w-full md:w-3/5">
          <img :src="''" alt="''" class="rounded-xl shadow-lg w-full" />
        </div>
      </div>

      <div class="flex flex-col md:flex-row gap-8" v-if="activeTab === 'goal_canvas'">
        <div class="w-full md:w-2/5 pr-6">
          <div class="text-2xl font-semibold mb-4 text-gray-900 dark:text-white pr-20">Goal Canvas</div>
          <p class="text-md text-gray-900 dark:text-black-400 leading-relaxed">The Goal Canvas is a visual map that simply shows how your daily tasks lead to big results. It's laid out clearly, so you can easily see your goals, milestones, and the steps to get there.</p>  
          <br>
          <p class="text-md text-gray-900 dark:text-black-400 leading-relaxed">This feature makes complex goals feel approachable and manageable. It's an intuitive way to keep everyone focused on what truly matters, guiding your team to success.</p>
        </div>
        <div class="w-full md:w-3/5">
          <img :src="''" alt="''" class="rounded-xl shadow-lg w-full" />
        </div>
      </div>

      <div class="flex flex-col md:flex-row gap-8" v-if="activeTab === 'reports'">
        <div class="w-full md:w-2/5 pr-6">
          <div class="text-2xl font-semibold mb-4 text-gray-900 dark:text-white pr-20">Reports Out</div>
          <p class="text-md text-gray-900 dark:text-black-400 leading-relaxed">Reports Out give you fast, easy-to-understand insights into your progress. The clean interface lets you quickly review performance and see where changes are needed.</p>  
          <br>
          <p class="text-md text-gray-900 dark:text-black-400 leading-relaxed">This feature helps you make smart decisions fast. It's designed to keep your plans flexible and relevant, ensuring you're always heading in the right direction.</p>
        </div>
        <div class="w-full md:w-3/5">
          <img :src="''" alt="''" class="rounded-xl shadow-lg w-full" />
        </div>
      </div>
    </div>
  </section>

</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

// Import icons
import HuddleIcon from '@/assets/images/landing/productivity/huddle.svg'
import OneOnOneIcon from '@/assets/images/landing/productivity/one-on-one.svg'
import WinWinIcon from '@/assets/images/landing/productivity/winwin.svg'
import RetrospectiveIcon from '@/assets/images/landing/productivity/retro.svg'
import GoalCanvasIcon from '@/assets/images/landing/productivity/goal-canvas.svg'
import ReportsIcon from '@/assets/images/landing/productivity/reports-out.svg'

// inactive icons
import HuddleIconInActive from '@/components/atomic-design/molecules/icons/sidebar/huddle.vue'
import OneOnOneIconInActive from '@/components/atomic-design/molecules/icons/sidebar/1-on-1.vue'
import WinWinIconInActive from '@/components/atomic-design/molecules/icons/sidebar/win-win.vue'
import ReportOutIconInActive from '@/components/atomic-design/molecules/icons/sidebar/report-out.vue'
import RetrospectiveIconInActive from '@/components/atomic-design/molecules/icons/sidebar/retrospective.vue'
import GoalCanvasIconInActive from '@/components/atomic-design/molecules/icons/sidebar/goal-canvas.vue'

const tabs = [
  {
    id: 'scoreboards_daily_huddles',
    title: 'Scoreboards & Daily Huddles',
    description: 'Every day strategic activity to sync up on their work',
    image: '@/assets/images/features/scoreboards.png',
    icon: HuddleIcon
  },
  {
    id: 'one_on_one',
    title: '1:1 Meeting',
    description: 'A dedicated time for a leader and team member',
    image: '@/assets/images/features/one-on-one.png',
    icon: OneOnOneIcon
  },
  {
    id: 'win_win',
    title: 'WIN:WIN Agreements',
    description: 'Evaluate employees performance and productivity',
    image: '@/assets/images/features/win-win.png',
    icon: WinWinIcon
  },
  {
    id: 'retrospectives',
    title: 'Retrospectives',
    description: 'Think about improving future performance',
    image: '@/assets/images/features/retrospectives.png',
    icon: RetrospectiveIcon
  },
  {
    id: 'goal_canvas',
    title: 'Goal Canvas',
    description: 'Spend time on work that actually drives results',
    image: '@/assets/images/features/goal-canvas.png',
    icon: GoalCanvasIcon
  },
  {
    id: 'reports',
    title: 'Reports Out',
    description: 'Consideration and often with revisions of objectives',
    image: '@/assets/images/features/reports.png',
    icon: ReportsIcon
  }
]

const activeTab = ref(tabs[0].id)


const tabBackgroundColor = computed(() => (tabId: string) => {
  if (activeTab.value === 'scoreboards_daily_huddles' && tabId === 'scoreboards_daily_huddles') {
    return 'bg-[#FDF0FF] dark:bg-black-700'
  } else if (activeTab.value === 'one_on_one' && tabId === 'one_on_one') {
    return 'bg-[#FFEAD8] dark:bg-black-700'
  } else if (activeTab.value === 'win_win' && tabId === 'win_win') {
    return 'bg-[#FFEEC6] dark:bg-black-700'
  } else if (activeTab.value === 'retrospectives' && tabId === 'retrospectives') {
    return 'bg-[#C7E6FF] dark:bg-black-700'
  } else if (activeTab.value === 'goal_canvas' && tabId === 'goal_canvas') {
    return 'bg-[#E6E8FF] dark:bg-black-700'
  } else if (activeTab.value === 'reports' && tabId === 'reports') {
    return 'bg-[#EBFAF3] dark:bg-black-700'
  }
})

const tabTitleColor = computed(() => (tabId: string) => {
  if (activeTab.value === 'scoreboards_daily_huddles' && tabId === 'scoreboards_daily_huddles') {
    return 'text-[#9F43AC] dark:text-white'
  } else if (activeTab.value === 'one_on_one' && tabId === 'one_on_one') {
    return 'text-[#FF973C] dark:text-white'
  } else if (activeTab.value === 'win_win' && tabId === 'win_win') {
    return 'text-[#FEB200] dark:text-white'
  } else if (activeTab.value === 'retrospectives' && tabId === 'retrospectives') {
    return 'text-[#2A95EC] dark:text-white'
  } else if (activeTab.value === 'goal_canvas' && tabId === 'goal_canvas') {
    return 'text-[#7A81E9] dark:text-white'
  } else if (activeTab.value === 'reports' && tabId === 'reports') {
    return 'text-[#2AA76D] dark:text-white'
  }

  else {
    return 'text-gray-900 dark:text-black-400'
  }
  
})

</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* Add smooth transitions for tab content */
section {
  transition: background-color 0.3s ease-in-out;
  -webkit-tap-highlight-color: transparent;
}

.flex {
  transition: all 0.3s ease-in-out;
  -webkit-tap-highlight-color: transparent;
  outline: none;
  user-select: none;
  -webkit-touch-callout: none;
}

/* Remove focus flash on mobile */
* {
  -webkit-tap-highlight-color: transparent;
}
</style> 