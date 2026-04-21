<template>
  <div class="page-links" :class="{ 'expanded': isMinimized }">
    <div class="organization-brand flex items-center p-2 border-b dark:border-b-gray-800">
      <div class="mr-2 ml-1">
        <org-thumbnail opacity :imgSrc="currentOrganization.brand" />
      </div>
      <div class="font-medium mb-0 text-black truncate organization-name dark:text-black-400">
        {{ currentOrganization.name }}
      </div>
    </div>

    <div class="p-2">
      <!-- add available permission for dashboard soon -->
      <RouterLink v-slot="{ href, isActive, navigate }" :to="{ name: 'dashboard' }"
        class="mb-1 flex mt-1 w-full text-left leading-5 text-gray-700 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 transition duration-150 ease-in-out dark:hover:bg-black-800">
        <a :href="href" @click="navigate" :class="{ 'router-link-active': isActive }"
          class="sidebar-link flex items-center rounded">
          <div class="p-[10px] w-43 image rounded">
            <DashboardIcon :class="isActive ? (isMinimized ? 'white' : 'primary') : 'gray-dark'" />
          </div>
          <div class="p-[10px] pl-[15px] link-label dark:text-black-400">
            Dashboard</div>
        </a>
      </RouterLink>

      <RouterLink v-if="isCurrentOrganizationGoTeam" v-slot="{ href, isActive, navigate }" :to="{ name: 'calendar' }"
        class="mb-1 flex w-full text-left leading-5 text-gray-700 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 transition duration-150 ease-in-out dark:hover:bg-black-800">
        <a :href="href" @click="navigate" :class="{ 'router-link-active': isActive }"
          class="sidebar-link flex items-center rounded">
          <div class="p-[10px] w-43 image rounded">
            <CalendarIcon :class="isActive ? (isMinimized ? 'white' : 'primary') : 'gray-dark'" />
          </div>
          <div class="p-[10px] pl-[15px] link-label dark:text-black-400">Calendar</div>
        </a>
      </RouterLink>

      <RouterLink v-permission="'Huddles.view-all|Huddles.view-own'" v-slot="{ href, isActive, navigate }"
        :to="{ name: 'huddles' }"
        class="mb-1 flex w-full text-left leading-5 text-gray-700 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 transition duration-150 ease-in-out dark:hover:bg-black-800">
        <a :href="href" @click="navigate" :class="{ 'router-link-active': isActive }"
          class="sidebar-link flex items-center rounded">
          <div class="p-[10px] w-43 image rounded">
            <HuddleIcon :class="isActive ? (isMinimized ? 'white' : 'primary') : 'gray-dark'" :isMinimized="isMinimized"
              :isActive="isActive" />
          </div>
          <div class="p-[10px] pl-[15px] link-label dark:text-black-400">Huddles</div>
        </a>
      </RouterLink>

      <RouterLink v-permission="'1:1 Meetings.view-all|1:1 Meetings.view-own'" v-slot="{ href, isActive, navigate }"
        :to="{ name: 'one-on-ones' }"
        class="mb-1 flex w-full text-left leading-5 text-gray-700 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 transition duration-150 ease-in-out dark:hover:bg-black-800">
        <a :href="href" @click="navigate" :class="{ 'router-link-active': isActive }"
          class="sidebar-link flex items-center rounded">
          <div class="p-[10px] w-43 image rounded">
            <OneOnOneIcon :class="isActive ? (isMinimized ? 'white' : 'primary') : 'gray-dark'"
              :isMinimized="isMinimized" :isActive="isActive" />
          </div>
          <div class="p-[10px] pl-[15px] link-label dark:text-black-400">1:1 Meetings</div>
        </a>
      </RouterLink>

      <RouterLink v-if="isCurrentOrganizationGoTeam" v-permission="'WIN:WIN Reports.view-all|WIN:WIN Reports.view-own'"
        v-slot="{ href, isActive, navigate }" :to="{ name: 'win_win_reports' }"
        class="mb-1 flex w-full text-left leading-5 text-gray-700 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 transition duration-150 ease-in-out dark:hover:bg-black-800">
        <a :href="href" @click="navigate" :class="{ 'router-link-active': isActive }"
          class="sidebar-link flex items-center rounded">
          <div class="p-[10px] w-43 image rounded">
            <WinWinIcon :class="isActive ? (isMinimized ? 'white' : 'primary') : 'gray-dark'" :isMinimized="isMinimized"
              :isActive="isActive" />
          </div>
          <div class="p-[10px] pl-[15px] link-label dark:text-black-400">WIN:WIN Agreements</div>
        </a>
      </RouterLink>

      <RouterLink v-permission="'Retrospectives.view-all|Retrospectives.view-own'" v-slot="{ href, isActive, navigate }"
        :to="{ name: 'retrospectives' }"
        class="mb-1 flex w-full text-left leading-5 text-gray-700 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 transition duration-150 ease-in-out dark:hover:bg-black-800">
        <a :href="href" @click="navigate" :class="{ 'router-link-active': isActive }"
          class="sidebar-link flex items-center rounded">
          <div class="p-[10px] w-43 image rounded">
            <RetrospectiveIcon :class="isActive ? (isMinimized ? 'white' : 'primary') : 'gray-dark'" />
          </div>
          <div class="p-[10px] pl-[15px] link-label dark:text-black-400">Retrospectives</div>
        </a>
      </RouterLink>

      <RouterLink v-if="isCurrentOrganizationGoTeam" v-permission="'Goal Canvas.view-all|Goal Canvas.manage'" v-slot="{ href, isActive, navigate }"
        :to="{ name: 'goal-canvas' }"
        class="mb-1 flex w-full text-left leading-5 text-gray-700 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 transition duration-150 ease-in-out dark:hover:bg-black-800">
        <a :href="href" @click="navigate" :class="{ 'router-link-active': isActive }"
          class="sidebar-link flex items-center rounded">
          <div class="p-[10px] w-43 image rounded">
            <GoalCanvasIcon :class="isActive ? (isMinimized ? 'white' : 'primary') : 'gray-dark'" />
          </div>
          <div class="p-[10px] pl-[15px] link-label dark:text-black-400">Goal Canvas</div>
        </a>
      </RouterLink>

      <RouterLink v-if="isCurrentOrganizationGoTeam" v-permission="'Team Members.view-all'" v-slot="{ href, isActive, navigate }" :to="{ name: 'members' }"
        class="mb-1 flex w-full text-left leading-5 text-gray-700 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 transition duration-150 ease-in-out dark:hover:bg-black-800">
        <a :href="href" @click="navigate" :class="{ 'router-link-active': isActive }"
          class="sidebar-link flex items-center rounded">
          <div class="p-[10px] w-43 image rounded">
            <TeamMembersIcon :class="isActive ? (isMinimized ? 'white' : 'primary') : 'gray-dark'" />
          </div>
          <div class="p-[10px] pl-[15px] link-label dark:text-black-400">Team Members</div>
        </a>
      </RouterLink>
      <a v-else :href="multiplaiUrl + '/d/organization/users'" v-permission="'Team Members.view-all'"
        class="mb-1 flex w-full text-left leading-5 text-gray-700 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 transition duration-150 ease-in-out dark:hover:bg-black-800">
          <div class="p-[10px] w-43 image rounded">
            <TeamMembersIcon />
          </div>
          <div class="p-[10px] pl-[15px] link-label dark:text-black-400">Team Members</div>
      </a>

      <RouterLink v-permission="'Report Outs.view-all|Report Outs.view-own'" v-slot="{ href, isActive, navigate }"
        :to="{ name: 'report_outs' }"
        class="mb-1 flex w-full text-left leading-5 text-gray-700 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 transition duration-150 ease-in-out dark:hover:bg-black-800">
        <a :href="href" @click="navigate" :class="{ 'router-link-active': isActive }"
          class="sidebar-link flex items-center rounded">
          <div class="p-[10px] w-43 image rounded">
            <ReportOutIcon :class="isActive ? (isMinimized ? 'white' : 'primary') : 'gray-dark'" />
          </div>
          <div class="p-[10px] pl-[15px] link-label dark:text-black-400">Report Outs</div>
        </a>
      </RouterLink>

      <RouterLink
        v-if="isCurrentOrganizationGoTeam"
        v-permission="'Reports.view-huddle-reports|Reports.view-1on1-reports|Reports.view-win:win-reports|Reports.view-retrospective-reports|Reports.view-scoreboard-activity-reports'"
        v-slot="{ href, isActive, navigate }" :to="{ name: 'reporting' }"
        class="mb-1 flex w-full text-left leading-5 text-gray-700 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 transition duration-150 ease-in-out dark:hover:bg-black-800">
        <a :href="href" @click="navigate" :class="{ 'router-link-active': isActive }"
          class="sidebar-link flex items-center rounded">
          <div class="p-[10px] w-43 image rounded">
            <ReportsIcon :class="isActive ? (isMinimized ? 'white' : 'primary') : 'gray-dark'" />
          </div>
          <div class="p-[10px] pl-[15px] link-label dark:text-black-400">Reports</div>
        </a>
      </RouterLink>

      <!-- <RouterLink v-permission="'Reports.view-huddle-reports|Reports.view-1on1-reports|Reports.view-win:win-reports|Reports.view-login-reports'" v-slot="{ href, isActive, navigate }" :to="{ name: 'reporting' }"
        class="mb-1 flex w-full text-left leading-5 text-gray-700 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 transition duration-150 ease-in-out">
        <a :href="href" @click="navigate" :class="{ 'router-link-active': isActive }"
          class="sidebar-link flex items-center rounded">
          <div class="p-[10px] w-43 image rounded">
            <ReportsIcon :class="isActive ? (isMinimized ? 'white' : 'primary') : 'gray-dark'" />
          </div>
          <div class="p-[10px] pl-[15px] link-label">Reports</div>
        </a>
      </RouterLink> -->

      <!-- should have admin permission here for settings -->
      <RouterLink v-slot="{ href, isActive, navigate }" :to="{ name: 'settings' }"
        class="mb-1 flex w-full text-left leading-5 text-gray-700 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 transition duration-150 ease-in-out dark:hover:bg-black-800">
        <a :href="href" @click="navigate" :class="{ 'router-link-active': isActive }"
          class="sidebar-link flex items-center rounded">
          <div class="p-[10px] w-43 image rounded">
            <SettingsIcon :class="isActive ? (isMinimized ? 'white' : 'primary') : 'gray-dark'" />
          </div>
          <div class="p-[10px] pl-[15px] link-label dark:text-black-400">Settings</div>
        </a>
      </RouterLink>

      <!-- Support group -->
      <div class="mt-2 border-t border-gray-200 pt-2 dark:border-gray-700">

        <!-- AI Agent -->
        <RouterLink v-if="useBetaAccess().hasBetaAccess()" v-slot="{ href, isActive, navigate }" :to="{ name: 'agent' }"
          class="mb-1 flex w-full text-left leading-5 text-gray-700 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 transition duration-150 ease-in-out dark:hover:bg-black-800">
          <a :href="href" @click="navigate" :class="{ 'router-link-active': isActive }"
            class="sidebar-link flex items-center rounded">
            <div class="p-[10px] w-43 image rounded">
              <Fa :icon="['fas', 'sparkles']" class="w-[18px] h-[18px]" :class="isActive ? (isMinimized ? 'text-white' : 'text-purple-600') : 'text-gray-800'" />
            </div>
            <div class="p-[10px] pl-[15px] link-label dark:text-black-400">AI Agent</div>
          </a>
        </RouterLink>

        <!-- Feedback & Bugs -->
        <RouterLink v-slot="{ href, isActive, navigate }" :to="{ name: 'feedback' }"
          class="mb-1 flex w-full text-left leading-5 text-gray-700 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 transition duration-150 ease-in-out dark:hover:bg-black-800">
          <a :href="href" @click="navigate" :class="{ 'router-link-active': isActive }"
            class="sidebar-link flex items-center rounded">
            <div class="p-[10px] w-43 image rounded">
              <FeedbackIcon :class="isActive ? (isMinimized ? 'white' : 'primary') : 'gray-dark'" />
            </div>
            <div class="p-[10px] pl-[15px] link-label dark:text-black-400">Feedback & Bugs</div>
          </a>
        </RouterLink>

        <!-- Release Notes -->
        <RouterLink v-slot="{ href, isActive, navigate }" :to="{ name: 'release-notes' }"
          class="mb-1 flex w-full text-left leading-5 text-gray-700 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 transition duration-150 ease-in-out dark:hover:bg-black-800">
          <a :href="href" @click="navigate" :class="{ 'router-link-active': isActive }"
            class="sidebar-link flex items-center rounded">
            <div class="p-[10px] w-43 image rounded">
              <ReleaseNotesIcon :class="isActive ? (isMinimized ? 'white' : 'primary') : 'gray-dark'" />
            </div>
            <div class="p-[10px] pl-[15px] link-label dark:text-black-400">Release Notes</div>
          </a>
        </RouterLink>

      </div>
    </div>


    <!-- <div class="!absolute flex items-center p-[10px] bottom-[0]"
      :class="!isMinimized ? 'justify-center w-full' : 'w-43'">
      <Versions :is-minimized="isMinimized" />
    </div> -->

  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'

// common components
import DashboardIcon from '@/components/atomic-design/molecules/icons/sidebar/dashboard.vue'
import CalendarIcon from '@/components/atomic-design/molecules/icons/sidebar/calendar.vue'
import HuddleIcon from '@/components/atomic-design/molecules/icons/sidebar/huddle.vue'
import OneOnOneIcon from '@/components/atomic-design/molecules/icons/sidebar/1-on-1.vue'
import RetrospectiveIcon from '@/components/atomic-design/molecules/icons/sidebar/retrospective.vue'
import GoalCanvasIcon from '@/components/atomic-design/molecules/icons/sidebar/goal-canvas.vue'
import TeamMembersIcon from '@/components/atomic-design/molecules/icons/sidebar/team-members.vue'
import ReportOutIcon from '@/components/atomic-design/molecules/icons/sidebar/report-out.vue'
import ReportsIcon from '@/components/atomic-design/molecules/icons/sidebar/reports.vue'
import SettingsIcon from '@/components/atomic-design/molecules/icons/sidebar/settings.vue'
import FeedbackIcon from '@/components/atomic-design/molecules/icons/sidebar/feedback.vue'
import WinWinIcon from '@/components/atomic-design/molecules/icons/sidebar/win-win.vue'
import ReleaseNotesIcon from '@/components/atomic-design/molecules/icons/sidebar/release-notes.vue'
import OrgThumbnail from '@/components/atomic-design/molecules/OrgThumbnail.vue'
// import Versions from '@/components/atomic-design/molecules/Versions.vue'

// stores
import { authStore } from '@/stores/auth'
import useBetaAccess from '@/composables/useBetaAccess'

defineProps({
  isMinimized: Boolean
})

const currentOrganization = computed(() => authStore().currentOrganization)
const isCurrentOrganizationGoTeam = computed(() => authStore().isCurrentOrganizationGoTeam)
const multiplaiUrl = computed(() => import.meta.env.VITE_MULTIPLAI_URL)

const router = useRouter()
const isNavigating = ref(false)
let hideTimer: ReturnType<typeof setTimeout> | null = null

router.beforeEach(() => {
  if (hideTimer) {
    clearTimeout(hideTimer)
    hideTimer = null
  }
  isNavigating.value = true
})

router.afterEach(() => {
  hideTimer = setTimeout(() => {
    isNavigating.value = false
    hideTimer = null
  }, 400)
})
</script>

<style lang="scss">
.nav-loading-bar {
  height: 3px;
  background: linear-gradient(90deg, #4D11F6 0%, #9b6dff 50%, #4D11F6 100%);
  background-size: 200% 100%;
  animation: nav-bar-shimmer 1.2s linear infinite;
}

@keyframes nav-bar-shimmer {
  0%   { background-position: 200% center; }
  100% { background-position: -200% center; }
}

.nav-bar-enter-active,
.nav-bar-leave-active {
  transition: opacity 150ms ease;
}

.nav-bar-enter-from,
.nav-bar-leave-to {
  opacity: 0;
}

.page-links {
  .organization-brand {
    .organization-name {
      transition: 300ms ease all;
    }
  }

  .router-link-active {
    background: #f4f4f4;
  }

  .dark & .router-link-active {
    background: #1f2937 !important;
  }

  .sidebar-link {
    color: #2f385b;

    .image {
      width: 43px;

      * {
        display: block;
        margin: auto;
      }
    }

    .link-label {
      padding: 10px;
      padding-left: 15px;
    }

    &.router-link-active {
      color: #4D11F6;
      background: #f3f4f7;
    }

    &:hover {
      background: #f3f4f7;
    }

    .dark &:hover {
      background: #1f2937 !important;
    }

    &,
    .link-label {
      transition: 300ms ease all;
    }
  }
}

.expanded {
  .organization-brand {
    .organization-name {
      transition: 300ms ease all;
      opacity: 0;
    }
  }

  .router-link-active {
    background: none !important;
  }

  .sidebar-link {
    .link-label {
      opacity: 0;
    }

    &.router-link-active {
      background: initial;

      .image {
        background: #4D11F6;
        box-shadow: 0 0.125rem 0.25rem 0 rgb(58 59 69 / 20%) !important;
      }
    }
  }
}
</style>
