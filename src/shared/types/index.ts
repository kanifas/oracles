import { StaticImageData } from 'next/image'

export interface IFeedback {
  id: string
  rating: number
  name: string
  time: string | number
  comment: string
  avatar?: string | StaticImageData
}

export interface ITag {
  tag: string
  name: string
}

export interface ISpecialty {
  id: string
  name: string
}

export interface ICategory {
  id: string
  name: string
}

export interface IClient {
  id: string
  phone: string
  name: string | null
  email: string | null
  sex: 'mail' | 'femail' | null
  birthday: string | null
  notificationMethod: ('phone' & 'email') | null
  avatar: string | null
  isCommentAnonymously: boolean
  balance: number
  rememberCard: boolean
  experts: Array<IExpert['id']>
  futureSessions: [
    {
      expertId: string
      dateTime: Date
    }
  ]
  lastSessions: [
    {
      expertId: string
      dateTime: string
      duration: number
    }
  ]
}

export interface IExpert {
  id: string
  phone: string
  name: string | null
  specialty: ISpecialty
  categories: [ICategory]
  email: string | null
  sex: 'mail' | 'femail' | null
  birthday: string | null
  notificationMethod: ('phone' & 'email') | null
  avatar: string | null
  brief: string
  description: string
  slogan: string
  voice: string
  balance: number
  transactions: [
    // здесь история платежей 
    // надо решить это будет список id транзакий или уже сформированные объект
  ]
  rememberCard: boolean
  rating: number
  comingRequests: [
    {
      isAccepted: boolean
      dateTime: string
      name: string
      year: number 
      comment: string
      duration: number
      type: 'video' | 'audio'
      expertId: string
    }
  ],
  futureSessions: [
    {
      userId: string
      dateTime: Date
    }
  ]
}
