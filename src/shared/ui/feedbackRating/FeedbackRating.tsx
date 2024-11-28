import clsx from 'clsx'
import { FC } from 'react'
import Image from 'next/image'
import star from '@/shared/assets/images/feedback-star.svg'

interface IProps  {
  value: number
  className?: string
}

const FeedbackRating:FC<IProps> = ({
  //value,
  className = '',
}) => {
  return (
    <div className={clsx(`
      flex
      gap-1
    `,
      className
    )}>
      {[1,2,3,4,5].map((item, index) => (
        <Image
          key={index}
          alt=""
          src={star}
          width={20}
          height={20}
        />
      ))}
    </div>
  )
}

export default FeedbackRating
