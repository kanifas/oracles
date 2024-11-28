import clsx from 'clsx'
import { FC } from 'react'
import Image from 'next/image'
import anonym from '@/shared/assets/images/anonym-avatar.svg'
import { FeedbackRating } from '@/shared/ui'
import { IFeedback } from '@/shared/types'

interface IProps extends Omit<IFeedback, 'id'> {
  className?: string
}

const Feedback:FC<IProps> = ({
  name = 'Anonym',
  rating,
  time,
  comment,
  avatar,
  className = '',
}) => {
  return (
    <div className={clsx(`
      bg-peach
      rounded-[10px]
      p-4
      text-sm
      leading-[17px]
      font-normal
      gap-[10px]
    `,
      className
    )}>
      <div className="
        flex
        gap-[10px]
      ">
        <Image src={avatar || anonym} alt="4" width={40} height={40} />
        <div className="self-center">
          <h2 className="font-semibold text-base text-brand-black leading-none">{name}</h2>
          <time className="font-semibold text-xs text-[#858493] leading-none">{time}</time>
        </div>
        <FeedbackRating value={rating} className="ml-auto self-start" />
      </div>

      <div className="mt-4">
        {comment}
      </div>
    </div>
  )
}

export default Feedback
