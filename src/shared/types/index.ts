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
