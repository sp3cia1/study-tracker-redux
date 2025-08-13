import type { Mood, Session, Subject } from "../types"

export type SubjectState = {
  [key: string] : Subject
}

//Object keys are always strings, even if you use numbers! so just use string data types for keys even if they are going to be numerical ids

export type SessionState = {
  [key: string] : Session
}

export type MoodState = {
  [key:string] : Mood
}

export type RootState = {
  subject : SubjectState
  session : SessionState
  mood : MoodState
}

