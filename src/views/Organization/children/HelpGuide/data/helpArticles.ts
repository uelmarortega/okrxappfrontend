export interface HelpScreenshot {
  src: string
  alt: string
  caption?: string
}

export interface HelpArticle {
  slug: string
  title: string
  category: string
  routePath?: string
  description: string
  body: string
  screenshots: HelpScreenshot[]
  requiredPermission?: string
  goTeamOnly?: boolean
}

export interface HelpCategory {
  key: string
  label: string
  articles: HelpArticle[]
}

export const helpCategories: HelpCategory[] = [
  {
    key: 'getting_started',
    label: 'Getting Started',
    articles: [
      {
        slug: 'dashboard',
        title: 'Dashboard',
        category: 'getting_started',
        routePath: '/dashboard',
        description:
          'Your personalized home screen with draggable, configurable widgets for scoreboards, upcoming activities, attendance tracking, task priorities, and WIN:WIN agreements.',
        body: `
          <p>The Dashboard is the first screen you see after logging in. It uses a flexible grid layout where you can drag, reorder, show, hide, and add widgets across configurable columns. Your layout preferences are saved automatically so you always return to your personalized view.</p>

          <h3>Layout Controls</h3>
          <ul>
            <li><strong>Layout Options</strong> — Choose between 1, 2, 3, or 4-column presets to organize your workspace.</li>
            <li><strong>Widget Options</strong> — Toggle individual widgets on or off, or add new widgets to any column.</li>
            <li><strong>Reset Layout</strong> — Revert to the default 3-column layout if you want to start fresh.</li>
            <li><strong>Drag &amp; Drop</strong> — Reorder widgets within and across columns by dragging them.</li>
          </ul>

          <h3>Available Widgets</h3>
          <ul>
            <li><strong>OKRx Scoreboards</strong> — View your personal scoreboards, your team's combined scoreboards, or all scoreboards across the organization (for leaders). Includes date range filters, individual and team panels, and top-level goal views for admins.</li>
            <li><strong>Upcoming Activities</strong> — A calendar-style list showing your next scheduled huddles, 1:1 meetings, retrospectives, WIN:WIN agreements, and report outs. Toggle each activity type on or off.</li>
            <li><strong>Task Priorities</strong> — Select a huddle and view its embedded 1-3-5 priority model. Open the full task priorities in a new tab for deeper editing.</li>
            <li><strong>Attendances</strong> — A filterable attendance table with date ranges: today, this week, this month, this quarter, or all time.</li>
            <li><strong>WIN:WIN Agreements</strong> — Shows your next on-schedule performance review at a glance.</li>
          </ul>
        `,
        screenshots: [
          {
            src: '/help/screenshots/overview.jpg',
            alt: 'Dashboard Overview',
            caption:
              'The main dashboard with draggable widgets organized in a multi-column grid layout',
          },
        ],
      },
    ],
  },
  {
    key: 'meetings',
    label: 'Meetings',
    articles: [
      {
        slug: 'huddles',
        title: 'Huddles',
        category: 'meetings',
        routePath: '/huddles',
        requiredPermission: 'Huddles.view-all|Huddles.view-own',
        description:
          'Recurring, structured team meetings with a live video room, member timers, task priorities (1-3-5 model), power moves, KPIs, weekly planner, OKRx review, team chat, and session recording.',
        body: `
          <p>Huddles are recurring team meetings designed to keep everyone aligned, accountable, and focused. Each huddle runs inside a live meeting workspace with video, timers, and a structured agenda.</p>

          <h3>Creating a Huddle</h3>
          <p>Click <strong>+ Add</strong> from the Huddles list to launch the creation wizard. You will walk through five steps:</p>
          <ol>
            <li><strong>General</strong> — Name your huddle, choose a department, assign a client, and set the team name.</li>
            <li><strong>Members</strong> — Add team members who will participate in the huddle.</li>
            <li><strong>Schedule</strong> — Set the recurring frequency (daily, weekly, etc.), select days, and configure start time and duration.</li>
            <li><strong>Purpose</strong> — Define the huddle's purpose so everyone understands the meeting's objective.</li>
            <li><strong>Misc</strong> — Configure additional options such as default recording and session settings.</li>
          </ol>

          <h3>The Huddle Meeting Room</h3>
          <p>When you open a huddle, you enter the live meeting workspace with these areas:</p>
          <ul>
            <li><strong>Left Panel — Member List</strong> — See all participants with individual timers tracking how long each person has spoken. Add new members or sync tasks to the huddle from here.</li>
            <li><strong>Center — Main Content</strong> — The active tab's content (Task Priorities, Power Moves, KPIs, etc.) is displayed here.</li>
            <li><strong>Right Rail — Macros</strong> — A vertical navigation strip for switching between meeting sections. Also includes Team Chat (with unread message badges) and a Notes slide-out panel.</li>
            <li><strong>Top Bar</strong> — Shows the huddle title, session timer, weekly planner shortcut, team purpose, and session recording controls.</li>
          </ul>

          <h3>Meeting Sections</h3>
          <ul>
            <li><strong>Task Priorities</strong> — The core agenda section using a 1-3-5 priority model (1 big, 3 medium, 5 small tasks). Includes a Word Barometer, catch-up view, scoreboard matching, Power Moves on individual priorities, and direct linkage to OKRx and X-Factors. Navigate between dates to review past or upcoming priorities.</li>
            <li><strong>Power Moves</strong> — Highlight significant achievements and breakthroughs. Tasks are grouped with X-Factor associations and expandable accordion views.</li>
            <li><strong>KPIs</strong> — Review and update key performance indicators with charts and waypoints. Create new KPIs directly from the meeting. (Requires Basic subscription tier.)</li>
            <li><strong>Weekly Planner</strong> — Organize tasks by day of the week with a backlog. Drag tasks between days, mark them as done, color-code them, and transfer tasks to different dates. Tasks follow the 1-3-5 model (big, medium, small).</li>
            <li><strong>OKRx Review</strong> — Review and discuss top-level objectives and key results. Includes a brainstorm timer and objective statement editing.</li>
            <li><strong>History</strong> — Browse past sessions with attendance records and session details.</li>
          </ul>

          <h3>Video &amp; Recording</h3>
          <p>Huddles support live video conferencing with screen sharing, emoji encouragements, and session recording. Recordings can be played back from the huddle header after the session completes. Auto-start recording can be enabled per huddle.</p>
        `,
        screenshots: [
          {
            src: '/help/screenshots/huddle_list.jpg',
            alt: 'Huddles List',
            caption:
              'The huddles list showing team name, department, frequency, attendance, and actions',
          },
          {
            src: '/help/screenshots/huddle_detail.jpg',
            alt: 'Huddle Meeting Room',
            caption:
              'Inside a huddle session showing task priorities, member timers, and the macro sidebar',
          },
        ],
      },
      {
        slug: 'one-on-ones',
        title: '1:1 Meetings',
        category: 'meetings',
        routePath: '/one-on-ones',
        requiredPermission: '1:1 Meetings.view-all|1:1 Meetings.view-own',
        description:
          'Private manager-team member meetings with video, agendas, action items, coaching tools, conversation frameworks, AI-powered insights, deep work tracking, and session recording.',
        body: `
          <p>1:1 Meetings provide a structured, private space for managers and team members to have coaching conversations, track progress, and build working relationships. Each meeting runs inside a dedicated room with video, AI assistance, and multiple agenda sections.</p>

          <h3>Creating a 1:1 Meeting</h3>
          <p>Click <strong>+ Add</strong> from the 1:1 list and walk through the setup wizard:</p>
          <ol>
            <li><strong>General</strong> — Name the meeting and select the team member.</li>
            <li><strong>Schedule</strong> — Set a recurring frequency, days, and time.</li>
            <li><strong>Macro</strong> — Configure which macro sections (agenda tabs) appear in the meeting.</li>
            <li><strong>Macro Timer</strong> — Set time allocations for each macro section to keep the meeting on track.</li>
          </ol>

          <h3>The 1:1 Meeting Room</h3>
          <ul>
            <li><strong>Left Column</strong> — Participant video feeds, notes and insights panel, and observer management.</li>
            <li><strong>Center</strong> — The active section's content (check-in, agendas, coaching, etc.).</li>
            <li><strong>Right Rail — Macros</strong> — Vertical icon navigation for switching between meeting sections. Includes the export option and AI-suggested flow for leaders.</li>
            <li><strong>Header</strong> — Session timer, date navigation to review past sessions, and session recording controls. After a completed session, a "View Insights" button navigates to the AI-generated wrap-up.</li>
          </ul>

          <h3>Meeting Sections</h3>
          <ul>
            <li><strong>Main Room</strong> — The primary video-focused meeting space.</li>
            <li><strong>Check-In</strong> — Start each session with a mood check, top challenges, and structured prompts to understand how the team member is doing.</li>
            <li><strong>Agendas</strong> — Create and manage talking points for the session. Both participants can add items.</li>
            <li><strong>Action Items</strong> — Assign, track, and follow up on tasks from your conversations.</li>
            <li><strong>Task Priorities</strong> — Review the member's current priorities and workload.</li>
            <li><strong>OKRx Review</strong> — Check progress on the member's objectives and key results.</li>
            <li><strong>Coaching</strong> — Access coaching agendas, acknowledgements, and a history of past coaching conversations.</li>
            <li><strong>Frameworks</strong> — Browse and use structured conversation frameworks (e.g., GROW model, SBI feedback) from a library. Navigate between a list of available frameworks and their detailed steps.</li>
            <li><strong>Retrospective Stats</strong> — Review retrospective participation and trends for this pairing.</li>
            <li><strong>Session History</strong> — Browse all past 1:1 sessions with details.</li>
            <li><strong>Deep Work Zone</strong> — View deep work session statistics with filters and a sessions table. Tracks focused work hours and patterns.</li>
            <li><strong>LinkedIn Learning</strong> — View enrolled, in-progress, and completed courses for the team member. (Available for GoTeam organizations.)</li>
            <li><strong>Teramind</strong> — View productivity and activity telemetry for the team member. (Available for GoTeam organizations.)</li>
            <li><strong>Export</strong> — Generate a PDF-formatted export of the session with filter options.</li>
          </ul>

          <h3>AI-Powered Features</h3>
          <p>OKRx offers a dedicated AI-powered flow for 1:1 meetings with three stages:</p>
          <ol>
            <li><strong>AI Check-In</strong> — Automated check-in analysis and prompts.</li>
            <li><strong>Insights</strong> — AI-generated meeting insights including coaching log overviews.</li>
            <li><strong>Wrap-Up</strong> — Conversational AI summary of the session with key takeaways and follow-ups.</li>
          </ol>
          <p>The <strong>Copilot</strong> sidebar (available on Advanced tier) provides real-time AI assistance during the meeting, with a draggable chat interface and a session timer tied to the active macro section.</p>
        `,
        screenshots: [
          {
            src: '/help/screenshots/one_on_one_list.jpg',
            alt: '1:1 Meetings List',
            caption: 'View and manage all your 1:1 meetings with team members',
          },
          {
            src: '/help/screenshots/one_on_one_room.jpg',
            alt: '1:1 Meeting Room',
            caption:
              'Inside a 1:1 meeting showing the video feed, macro navigation, and active section',
          },
        ],
      },
      {
        slug: 'calendar',
        title: 'Calendar',
        category: 'meetings',
        routePath: '/calendar',
        goTeamOnly: true,
        description:
          'A unified calendar with day, week, and month views showing all scheduled huddles, 1:1 meetings, retrospectives, WIN:WIN agreements, and report outs. Create new activities directly from the calendar.',
        body: `
          <p>The Calendar consolidates every scheduled activity across OKRx into a single view, so you never miss a meeting or deadline.</p>

          <h3>Layout</h3>
          <ul>
            <li><strong>Left Sidebar</strong> — A mini calendar preview for quick date navigation and activity type filters to show or hide specific meeting types (Huddles, 1:1s, Retrospectives, WIN:WIN agreements, Report Outs).</li>
            <li><strong>Main Area</strong> — The full calendar display with date navigation, view filters, and an <strong>+ Add</strong> button to create new activities.</li>
          </ul>

          <h3>Calendar Views</h3>
          <ul>
            <li><strong>Day View</strong> — See all activities for a single day in a detailed timeline.</li>
            <li><strong>Week View</strong> — The default view showing the current week's schedule across all days.</li>
            <li><strong>Month View</strong> — A monthly overview with activity indicators on each day.</li>
          </ul>

          <h3>Creating Activities</h3>
          <p>Click the <strong>+ Add</strong> button to open the creation modal. You can schedule new Huddles, 1:1 Meetings, Retrospectives, and WIN:WIN Reports directly from the calendar. Click on any existing event to view its details in a popover with quick actions like joining a session or viewing participants.</p>
        `,
        screenshots: [
          {
            src: '/help/screenshots/calendar.jpg',
            alt: 'Calendar Overview',
            caption:
              'The weekly calendar view with activity filters and the mini calendar sidebar',
          },
        ],
      },
    ],
  },
  {
    key: 'performance',
    label: 'Performance',
    articles: [
      {
        slug: 'okrx-scoreboard',
        title: 'OKRx Scoreboard',
        category: 'performance',
        routePath: '/dashboard',
        requiredPermission: 'OKRx Scoreboards.manage-all',
        description:
          'Define, track, and manage your goals using the OKRx framework: Objectives for direction, Key Results for measurable milestones, and X-Factors for actionable daily habits that drive progress.',
        body: `
          <p>The OKRx Scoreboard is the core goal-tracking tool in OKRx. It gives every team member a clear, visual representation of what they are working toward and how they are progressing.</p>

          <h3>The OKRx Framework</h3>
          <ul>
            <li><strong>Objectives (O)</strong> — High-level, qualitative goals that describe what you want to achieve. They provide direction and inspiration. Example: "Maximize operational impact through AI."</li>
            <li><strong>Key Results (KR)</strong> — Specific, measurable milestones that track progress toward your objective. Each Key Result has a target value, measurement type (dollar amount, percentage, count), and a deadline. They answer "How will we know we achieved the objective?"</li>
            <li><strong>X-Factors (X)</strong> — Actionable behaviors and habits you can directly control to influence your Key Results. They break down high-level goals into manageable daily or weekly actions. Example: "Complete more than 5 Deep Work sessions per week."</li>
          </ul>

          <h3>Scoreboard Views</h3>
          <ul>
            <li><strong>Your Scoreboards</strong> — Your personal scoreboards showing the objectives assigned to you.</li>
            <li><strong>Team Scoreboard</strong> — A combined view of your team's scoreboards for alignment.</li>
            <li><strong>All Scoreboards (For Leaders)</strong> — Leaders and admins can view scoreboards across the entire organization.</li>
          </ul>

          <h3>Scoreboard Settings</h3>
          <p>Admins can access scoreboard settings to configure multiple scoreboards, set date ranges, toggle between individual and team reference panels, and manage top-level goals.</p>

          <h3>Editing Scoreboards</h3>
          <p>Click the three-dot menu on any objective to access edit options. From the edit modal, you can adjust target values, change measurement types, update deadlines, add or remove Key Results, and manage X-Factors. New objectives can be added using the <strong>+ Add OKRx</strong> button, with options to brainstorm objectives and define them with a timer-based workflow.</p>
        `,
        screenshots: [
          {
            src: '/help/screenshots/scoreboard.jpg',
            alt: 'OKRx Scoreboard',
            caption:
              'The OKRx Scoreboard showing objectives, key results with progress bars, and X-factors',
          },
        ],
      },
      {
        slug: 'win-win-agreements',
        title: 'WIN:WIN Agreements',
        category: 'performance',
        routePath: '/win_win_reports',
        goTeamOnly: true,
        requiredPermission: 'WIN:WIN Reports.view-all|WIN:WIN Reports.view-own',
        description:
          'Comprehensive performance reviews combining huddle statistics, OKRx progress, 360° TSD feedback, core value ratings, action items, designed future planning, and digital signatures.',
        body: `
          <p>WIN:WIN Agreements are structured performance review documents that consolidate multiple data points into a holistic view of team member performance. They are designed to make performance conversations data-driven, fair, and forward-looking.</p>

          <h3>Creating a WIN:WIN Agreement</h3>
          <p>Click <strong>+ Add</strong> and walk through the setup wizard:</p>
          <ol>
            <li><strong>General</strong> — Select the team member, reviewer, facilitator, report period, and employment category.</li>
            <li><strong>Schedule</strong> — Set the meeting date and time for the review session.</li>
            <li><strong>Feedback Forms</strong> — Configure 360° TSD (Tell, Show, Do) feedback forms that will be sent to peers, managers, and clients.</li>
            <li><strong>Components</strong> — Choose which sections to include in the review.</li>
          </ol>

          <h3>Review Sections</h3>
          <p>During the review session, navigate through the following sections using the sidebar macro rail:</p>
          <ul>
            <li><strong>Huddle Statistics</strong> — Filterable table showing the member's huddle participation: huddle name, department, frequency, time, and attendance rates.</li>
            <li><strong>OKRx &amp; Scoreboards</strong> — Review the member's scoreboard progress and goal achievement for the report period.</li>
            <li><strong>360° / TSD Feedback</strong> — Four sub-sections:
              <ul>
                <li><em>Forms</em> — View submitted TSD feedback forms from reviewers.</li>
                <li><em>AI Summary</em> — An AI-generated synthesis of all feedback received.</li>
                <li><em>Client Feedback</em> — External client feedback, if applicable.</li>
                <li><em>Core Value Ratings</em> — Assess how well the member aligns with organizational core values.</li>
              </ul>
            </li>
            <li><strong>Call to Action</strong> — Define action items, improvement areas, and next steps.</li>
            <li><strong>Designed Future</strong> — Collaboratively plan the member's career development, growth goals, and future aspirations.</li>
            <li><strong>Retrospective Statistics</strong> — Review retrospective participation patterns and insights.</li>
            <li><strong>1:1 Statistics</strong> — Review 1:1 meeting logs and engagement patterns.</li>
            <li><strong>History</strong> — Browse past WIN:WIN agreements for this member.</li>
            <li><strong>Teramind</strong> — View productivity telemetry and activity data. (Available for GoTeam organizations.)</li>
            <li><strong>Signature</strong> — Complete the agreement with digital signatures from both parties.</li>
            <li><strong>Export</strong> — Generate a PDF export of the completed review.</li>
          </ul>

          <h3>Session Features</h3>
          <p>The review session includes a session timer, notes slide-out, and video conferencing. The header displays a summary card with the member's name, position, client, employment start date, reviewer, and report period.</p>
        `,
        screenshots: [
          {
            src: '/help/screenshots/win_win_report_list.jpg',
            alt: 'WIN:WIN Agreements List',
            caption:
              'Browse and manage all WIN:WIN Agreements with status, schedule, and team member details',
          },
          {
            src: '/help/screenshots/win_win_report_detail.jpg',
            alt: 'WIN:WIN Agreement Session',
            caption:
              'Inside a WIN:WIN review session showing the member summary card and section navigation',
          },
        ],
      },
      {
        slug: 'retrospectives',
        title: 'Retrospectives',
        category: 'performance',
        routePath: '/retrospectives',
        requiredPermission: 'Retrospectives.view-all|Retrospectives.view-own',
        description:
          'Facilitated team retrospective sessions with a 4-step guided flow: introduction, retro entries, voting, and action items. Includes live video, countdown timers, ground rules, and session recording.',
        body: `
          <p>Retrospectives provide a structured way for teams to reflect on recent work, celebrate successes, identify challenges, and define concrete improvements. Each session follows a guided 4-step facilitation flow.</p>

          <h3>Creating a Retrospective</h3>
          <p>Click <strong>+ Add</strong> and walk through the setup wizard:</p>
          <ol>
            <li><strong>General</strong> — Name the retrospective and set basic details.</li>
            <li><strong>Participants</strong> — Add team members who will participate.</li>
            <li><strong>Retro Format</strong> — Choose from multiple retrospective formats to keep sessions engaging and varied.</li>
            <li><strong>Misc</strong> — Configure additional options like recording settings.</li>
          </ol>

          <h3>Overview Page</h3>
          <p>Before starting a session, the Overview page provides context: meeting information, next scheduled date, and a history of past sessions with attendance and recording status. Click <strong>Start Retro</strong> to begin.</p>

          <h3>The 4-Step Facilitation Flow</h3>
          <p>During a live retrospective session, the facilitator guides the team through four sequential steps. The current step is synced across all participants in real time:</p>
          <ol>
            <li><strong>Introduction</strong> — Set context by answering guided questions and reviewing ground rules. This ensures everyone understands the purpose and expectations before sharing.</li>
            <li><strong>Retro Entries</strong> — Team members submit their entries organized by the chosen retro format (e.g., what went well, what didn't, ideas for improvement). Each format uses its own column structure and prompts.</li>
            <li><strong>Voting</strong> — Participants vote on the most important entries to prioritize which topics deserve discussion. Votes help the team focus on the highest-impact items.</li>
            <li><strong>Action Items</strong> — Define concrete follow-up tasks based on the discussion. Action items can be converted into OKRx objectives or X-Factors to ensure follow-through.</li>
          </ol>

          <h3>Session Features</h3>
          <ul>
            <li><strong>Countdown Timer</strong> — Keep each phase time-boxed to maintain momentum.</li>
            <li><strong>Participant Panel</strong> — See who is in the session and their status.</li>
            <li><strong>Ground Rules</strong> — Display agreed-upon ground rules to keep the conversation constructive.</li>
            <li><strong>Video &amp; Recording</strong> — Live video conferencing with session recording and playback support.</li>
          </ul>
        `,
        screenshots: [
          {
            src: '/help/screenshots/retrospective_list.jpg',
            alt: 'Retrospectives List',
            caption:
              'View and manage all retrospective sessions with scheduling details',
          },
          {
            src: '/help/screenshots/retrospective_introduction.jpg',
            alt: 'Retrospective Introduction',
            caption:
              'The introduction step of a live retrospective session with guided questions',
          },
          {
            src: '/help/screenshots/retrospective_entries.jpg',
            alt: 'Retrospective Entries',
            caption:
              'The retro entries step showing team member submissions organized by format columns',
          },
        ],
      },
      {
        slug: 'goal-canvas',
        title: 'Goal Canvas',
        category: 'performance',
        routePath: '/goal-canvas',
        goTeamOnly: true,
        requiredPermission: 'Goal Canvas.view-all|Goal Canvas.manage',
        description:
          'A visual canvas that maps teams to their goals, showing huddle scoreboards, OKRx progress, team leads, and organizational alignment in an interactive graph layout.',
        body: `
          <p>The Goal Canvas provides a high-level, visual map of how your organization's teams and their goals are connected. It helps leaders see alignment, identify gaps, and understand how different teams contribute to the organization's objectives.</p>

          <h3>Teams Canvas</h3>
          <p>The primary view displays an interactive graph of team and huddle nodes. Each node represents a team or huddle and shows:</p>
          <ul>
            <li><strong>Huddle Scoreboard Displays</strong> — OKRx cards with progress indicators attached to each team node.</li>
            <li><strong>Team Leads</strong> — Who is responsible for each team's goals.</li>
            <li><strong>Progress Indicators</strong> — Visual progress on objectives and key results.</li>
          </ul>

          <h3>Actions</h3>
          <ul>
            <li><strong>Search &amp; Filter</strong> — Use the search bar and canvas filter panel to find specific teams or narrow the view.</li>
            <li><strong>Add OKRx</strong> — Create new objectives with brainstorm and X-Factor workflows directly from the canvas.</li>
            <li><strong>Edit Teams</strong> — Click on a node to edit the huddle name, format, time slot, observers, and team members.</li>
            <li><strong>Reorder</strong> — Rearrange nodes to organize the visual layout.</li>
            <li><strong>Reconnect</strong> — Reconnect clipped or detached team nodes to restore the visual hierarchy.</li>
          </ul>
        `,
        screenshots: [
          {
            src: '/help/screenshots/goal_canvas.jpg',
            alt: 'Goal Canvas',
            caption:
              'The Goal Canvas showing an interactive graph of teams with their OKRx scoreboards and connections',
          },
        ],
      },
    ],
  },
  {
    key: 'reporting',
    label: 'Reporting',
    articles: [
      {
        slug: 'report-outs',
        title: 'Report Outs',
        category: 'reporting',
        routePath: '/report_outs',
        requiredPermission: 'Report Outs.view-all|Report Outs.view-own',
        description:
          'Structured team presentations with live video, countdown timers, reporter rotation, and three content tabs: Wins, OKRx Scoreboards, and KPIs.',
        body: `
          <p>Report Outs allow teams to present their progress to stakeholders in a structured, time-boxed format. Each session has a facilitator who manages the flow and reporters who present their updates.</p>

          <h3>Creating a Report Out</h3>
          <p>Click <strong>+ Add</strong> and walk through three steps:</p>
          <ol>
            <li><strong>General</strong> — Set the report out name, status, coverage area, and assign an author.</li>
            <li><strong>Reporting Groups</strong> — Define groups of reporters who will present. Each group can be organized by department, huddle, or team member.</li>
            <li><strong>Collaborators</strong> — Add collaborators who can view and contribute to the report out.</li>
          </ol>

          <h3>The Report Out Session</h3>
          <ul>
            <li><strong>Left Panel — Reporters</strong> — Shows the list of reporters and their presentation order. Switch between reporters to view their content.</li>
            <li><strong>Top Navigation</strong> — Context tabs for the current reporter showing their department, huddle, or team member association.</li>
            <li><strong>Countdown Timer</strong> — Keeps each reporter's presentation time-boxed.</li>
            <li><strong>Session Controls</strong> — Video, recording, and session management.</li>
          </ul>

          <h3>Content Tabs</h3>
          <ul>
            <li><strong>Wins</strong> — Team achievements and success stories to celebrate. (Available for GoTeam organizations.)</li>
            <li><strong>Scoreboards (OKRx)</strong> — View current and previous OKRx scoreboards for the reporter, with ownership details and huddle context.</li>
            <li><strong>KPIs</strong> — Key performance indicator updates and trends. (Requires Basic subscription tier.)</li>
          </ul>
        `,
        screenshots: [
          {
            src: '/help/screenshots/report_out_list.jpg',
            alt: 'Report Outs List',
            caption:
              'Browse and manage all report outs with status, coverage, author, and actions',
          },
        ],
      },
      {
        slug: 'reports',
        title: 'Reports',
        category: 'reporting',
        routePath: '/reporting',
        goTeamOnly: true,
        requiredPermission: 'Reports.view-huddle-reports|Reports.view-1on1-reports|Reports.view-win:win-reports|Reports.view-retrospective-reports|Reports.view-scoreboard-activity-reports',
        description:
          'Comprehensive analytics dashboards for Huddles, 1:1 Meetings, WIN:WIN Agreements, Retrospectives, and Scoreboard Activity — with charts, filters, calendar navigation, and drill-down logs.',
        body: `
          <p>The Reports section provides data-driven insights across every OKRx module. Access is permission-controlled, so each user sees only the report tabs they are authorized to view.</p>

          <h3>Available Reports</h3>
          <ul>
            <li><strong>Huddle Reports</strong> — An overview table showing team name, objective and Key Result progress lines, X-Factor activity, attendance rates, task priority completion and count, huddle completion percentage, review scores, reviewer name, and last review date. Expandable rows provide deeper detail per huddle.</li>
            <li><strong>1:1 Reports</strong> — Overview metrics and charts showing meeting frequency, team member engagement, and progress matching. Includes a calendar filter and drill-down logs for individual 1:1 meetings.</li>
            <li><strong>WIN:WIN Reports</strong> — Overview numbers, charts, and a team member grid with match and progress indicators. Click into individual sessions via popovers.</li>
            <li><strong>Retrospective Reports</strong> — Participation filters, calendar-based navigation, and overview metric cards tracking retrospective engagement over time.</li>
            <li><strong>Scoreboard Activity Reports</strong> — Track how frequently team members update their OKRx scoreboards, with progress indicators and calendar filters. Drill down into individual OKRx logs to see update history.</li>
          </ul>

          <h3>Common Features</h3>
          <p>All report tabs share common capabilities: date range filters, calendar navigation, search, and sortable columns. Some reports include nested log views accessible by clicking on individual records.</p>
        `,
        screenshots: [
          {
            src: '/help/screenshots/reports.jpg',
            alt: 'Reports Dashboard',
            caption:
              'The reports dashboard with tab navigation, charts, and filterable data tables',
          },
        ],
      },
    ],
  },
  {
    key: 'organization',
    label: 'Organization',
    articles: [
      {
        slug: 'team-members',
        title: 'Team Members',
        category: 'organization',
        routePath: '/members',
        goTeamOnly: true,
        requiredPermission: 'Team Members.view-all',
        description:
          'Manage your team with detailed member profiles, individual OKRx scoreboards, comprehensive employment records (compensation, dependents, requirements, offboarding), and personal preferences.',
        body: `
          <p>The Team Members section is your directory for managing everyone in the organization. View profiles, track individual performance, and maintain employment records all in one place.</p>

          <h3>Member List</h3>
          <p>The main list shows all team members with status filters (Active, Deactivated, Pending). Click on any member to open their detail page.</p>

          <h3>Member Detail Tabs</h3>
          <ul>
            <li><strong>Profile</strong> — View and edit contact information, address, personal details, personality assessments, love languages, personal goals, and mission statement. The left sidebar shows the member's avatar, name, title, status badge (Active / Deactivated / Pending), and employee number.</li>
            <li><strong>OKRx Scoreboards</strong> — View the member's individual scoreboard with their objectives, key results, and X-factors. Includes a view for retired OKRx items.</li>
            <li><strong>Employment</strong> — Six sub-sections for comprehensive employment management:
              <ul>
                <li><em>General</em> — Position, employment status, work locations, email, setup details, and accessibility.</li>
                <li><em>Dependents</em> — Manage the member's listed dependents.</li>
                <li><em>Compensation &amp; Benefits</em> — Leave balances, pending approvals, and compensation details.</li>
                <li><em>Requirements</em> — Government IDs and required documentation (e.g., SSS, UMID).</li>
                <li><em>Offboarding</em> — Offboarding checklists and exit process management.</li>
                <li><em>Performance Record</em> — Historical performance data including previous WIN:WIN agreement schedules.</li>
              </ul>
            </li>
            <li><strong>Preferences</strong> — Member-specific settings including password management.</li>
          </ul>
        `,
        screenshots: [
          {
            src: '/help/screenshots/team_members.jpg',
            alt: 'Team Members List',
            caption:
              'The team members list with status filters and member details',
          },
        ],
      },
      {
        slug: 'settings',
        title: 'Settings',
        category: 'organization',
        routePath: '/settings',
        description:
          'Organization-wide configuration: company details, roles and permissions, macro instruction templates, video reels, third-party integrations, conversation frameworks, and department management.',
        body: `
          <p>The Settings page is where administrators configure the organization and customize the OKRx experience for their team. Non-admin users are redirected to the Integration section only.</p>

          <h3>Settings Sections</h3>
          <ul>
            <li><strong>General</strong> — Update your organization name, upload a brand logo, and manage business information including industry, mission statement, vision statement, and core values. Core values can be reordered, edited, and deleted.</li>
            <li><strong>Roles and Permissions</strong> — Define custom roles with granular permissions. Manage a permission matrix that controls access to every module (Huddles, 1:1s, Reports, Team Members, etc.). Assign roles to specific team members through modal dialogs.</li>
            <li><strong>Macro Instructions</strong> — Three sub-sections:
              <ul>
                <li><em>List</em> — Manage the macro instruction templates that define the agenda structure for 1:1 meetings and huddles.</li>
                <li><em>TSD Feedback</em> — Build and configure TSD (Tell, Show, Do) feedback form templates with Likert scales, semantic fields, rating sections, and custom questions.</li>
                <li><em>Macros</em> — Define and order the macro sections that appear in meeting sidebars.</li>
              </ul>
            </li>
            <li><strong>Video Reels</strong> — Create, edit, and preview video reels. Configure visibility settings and manage video feed tracks.</li>
            <li><strong>Integration</strong> — Connect OKRx with third-party tools and services.</li>
            <li><strong>Frameworks</strong> — Create and manage conversation frameworks for 1:1 meetings. Browse a list of available frameworks and view their detailed steps with image support.</li>
            <li><strong>Department</strong> — Create, edit, and manage organizational departments through modal dialogs.</li>
          </ul>
        `,
        screenshots: [
          {
            src: '/help/screenshots/settings.jpg',
            alt: 'Settings Page',
            caption:
              'The Settings page showing the sidebar navigation and General configuration',
          },
        ],
      },
    ],
  },
]

export function findArticleBySlug(slug: string): HelpArticle | undefined {
  for (const category of helpCategories) {
    const found = category.articles.find((a) => a.slug === slug)
    if (found) return found
  }
  return undefined
}

export function getDefaultSlug(): string {
  return helpCategories[0]?.articles[0]?.slug ?? 'dashboard'
}

function fuzzyMatch(text: string, query: string): number {
  const t = text.toLowerCase()
  const q = query.toLowerCase()
  let tIdx = 0
  let qIdx = 0
  let score = 0
  let consecutive = 0

  while (tIdx < t.length && qIdx < q.length) {
    if (t[tIdx] === q[qIdx]) {
      consecutive++
      score += consecutive
      qIdx++
    } else {
      consecutive = 0
    }
    tIdx++
  }

  return qIdx === q.length ? score : 0
}

function scoreArticle(article: HelpArticle, query: string): number {
  const titleScore = fuzzyMatch(article.title, query) * 3
  const descriptionScore = fuzzyMatch(article.description, query) * 2
  const bodyScore = fuzzyMatch(article.body, query)

  if (article.title.toLowerCase().includes(query.toLowerCase())) {
    return titleScore + 100
  }

  return titleScore + descriptionScore + bodyScore
}

export function searchArticles(query: string): HelpArticle[] {
  const q = query.toLowerCase().trim()
  if (!q) return []

  const scored: { article: HelpArticle; score: number }[] = []

  for (const category of helpCategories) {
    for (const article of category.articles) {
      const score = scoreArticle(article, q)
      if (score > 0) {
        scored.push({ article, score })
      }
    }
  }

  scored.sort((a, b) => b.score - a.score)

  return scored.map((s) => s.article)
}
