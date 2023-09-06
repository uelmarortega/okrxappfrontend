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
      }
    ]
  },
  {
    path: '/:catchAll(.*)',
    name: 'not-found',
    component: () => import('@/views/PageNotFound.vue')
  }
]
