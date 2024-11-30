import clsx from 'clsx'
import { ChangeEvent, FC } from 'react'

interface IProps {
  className?: string
  value?: string
  onChange: (event: ChangeEvent) => void
}

const Input:FC<IProps> = ({
  className = '',
  value,
  onChange = () => {}
}) => {
  return (
    <div className={clsx(`
      bg-white
      rounded-3xl
      border
      border-solid
      border-brand-black
      px-4
      pt-[12px]
      pb-[8px]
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
          leading-[18px]
          font-serif
        "
        value={value}
        onChange={onChange}
      />
    </div>
  )
}

export default Input
