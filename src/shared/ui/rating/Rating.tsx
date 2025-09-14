import clsx from 'clsx'
import { FC } from 'react'
import Icon from '../icon/Icon'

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
      rounded-3xl
      bg-brand-green
      text-white
      pl-[12px] pr-[10px] pt-[6px] pb-[6px]
      leading-none
      text-lg
      font-semibold
      inline-flex
      items-center
      gap-1
      place-self-start
    `,
      className
    )}>
      {value}
      <Icon type='star' size={19} />
    </div>
  )
}

export default Rating
