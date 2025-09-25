'use client'

import clsx from 'clsx'
import { FC, useState } from 'react'
import Image from 'next/image'
import defaultAvatar from '@/shared/assets/images/anonym-avatar.svg'
import { FeedbackRating } from '@/shared/ui'
import { IFeedBack } from '@/shared/types'

interface IProps extends Omit<IFeedBack, 'id' | 'published'> {
  className?: string
}

const Feedback:FC<IProps> = ({
  // clientId,
  date,
  text,
  rating,
  className = '',
}) => {
  const [name, /*setName*/] = useState('Аноним')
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
        <Image src={defaultAvatar} alt="4" width={40} height={40} />
        <div className="self-center">
          <h2 className="font-semibold text-base text-brand-black leading-none">{name}</h2>
          <time className="font-semibold text-xs text-[#858493] leading-none">{date}</time>
        </div>
        {!!rating && (<FeedbackRating value={rating} className="ml-auto self-start" />)}
      </div>

      <div className="mt-4">
        {text}
      </div>
    </div>
  )
}

export default Feedback
