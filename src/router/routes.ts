import { type RouteRecordRaw } from 'vue-router'

export default <RouteRecordRaw[]>[
  {
    path: '/landing',
    name: 'landing',
    component: () => import('../views/Landing/index.vue'),
    meta: {
      layout: 'landing-page',
      middleware: []
    }
  },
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
        component: () => import('@/views/Organization/children/Dashboard/index.vue'),
        redirect: { name: 'dashboard.view' },
        children: [
          {
            path: 'overview',
            name: 'dashboard.view',
            component: () =>
              import('@/views/Organization/children/Dashboard/children/UserView/index.vue')
          }
        ]
      },
      {
        path: 'calendar',
        name: 'calendar',
        component: () => import('@/views/Organization/children/Calendar/index.vue')
      },
      {
        path: 'huddles',
        name: 'huddles',
        meta: { label: 'Huddles' },
        component: () => import('@/views/Organization/children/Huddles/index.vue'),
        redirect: { name: 'huddles.list' },
        children: [
          {
            path: 'list',
            name: 'huddles.list',
            component: () => import('@/views/Organization/children/Huddles/children/List/index.vue')
          },
          {
            path: 'trash',
            name: 'huddles.trash',
            component: () =>
              import('@/views/Organization/children/Huddles/children/Trash/index.vue')
          },
          {
            path: ':huddle_id',
            name: 'huddle',
            component: () =>
              import('@/views/Organization/children/Huddles/children/Detail/index.vue'),
            redirect: { name: 'huddle.main' },
            children: [
              {
                path: 'main',
                name: 'huddle.main',
                component: () =>
                  import(
                    '@/views/Organization/children/Huddles/children/Detail/children/Main/index.vue'
                  ),
                redirect: { name: 'huddle.main.top_priorities' },
                children: [
                  {
                    path: 'task_priorities',
                    name: 'huddle.main.top_priorities',
                    component: () =>
                      import(
                        '@/views/Organization/children/Huddles/children/Detail/children/Main/children/TaskPriorities/index.vue'
                      ),
                    meta: {
                      label: 'Task Priorities',
                    },
                  },
                  {
                    path: 'power_moves',
                    name: 'huddle.main.power_moves',
                    component: () =>
                      import(
                        '@/views/Organization/children/Huddles/children/Detail/children/Main/children/PowerMoves/index.vue'
                      ),
                    meta: {
                      label: 'Power Moves',
                    },
                  },
                  {
                    path: 'kpis',
                    name: 'huddle.main.kpis',
                    component: () =>
                      import(
                        '@/views/Organization/children/Huddles/children/Detail/children/Main/children/Kpis/index.vue'
                      ),
                    meta: {
                      label: 'Key Performance Indicators',
                    },
                  },
                  {
                    path: 'history',
                    name: 'huddle.main.history',
                    component: () =>
                      import(
                        '@/views/Organization/children/Huddles/children/Detail/children/Main/children/History/index.vue'
                      )
                  },
                  {
                    path: 'okrxs',
                    name: 'huddle.main.okrxs',
                    component: () =>
                      import(
                        '@/views/Organization/children/Huddles/children/Detail/children/Main/children/Okrxs/index.vue'
                      )
                  },
                  {
                    path: 'weekly_planner',
                    name: 'huddle.main.weekly_planner',
                    component: () =>
                      import(
                        '@/views/Organization/children/Huddles/children/Detail/children/Main/children/WeeklyPlanner/index.vue'
                      ),
                    meta: {
                      label: 'Weekly Planner',
                    },
                  }
                ]
              }
            ]
          },
          {
            path: 'create',
            name: 'huddles.create',
            component: () =>
              import('@/views/Organization/children/Huddles/children/Create/index.vue'),
            meta: { label: 'Create New' },
            redirect: { name: 'huddles.create.general' },
            children: [
              {
                path: 'general',
                name: 'huddles.create.general',
                component: () =>
                  import(
                    '@/views/Organization/children/Huddles/children/Create/children/General/index.vue'
                  )
              },
              {
                path: 'members',
                name: 'huddles.create.members',
                component: () =>
                  import(
                    '@/views/Organization/children/Huddles/children/Create/children/Members/index.vue'
                  )
              },
              {
                path: 'schedule',
                name: 'huddles.create.schedule',
                component: () =>
                  import(
                    '@/views/Organization/children/Huddles/children/Create/children/Schedule/index.vue'
                  )
              },
              {
                path: 'purpose',
                name: 'huddles.create.purpose',
                component: () =>
                  import(
                    '@/views/Organization/children/Huddles/children/Create/children/Purpose/index.vue'
                  )
              },
              {
                path: 'misc',
                name: 'huddles.create.misc',
                component: () =>
                  import(
                    '@/views/Organization/children/Huddles/children/Create/children/Misc/index.vue'
                  )
              }
            ]
          },
          {
            path: 'edit/:huddle_id',
            name: 'huddles.edit',
            component: () =>
              import('@/views/Organization/children/Huddles/children/Edit/index.vue'),
            meta: { label: 'Edit' },
            redirect: { name: 'huddles.edit.general' },
            children: [
              {
                path: 'general',
                name: 'huddles.edit.general',
                component: () =>
                  import(
                    '@/views/Organization/children/Huddles/children/Edit/children/General/index.vue'
                  )
              },
              {
                path: 'members',
                name: 'huddles.edit.members',
                component: () =>
                  import(
                    '@/views/Organization/children/Huddles/children/Edit/children/Members/index.vue'
                  )
              },
              {
                path: 'schedule',
                name: 'huddles.edit.schedule',
                component: () =>
                  import(
                    '@/views/Organization/children/Huddles/children/Edit/children/Schedule/index.vue'
                  )
              },
              {
                path: 'purpose',
                name: 'huddles.edit.purpose',
                component: () =>
                  import(
                    '@/views/Organization/children/Huddles/children/Edit/children/Purpose/index.vue'
                  )
              },
              {
                path: 'misc',
                name: 'huddles.edit.misc',
                component: () =>
                  import(
                    '@/views/Organization/children/Huddles/children/Edit/children/Misc/index.vue'
                  )
              }
            ]
          }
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
            component: () =>
              import('@/views/Organization/children/OneOnOnes/children/List/index.vue')
          },
          {
            path: 'trash',
            name: 'one_on_ones.trash',
            component: () =>
              import('@/views/Organization/children/OneOnOnes/children/Trash/index.vue')
          },
          {
            path: 'create',
            name: 'one_on_ones.create',
            component: () =>
              import('@/views/Organization/children/OneOnOnes/children/Create/index.vue'),
            meta: { label: 'Create New' },
            redirect: { name: 'one_on_ones.create.general' },
            children: [
              {
                path: 'general',
                name: 'one_on_ones.create.general',
                component: () =>
                  import(
                    '@/views/Organization/children/OneOnOnes/children/Create/children/General/index.vue'
                  )
              },
              {
                path: 'schedule',
                name: 'one_on_ones.create.schedule',
                component: () =>
                  import(
                    '@/views/Organization/children/OneOnOnes/children/Create/children/Schedule/index.vue'
                  )
              },
              {
                path: 'macro',
                name: 'one_on_ones.create.macro',
                component: () =>
                  import(
                    '@/views/Organization/children/OneOnOnes/children/Create/children/Macro/index.vue'
                  )
              },
              {
                path: 'macro_timer',
                name: 'one_on_ones.create.macro_timer',
                component: () =>
                  import(
                    '@/views/Organization/children/OneOnOnes/children/Create/children/MacroTimer/index.vue'
                  )
              }
            ]
          },
          {
            path: 'edit/:one_on_one_id',
            name: 'one_on_ones.edit',
            component: () =>
              import('@/views/Organization/children/OneOnOnes/children/Edit/index.vue'),
            meta: { label: 'Edit' },
            redirect: { name: 'one_on_ones.edit.general' },
            children: [
              {
                path: 'general',
                name: 'one_on_ones.edit.general',
                component: () =>
                  import(
                    '@/views/Organization/children/OneOnOnes/children/Edit/children/General/index.vue'
                  )
              },
              {
                path: 'schedule',
                name: 'one_on_ones.edit.schedule',
                component: () =>
                  import(
                    '@/views/Organization/children/OneOnOnes/children/Edit/children/Schedule/index.vue'
                  )
              },
              {
                path: 'macro',
                name: 'one_on_ones.edit.macro',
                component: () =>
                  import(
                    '@/views/Organization/children/OneOnOnes/children/Edit/children/Macro/index.vue'
                  )
              },
              {
                path: 'macro_timer',
                name: 'one_on_ones.edit.macro_timer',
                component: () =>
                  import(
                    '@/views/Organization/children/OneOnOnes/children/Edit/children/MacroTimer/index.vue'
                  )
              }
            ]
          },
          {
            path: ':one_on_one_id/overview',
            name: 'one_on_one.overview',
            component: () =>
              import('@/views/Organization/children/OneOnOnes/children/Overview/index.vue')
          },

          {
            path: ':one_on_one_id/ai_powered',
            name: 'one_on_one.ai_powered',
            component: () =>
              import('@/views/Organization/children/OneOnOnes/children/AIPowered/index.vue'),
            redirect: { name: 'one_on_one.ai_powered.check_in' },
            children: [
              {
                path: 'check_in',
                name: 'one_on_one.ai_powered.check_in',
                component: () =>
                  import(
                    '@/views/Organization/children/OneOnOnes/children/AIPowered/children/CheckIn/index.vue'
                  )
              },
              {
                path: 'insights',
                name: 'one_on_one.ai_powered.insights',
                component: () =>
                  import(
                    '@/views/Organization/children/OneOnOnes/children/AIPowered/children/Insights/index.vue'
                  )
              },
              {
                path: 'wrap_up',
                name: 'one_on_one.ai_powered.wrap_up',
                component: () =>
                  import(
                    '@/views/Organization/children/OneOnOnes/children/AIPowered/children/WrapUp/index.vue'
                  )
              },
            ]
          },

          {
            path: ':one_on_one_id',
            name: 'one_on_one',
            component: () =>
              import('@/views/Organization/children/OneOnOnes/children/Detail/index.vue'),
            redirect: { name: 'one_on_one.main' },
            children: [
              {
                path: 'main',
                name: 'one_on_one.main',
                component: () =>
                  import(
                    '@/views/Organization/children/OneOnOnes/children/Detail/children/Main/index.vue'
                  )
              },
              {
                path: 'check_in',
                name: 'one_on_one.check_in',
                component: () =>
                  import(
                    '@/views/Organization/children/OneOnOnes/children/Detail/children/CheckIn/index.vue'
                  )
              },
              {
                path: 'okrxs',
                name: 'one_on_one.okrxs',
                component: () =>
                  import(
                    '@/views/Organization/children/OneOnOnes/children/Detail/children/Okrxs/index.vue'
                  )
              },
              {
                path: 'agendas',
                name: 'one_on_one.agendas',
                component: () =>
                  import(
                    '@/views/Organization/children/OneOnOnes/children/Detail/children/Agendas/index.vue'
                  )
              },
              {
                path: 'action_items',
                name: 'one_on_one.action_items',
                component: () =>
                  import(
                    '@/views/Organization/children/OneOnOnes/children/Detail/children/ActionItems/index.vue'
                  )
              },
              {
                path: 'task_priorities',
                name: 'one_on_one.task_priorities',
                component: () =>
                  import(
                    '@/views/Organization/children/OneOnOnes/children/Detail/children/TaskPriorities/index.vue'
                  )
              },
              {
                path: 'retrospective_stats',
                name: 'one_on_one.retrospective_stats',
                component: () =>
                  import(
                    '@/views/Organization/children/OneOnOnes/children/Detail/children/RetrospectiveStatistics/index.vue'
                  )
              },
              {
                path: 'one_on_one_coaching',
                name: 'one_on_one.coaching',
                component: () =>
                  import(
                    '@/views/Organization/children/OneOnOnes/children/Detail/children/Coaching/index.vue'
                  )
              },
              {
                path: 'one_on_one_histories',
                name: 'one_on_one.histories',
                component: () =>
                  import(
                    '@/views/Organization/children/OneOnOnes/children/Detail/children/Histories/index.vue'
                  )
              },
              {
                path: 'teramind',
                name: 'one_on_one.teramind',
                component: () =>
                  import(
                    '@/views/Organization/children/OneOnOnes/children/Detail/children/Teramind/index.vue'
                  )
              },
              {
                path: 'frameworks',
                name: 'one_on_one.frameworks',
                component: () =>
                  import(
                    '@/views/Organization/children/OneOnOnes/children/Detail/children/Frameworks/index.vue'
                  ),
                redirect: { name: 'one_on_one.frameworks.list' },
                children: [
                  {
                    path: 'list',
                    name: 'one_on_one.frameworks.list',
                    component: () =>
                      import(
                        '@/views/Organization/children/OneOnOnes/children/Detail/children/Frameworks/children/List/index.vue'
                      )
                  },
                  {
                    path: ':framework_id',
                    name: 'one_on_one.frameworks.detail',
                    component: () =>
                      import(
                        '@/views/Organization/children/OneOnOnes/children/Detail/children/Frameworks/children/Detail/index.vue'
                      )
                  }
                ]
              },
              {
                path: 'export_preview',
                name: 'one_on_one.export_preview',
                component: () =>
                  import(
                    '@/views/Organization/children/OneOnOnes/children/Detail/children/Export/index.vue'
                  )
              },
              // {
              //   path: 'powerhour',
              //   name: 'one_on_one.powerhour',
              //   component: () =>
              //     import(
              //       '@/views/Organization/children/OneOnOnes/children/Detail/children/Powerhour/index.vue'
              //     )
              // },
              {
                path: 'deep_work_zone',
                name: 'one_on_one.deep_work_zone',
                component: () =>
                  import(
                    '@/views/Organization/children/OneOnOnes/children/Detail/children/DeepWorkZone/index.vue'
                  )
              },
              {
                path: 'linkedin_learning',
                name: 'one_on_one.linkedin_learning',
                component: () =>
                  import(
                    '@/views/Organization/children/OneOnOnes/children/Detail/children/LinkedinLearning/index.vue'
                  )
              },
            ]
          }
        ]
      },
      {
        path: 'win_win_reports',
        name: 'win_win_reports',
        meta: { label: 'WIN:WIN Agreements' },
        component: () => import('@/views/Organization/children/WinWinReports/index.vue'),
        redirect: { name: 'win_win_reports.list' },
        children: [
          {
            path: 'list',
            name: 'win_win_reports.list',
            component: () =>
              import('@/views/Organization/children/WinWinReports/children/List/index.vue')
          },
          {
            path: 'trash',
            name: 'win_win_reports.trash',
            component: () =>
              import('@/views/Organization/children/WinWinReports/children/Trash/index.vue')
          },
          {
            path: 'create',
            name: 'win_win_reports.create',
            component: () =>
              import('@/views/Organization/children/WinWinReports/children/Create/index.vue'),
            meta: { label: 'Create New' },
            redirect: { name: 'win_win_reports.create.general' },
            children: [
              {
                path: 'overview',
                name: 'win_win_reports.create.general',
                component: () =>
                  import(
                    '@/views/Organization/children/WinWinReports/children/Create/General/index.vue'
                  )
              },
              {
                path: 'schedule',
                name: 'win_win_reports.create.schedule',
                component: () =>
                  import(
                    '@/views/Organization/children/WinWinReports/children/Create/Schedule/index.vue'
                  )
              },
              {
                path: 'feedback_forms',
                name: 'win_win_reports.create.feedback_forms',
                component: () =>
                  import(
                    '@/views/Organization/children/WinWinReports/children/Create/FeedbackForms/index.vue'
                  )
              },
              {
                path: 'components',
                name: 'win_win_reports.create.components',
                component: () =>
                  import(
                    '@/views/Organization/children/WinWinReports/children/Create/Components/index.vue'
                  )
              }
            ]
          },
          {
            path: 'edit/:win_win_report_id',
            name: 'win_win_reports.edit',
            component: () =>
              import('@/views/Organization/children/WinWinReports/children/Edit/index.vue'),
            meta: { label: 'Edit' },
            redirect: { name: 'win_win_reports.edit.general' },
            children: [
              {
                path: 'overview',
                name: 'win_win_reports.edit.general',
                component: () =>
                  import(
                    '@/views/Organization/children/WinWinReports/children/Edit/General/index.vue'
                  )
              },
              {
                path: 'schedule',
                name: 'win_win_reports.edit.schedule',
                component: () =>
                  import(
                    '@/views/Organization/children/WinWinReports/children/Edit/Schedule/index.vue'
                  )
              },
              {
                path: 'feedback_forms',
                name: 'win_win_reports.edit.feedback_forms',
                component: () =>
                  import(
                    '@/views/Organization/children/WinWinReports/children/Edit/FeedbackForms/index.vue'
                  )
              },
              {
                path: 'components',
                name: 'win_win_reports.edit.components',
                component: () =>
                  import(
                    '@/views/Organization/children/WinWinReports/children/Edit/Components/index.vue'
                  )
              }
            ]
          },
          {
            path: ':win_win_report_id',
            name: 'win_win_report',
            component: () =>
              import('@/views/Organization/children/WinWinReports/children/Detail/index.vue'),
            redirect: { name: 'win_win_report.huddle_statistics' },
            meta: { label: 'Detail' },
            children: [
              {
                path: 'huddle_statistics',
                name: 'win_win_report.huddle_statistics',
                component: () =>
                  import(
                    '@/views/Organization/children/WinWinReports/children/Detail/children/HuddleStatistics/index.vue'
                  )
              },
              {
                path: 'okrx',
                name: 'win_win_report.okrx',
                component: () =>
                  import(
                    '@/views/Organization/children/WinWinReports/children/Detail/children/Okrx/index.vue'
                  )
              },
              {
                path: 'tsd_feedback',
                name: 'win_win_report.tsd_feedback',
                component: () =>
                  import(
                    '@/views/Organization/children/WinWinReports/children/Detail/children/TsdFeedback/index.vue'
                  ),
                redirect: { name: 'win_win_report.tsd_feedback.forms' },
                children: [
                  {
                    path: 'ai_summary',
                    name: 'win_win_report.tsd_feedback.ai_summary',
                    component: () =>
                      import(
                        '@/views/Organization/children/WinWinReports/children/Detail/children/TsdFeedback/children/AISummary/index.vue'
                      )
                  },
                  {
                    path: 'forms',
                    name: 'win_win_report.tsd_feedback.forms',
                    component: () =>
                      import(
                        '@/views/Organization/children/WinWinReports/children/Detail/children/TsdFeedback/children/Forms/index.vue'
                      )
                  },
                  {
                    path: 'client_feedback',
                    name: 'win_win_report.tsd_feedback.client_feedback',
                    component: () =>
                      import(
                        '@/views/Organization/children/WinWinReports/children/Detail/children/TsdFeedback/children/ClientFeedback/index.vue'
                      )
                  },
                  {
                    path: 'core_value_ratings',
                    name: 'win_win_report.tsd_feedback.core_value_ratings',
                    component: () =>
                      import(
                        '@/views/Organization/children/WinWinReports/children/Detail/children/TsdFeedback/children/CoreValueRating/index.vue'
                      )
                  }
                ]
              },
              {
                path: 'action_items',
                name: 'win_win_report.action_items',
                component: () =>
                  import(
                    '@/views/Organization/children/WinWinReports/children/Detail/children/ActionItems/index.vue'
                  )
              },
              {
                path: 'designed_future',
                name: 'win_win_report.designed_future',
                component: () =>
                  import(
                    '@/views/Organization/children/WinWinReports/children/Detail/children/DesignedFuture/index.vue'
                  )
              },
              {
                path: 'retrospective_stats',
                name: 'win_win_report.retrospective_stats',
                component: () =>
                  import(
                    '@/views/Organization/children/WinWinReports/children/Detail/children/RetrospectiveStatistics/index.vue'
                  )
              },
              {
                path: 'one_on_one_stats',
                name: 'win_win_report.one_on_one_stats',
                component: () =>
                  import(
                    '@/views/Organization/children/WinWinReports/children/Detail/children/OneOnOneStatistics/index.vue'
                  ),
                children: [
                  {
                    path: ':one_on_one_id/logs',
                    name: 'win_win_reports.one_on_one_stats.logs',
                    component: () =>
                      import(
                        '@/views/Organization/children/WinWinReports/children/Detail/children/OneOnOneStatistics/components/Logs/index.vue'
                      )
                  }
                ]
              },
              {
                path: 'signature',
                name: 'win_win_report.signature',
                component: () =>
                  import(
                    '@/views/Organization/children/WinWinReports/children/Detail/children/Signature/index.vue'
                  ),
                meta: { label: 'Complete' }
              },
              {
                path: 'complete',
                name: 'win_win_report.complete',
                component: () =>
                  import(
                    '@/views/Organization/children/WinWinReports/children/Detail/children/Complete/index.vue'
                  ),
                meta: { label: 'Complete' },
                redirect: { name: 'win_win_report.complete.general' },
                children: [
                  {
                    path: 'overview',
                    name: 'win_win_report.complete.general',
                    component: () =>
                      import(
                        '@/views/Organization/children/WinWinReports/children/Create/General/index.vue'
                      )
                  },
                  {
                    path: 'schedule',
                    name: 'win_win_report.complete.schedule',
                    component: () =>
                      import(
                        '@/views/Organization/children/WinWinReports/children/Create/Schedule/index.vue'
                      )
                  },
                  {
                    path: 'feedback_forms',
                    name: 'win_win_report.complete.feedback_forms',
                    component: () =>
                      import(
                        '@/views/Organization/children/WinWinReports/children/Create/FeedbackForms/index.vue'
                      )
                  },
                  {
                    path: 'components',
                    name: 'win_win_report.complete.components',
                    component: () =>
                      import(
                        '@/views/Organization/children/WinWinReports/children/Create/Components/index.vue'
                      )
                  }
                ]
              },
              {
                path: 'history',
                name: 'win_win_report.history',
                component: () =>
                  import(
                    '@/views/Organization/children/WinWinReports/children/Detail/children/History/index.vue'
                  )
              },
              {
                path: 'teramind',
                name: 'win_win_report.teramind',
                component: () =>
                  import(
                    '@/views/Organization/children/WinWinReports/children/Detail/children/Teramind/index.vue'
                  )
              },
              {
                path: 'export_preview',
                name: 'win_win_report.export_preview',
                component: () =>
                  import(
                    '@/views/Organization/children/WinWinReports/children/Detail/children/Export/index.vue'
                  )
              }
            ]
          }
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
            component: () =>
              import('@/views/Organization/children/Retrospectives/children/List/index.vue')
          },
          {
            path: 'trash',
            name: 'retrospectives.trash',
            component: () =>
              import('@/views/Organization/children/Retrospectives/children/Trash/index.vue')
          },
          {
            path: 'create',
            name: 'retrospectives.create',
            component: () =>
              import('@/views/Organization/children/Retrospectives/children/Create/index.vue'),
            redirect: { name: 'retrospectives.create.general' },
            meta: { label: 'Create New' },
            children: [
              {
                path: 'general',
                name: 'retrospectives.create.general',
                component: () =>
                  import(
                    '@/views/Organization/children/Retrospectives/children/Create/General/index.vue'
                  )
              },
              {
                path: 'participants',
                name: 'retrospectives.create.participants',
                component: () =>
                  import(
                    '@/views/Organization/children/Retrospectives/children/Create/Participants/index.vue'
                  )
              },
              {
                path: 'retro_format',
                name: 'retrospectives.create.retro_format',
                component: () =>
                  import(
                    '@/views/Organization/children/Retrospectives/children/Create/RetroFormat/index.vue'
                  )
              },
              {
                path: 'misc',
                name: 'retrospectives.create.misc',
                component: () =>
                  import(
                    '@/views/Organization/children/Retrospectives/children/Create/Misc/index.vue'
                  )
              }
            ]
          },
          {
            path: 'edit/:retrospective_id',
            name: 'retrospectives.edit',
            component: () =>
              import('@/views/Organization/children/Retrospectives/children/Edit/index.vue'),
            redirect: { name: 'retrospectives.edit.general' },
            meta: { label: 'Edit' },
            children: [
              {
                path: 'general',
                name: 'retrospectives.edit.general',
                component: () =>
                  import(
                    '@/views/Organization/children/Retrospectives/children/Edit/General/index.vue'
                  )
              },
              {
                path: 'participants',
                name: 'retrospectives.edit.participants',
                component: () =>
                  import(
                    '@/views/Organization/children/Retrospectives/children/Edit/Participants/index.vue'
                  )
              },
              {
                path: 'retro_format',
                name: 'retrospectives.edit.retro_format',
                component: () =>
                  import(
                    '@/views/Organization/children/Retrospectives/children/Edit/RetroFormat/index.vue'
                  )
              },
              {
                path: 'misc',
                name: 'retrospectives.edit.misc',
                component: () =>
                  import(
                    '@/views/Organization/children/Retrospectives/children/Edit/Misc/index.vue'
                  )
              }
            ]
          },
          {
            path: ':retrospective_id/overview',
            name: 'retrospective.overview',
            component: () =>
              import('@/views/Organization/children/Retrospectives/children/Overview/index.vue'),
            redirect: { name: 'retrospective.overview.main' },
            children: [
              {
                path: '',
                name: 'retrospective.overview.main',
                component: () =>
                  import(
                    '@/views/Organization/children/Retrospectives/children/Overview/children/Main/index.vue'
                  )
              },
              {
                path: 'start_retro',
                name: 'retrospective.overview.start_retro',
                component: () =>
                  import(
                    '@/views/Organization/children/Retrospectives/children/Overview/children/StartRetro/index.vue'
                  )
              },
            ]
          },
          {
            path: ':retrospective_id',
            name: 'retrospective',
            component: () =>
              import('@/views/Organization/children/Retrospectives/children/Detail/index.vue'),
            redirect: { name: 'retrospective.introduction' },
            children: [
              {
                path: 'introduction',
                name: 'retrospective.introduction',
                component: () =>
                  import(
                    '@/views/Organization/children/Retrospectives/children/Detail/children/Introduction/index.vue'
                  )
              },
              {
                path: 'entries',
                name: 'retrospective.entries',
                component: () =>
                  import(
                    '@/views/Organization/children/Retrospectives/children/Detail/children/RetroEntries/index.vue'
                  )
              },
              {
                path: 'voting',
                name: 'retrospective.voting',
                component: () =>
                  import(
                    '@/views/Organization/children/Retrospectives/children/Detail/children/Voting/index.vue'
                  )
              },
              {
                path: 'action_items',
                name: 'retrospective.action_items',
                component: () =>
                  import(
                    '@/views/Organization/children/Retrospectives/children/Detail/children/ActionItems/index.vue'
                  )
              }
            ]
          }
        ]
      },
      {
        path: 'goal-canvas',
        name: 'goal-canvas',
        component: () => import('@/views/Organization/children/GoalCanvas/index.vue'),
        redirect: { name: 'goal.teams' },
        children: [
          {
            path: 'teams',
            name: 'goal.teams',
            component: () =>
              import('@/views/Organization/children/GoalCanvas/children/TeamsCanvas/index.vue')
          }
        ]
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
            component: () =>
              import('@/views/Organization/children/TeamMembers/children/List/index.vue')
          },

          {
            path: ':member_id',
            name: 'member',
            component: () =>
              import('@/views/Organization/children/TeamMembers/children/Detail/index.vue'),
            redirect: { name: 'member.profile' },
            children: [
              {
                path: 'profile',
                name: 'member.profile',
                component: () =>
                  import(
                    '@/views/Organization/children/TeamMembers/children/Detail/children/Profile/index.vue'
                  )
              },
              {
                path: 'scoreboard',
                name: 'member.scoreboard',
                component: () =>
                  import(
                    '@/views/Organization/children/TeamMembers/children/Detail/children/Okrx/index.vue'
                  )
              },
              {
                path: 'employment',
                name: 'member.employment',
                component: () =>
                  import(
                    '@/views/Organization/children/TeamMembers/children/Detail/children/Employment/index.vue'
                  ),
                redirect: { name: 'member.employment.general' },
                children: [
                  {
                    path: 'general',
                    name: 'member.employment.general',
                    component: () =>
                      import(
                        '@/views/Organization/children/TeamMembers/children/Detail/children/Employment/children/General/index.vue'
                      )
                  },
                  {
                    path: 'dependents',
                    name: 'member.employment.dependents',
                    component: () =>
                      import(
                        '@/views/Organization/children/TeamMembers/children/Detail/children/Employment/children/Dependents/index.vue'
                      )
                  },
                  {
                    path: 'compensation_and_benefits',
                    name: 'member.employment.compensation_and_benefits',
                    component: () =>
                      import(
                        '@/views/Organization/children/TeamMembers/children/Detail/children/Employment/children/CompensationAndBenefits/index.vue'
                      )
                  },
                  {
                    path: 'requirements',
                    name: 'member.employment.requirements',
                    component: () =>
                      import(
                        '@/views/Organization/children/TeamMembers/children/Detail/children/Employment/children/Requirements/index.vue'
                      )
                  },
                  {
                    path: 'offboarding',
                    name: 'member.employment.offboarding',
                    component: () =>
                      import(
                        '@/views/Organization/children/TeamMembers/children/Detail/children/Employment/children/Offboarding/index.vue'
                      )
                  },
                  {
                    path: 'performance_record',
                    name: 'member.employment.performance_record',
                    component: () =>
                      import(
                        '@/views/Organization/children/TeamMembers/children/Detail/children/Employment/children/PerformanceRecord/index.vue'
                      )
                  }
                ]
              },
              {
                path: 'preferences',
                name: 'member.preferences',
                component: () =>
                  import(
                    '@/views/Organization/children/TeamMembers/children/Detail/children/Preferences/index.vue'
                  )
              }
            ]
          }
        ]
      },
      {
        path: 'report_outs',
        name: 'report_outs',
        meta: { label: 'Report Outs' },
        component: () => import('@/views/Organization/children/ReportOuts/index.vue'),
        redirect: { name: 'report_outs.list' },
        children: [
          {
            path: 'list',
            name: 'report_outs.list',
            component: () =>
              import('@/views/Organization/children/ReportOuts/children/List/index.vue')
          },
          {
            path: 'trash',
            name: 'report_outs.trash',
            component: () =>
              import('@/views/Organization/children/ReportOuts/children/Trash/index.vue')
          },
          {
            path: ':report_out_id',
            name: 'report_out',
            component: () =>
              import('@/views/Organization/children/ReportOuts/children/Detail/index.vue'),
            redirect: { name: 'report_outs.wins' },
            children: [
              {
                path: 'wins',
                name: 'report_outs.wins',
                component: () =>
                  import(
                    '@/views/Organization/children/ReportOuts/children/Detail/children/Wins/index.vue'
                  )
              },
              {
                path: 'okrxs',
                name: 'report_outs.okrxs',
                component: () =>
                  import(
                    '@/views/Organization/children/ReportOuts/children/Detail/children/Okrxs/index.vue'
                  )
              },
              {
                path: 'kpis',
                name: 'report_outs.kpis',
                component: () =>
                  import(
                    '@/views/Organization/children/ReportOuts/children/Detail/children/Kpis/index.vue'
                  )
              }
            ]
          },
          {
            path: 'create',
            name: 'report_outs.create',
            component: () =>
              import('@/views/Organization/children/ReportOuts/children/Create/index.vue'),
            meta: { label: 'Create New' },
            redirect: { name: 'report_outs.create.general' },
            children: [
              {
                path: 'general',
                name: 'report_outs.create.general',
                component: () =>
                  import(
                    '@/views/Organization/children/ReportOuts/children/Create/children/General/index.vue'
                  )
              },
              {
                path: 'reporting_groups',
                name: 'report_outs.create.reporting_groups',
                component: () =>
                  import(
                    '@/views/Organization/children/ReportOuts/children/Create/children/ReportingGroup/index.vue'
                  )
              },
              {
                path: 'collaborators',
                name: 'report_outs.create.collaborators',
                component: () =>
                  import(
                    '@/views/Organization/children/ReportOuts/children/Create/children/Collaborators/index.vue'
                  )
              }
            ]
          },
          {
            path: 'edit/:report_out_id',
            name: 'report_outs.edit',
            component: () =>
              import('@/views/Organization/children/ReportOuts/children/Edit/index.vue'),
            meta: { label: 'Edit' },
            redirect: { name: 'report_outs.edit.general' },
            children: [
              {
                path: 'general',
                name: 'report_outs.edit.general',
                component: () =>
                  import(
                    '@/views/Organization/children/ReportOuts/children/Edit/children/General/index.vue'
                  )
              },
              {
                path: 'reporting_groups',
                name: 'report_outs.edit.reporting_groups',
                component: () =>
                  import(
                    '@/views/Organization/children/ReportOuts/children/Edit/children/ReportingGroup/index.vue'
                  )
              },
              {
                path: 'collaborators',
                name: 'report_outs.edit.collaborators',
                component: () =>
                  import(
                    '@/views/Organization/children/ReportOuts/children/Edit/children/Collaborators/index.vue'
                  )
              }
            ]
          }
        ]
      },

      {
        path: 'reporting',
        name: 'reporting',
        meta: { label: 'Reports' },
        component: () => import('@/views/Organization/children/Reports/index.vue'),
        children: [
          {
            path: 'huddle',
            name: 'reporting.huddle',
            meta: { label: 'Huddle' },
            component: () =>
              import(
                '@/views/Organization/children/Reports/children/Huddles/children/List/index.vue'
              )
          },
          {
            path: 'one_on_one',
            name: 'reporting.one_on_one',
            meta: { label: '1:1s' },
            component: () =>
              import('@/views/Organization/children/Reports/children/OneOnOnes/List/index.vue'),

            children: [
              {
                path: ':one_on_one_id/logs',
                name: 'reporting.one_on_one.logs',
                component: () =>
                  import(
                    '@/views/Organization/children/Reports/children/OneOnOnes/List/components/Logs/index.vue'
                  )
              }
            ]
          },
          {
            path: 'win_win',
            name: 'reporting.win_win',
            meta: { label: 'Win:Wins' },
            component: () =>
              import('@/views/Organization/children/Reports/children/WinWins/List/index.vue')
          },
          {
            path: 'retrospective',
            name: 'reporting.retrospective',
            meta: { label: 'Retrospectives' },
            component: () =>
              import('@/views/Organization/children/Reports/children/Retrospectives/List/index.vue')
          },
          {
            path: 'scoreboard_activity',
            name: 'reporting.scoreboard_activity',
            meta: { label: 'Scoreboard Activity' },
            component: () =>
              import('@/views/Organization/children/Reports/children/ScoreboardActivities/List/index.vue'),

            children: [
              {
                path: ':okrx_id/logs',
                name: 'reporting.scoreboard_activity.logs',
                component: () =>
                  import(
                    '@/views/Organization/children/Reports/children/ScoreboardActivities/List/components/Logs/index.vue'
                  )
              }
            ]
          }
        ]
      },
      {
        path: 'feedback',
        name: 'feedback',
        meta: { label: 'Feedback & Bugs' },
        component: () => import('@/views/Organization/children/Feedback/index.vue')
      },
      {
        path: 'settings',
        meta: { label: 'Settings' },
        name: 'settings',
        component: () => import('@/views/Organization/children/Settings/index.vue'),
        redirect: { name: 'settings.general' },
        children: [
          {
            path: 'general',
            name: 'settings.general',
            meta: { label: 'General' },
            component: () =>
              import('@/views/Organization/children/Settings/children/General/index.vue')
          },
          {
            path: 'other_apps_navigation',
            name: 'settings.other_apps_navigation',
            meta: { label: 'Other Apps Navigation' },
            component: () =>
              import('@/views/Organization/children/Settings/children/OtherAppsNavigation/index.vue')
          },
          {
            path: 'macro_instructions',
            name: 'settings.macro_instructions',
            meta: { label: 'Macro Instructions' },
            redirect: { name: 'settings.macro_instructions.list' },
            component: () =>
              import('@/views/Organization/children/Settings/children/MacroInstructions/index.vue'),
            children: [
              {
                path: 'list',
                name: 'settings.macro_instructions.list',
                component: () =>
                  import(
                    '@/views/Organization/children/Settings/children/MacroInstructions/children/List/index.vue'
                  )
              },
              {
                path: 'tsd_feedback',
                name: 'settings.macro_instructions.tsd_feedback',
                component: () =>
                  import(
                    '@/views/Organization/children/Settings/children/MacroInstructions/children/TsdFeedback/index.vue'
                  )
              },
              {
                path: 'macros',
                name: 'settings.macro_instructions.macros',
                component: () =>
                  import(
                    '@/views/Organization/children/Settings/children/MacroInstructions/children/Macro/index.vue'
                  )
              }
            ]
          },
          {
            path: 'reels',
            name: 'settings.reels',
            meta: { label: 'Video Reels' },
            component: () =>
              import('@/views/Organization/children/Settings/children/Reels/index.vue')
          },
          {
            path: 'roles',
            name: 'settings.roles',
            meta: { label: 'Roles and Permissions' },
            component: () =>
              import('@/views/Organization/children/Settings/children/Roles/index.vue')
          },
          {
            path: 'integration',
            name: 'settings.integration',
            meta: { label: 'Integration' },
            component: () =>
              import('@/views/Organization/children/Settings/children/Integration/index.vue')
          },
          {
            path: 'frameworks',
            name: 'settings.frameworks',
            component: () =>
              import('@/views/Organization/children/Settings/children/Frameworks/index.vue'),
            redirect: { name: 'settings.frameworks.list' },
            children: [
              {
                path: 'list',
                name: 'settings.frameworks.list',
                meta: { label: 'Frameworks' },
                component: () =>
                  import(
                    '@/views/Organization/children/Settings/children/Frameworks/children/List/index.vue'
                  )
              },
              {
                path: ':framework_id',
                name: 'settings.frameworks.detail',
                component: () =>
                  import(
                    '@/views/Organization/children/Settings/children/Frameworks/children/Detail/index.vue'
                  )
              }
            ]
          },
          {
            path: 'ai_usage',
            name: 'settings.ai_usage',
            meta: { label: 'AI Usage' },
            component: () =>
              import('@/views/Organization/children/Settings/children/AiUsage/index.vue')
          },
          {
            path: 'department',
            name: 'settings.department',
            meta: { label: 'Department' },
            component: () =>
              import('@/views/Organization/children/Settings/children/Department/index.vue')
          },
        ]
      },
      {
        path: 'help-guide',
        name: 'help_guide',
        meta: { label: 'Help Guide' },
        component: () => import('@/views/Organization/children/HelpGuide/index.vue'),
        redirect: { name: 'help_guide.article' },
        children: [
          {
            path: ':article_slug?',
            name: 'help_guide.article',
            component: () =>
              import(
                '@/views/Organization/children/HelpGuide/components/ArticleContent.vue'
              )
          }
        ]
      },

      {
        path: 'win_win_report_tsd_feedback_form/:win_win_report_id/:tsd_feedback_form_id',
        name: 'tsd_feedback_form',
        component: () =>
          import('@/views/Organization/children/WinWinReportTsdFeedbackForm/index.vue'),
        redirect: { name: 'tsd_feedback_form.forms' },
        children: [
          {
            path: 'forms',
            name: 'tsd_feedback_form.forms',
            component: () =>
              import(
                '@/views/Organization/children/WinWinReportTsdFeedbackForm/children/FeedbackForms/index.vue'
              )
          },
          {
            path: 'value_ratings',
            name: 'tsd_feedback_form.value_ratings',
            component: () =>
              import(
                '@/views/Organization/children/WinWinReportTsdFeedbackForm/children/ValueRatings/index.vue'
              )
          }
        ]
      }
    ]
  },
  {
    path: '/win_win_client_pocs/:uuid/feedback',
    name: 'client_poc_tsd_feedback_form',
    component: () => import('@/views/WinWinReportClientPocTsdFeedbackForm/index.vue'),
    redirect: { name: 'client_poc_tsd_feedback_form.forms' },
    children: [
      {
        path: 'forms',
        name: 'client_poc_tsd_feedback_form.forms',
        component: () =>
          import('@/views/WinWinReportClientPocTsdFeedbackForm/children/FeedbackForms/index.vue')
      },
      {
        path: 'value_ratings',
        name: 'client_poc_tsd_feedback_form.value_ratings',
        component: () =>
          import('@/views/WinWinReportClientPocTsdFeedbackForm/children/ValueRatings/index.vue')
      }
    ]
  },
  {
    path: '/clients/:identifier/:pathMatch(.*)*',
    name: 'legacy-client-redirect',
    component: () => import('@/views/LegacyClientRedirect.vue')
  },
  {
    path: '/invitation/:user/:organization',
    name: 'invitation',
    component: () => import('@/views/Auth/Verification/index.vue')
  },
  {
    path: '/no-active-subscription/:uuid',
    name: 'no-active-subscription',
    component: () => import('@/views/NoActiveSubscription.vue')
  },
  {
    path: '/no-product-access/:uuid',
    name: 'no-product-access',
    component: () => import('@/views/NoProductAccess.vue')
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/PageNotFound.vue')
  }
]
