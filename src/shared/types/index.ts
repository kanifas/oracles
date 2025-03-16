import { StaticImageData } from 'next/image'

export interface IFeedback {
  id: string
  rating: number
  name: string
  time: string | number
  comment: string
  avatar?: string | StaticImageData
}

export interface ISpecialty {
  id: string
  name: string
}

export interface ICategory {
  id: string
  name: string
}

export interface ITag {
  id: string
  name: string
}

export type TSex = 'MALE' | 'FEMALE'

export type TSessionType = 'VIDEO' | 'AUDIO' | 'TEXT'

export type TClientProfileState = Pick<IClient, 'name' | 'email' | 'sex' | 'birthday' | 'notificationMethods' | 'commentAnonymously'>
export type TClientProfileAction =
  | {key: 'name', value: IClient['name']}
  | {key: 'email', value: IClient['email']}
  | {key: 'photo', value: IClient['photo']}
  | {key: 'sex', value: IClient['sex']}
  | {key: 'birthday', value: IClient['birthday']}
  | {key: 'notificationMethods', value: IClient['notificationMethods']}
  | {key: 'commentAnonymously', value: IClient['commentAnonymously']}
export interface IClient {
  id: string
  phone: string
  photo: string | null
  name: string | null
  email: string | null
  sex: TSex | null
  birthday: string | null
  avatar: string | null
  commentAnonymously: boolean
  balance: number
  rememberCard: boolean
  experts: Array<IExpert['id']>
  notificationMethods: string[]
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

export type TExpertProfileState = Pick<IExpert, 'email' | 'notificationMethods'>
export type TExpertProfileAction =
  | {key: 'email', value: IExpert['email']}
  | {key: 'notificationMethods', value: IExpert['notificationMethods']}
export interface IExpert {
  id: string
  phone: string
  avatar?: string
  photo?: string
  name?: string
  specialty: ISpecialty
  categories: ICategory[]
  email?: string
  sex?: TSex
  birthday?: string
  brief: string
  description: string
  slogan: string
  voice: string
  balance: number
  transactions: []
  rating: number
  notificationMethods: string[]
  comingRequests: Array<{
    id: string | number
    clientId: string | number
    start: string
    end: string
    clientName: string | null
    clientAvatar: Blob | null
    approved: boolean
    birthday: string | null 
    comment: string | null
    type: TSessionType
  }>,
  futureSessions: [
    {
      userId: string
      dateTime: Date
    }
  ]
}

export type TExpertsMetaData = {
  specialities: Array<
    ISpecialty & {
      categories: Array<
        ICategory & {
          tags: ITag[]
        }
      >
    }
  >
  error?: never
}
| { error: boolean, specialities?: never }
| null


export enum EExpertsFilterStateKeys {
  speciality = 'speciality',
  category = 'category',
  tag = 'tag',
}

export type TExpertsFilterState = {
  [EExpertsFilterStateKeys.speciality]: string | null
  [EExpertsFilterStateKeys.category]: string | null
  [EExpertsFilterStateKeys.tag]: string | null
}

export type TRole = 'CLIENT' | 'EXPERT'

export interface IScheduleRecord {
  id: string | number
  start: string
  end: string
  busy: boolean
  approved: boolean
  request?: {
    id: string | number
    clientId: string | number
    clientName: string | null
    clientAvatar: Blob | null
    clientBirthday: string | null
    type: TSessionType
  } | null
}