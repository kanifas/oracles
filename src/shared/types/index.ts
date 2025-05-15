export interface IFeedback {
  id: string
  date: string
  clientId: string
  estimate: number
  text: string | null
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
  futureSessions: Array<{
    expertId: string
    start: string
    end: string
  }>
  lastSessions: Array<{
    expertId: string
    dateTime: string
    duration: number
  }>
}

export type TExpertProfileState = Pick<IExpert, 'notificationMethods'>
export type TExpertProfileAction =
  {key: 'notificationMethods', value: IExpert['notificationMethods']}
export interface IExpert {
  id: string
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
  }>
  futureSessions: Array<{
    userId: string
    start: string
    end: string
  }>
  feedbacks: IFeedback[]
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