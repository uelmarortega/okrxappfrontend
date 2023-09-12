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
        ]
      },
      {
        path: 'win-wins',
        name: 'win-wins',
        meta: { label: 'WIN:WIN Agreements' },
        component: () => import('@/views/Organization/children/WinWins/index.vue'),
        redirect: { name: 'win-wins.list' },
        children: [
          {
            path: 'list',
            name: 'win-wins.list',
            component: () => import('@/views/Organization/children/WinWins/children/List/index.vue'),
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
            children: [
              {
                path: 'profile',
                name: 'member.profile',
                component: () => import('@/views/Organization/children/TeamMembers/children/Detail/children/Profile/index.vue'),
              },
              {
                path: 'scoreboards',
                name: 'member.scoreboards',
                component: () => import('@/views/Organization/children/TeamMembers/children/Detail/children/Scoreboard/index.vue'),
              },
              {
                path: 'integrations',
                name: 'member.integrations',
              },
              {
                path: 'employment',
                name: 'member.employment',
                component: () => import('@/views/Organization/children/TeamMembers/children/Detail/children/Employment/index.vue'),
              },
              {
                path: 'notifications',
                name: 'member.notifications',
              },
              {
                path: 'preferences',
                name: 'member.preferences',
              },
            ],
          },
        ]
      },
      {
        path: 'reports',
        name: 'reports',
        component: () => import('@/views/Organization/children/Reports/index.vue'),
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
  }
]
