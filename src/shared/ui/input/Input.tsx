import clsx from 'clsx'
import { FC } from 'react'

interface IProps {
  className?: string
  value?: string
}

const Input:FC<IProps> = ({
  className = '',
  value,
}) => {
  return (
    <div className={clsx(`
      bg-white
      rounded-3xl
      border
      border-solid
      border-brand-black
      px-4
      py-3
      flex
      items-center
      justify-center
    `,
      className
    )}>
      <input
        className="
          border-none
          outline-none
          p-0
          w-full
          text-base
          leading-none
          font-serif
        "
        value={value}
      />
    </div>
  )
}

export default Input
