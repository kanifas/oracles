import clsx from 'clsx'
import { FC } from 'react'
import Icon from '../icon/Icon'

interface IProps {
  value: string | number
  compact?: boolean,
  className?: string
}

const Rating: FC<IProps> = ({
  value,
  compact,
  className = '',
}) => {
  return (
    <div className={clsx(`
      align-middle
      rounded-3xl
      bg-brand-green
      text-white
      ${compact ? 'text-sm' : 'text-lg'}
      ${compact ? 'pl-[7px] pr-[6px] pt-[4px] pb-[4px]' : 'pl-[12px] pr-[10px] pt-[6px] pb-[6px]'}
      leading-none
      font-semibold
      inline-flex
      items-center
      gap-1
      place-self-start
    `,
      className
    )}>
      {value}
      <Icon type='star' size={compact ? 14 : 19} />
    </div>
  )
}

export default Rating
