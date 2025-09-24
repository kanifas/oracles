export interface IFeedBack {
  id: string
  date: string
  clientId: string
  rating?: number
  text: string
  published: boolean
}

export interface ISpeciality {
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

export type TSex = 'MALE' | 'FEMALE' | ''
export type TSessionType = 'VIDEO' | 'AUDIO' | 'CHAT'
export type TRole = 'CLIENT' | 'EXPERT'
export type TScheduleStatus = 'FREE' | 'SUSPENDED' | 'BOOKED'
export type TClientSessionStatus = 'SUSPENDED' | 'BOOKED' | 'LAST' | 'REJECTED'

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
  id: number
  phone: string
  photo: string
  name: string
  email: string
  sex: string
  birthday: string
  commentAnonymously: boolean
  balance: number
  rememberCard: boolean
  notificationMethods: string[]
  books: IClientBook[]
  experts: Array<{
    id: number
    name: string
    rating: number
    sessionsCount: number
  }>
}

export interface IClientBook {
  id: number
  expertId: number
  start: string
  fin: string
  status: "SUSPENDED" | "BOOKED" | "REJECTED" | "COMPLETED"
  sessionType: 'VIDEO' | 'AUDIO' | 'CHAT'
  clientMessage: string
  expertName: string
  expertSpeciality: string
  scheduleRecordId: number
}

export type TExpertProfileState = Pick<IExpert, 'notificationMethods'>
export type TExpertProfileAction =
  {key: 'notificationMethods', value: IExpert['notificationMethods']}
export interface IExpert {
  id: number
  rate: number,
  rating?: number,
  phone: string
  name: string
  speciality: ISpeciality
  categories: ICategory[]
  email: string
  brief: string
  description: string
  slogan: string
  balance: number
  notificationMethods: string[]
  transactions: []
  schedule: IScheduleRecord[]
  paymentHistory: Array<{
    clientId: number
    clientName: string
    date: string
    amount: number
  }>
  feedBacks: IFeedBack[]
}

export interface IScheduleRecord {
  id: number
  start: string
  end: string
  books: IExpertBook[]
}

export interface IExpertBook {
  id: number
  start: string
  end: string
  status: "SUSPENDED" | "BOOKED" | "REJECTED" | "COMPLETED"
  sessionType: 'VIDEO' | 'AUDIO' | 'CHAT'
  client: {
    id: number
    name: string
    birthday: string
    message: string
  }
}


export type TExpertsMetaData = {
  specialities: Array<
    ISpeciality & {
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
  [EExpertsFilterStateKeys.speciality]?: string | null | undefined
  [EExpertsFilterStateKeys.category]?: string | null | undefined
  [EExpertsFilterStateKeys.tag]?: string | null | undefined
}

