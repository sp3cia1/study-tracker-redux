import type { Mood, Session, Subject } from "../../types";
import { ADD_SESSION, ADD_SUBJECT, LOAD_DATA, RECORD_AFTER_MOOD, RECORD_BEFORE_MOOD } from "./types";

export interface AddSubjectAction {
  type: typeof ADD_SUBJECT
  payload: Subject
}

export interface AddSessionAction{
  type: typeof ADD_SESSION
  payload: Session
}

export interface RecordBeforeMoodAction{
  type: typeof RECORD_BEFORE_MOOD
  payload: Mood
}

export interface RecordAfterMoodAction{
  type: typeof RECORD_AFTER_MOOD
  payload: Mood
}

export interface LoadDataAction{
  type: typeof LOAD_DATA
  payload: null
}

export type AppAction = 
  | AddSubjectAction 
  | AddSessionAction 
  | RecordBeforeMoodAction 
  | RecordAfterMoodAction 
  | LoadDataAction;

export const addSubject = (subject : Subject): AddSubjectAction => ({
  type: ADD_SUBJECT,
  payload: subject
})//If you want an arrow function to return an object directly, you must wrap the object in parentheses

export const addSession = (session : Session): AddSessionAction => ({
  type: ADD_SESSION,
  payload: session
})

export const recordBeforeMood = (mood : Mood) : RecordBeforeMoodAction => ({
  type: RECORD_BEFORE_MOOD,
  payload: mood
}) 

export const recordAfterMood = (mood: Mood) : RecordAfterMoodAction => ({
  type: RECORD_AFTER_MOOD,
  payload: mood
})

export const loadData = () : LoadDataAction => ({
  type: LOAD_DATA,
  payload: null
})