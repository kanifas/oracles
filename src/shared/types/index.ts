export interface IFeedBack {
  id: string
  date: string
  clientId: string
  rating: number
  text: string | null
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

export type TSex = 'MALE' | 'FEMALE'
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
  photo: string | null
  name: string | null
  email: string | null
  sex: TSex | null
  birthday: string | null
  commentAnonymously: boolean
  balance: number
  rememberCard: boolean
  notificationMethods: string[]
  sessions: Array<{
    id: number
    start: number
    duration: number | null
    status: TClientSessionStatus
    details: {
      expertId: number
      expertName: string
      expertSpeciality: string
      expertRating: number
      expertMessage: string | null
    }
  }>
  experts: Array<{
    id: number
    name: string | null
    rating: number
    sessionsCount: number
  }>
}

export type TExpertProfileState = Pick<IExpert, 'notificationMethods'>
export type TExpertProfileAction =
  {key: 'notificationMethods', value: IExpert['notificationMethods']}
export interface IExpert {
  id: number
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
    clientName: string | null
    date: string
    amount: number
  }>
  feedBacks: IFeedBack[]
}

export interface IScheduleRecord {
  id: number
  range: {
    start: number // timestamp
    end: number // timestamp
  }
  books: [
    {
      start: number
      duration: number
      status: 'FREE' | 'SUSPENDED' | 'BOOKED'
      clientId: number
      clientName: string | null
      clientBirthday: string | null
      clientMessage: string | null
      sessionType: 'VIDEO' | 'AUDIO' | 'CHAT'
    }
  ]
  // id: number
  // start: number
  // duration: number
  // status: TScheduleStatus // 'FREE' | 'SUSPENDED' | 'BOOKED'
  // details: {
  //   clientId: number
  //   clientName: string | null
  //   clientBirthday: string | null
  //   clientMessage: string | null
  //   sessionType: TSessionType // 'VIDEO' | 'AUDIO' | 'CHAT'
  // } | null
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

