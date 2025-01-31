// stores

import AiInsightType from "@/enum/modules/ai/AiInsightType"
import { aiInsightStore } from "@/stores/ai/ai_insight"
import type { AiInsight } from "@/types/AI/AiInsight"

export default function useAiInsight() {

  function generate1on1PostMeetingInsightsString(ai_insightable_id: number, ai_insightable_type: string) {
    const ai_insights = aiInsightStore().entries.filter(
      (i) =>
        i.ai_insightable_id === ai_insightable_id && i.ai_insightable_type === ai_insightable_type
    )

    let insights_str = ""

    insights_str += getTopicsDiscussed(ai_insights)
    insights_str += '\n\n' + getKeyInsights(ai_insights)
    insights_str += '\n\n' + getClearAPathItems(ai_insights)
    insights_str += '\n\n' + getNextSteps(ai_insights)
    insights_str += '\n\n' + getTeamMemberAreasForImprovement(ai_insights)
    insights_str += '\n\n' + getActionsTaken(ai_insights)
    insights_str += '\n\n' + getWayForwardAndTeamMemberCommitment(ai_insights)
    insights_str += '\n\n' + getSupportAndResourcesNeeded(ai_insights)
    insights_str += '\n\n' + getTimelineAndFollowUps(ai_insights)
    insights_str += '\n\n' + getActionItems(ai_insights)
    insights_str += '\n\n' + getOkrxScoreboardInsights(ai_insights)

    return insights_str
  }

  function getTopicsDiscussed(ai_insights: Array<AiInsight>) {
    const ai_insight =  ai_insights.find((i) => i.type == AiInsightType.TopicsDiscussed)
    const content = ai_insight?.content ? JSON.parse(ai_insight?.content) : null;

    if (content) {
      let str = 'Here are the Topics Discussed during the meeting: '

      content.member.map((item: string, index: number) => {
        str += '\n ' + (index+1) + '. ' + item
      })

      return str
    }

    return ''
  }

  function getKeyInsights(ai_insights: Array<AiInsight>) {
    const ai_insight =  ai_insights.find((i) => i.type == AiInsightType.KeyInsights)
    const content = ai_insight?.content ? JSON.parse(ai_insight.content) : null;

    if (content) {
      return 'Here are the Key Insights: ' + 
      '\n 1. Performance - ' + content.performance +
      '\n 2. Morale - ' + content.morale +
      '\n 3. OKRx Scoreboard Insights - ' + content.okrx_scoreboard_insights +
      '\n 4. Additional Information - ' + content.additional_information
    }

    return ''
  }

  function getClearAPathItems(ai_insights: Array<AiInsight>) {
    const ai_insight =  ai_insights.find((i) => i.type == AiInsightType.ClearAPaths)
    const content = ai_insight?.content ? JSON.parse(ai_insight.content) : null;

    if (content && content.clear_a_paths && content.clear_a_paths.length > 0) {
      let str = 'Here are the Clear-A-Path Items: '

      content.clear_a_paths.map((item: string, index: number) => {
        str += '\n ' + (index+1) + '. ' + item
      })

      return str
    }

    return ''
  }

  function getNextSteps(ai_insights: Array<AiInsight>) {
    const ai_insight =  ai_insights.find((i) => i.type == AiInsightType.Recommendations)
    const content = ai_insight?.content ? JSON.parse(ai_insight.content) : null;

    if (content && content.member_recommendations && content.member_recommendations.length > 0) {
      let str = 'Here are AI Recommendations: '

      content.member_recommendations.map((item: string, index: number) => {
        str += '\n ' + (index+1) + '. ' + item
      })

      return str
    }

    return ''
  }

  function getTeamMemberAreasForImprovement(ai_insights: Array<AiInsight>) {
    const ai_insight =  ai_insights.find((i) => i.type == AiInsightType.TeamMemberAreasForImprovement)
    const content = ai_insight?.content ? JSON.parse(ai_insight.content) : null;

    if (content && content.areas_for_improvement && content.areas_for_improvement.length > 0) {
      let str = 'Here are Areas for Improvement for the Team Member: '

      content.areas_for_improvement.map((item: string, index: number) => {
        str += '\n ' + (index+1) + '. ' + item
      })

      return str
    }

    return ''
  }

  function getActionsTaken(ai_insights: Array<AiInsight>) {
    const ai_insight = ai_insights.find((i) => i.type == AiInsightType.ActionsTaken)
    const content = ai_insight?.content ? JSON.parse(ai_insight.content) : null;

    if (content && content.actions_taken && content.actions_taken.length > 0) {
      let str = 'Here are the Actions Taken: '

      content.actions_taken.map((item: string, index: number) => {
        str += '\n ' + (index+1) + '. ' + item
      })

      return str
    }

    return ''
  }

  function getWayForwardAndTeamMemberCommitment(ai_insights: Array<AiInsight>) {
    const ai_insight = ai_insights.find(i => i.type == AiInsightType.WayForwardAndTeamMembersCommitments)
    const content = ai_insight?.content ? JSON.parse(ai_insight.content) : null;
    let str = ''

    if (content && content.team_member_next_steps && content.team_member_next_steps.length > 0) {
      str = 'Here are the Way Forward and Team Member Commitments: '

      content.team_member_next_steps.map((item: string, index: number) => {
        str += '\n ' + (index+1) + '. ' + item
      })
    }

    if (content && content.leader_commitment && content.leader_commitment.length > 0) {
      str += '\n\n Here are the Leader Commitments: '

      content.leader_commitment.map((item: string, index: number) => {
        str += '\n ' + (index+1) + '. ' + item
      })
    }

    return str
  }

  function getSupportAndResourcesNeeded(ai_insights: Array<AiInsight>) {
    const ai_insight = ai_insights.find(i => i.type == AiInsightType.SupportResourcesNeeded)
    const content = ai_insight?.content ? JSON.parse(ai_insight.content) : null;

    if (content && content.support_resources && content.support_resources.length > 0) {
      let str = 'Here are the Support and Resources Needed: '
      content.support_resources.map((item: string, index: number) => {
        str += '\n ' + (index+1) + '. ' + item
      })

      return str
    }

    return ''
  }

  function getTimelineAndFollowUps(ai_insights: Array<AiInsight>) {
    const ai_insight = ai_insights.find(i => i.type == AiInsightType.TimelinesAndFollowUps)
    const content = ai_insight?.content ? JSON.parse(ai_insight.content) : null;

    if (content && content.timelines_and_planned_follow_ups && content.timelines_and_planned_follow_ups.length > 0) {
      let str = 'Here are the Timelines and Planned Follow Ups: '
      content.timelines_and_planned_follow_ups.map((item: string, index: number) => {
        str += '\n ' + (index+1) + '. ' + item
      })

      return str
    }

    return ''
  }

  function getActionItems(ai_insights: Array<AiInsight>) {
    const ai_insight = ai_insights.find(i => i.type == AiInsightType.ActionItems)
    const content = ai_insight?.content ? JSON.parse(ai_insight.content) : null;

    if (content && content.team_member_action_items && content.team_member_action_items.length > 0) {
      let str = 'Here are the Action Items for the Team Member: '
      content.team_member_action_items.map((item: string, index: number) => {
        str += '\n ' + (index+1) + '. ' + item
      })

      return str
    }

    return ''
  }

  function getOkrxScoreboardInsights(ai_insights: Array<AiInsight>) {
    const ai_insight = ai_insights.find(i => i.type == AiInsightType.OkrxScoreboardInsights)
    const content = ai_insight?.content

    if (content) {
      return content
    }

    return ''
  }

  return {
    generate1on1PostMeetingInsightsString
  }
}
