enum AiInsightType {
  SessionSummary = 'session-summary',

  LeaderOverView = 'leader-overview',
  LeaderEmotionalReflection = 'leader-emotional-reflection',
  LeaderNVC = 'leader-nvc',
  LeaderDiscussionSuggestion = 'leader-discussion-suggestion',
  MemberOverview = 'member-overview',
  MemberEmotionalReflection = 'member-emotional-reflection',
  MemberNVC = 'member-nvc',
  MemberDiscussionSuggestion = 'member-discussion-suggestion',
  FocusArea = 'focus-area',
  OkrxOverview = 'okrx-overview',

  // Coaching
  WordBarometerCoaching = 'word-barometer-coaching',
  TopWinsCoaching = 'top-wins-coaching',
  TeamMemberEmotionalStateCoaching = 'team-member-emotional-state-coaching',
  TopChallengesAndOpportunitiesCoaching = 'top-challenges-and-opportunities-coaching',
  NewWaysYouUsedAI = 'new-ways-you-used-ai',
  
  CoachingLogOverview = 'coaching-log-overview',

  TopicsDiscussed = 'topics-discussed',
  KeyInsights = 'key-insights',
  OkrxScoreboardInsights = 'okrx-scoreboard-insights',
  MotivationAndEncouragement = 'motivation-and-encouragement',
  ClearAPaths = 'clear-a-paths',
  ActionItems = 'action-items',
  Recommendations = 'recommendations',

  // Post-Meeting Insights using Urgent Template
  TeamMemberAreasForImprovement = 'team-member-areas-for-improvement',
  ActionsTaken = 'actions-taken',
  WayForwardAndTeamMembersCommitments = 'way-forward-and-team-members-commitments',
  SupportResourcesNeeded = 'support-resources-needed',
  TimelinesAndFollowUps = 'timelines-and-follow-ups',

  TsdFeedbackAISummary = 'tsd-feedback-ai-summary',

  // Pre-Meeting
  CustomIntroductionTemplateSuggestion = 'custom-introduction-template-suggestion'
}

export default AiInsightType
