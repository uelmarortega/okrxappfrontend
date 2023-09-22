// npm dependencies
import { computed, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router'

// store
import { userStore } from '@/stores/user';

const route = useRoute()
const userName = computed(() => userStore().entries.find((i: any) => i.user_id == 4)?.profile.full_name)



export default [
  {
    path: '/',
    name: 'login',
    component: () => import('../views/Auth/Login.vue')
  },
  {
    path: '/auth/callback',
    name: 'auth.callback',
    component: () => import('../views/Auth/Callback.vue')
  },
  {
    path: '/organization_selection',
    name: 'organization_selection',
    component: () => import('@/views/Auth/OrganizationSelection/index.vue')
  },
  {
    path: '/organization/:uuid',
    name: 'organization',
    component: () => import('@/views/Organization/index.vue'),
    redirect: { name: 'dashboard' },
    children: [
      {
        path: 'dashboard',
        name: 'dashboard',
        component: () => import('@/views/Organization/children/Dashboard/index.vue')
      },
      {
        path: 'calendar',
        name: 'calendar',
        component: () => import('@/views/Organization/children/Calendar/index.vue'),
      },
      {
        path: 'huddles',
        name: 'huddles',
        meta: { label: 'Huddles' },
        component: () => import('@/views/Organization/children/Huddles/index.vue'),
        redirect: { name: "huddles.list" },
        children: [
          {
            path: 'list',
            name: 'huddles.list',
            component: () => import('@/views/Organization/children/Huddles/children/List/index.vue')
          },
          {
            path: ':huddle_id',
            name: 'huddle',
            component: () => import('@/views/Organization/children/Huddles/children/Detail/index.vue'),
            redirect: { name: "huddle.main" },
            children: [
              {
                path: 'main',
                name: 'huddle.main',
                component: () => import('@/views/Organization/children/Huddles/children/Detail/children/Main/index.vue'),
                redirect: { name: "huddle.main.task_priorities" },
                children: [
                  {
                    path: 'task_priorities',
                    name: 'huddle.main.task_priorities',
                    component: () => import('@/views/Organization/children/Huddles/children/Detail/children/Main/children/TaskPriorities/index.vue')
                  },
                ],
              },
            ],
          },
          {
            path: 'create',
            name: 'huddles.create',
            component: () => import('@/views/Organization/children/Huddles/children/Create/index.vue'),
            meta: { label: 'Create New' },
            children: [
              {
                path: 'general', name: 'huddles.create.general',
                component: () => import('@/views/Organization/children/Huddles/children/Create/children/General/index.vue'),
              },
              {
                path: 'members', name: 'huddles.create.members',
                component: () => import('@/views/Organization/children/Huddles/children/Create/children/Members/index.vue'),
              },
              {
                path: 'schedule', name: 'huddles.create.schedule',
                component: () => import('@/views/Organization/children/Huddles/children/Create/children/Schedule/index.vue'),
              },
              {
                path: 'purpose', name: 'huddles.create.purpose',
                component: () => import('@/views/Organization/children/Huddles/children/Create/children/Purpose/index.vue'),
              },
              {
                path: 'misc', name: 'huddles.create.misc',
                component: () => import('@/views/Organization/children/Huddles/children/Create/children/Misc/index.vue'),
              }
            ],
          },
        ]
      },
      {
        path: 'one-on-ones',
        name: 'one-on-ones',
        meta: { label: '1:1 Meetings' },
        component: () => import('@/views/Organization/children/OneOnOnes/index.vue'),
        redirect: { name: 'one_on_ones.list' },
        children: [
          {
            path: 'list',
            name: 'one_on_ones.list',
            component: () => import('@/views/Organization/children/OneOnOnes/children/OneOnOnes/List/index.vue'),
          },
          {
            path: 'create',
            name: 'one_on_ones.create',
            component: () => import('@/views/Organization/children/OneOnOnes/children/Create/index.vue'),
            meta: { label: 'Create New' },
            children: [
              {
                path: 'general', name: 'one_on_ones.create.general',
                component: () => import('@/views/Organization/children/OneOnOnes/children/Create/children/General/index.vue'),
              },
              {
                path: 'schedule', name: 'one_on_ones.create.schedule',
                component: () => import('@/views/Organization/children/OneOnOnes/children/Create/children/Schedule/index.vue'),
              },
              {
                path: 'macro', name: 'one_on_ones.create.macro',
                component: () => import('@/views/Organization/children/OneOnOnes/children/Create/children/Macro/index.vue'),
              }
            ],
          },

        ]
      },
      {
        path: 'win_wins',
        name: 'win_wins',
        meta: { label: 'WIN:WIN Agreements' },
        component: () => import('@/views/Organization/children/WinWins/index.vue'),
        redirect: { name: 'win_wins.list' },
        children: [
          {
            path: 'list',
            name: 'win_wins.list',
            component: () => import('@/views/Organization/children/WinWins/children/List/index.vue'),
          },
          {
            path: 'create',
            name: 'win_wins.create',
            component: () => import('@/views/Organization/children/WinWins/children/Create/index.vue'),
            meta: { label: 'Create New' },
            children: [
              {
                path: 'overview', name: 'win_wins.create.general',
                // component: () => import('@/views/Organization/children/WinWins/children/Create/children/General/index.vue'),
              },
              {
                path: 'schedule', name: 'win_wins.create.schedule',
                // component: () => import('@/views/Organization/children/WinWins/children/Create/children/Schedule/index.vue'),
              },
              {
                path: 'feedback_forms', name: 'win_wins.create.feedback_forms',
                // component: () => import('@/views/Organization/children/WinWins/children/Create/children/FeedbackForms/index.vue'),
              },
              {
                path: 'components', name: 'win_wins.create.components',
                // component: () => import('@/views/Organization/children/WinWins/children/Create/children/Components/index.vue'),
              }
            ],
          },
        ]
      },
      {
        path: 'retrospectives',
        name: 'retrospectives',
        meta: { label: 'Retrospectives' },
        component: () => import('@/views/Organization/children/Retrospectives/index.vue'),
        redirect: { name: 'retrospectives.list' },
        children: [
          {
            path: 'list',
            name: 'retrospectives.list',
            component: () => import('@/views/Organization/children/Retrospectives/children/List/index.vue'),
          },
          {
            path: 'create',
            name: 'retrospectives.create',
            component: () => import('@/views/Organization/children/Retrospectives/children/Create/index.vue'),
            meta: { label: 'Create New' },
            children: [
              {
                path: 'general', name: 'retrospectives.create.general',
                // component: () => import('@/views/Organization/children/Retrospectives/children/Create/children/General/index.vue'),
              },
              {
                path: 'participants', name: 'retrospectives.create.participants',
                // component: () => import('@/views/Organization/children/Retrospectives/children/Create/children/Schedule/index.vue'),
              },
              {
                path: 'retro_format', name: 'retrospectives.create.retro_format',
                // component: () => import('@/views/Organization/children/Retrospectives/children/Create/children/FeedbackForms/index.vue'),
              },
              {
                path: 'misc', name: 'retrospectives.create.misc',
                // component: () => import('@/views/Organization/children/Retrospectives/children/Create/children/Components/index.vue'),
              }
            ],
          },
        ]
      },
      {
        path: 'goal-canvas',
        name: 'goal-canvas',
        component: () => import('@/views/Organization/children/GoalCanvas/index.vue'),
      },
      {
        path: 'members',
        name: 'members',
        meta: { label: 'Team Members' },
        component: () => import('@/views/Organization/children/TeamMembers/index.vue'),
        redirect: { name: 'members.list' },
        children: [
          {
            path: 'list',
            name: 'members.list',
            component: () => import('@/views/Organization/children/TeamMembers/children/List/index.vue'),
          },

          {
            path: ':member_id',
            name: 'member',
            component: () => import('@/views/Organization/children/TeamMembers/children/Detail/index.vue'),
            redirect: { name: 'member.profile' },
            meta: { label: userName },
            children: [
              {
                path: 'profile',
                name: 'member.profile',
                meta: { label: 'Profile' },
                component: () => import('@/views/Organization/children/TeamMembers/children/Detail/children/Profile/index.vue'),
              },
              {
                path: 'scoreboards',
                name: 'member.scoreboards',
                meta: { label: 'Scoreboards' },
                component: () => import('@/views/Organization/children/TeamMembers/children/Detail/children/Scoreboard/index.vue'),
              },
              {
                path: 'integrations',
                name: 'member.integrations',
                meta: { label: 'Integrations' },
              },
              {
                path: 'employment',
                name: 'member.employment',
                meta: { label: 'Employment' },
                component: () => import('@/views/Organization/children/TeamMembers/children/Detail/children/Employment/index.vue'),
              },
              {
                path: 'notifications',
                name: 'member.notifications',
                meta: { label: 'Notifications' },
              },
              {
                path: 'preferences',
                name: 'member.preferences',
                meta: { label: 'Preferences' },
              },
            ],
          },
        ]
      },
      // {
      //   path: 'reporting',
      //   name: 'reporting',
      //   meta: { label: 'Reports' },
      //   component: () => import('@/views/Organization/children/Reports/index.vue'),
      //   redirect: { name: 'report_outs' },
      //   children: [
      //     {
      //       path: 'report_outs',
      //       name: 'report_outs',
      //       meta: { label: 'Report Out' },
      //       component: () => import('@/views/Organization/children/Reports/index.vue'),
      //       redirect: { name: 'report_outs.index' },

      //       children: [
      //         {
      //           path: '/',
      //           name: 'report_outs.index',
      //           component: () => import('@/views/Organization/children/Reports/children/ReportOuts/children/List/index.vue'),
      //         }
      //       ]
      //     },
      //     // {
      //     //   path: 'huddles',
      //     //   name: 'reporting.huddles',
      //     //   meta: { label: 'Huddles' },
      //     //   // component: () => import('@/views/Organization/children/ReportOuts/index.vue'),
      //     // },
      //     // {
      //     //   path: 'one_on_ones',
      //     //   name: 'reporting.one_on_ones',
      //     //   meta: { label: '1:1 Meetings' },
      //     //   // component: () => import('@/views/Organization/children/ReportOuts/index.vue'),
      //     // },
      //     // {
      //     //   path: 'win_win_agreements',
      //     //   name: 'reporting.win_win_agreements',
      //     //   meta: { label: 'WIN:WIN Agreements' },
      //     //   // component: () => import('@/views/Organization/children/ReportOuts/index.vue'),
      //     // },
      //     // {
      //     //   path: 'login_reports',
      //     //   name: 'reporting.login_reports',
      //     //   meta: { label: 'Logins' },
      //     //   // component: () => import('@/views/Organization/children/ReportOuts/index.vue'),
      //     // },
      //   ]

      // },
      {
        path: 'reporting',
        name: 'reporting',
        meta: { label: 'Reports' },
        component: () => import('@/views/Organization/children/Reports/index.vue'),
        redirect: { name: 'report_outs.index' },
        children: [
          {
            path: 'report_outs',
            name: 'report_outs.index',
            meta: { label: 'Report Out' },
            component: () => import('@/views/Organization/children/Reports/children/ReportOuts/children/List/index.vue'),
            children: [
              {
                path: '/',
                name: 'report_outs.list',
                component: () => import('@/views/Organization/children/Reports/children/ReportOuts/children/List/index.vue'),
              }
            ]
          }
        ]
      },
      {
        path: 'settings',
        name: 'settings',
        component: () => import('@/views/Organization/children/Settings/index.vue'),
      },
    ]
  },
  {
    path: '/:catchAll(.*)',
    name: 'not-found',
    component: () => import('@/views/PageNotFound.vue')
  },
]


console.log("route::", route)