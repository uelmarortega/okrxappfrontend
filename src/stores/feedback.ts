import { defineStore } from 'pinia'
import useCrud from '@/composables/pinia/useCrud'

export type FeedbackType = 'bug' | 'feature_request'
export type FeedbackStatus = 'open' | 'in_progress' | 'resolved' | 'closed'
export type FeedbackPriority = 'low' | 'medium' | 'high' | 'critical'
export type FeedbackCategory = 'ui' | 'backend' | 'performance' | 'integration' | 'other'

export interface CommentItem {
  id: string
  text: string
  author: string
  createdAt: Date
}

export interface FeedbackItem {
  id: string
  type: FeedbackType
  priority?: FeedbackPriority
  category?: FeedbackCategory
  title: string
  description: string
  status: FeedbackStatus
  createdAt: Date
  votes: number
  userVote?: 'up' | 'down' | 'none'
  comments: CommentItem[]
  screenshot?: string
}

export const feedbackStore = defineStore('feedback', () => {
  const crud = useCrud({
    resource: {
      identifier: 'id',
      path: 'feedbacks'
    },
    allowComplexProps: ['comments']
  })

  const upvoteFeedback = (id: string) => {
    const feedback = crud.entries.value.find((f: any) => f.id === id) as FeedbackItem | undefined
    if (feedback) {
      if (feedback.userVote === 'up') {
        feedback.votes -= 1
        feedback.userVote = 'none'
      } else if (feedback.userVote === 'down') {
        feedback.votes += 2
        feedback.userVote = 'up'
      } else {
        feedback.votes += 1
        feedback.userVote = 'up'
      }
      crud.insert(feedback)
    }
  }

  const downvoteFeedback = (id: string) => {
    const feedback = crud.entries.value.find((f: any) => f.id === id) as FeedbackItem | undefined
    if (feedback) {
      if (feedback.userVote === 'down') {
        feedback.votes += 1
        feedback.userVote = 'none'
      } else if (feedback.userVote === 'up') {
        feedback.votes -= 2
        feedback.userVote = 'down'
      } else {
        feedback.votes -= 1
        feedback.userVote = 'down'
      }
      crud.insert(feedback)
    }
  }

  const addComment = (feedbackId: string, text: string, author: string = 'Current User') => {
    const feedback = crud.entries.value.find((f: any) => f.id === feedbackId) as FeedbackItem | undefined
    if (feedback) {
      feedback.comments.push({
        id: `C-${Math.random().toString(36).substring(2, 9)}`,
        text,
        author,
        createdAt: new Date()
      })
      crud.insert(feedback)
    }
  }

  // Initialize with some dummy data for now
  if (crud.entries.value.length === 0) {
    crud.insert({
      id: 'FB-1001',
      type: 'bug',
      title: 'Login page sometimes freezes',
      description: 'When clicking login rapidly, the button gets stuck in a loading state.',
      status: 'open',
      createdAt: new Date('2026-04-01T10:00:00Z'),
      votes: 12,
      userVote: 'none',
      comments: [
        {
          id: 'C-1',
          text: 'I have experienced this too on Safari.',
          author: 'John Doe',
          createdAt: new Date('2026-04-02T11:00:00Z')
        }
      ]
    })
    crud.insert({
      id: 'FB-1002',
      type: 'feature_request',
      title: 'Dark mode support',
      description: 'It would be great to have a dark mode toggle for late night work.',
      status: 'in_progress',
      createdAt: new Date('2026-04-05T14:30:00Z'),
      votes: 45,
      userVote: 'none',
      comments: []
    })
  }

  return {
    ...crud,
    feedbacks: crud.entries,
    upvoteFeedback,
    downvoteFeedback,
    addComment
  }
})
