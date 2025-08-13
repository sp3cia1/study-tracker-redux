export type Subject = {
  id : number,
  name: string,
  description: string | null,
  color: string,
  createdAt: string
}

//We avoid date objects in reux instead we Use ISO strings for human-readable dates or timestamps(number) for calculations.

export type Session = {
  id: number,
  subjectId: number,
  startTime: string,
  endTime: string,
  productivityLevel: number,
  notes: string | null
}

export type Mood = {
  id: number,
  sessionId: number,
  moodType: 'before' | 'after',
  level: number,
  energy: number
}
