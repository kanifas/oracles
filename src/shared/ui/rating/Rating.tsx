import clsx from 'clsx'
import { FC } from 'react'
import Image from 'next/image'
import star from '@/shared/assets/images/star.svg'

interface IProps {
  value: string | number
  className?: string
}

const Rating: FC<IProps> = ({
  value,
  className = '',
}) => {
  return (
    <div className={clsx(`
      align-middle
      rounded-xl
      bg-brand-green
      text-white
      px-2 py-1
      leading-none
      text-sm
      flex
      items-center
      gap-1
      place-self-start
    `,
      className
    )}>
      {value}
      <Image
        className="invert"
        width={14}
        height={14}
        src={star}
        alt=""
      />
    </div>
  )
}

export default Rating
