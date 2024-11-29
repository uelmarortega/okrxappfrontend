export default [
  {
    name: 'Huddles',
    description: 'Allow to access huddles (This will only include huddles they are a member of).',
    permission: 'Huddles.view-own',
    sub_permissions: [
      {
        name: 'Allow to view all huddles',
        permission: 'Huddles.view-all'
      },
      {
        name: 'Allow to create huddles',
        permission: 'Huddles.create'
      },
      {
        name: 'Allow to update own huddles',
        permission: 'Huddles.update-own',
        sub_permissions: [
          {
            name: 'Allow to update any huddle',
            permission: 'Huddles.update-all'
          }
        ]
      },
      {
        name: 'Allow to delete own huddle',
        permission: 'Huddles.delete-own',
        sub_permissions: [
          {
            name: 'Allow to delete any huddle',
            permission: 'Huddles.delete-all'
          }
        ]
      }
    ]
  },
  {
    name: '1:1 Meetings',
    description:
      'Allow to access 1:1 Meetings (This will only include huddles they are a member of).',
    permission: '1:1 Meetings.view-own',
    sub_permissions: [
      {
        name: 'Allow to view all 1:1 Meeting',
        permission: '1:1 Meetings.view-all'
      },
      {
        name: 'Allow to create 1:1 Meeting',
        permission: '1:1 Meetings.create'
      },
      {
        name: 'Allow to update own 1:1 Meeting',
        permission: '1:1 Meetings.update-own',
        sub_permissions: [
          {
            name: 'Allow to update any 1:1 Meeting',
            permission: '1:1 Meetings.update-all'
          }
        ]
      },
      {
        name: 'Allow to delete own 1:1 Meeting',
        permission: '1:1 Meetings.delete-own',
        sub_permissions: [
          {
            name: 'Allow to delete any 1:1 Meeting',
            permission: '1:1 Meetings.delete-all'
          }
        ]
      }
    ]
  },
  {
    name: 'WIN:WIN Reports',
    description:
      'Allow to access WIN:WIN Reports (This will only include huddles they are a member of).',
    permission: 'WIN:WIN Reports.view-own',
    sub_permissions: [
      {
        name: 'Allow to view all WIN:WIN Reports',
        permission: 'WIN:WIN Reports.view-all'
      },
      {
        name: 'Allow to create WIN:WIN Reports',
        permission: 'WIN:WIN Reports.create'
      },
      {
        name: 'Allow to update own WIN:WIN Reports',
        permission: 'WIN:WIN Reports.update-own',
        sub_permissions: [
          {
            name: 'Allow to update any WIN:WIN Reports',
            permission: 'WIN:WIN Reports.update-all'
          }
        ]
      },
      {
        name: 'Allow to delete own WIN:WIN Reports',
        permission: 'WIN:WIN Reports.delete-own',
        sub_permissions: [
          {
            name: 'Allow to delete any WIN:WIN Reports',
            permission: 'WIN:WIN Reports.delete-all'
          }
        ]
      }
    ]
  },
  {
    name: 'Retrospectives',
    description:
      'Allow to access Retrospectives (This will only include huddles they are a member of).',
    permission: 'Retrospectives.view-own',
    sub_permissions: [
      {
        name: 'Allow to view all Retrospectives',
        permission: 'Retrospectives.view-all'
      },
      {
        name: 'Allow to create Retrospectives',
        permission: 'Retrospectives.create'
      },
      {
        name: 'Allow to update own Retrospectives',
        permission: 'Retrospectives.update-own',
        sub_permissions: [
          {
            name: 'Allow to update any Retrospectives',
            permission: 'Retrospectives.update-all'
          }
        ]
      },
      {
        name: 'Allow to delete own Retrospectives',
        permission: 'Retrospectives.delete-own',
        sub_permissions: [
          {
            name: 'Allow to delete any Retrospectives',
            permission: 'Retrospectives.delete-all'
          }
        ]
      }
    ]
  },
  {
    name: 'Goal Canvas',
    description: 'Allow to view the Goal Canvas',
    permission: 'Goal Canvas.view-all',
    sub_permissions: [
      {
        name: 'Allow to manage Goal Canvas',
        permission: 'Goal Canvas.manage'
      }
    ]
  },
  {
    name: 'OKRx Scoreboards',
    description: 'Allow to manage all OKRx Scoreboards',
    permission: 'OKRx Scoreboards.manage-all',
  },
  {
    name: 'KPI',
    description: 'Allow to manage all KPIs',
    permission: 'Kpi.manage-all',
  },
  {
    name: 'Team Members',
    description: 'Allow to view all team members',
    permission: 'Team Members.view-all',
    expanded: true,
    sub_permissions: [
      {
        name: 'Allow to add team members',
        permission: 'Team Members.create'
      },
      {
        name: 'Allow to view own user information',
        permission: 'Team Members.view-own',
        sub_permissions: [
          {
            name: 'Allow to update own user information',
            permission: 'Team Members.update-own',
            sub_permissions: [
              {
                name: 'Allow to update all team members',
                permission: 'Team Members.update-all'
              }
            ]
          }
        ]
      }
    ]
  },
  {
    name: 'Report Outs',
    description:
      'Allow to access Report Outs (This will only include huddles they are a member of).',
    permission: 'Report Outs.view-own',
    sub_permissions: [
      {
        name: 'Allow to view all Report Outs',
        permission: 'Report Outs.view-all'
      },
      {
        name: 'Allow to create Report Outs',
        permission: 'Report Outs.create'
      },
      {
        name: 'Allow to update own Report Outs',
        permission: 'Report Outs.update-own',
        sub_permissions: [
          {
            name: 'Allow to update any Report Outs',
            permission: 'Report Outs.update-all'
          }
        ]
      },
      {
        name: 'Allow to delete own Report Outs',
        permission: 'Report Outs.delete-own',
        sub_permissions: [
          {
            name: 'Allow to delete any Report Outs',
            permission: 'Report Outs.delete-all'
          }
        ]
      }
    ]
  },
  {
    name: 'Huddle Reports',
    description: 'Allow to access Huddle Reports.',
    permission: 'Reports.view-huddle-reports'
  },
  {
    name: '1:1 Meeting Reports',
    description: 'Allow to access 1:1 Meeting Reports',
    permission: 'Reports.view-1on1-reports'
  },
  {
    name: 'Win:Win Reports',
    description: 'Allow to access Win:Win Reports',
    permission: 'Reports.view-win:win-reports'
  },
  {
    name: 'Login Reports',
    description: 'Allow to access Login Reports',
    permission: 'Reports.view-login-reports'
  },
  {
    name: 'Retrospective Reports',
    description: 'Allow to access Retrospective Meeting Reports',
    permission: 'Reports.view-retrospective-reports'
  },
  {
    name: 'User Scoreboard Activity Reports',
    description: 'Allow to access User Scoreboard Activity Reports',
    permission: 'Reports.view-scoreboard-activity-reports'
  },
]
