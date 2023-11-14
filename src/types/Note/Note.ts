import type NotePrivacy from '@/enum/modules/note/NotePrivacy'

type Note = {
  note_id: number
  noteable_id: number
  noteable_type: string
  created_by?: number

  title: string
  text: string
  order: number
  privacy: NotePrivacy

  created_at: string
  updated_at: string
}

export type { Note }
