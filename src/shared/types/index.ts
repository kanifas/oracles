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
  id: number
  name: string
}

export interface ICategory {
  id: number
  name: string
}

export interface ITag {
  id: number
  name: string
}

export interface IMeta {
  specialities: Array<
    ISpecialty & {
      categories: Array<
        ICategory & {
          tags: ITag[]
        }
      >
    }
  >
}

export interface IMetaError {
  error: boolean
}

export type TSex = 'MALE' | 'FEMALE'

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
  photo?: string
  name?: string
  specialty: ISpecialty
  categories: ICategory[]
  //tags: ITag[]
  email?: string
  sex?: TSex
  birthday?: string
  brief: string
  description: string
  slogan: string
  voice: string
  balance: number
  transactions: []
  rememberCard: boolean
  rating: number
  notificationMethods: string[]
  comingRequests: [
    {
      isAccepted: boolean
      dateTime: string
      name: string
      year: number 
      comment: string
      duration: number
      type: 'VIDEO' | 'AUDIO'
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

export enum EFilterDivsType {
  specialities = 'specialities',
  categories = 'categories',
}

export type TFilterData = Array<
  {
    title: string
    values: (ISpecialty | ICategory)[]
    type: EFilterDivsType.specialities | EFilterDivsType.categories
  }
>

export type TFilterState = {
  [EFilterDivsType.specialities]: Array<ISpecialty['id']>
  [EFilterDivsType.categories]: Array<ICategory['id']>
}


export type TRole = 'CLIENT' | 'EXPERT'
